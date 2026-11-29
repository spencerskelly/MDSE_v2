# Pass 25 — common foundation service contracts

**Status:** draft for owner review; conceptual interfaces and acceptance criteria, not approved runtime API. Builds on Pass 23 authority classification and Pass 24 source audit. No code, schema, migration, governance or authority transfer. See [service register](common-service-contracts.json) for stable IDs, error vocabulary and 25 proposed acceptance tests. All 17 adapter findings are traced.

## Intent and boundaries

Prefer shared pure contracts and host-neutral orchestration in the existing Core library, with platform adapters in Workbench, Testbench and the offline Importer. This placement is a proposal, not a new plugin or dependency decision. Keep browser/Obsidian-specific APIs outside shared logic; no network requirement for importer. Keep the user in one contextual Workbench panel; artifact notes, canvases and bases remain separate tabs. Topic, focus, context, scope and AOE describe interaction, not replacement engineering record types.

Existing governance and native SysML text retain precedence. Jira/PDM retain current authority. All 858 master dictionary IDs remain unchanged. Storage and identity-provider choices remain open; do not implement new schemas until reviewed.

## Service boundaries

| ID | Service | Foundation | Responsibility / output |
|---|---|---|---|
| SVC-01 | Identity | F03 | UID is immutable; source GUID is namespaced, path/display ID is locator. Never silently redirect a pinned revision. |
| SVC-02 | Record Access | F04 | Read is immutable snapshot; no fallback to latest for pinned context. |
| SVC-03 | Field Access | F02/F07 | Stable dictionary ID binds context to owner; no parallel editable copy. A proposal is not a canonical edit. |
| SVC-04 | Transaction | F05 | Compare original baseline, verify before-images, journal intent, guarded writes and readback. Never promise multi-file atomicity absent adapter guarantee. |
| SVC-05 | Recovery | F05/F06 | Recovery acts only on exact known transaction-written content; preserve unexpected third-party bytes. Resume only under authorized policy. |
| SVC-06 | Working State | F06 | Original base version retained; timestamp alone cannot authorize restore. Local drafts remain local; shared checkpoint is not release. |
| SVC-07 | Storage Adapter | F03–F07 | Adapters declare actual guarantees: offline importer, Obsidian host, local DB and read-only external records. No hidden writeback. |
| SVC-08 | Authority | F09 | Identity, role assignment, authentication and scoped authority distinct. Unknown fails closed for controlled writes. Jira/PDM authority retained. |
| SVC-09 | Event History | F05/F06/F09/F10 | Preserve history and exact subject/content; event is not signature. Correction creates new event and snapshot. |
| SVC-10 | Query | F04/F11/F12 | Read-only Explorer; preserve permissions and exact applicable scope; AOE candidates not confirmations. |

## Contract conventions

Candidate vocabulary: lowerCamelCase property names, lower_snake_case machine-readable codes, readable UI labels; stable identifiers independent of display text. Every request has contractVersion and correlationId. Every result is discriminated (ok with typed value; error with stable code, safe message and diagnostics). Queries may return partial/stale success with explicit quality; failures never masquerade as empty data. Denied values are not disclosed through diagnostics. Never change existing vocabulary or migration by adopting these draft labels.

Illustrative TypeScript (not compiled or a governed schema):

```ts
type RecordRef = {
  recordKind: string;
  permanentId: string;       // existing UID/GUID, not note title
  namespace?: string;        // mandatory for source-scoped identities
  versionSelector: { kind: "exact"; revisionId: string }
                 | { kind: "working" }
                 | { kind: "applicable"; configurationId: string };
};
type FieldAddress = {
  record: RecordRef;
  fieldId: string;          // existing MDSE-FIELD-xxxx
  occurrenceId?: string;    // repeated features/rows; never positional alone
};
type AccessContext = {
  contractVersion: string;
  correlationId: string;
  actorRef?: string;         // attribution; not proof of authentication
  authorityEvidenceRef?: string;
  topic?: string;
  focus?: RecordRef[];
  configurationId?: string;
  scopeRef?: string;
};
type SourceVersion = {
  adapterId: string;
  sourceIdentity: string;
  token: string;             // opaque exact-content/version token
};
type Result<T> =
  | { ok: true; value: T; diagnostics: Diagnostic[] }
  | { ok: false; code: ErrorCode; diagnostics: Diagnostic[] };
type FieldRead = {
  address: FieldAddress;
  valueState: "present" | "not_recorded" | "unknown" | "not_applicable"
            | "unresolved" | "not_available" | "invalid";
  value?: unknown;           // validated by registry; false and zero are present
  rawValue?: unknown;        // only when permitted, preserve legacy representation
  bindingMode: "reference" | "bound_edit" | "proposal" | "snapshot"
             | "observation" | "derived" | "temporary";
  owner: RecordRef;
  version: SourceVersion;
  freshness: "current" | "stale" | "unknown";
};
type EditIntent = {
  address: FieldAddress;
  expectedVersion: SourceVersion; // captured at OPEN/read, not save time
  proposedValue: unknown;
  reason: string;
  idempotencyKey: string;
};
```

