# Pass 23 — authority, storage and bound-editing review

**Status: draft for owner review.** Uses the 858-ID master dictionary without renaming a field, changing its source binding, or migrating data. Lexical classification has no implication of approved authority or verified adapter behavior.

## Audit deliverables

- [Authority/storage overlay](authority-storage-map.csv): one mapping per field ID, join to [master dictionary](master-dictionary.csv). It deliberately does **not** become a separate canonical field register.
- [Taxonomy and coverage](authority-storage-taxonomy.json): definitions for candidate kinds, storage targets, access modes and the 858/858 classification counts.
- 52 existing authority descriptions and 14 working-storage descriptions were grouped into candidate families. All 858 IDs classified, but owner decisions remain open. Grouping a source phrase does not establish its physical storage, edit authority or data correctness.

| Authority class | Fields | Proposed meaning |
|---|---:|---|
| `analysis_configuration` | 11 | Versioned calculation method or refresh policy proposal |
| `analysis_execution` | 16 | Retained analysis run/input evidence proposal |
| `analysis_snapshot` | 4 | Immutable decision-use analysis snapshot proposal |
| `controlled_configuration` | 69 | Exact controlled PDM/vault part/BOM/document/configuration baseline |
| `controlled_external` | 113 | Jira/PDM authority; no direct writeback |
| `derived_projection` | 193 | Rebuildable index, query, calculation or view; does not own source facts |
| `governed_note` | 6 | Governed vault YAML/metadata source; no native model semantics |
| `governed_record_candidate` | 47 | Org/person/role governed record proposed; owner unresolved |
| `identity_reference` | 3 | Read-only UID/GUID/source provenance field |
| `native_model` | 35 | Native SysML v2 semantic source; no duplicate native meaning in YAML |
| `operational_proposal` | 43 | Proposed work, option or change; not authorization |
| `operational_record_candidate` | 199 | Logical durable Issue/Test/Change/Verification record proposed; not current implementation |
| `operational_record_current` | 38 | Existing Flow or execution serialization and activity history |
| `source_observation` | 77 | Retained source-backed, timestamped historical observation; not provider write |
| `working_draft` | 4 | Private local work state; checkpoint to share |

## Proposed source-of-truth boundaries

1. **Native semantics:** SysML v2 textual source governs definitions, usages, types, feature relationships, allocations, requirements, connections, bindings and transitions. YAML only governs approved metadata and note identity; prose is not another model grammar. Graphical edits must patch the exact native source version transactionally, parse and validate, preserve unsupported syntax, and fail closed.
2. **Record and reference identity:** Existing UID/GUID remains stable. Filenames, paths, labels, aliases, part display name PN+CL1, ticket numbers and database row IDs are different locators or source-scoped IDs. No universal one-note-per-usage/part requirement. A model concept can bind to a part master, an exact part revision, or neither, without reciprocal record creation.
3. **Released configuration:** Existing applicable PDM/controlled-vault records remain authoritative for controlled part/BOM/drawing/doc revisions. A logical target record is not a copy permission. Preserve exact CL1/CL2, multiple applicable revisions, revision-specific model bindings, quantity/unit and effectivity; never fall back to highest/latest release.
4. **Workflow and verification:** The existing Flow and Testbench source records retain identity/history until reconciled. Proposed shared Issue, Change, Deviation, Test Report and Verification records are future logical owners, not current physical stores. In particular, two Test Report interfaces must eventually bind to one verified identity without silently merging legacy runs or overriding submitted evidence.
5. **Approval/release:** Jira remains ECO approval authority under existing GOV-026/027 and PDM control remains where applicable. Role assignment, reviewer checkbox, advisory decision, approval observation, actual authorization, manifest, distribution and effectivity are distinct; only properly authenticated authority bound to reviewed content can authorize a change.
6. **External information:** NetSuite/ERP sales and inventory, supplier offers/stock/lead time and manufacturer lifecycle arrive as source observations, with source, time, configuration, currency/unit/conditions, validity and confidentiality constraints. An observation is not a qualified alternate, part revision, current inventory guarantee or provider writeback.
7. **Analysis, graph and AOE:** Computed indexes, BOM reports, model views, commonality, cost, supply risk and impact candidates are derived and reproducible. Store algorithm/version, exact inputs, scope, date, completeness and staleness. Rebuilds cannot erase underlying observations, confirmed human decisions, local drafts or retained decision evidence. AOE candidate is not confirmed impact.
8. **Artifact evidence:** Separate file bytes/hash, controlled document revision, source-file version, evidence association and capture timestamp. Identical bytes may share blob storage but different links retain their own evidence metadata. A file hash is not a signature or authorization.
9. **Working vs shared:** Temporary panel state and ignored local DB drafts do not constitute shared collaboration. Explicit durable checkpoint, actor, expected source version and recovery are needed for handoff; a checkpoint cannot issue release. The physical shared-store topology remains undecided.

## Workbench field interaction contract

Maintain one contextual Workbench panel/pop-out while switching between **topic** (engineering subject), **focus** (one or several records), **context** (baseline and neighbors), and **scope/AOE** (query or change boundary). Only the underlying note, canvas or base opens a separate tab.

A field locator is `fieldId + recordUid + exact version/configuration + source binding`. Access modes:

| Mode | Source mutation | Contract |
|---|---|---|
| Reference | Never | Follow immutable source ID; show unresolved/stale source |
| Bound edit | Conditional | Typed validation, authenticated permission, expected version, transaction and audit |
| Proposal | No | Store target baseline, rationale and proposed delta pending decision |
| Snapshot | No | Retain exact historical version/bytes and evidence associations |
| Observation | No provider mutation | Append source, timestamp, scope and freshness |
| Derived | No | Recalculate from cited inputs and method version; never treat result as approval |
| Temporary | No | UI state only, discardable until explicitly saved |
| Shared checkpoint | Not a canonical write | Durable recoverable draft, conflicts visible, distinct from submission |

**Candidate commit envelope:** `fieldId, ownerRecordUid, exactConfigurationOrRevision, expectedContentVersion, actorIdentity, authorizationScope, valueType, proposedValue, changeReason, correlationId`.

Candidate steps: resolve canonical owner, validate scope and permissions, check allowed values, validate native syntax where applicable, compare versions, prepare all linked changes, retain preimage, commit to owner, append event and invalidate projections. Concurrent edits reject stale versions; never use last-write-wins. Multi-record commits require tested crash recovery and cannot be assumed atomic merely because the files are in Git. A missing identity or ambiguous owner blocks source commit but not investigation or local proposal.

## Walkthroughs to prevent duplicate editable truths

- **Canvas requirement:** Selected requirement resolves its native model statement. Graphical changes write a validated native patch or remain a proposal; Markdown annotation does not change the requirement.
- **BOM revision:** Released item and its exact baseline remain untouched while the Workbench records a proposed revision and AOE. Two valid revisions can coexist in different assemblies.
- **Test from Flow or Testbench:** Both resolve a future shared Test Report/Step identity. Until reconciliation, preserve each legacy source and mark conflicts without invented equivalence.
- **Supplier risk:** Observe a supplier offer, retain when/where/terms; derived risk refreshes but manufacturer qualification and ERP inventory remain under their own authority.
- **AOE change:** Recompute candidates after a model change, flag previously reviewed impact stale rather than overwriting the engineer's confirmation/exclusion.

## Candidate acceptance tests

1. Each of 858 IDs has exactly one classification row; its original source description and bindings stay in master.
2. Unapproved storage/ownership visibly remains a proposal; no accidental runtime authority implied.
3. Model edits round-trip unknown syntax and reject stale or unauthorized source versions.
4. Rename, alias, path move retain UID-based foreign keys and detect duplicate UID conflicts.
5. Multiple typed usages share one definition; no mandatory usage note is generated.
6. BOM/configuration reads honor exact pinned revision, unresolved effectivity and multiple simultaneous applicable revisions.
7. Two Workbench views editing one bound field resolve one owner and reject stale concurrent writes.
8. Interrupted multi-record change recovers original baseline without half-issued data.
9. Flow/Testbench legacy result identity conflicts remain explicit, not automatically merged.
10. Advisory approval, checkbox and issue completion never grant Jira/PDM release authority.
11. Released manifest and submitted test evidence retain exact versions, snapshots and event history.
12. Rebuilding derived DB never deletes immutable snapshots, observations, local drafts or source records.
13. Shared checkpoint can resume on another workstation; a local draft cannot claim shared status.
14. N/A, not run, unknown, false, zero, missing and stale remain distinct.
15. AOE recalculation never silently resets confirmed impact or exclusions.
16. Information Explorer supports read/export but has no source-edit method.
17. Commercial and people permissions persist through cross-tool queries and exports.
18. Use synthetic ~100k-note and fault-injection fixtures to measure performance and recovery; do not claim acceptance from documentation.

## Open owner decisions — no silent resolution

- **AUTH-D01:** Select field-specific Jira vs PDM vs controlled vault owner for mixed controlled fields; no automatic authority transfer.
- **AUTH-D02:** Decide durable record/shared DB/vault-hybrid topology, backup, offline use, Git checkpoint and retention.
- **AUTH-D03:** Define edits after submission, correction events, user permissions and lifecycle boundaries.
- **AUTH-D04:** Specify multi-record commit/recovery semantics under concurrent Git/DB work.
- **AUTH-D05:** Reconcile Flow and Testbench report IDs, source histories and immutable evidence.
- **AUTH-D06:** Resolve stable native usage/relationship identity, parser acceptance and transactional model edit adapter.
- **AUTH-D07:** Determine organization source, authenticated actor vs person note, grants and Jira approval binding.
- **AUTH-D08:** Set document/evidence retention, artifact dedup, native file version vs controlled revision.
- **AUTH-D09:** Approve provider acquisition, observation licensing, sensitive-field access, cadence and retention.
- **AUTH-D10:** Define method/version source, shared computation host, refresh cadence and decision snapshot retention.
- **AUTH-D11:** Approve scoped lifecycle states and transitions separately from information maturity and release.
- **AUTH-D12:** Verify every actual adapter and persistence path against this lexical audit; 858 classifications are not 858 independently verified semantics.

**Next:** audit actual read/write adapters in Workbench, importer, Testbench and vault, draft shared binding interface and list concrete source-level gaps (F03–F07). No schema/code changes authorized by this pass.