Version selector is distinct from content version: an exact released revision may identify historical content while token describes exact bytes or a source-supported concurrency version. Applicable selector requires explicit configuration; unresolved/ambiguous must not choose newest. "Working" cannot be used as a substitute for a pinned historical revision. A temporary UI value need not pretend to have a durable source version; use separate local-state envelope. Missing-value vocabulary remains a proposal; raw input retained. Diagnostic/ErrorCode and registry version to be finalized after review.

## SVC-01/02 — Identity and read access

Resolver takes typed namespace, record kind and permanent identity. Return resolved, not found, ambiguous, historical redirect or invalid. For redirects retain old identity and explicit target; exact historical references do not follow automatically. Duplicate UIDs block canonical edits; source EA GUID and part-number aliases remain separate indexes. Provide batched lookups and deterministic results. Record access returns immutable snapshot plus provenance and exact version; adapter-specific source locators remain internal, not foreign keys. A file move changes locator only. Support raw legacy inspection and diagnostics without inventing identities or revisions.

## SVC-03 — Field binding

ReadField maps field ID + owner + occurrence into a per-source binding adapter. Registry stores field semantics, access mode, allowed subset, cardinality, units and authority requirements; it is not another copy of values. Field reads distinguish live reference, bound edit, proposal, historical snapshot, observation and calculated projection. For a shared field across workflows, the same owner and ID resolve to one value. A flow-owned investigation field is not automatically the model field. Missing/unknown cannot be converted to zero, false, approved, active, not run or released. Validate exact type, relevant per-field subset, record context, original version and source authority. Unknown mapping blocks writes. Native SysML edits remain validated native text changes; no mirrored YAML writes to replace semantics.

## SVC-04/05 — Transactions and recovery

A prepared plan contains transactionId, actor/context, immutable request digest, exact target identities, ordered operations (create/replace/delete), expected preimages or absence, intended postimages or absence, adapter capability and required guarantees. Preview exposes meaningful changes, conflicts, affected records and required authorization. No write at preview.

Before apply: verify original open/read versions and target resolution, required authority, validity, path constraints and capabilities. Persist recovery intent and verified before-images before mutating source. For each operation perform compare-and-write as close to actual mutation as adapter allows; if required atomic comparison is unavailable, fail or use explicitly approved weaker mode. Read back exact result, record step progress, and acknowledge final source commit only after verification. Event write and projection refresh are tracked separately; source commit with incomplete event remains recoverable, not silently replayed. No cross-file ACID guarantee from Git, SQLite or browser APIs alone.

Candidate journal states: prepared, applying, source_verified, completed, recovery_required, recovering, recovered, conflict. States are technical transaction status, not engineering lifecycle. Journal tracks expected pre/postimages, per-operation progress, event receipt, correlation/idempotency key and failures. Recovery inspects actual state: original present -> untouched; own exact postimage -> eligible to restore under policy; unexpected state -> preserve and flag conflict. Partial write/unknown bytes are not proven transaction output; quarantine/inspect rather than overwrite. Undo is a new guarded transaction, not unconditional restoration. Crash between mutation and acknowledgment uses readback and journal reconciliation. Never mark complete until required guarantees met.

P0 immediate protections can be scoped independently of broader field dictionary decisions: preserve open-time source version, protect BOM update with original scan baseline, guard rollback, and ensure DB write failure retains unacknowledged generation. Avoid replacing the existing robust importer path with a weaker generic adapter.

## SVC-06 — Draft and checkpoint

Draft stores target identity, original source version, proposed typed delta or legacy raw payload, local generation, author attribution and modified time. Save acknowledgment occurs only after storage succeeds; export alone is not persistence. Serialize overlapping writes and acknowledge only exact saved generation. Retain dirty if later edits exist or write fails. Restore checks original baseline, not timestamp precedence; present current and proposed values on conflict; never discard unacknowledged work silently. Quarantine corrupt DB bytes before replacement and offer recovery. Derived tables rebuild independently from kept drafts.

Shared checkpoint is explicit durable publication of draft + baseline + provenance, accessible under policy. Distinct from local autosave, section submission, approval and release. Physical shared storage, Git/DB topology, offline synchronization and retention are still open. Do not claim shared support until second-host recovery tested.

## SVC-07 — Storage adapters

Required capabilities must be explicit: read, historicalRead, exactVersionToken, createIfAbsent, compareAndWrite, compareAndDelete, durableJournal, verifiedReadback, durableCheckpoint, immutableSnapshot, atomicMultiRecord, binaryEvidence, externalWrite. A host must not advertise a guarantee it cannot enforce. A boolean true requires evidence/tests; otherwise unsupported or conditional, with precise limits. Workbench normal note write already compares inside vault.process; Testbench read/process gap and importer file-system limits need remediation. Local SQLite transaction applies within its in-memory DB only; byte export plus host save needs separate acknowledgment. External Jira/PDM/ERP read/reference/observation only unless later authorized. No external writeback, authentication provider, central DB or network dependency selected.

Store binary bytes and association separately where approved; verify hash of actual stored bytes; record original/resized derivation rather than treating resized hash as original. File creation before report save must remain recoverable. Source-controlled files, derived projections and irreplaceable observations have separate retention and backup requirements.

## SVC-08/09 — Authority and event history

Authority response contains decision, actor evidence and applicable scope, resource and exact version, and safe reason. Configured author code is attribution, not authentication; role membership does not automatically grant action. Unknown authority fails closed for controlled modifications while read/proposal remains available if permitted. Current Jira approval and PDM control are retained. No release is granted by a section hash, local checkbox or generated readiness result.

Event append is idempotent and records eventId, correlationId, actor attribution/evidence, target identity, previous/new version, event kind, reason, actual time and source provenance. An identical retry returns existing receipt; same key with different payload conflicts. Events and historical evidence preserve previous submitted contents and correction rationale. Approval/release events require authorized sources and exact manifests; no signature claim from content hash alone.

## SVC-10 — Query and projections

Query spec identifies focus, scope, configuration, typed paths, method version, requested fields, filters and result limits. Return rows with exact input versions, completeness, freshness, diagnostics and opaque continuation where needed. Distinguish stale cache, invalid data and missing links. No editable projection of canonical fields; Information Explorer remains read/export. Cross-tool queries respect permissions before returning results or diagnostics. AOE candidate paths are derived; confirmed impacts, exclusions and reasons are durable human review records. Recompute flags staleness rather than overwriting review. Index rebuild marks generation current only after successful transaction; failure exposes prior projection and retries. Measure representative scale before setting performance thresholds.

## Error vocabulary

- `invalid_request`: Malformed or incompatible contract; no write.
- `not_found`: Identity or version cannot be located.
- `ambiguous_identity`: Multiple candidates; never choose silently.
- `unresolved_reference`: Reference exists but target or exact pin cannot resolve.
- `unsupported_capability`: Host/adapter cannot supply requested guarantee.
- `authority_unresolved`: Actor or scope cannot be established; controlled write blocked.
- `permission_denied`: Actor lacks permission; avoid disclosing protected details.
- `invalid_value`: Typed value, units, allowed subset or cardinality invalid.
- `invalid_model`: Native patch fails required syntax/semantic validation.
- `stale_baseline`: Expected original content/version differs from current.
- `conflicting_change`: Overlapping changes require review.
- `destination_exists`: Create-only destination already exists.
- `source_missing`: Expected existing source absent.
- `storage_unavailable`: Cannot read/write requested source.
- `verification_failed`: Readback or expected evidence mismatch.
- `journal_unavailable`: Required recovery journal cannot be persisted.
- `recovery_required`: Incomplete transaction requires inspection.
- `recovery_conflict`: Unexpected third-party state; preserve it.
- `draft_conflict`: Draft base or generation does not match.
- `snapshot_unavailable`: Requested exact historical bytes or version unavailable.
- `partial_result`: Query incomplete; expose gaps; no false complete state.
- `stale_projection`: Projection out of date; may be displayed with provenance.
- `schema_unsupported`: Unknown field/record/contract version; do not coerce silently.

## Proposed acceptance register

| ID | Services | Test |
|---|---|---|
| SVC-T01 | SVC-01 | Rename/move a note; UID resolves unchanged. Duplicate UID returns ambiguous with authorized candidates. |
| SVC-T02 | SVC-01, SVC-02 | Resolve a retired UID without replacing its exact historical revision by survivor; explicit redirect only. |
| SVC-T03 | SVC-02 | Read two concurrently applicable part revisions; unresolved exact pin remains unresolved; never select newest. |
| SVC-T04 | SVC-03 | Two workflow contexts address the same canonical field ID and owner; only one approved binding writes. |
| SVC-T05 | SVC-03, SVC-08 | Distinguish empty, absent, null/unknown, false, zero, N/A, stale and denied; preserve raw legacy value; no implicit default. |
| SVC-T06 | SVC-03, SVC-04 | Native model edit preserves unrelated/unknown syntax; invalid patch fails before any write; actual parser acceptance separate. |
| SVC-T07 | SVC-04, SVC-06 | Editor A opens V1, B writes V2, A refreshes index then submits; reject against V1, retain draft. |
| SVC-T08 | SVC-04, SVC-07 | Create collision or edit during write preparation detected at guarded mutation; no clobber. |
| SVC-T09 | SVC-04, SVC-05 | Inject failure/crash after each operation; restart with durable journal; preserve third-party edits and report incomplete recovery. |
| SVC-T10 | SVC-04, SVC-05 | Undo checks exact postimage at actual mutation; missing/recreated target yields conflict, not false success. |
| SVC-T11 | SVC-06, SVC-07 | Fail DB save after export; generation remains unacknowledged; retry and readback latest valid snapshot. |
| SVC-T12 | SVC-05, SVC-06 | Unreadable DB is quarantined before reset; migration preserves compatible kept rows; derived rebuild never drops drafts. |
| SVC-T13 | SVC-06 | Shared checkpoint resumes on second host with exact base; local-only draft never presented as shared. |
| SVC-T14 | SVC-07 | BOM Apply and ordinary import use equivalent baseline/backups/readback protections; offline operation remains. |
| SVC-T15 | SVC-08, SVC-09 | Configured local author, reviewer checkbox and advisory decision cannot grant controlled approval; authenticated scope and exact content required. |
| SVC-T16 | SVC-09 | Submitted report correction retains original snapshot and event; same idempotency key cannot append conflicting payload. |
| SVC-T17 | SVC-05, SVC-07 | Same bytes in two evidence associations retain distinct metadata; interrupted attach leaves recoverable orphan, not dangling record. |
| SVC-T18 | SVC-10 | Index transaction failure marks projection stale and retries same source generation; no false complete result. |
| SVC-T19 | SVC-10, SVC-08 | Query and export honor permissions; read-only Explorer cannot invoke edit path; no hidden data in diagnostics. |
| SVC-T20 | SVC-10 | AOE recalculation retains confirmed/excluded decisions; candidate paths and unresolved boundaries remain visible. |
| SVC-T21 | SVC-07, SVC-04 | Host without guarded-write/journal capability returns unsupported for required guarantee; never claims global atomicity. |
| SVC-T22 | SVC-01, SVC-10 | Synthetic 100k-note representative fixture: measure lookup, query, indexing, memory, cancel and rebuild; no target threshold approved yet. |
| SVC-T23 | SVC-04, SVC-09 | Failure after source write but before event receipt remains journaled; retry is idempotent, no duplicate source write or event. |
| SVC-T24 | SVC-06, SVC-08 | Checkpoint publication cannot mutate baseline or imply submission/release; permissions checked on resume. |
| SVC-T25 | SVC-03, SVC-07 | Unknown field ID or unsupported registry version blocks edit and keeps original data; explicit adapter mapping for legacy values. |

## Development lanes and owner review gates

1. Loss prevention: ADP-001–004; small isolated source patches after approval, with synthetic fault tests and no nomenclature migration.
2. Identity and host capability: SVC-01/07 pure interfaces and tests; storage implementation remains adapter-specific.
3. Read path: SVC-02/03/10 read-only prototype, using approved field mapping pilot and unresolved/denied results; no controlled edits.
4. Durable write path: SVC-05/09 journal/event interfaces and SVC-04 orchestrator; SVC-06 open-time baseline and checkpoint, with crash and concurrency tests. SVC-08 capability gate must exist before writable prototype; controlled actions remain denied until authority is implemented and approved.
5. Pilot Issue and Test Report field bindings, exact revision applicability and evidence correction. Legacy reconciliation first; no global migration.
6. Later analysis/external observations only after read, retention and access contracts approved.

Review gates: common Core placement; exact reference/occurrence identity; missing/value semantics; per-adapter guarantees; durable journal/checkpoint topology; correction and snapshot policy; authenticated scope; source-specific authority; migration and compatibility; performance thresholds. AUTH-D01–D12 remain open. Implementation may be parallel only within approved contracts and dependency limits; no unapproved governance changes. Source tests do not constitute release acceptance.

**Next:** Pass 26 consolidated owner review: identify decisions needed now, decisions that can be deferred, risk-ranked pilot scope, and explicit acceptance gates. Preserve draft status of all 858 fields and scoped lifecycle values until owner review.
