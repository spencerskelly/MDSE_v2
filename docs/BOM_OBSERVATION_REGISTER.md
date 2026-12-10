# Persistent BOM observation and discrepancy register

> **Superseded 2026-12-09 by D-0198:** observations are entries of the import record (IMP-141, JSON receipt per import); resolutions go to each reviewer's review-observation file; there is no separate register. The user need and acceptance cases below still apply.

Status: owner requirement recorded in D-0191 / BOM-079; implementation pending. Initial target: corrective candidate 0.20.65 or next appropriate version after representative BOM pilot review. No code, schema or vault migration in this documentation commit.

## User need

A later import can contradict an existing part or revision. An engineer may intentionally leave the authoritative value unchanged during ingestion and investigate days or months later. Every such observation must remain discoverable across completed import runs, including denied and pending items, holds, conflicts between rows within the same input, and a completed import with zero approved model changes. This extends BOM-032 (decision preview/report) and BOM-077/078 (physical row and relationship reconciliation); it does not replace source-row accounting or transaction receipts.

## Proposed architecture — review before implementation

Use the approved per-owner/per-data-type operational database pattern (D-0187/GOV-036). Extend the existing review-observation mechanism, preferably with a typed BOM observation subtype/table in the review-observation shard, instead of adding a second issue register or one note per discrepancy. Core owns the normalized contract and guarded append/read operations; Importer emits evidence, Workbench persists and aggregates it from all compatible owner shards in the private vault. Keep SQLite as a derived searchable view where possible, but ensure the retained original observation records have durable, recoverable evidence. Do not rely on an ephemeral scan array, transient browser memory or a local-only rebuildable index as the only record. Preserve prior observations if a DB is unreadable or incompatible; report the hold. Do not automatically reset or migrate databases. Existing report and package history remain evidence; do not copy whole source workbooks into the shared store. DAT-002 applies.

### Record model (proposed field names)

| Layer | Fields and identity |
| --- | --- |
| Source import | Stable import ID, source SHA-256, filename, worksheet, imported/observed timestamp, importer version, actor/owner, transaction and receipt references where available |
| Observation | Stable observation ID, source import ID, row/cell or group, target UID, part master UID, PN, CL1 and CL2 context when present, parent assembly UID/PN/revision/line when applicable, stable property or relationship key, exact raw observed value, normalized comparison value, original authoritative baseline value/hash, difference kind, proposal ID where applicable, original disposition (pending/denied/approved/dependency/held), provenance and source authority |
| Review group | Target UID plus field/usage key and relevant revision context; collect distinct values and contributing source observations; current authoritative value and hash derived at review time; unresolved, investigating, resolved or accepted variation; reviewer, reason, decision event and optional ECO/flow |
| Decision event | Append-only review event: observation/group references, reviewer/actor, reason, time, baseline, desired action, approval/transaction reference and verified outcome. Denial at ingestion is not resolution. Do not edit or erase original observation. |

When identity is ambiguous, retain an unresolved observation with original source identity and candidates, never attach it to the most convenient PN. Scope intrinsic part facts to master or applicable CL1, CL2-specific observations to source revision, and assembly usage differences to the actual parent revision and line/usage identity, not globally to the child. Preserve manufacturer/MPN as pairs; distinguish current and struck-out source values. Avoid unsupported equivalence or current-revision inference. Repeated identical observations from the same fingerprint, worksheet, row, property and target should not duplicate active findings; independent source revisions/locations and distinct import decisions remain traceable. A repeat scan is not itself evidence of another independent BOM. Matched values can be indexed as corroborating context when source row evidence permits; do not claim unobserved facts or count repeated imports as independent support.

### Import boundary

Preview remains read-only. The user can explicitly record reviewed import observations even when no note changes are selected. A canceled scan is not a committed import; allow explicit record-only export for future review. Managed Workbench import applies the exact reviewed package, validates source fingerprints, and persists the observation evidence with a durable terminal receipt or records an unresolved partial operation. Do not report successful observation capture without verified persistence; if the model transaction and observation record cannot commit atomically, retain a recoverable intent linked to both and make incomplete state visible. For legacy/offline direct importer or new-vault ZIP, include structured source evidence with the generated result and an explicit receipt/observation export path; do not silently bypass managed coordination. No writes to authoritative notes merely to store unapproved alternatives. No automatic replacement or removal. Historical resolution does not suppress a new materially different observation.

### Workbench experience

Workspace → Imports → Discrepancies (name proposed), with a contextual view from a selected part master/revision. Use the existing review/queue surface and one shared search model, not a second incompatible workflow. Group across all accessible owner shards by target UID, field and scope. Filters: PN, revision, source/import, type/category, review state, owner, date, severity/impact, number of distinct source values. Display current authoritative value beside all observed variants, exact source references, observation/decision history and where-used/impact link. Distinguish matching/normalized equivalents from materially different facts, unresolved source identity, expected historical or revision-specific variations, and genuine contradictory data. Permit export of scoped private review evidence. Provide review actions: retain current, accept a specific value through an explicit approved change, defer/assign, confirm legitimate revision-specific difference. Capture reviewer and reason; recheck current baseline before applying any change; use normal ECO/approval and transaction boundaries. No majority-vote correction, confidence ranking as authority, implied approval, automatic release, or direct writes from a search result.

### Initial scope and sequencing

1. Persist full field-level before/observed values and source identity for BOM descriptions, including conflicts from repeated BOMs and within one BOM. Cover pending, denied, held and no-approved-change import; reuse existing reports/packages without treating summaries as full evidence.
2. Add indexed manufacturer pairs, classifications, control method, lifecycle, revision and CL2 facts, drawing/document references, BOM quantity/unit/pin, missing/extra and relationship findings. Expand only where source-specific evidence and actual field scope are established.
3. Add cross-import aggregate Workbench view and controlled resolution; integrate with existing review observations and where-used, not duplicate work queues. Legacy reports are backfilled only where they contain sufficient exact evidence; clearly mark incomplete provenance and request original source if needed. No automatic history reconstruction from filenames or overwritten values.

### Acceptance cases (synthetic fixtures; actual pilot evidence stays private)

- Import A establishes a description, B and C have different descriptions; defer B, deny C. Existing note bytes and UID unchanged; both raw observed variants, exact source fingerprints and row references remain available after restart.
- Record an import with all proposals pending/denied and zero engineering writes. Observation persistence is verified; failed or interrupted persistence is held, not falsely successful.
- Import same source twice: no duplicate active group and no inflated independent-source count; original decisions traceable.
- Import D matching the original description: existing unresolved variants remain available; resolve only by explicit engineering review.
- Same PN different CL1 has legitimately different description: do not conflate scopes; distinguish master conflict from revision context.
- Two distinct users publish observations to their own compatible shards; aggregate without overwriting one another. Incompatible/unreadable shard is visible and held.
- Engineer changes note after import: historical baseline remains intact; current comparison updated and stale approval blocked.
- Resolve one discrepancy by approved engineering change; verify new authoritative value, unchanged other fields, retained observation history and decision evidence. Reopen if a new materially different value arrives.
- Original source remains private; no credentials or real data in tool repo/CI; no removal or unapproved publication.

Open implementation choices: exact table schema and receipt/package evolution, durable evidence and publication visibility across private clones, source authority/retention policy, and performance of aggregation. User has not approved these details; use the existing architecture and test integrity before expanding scope.


## 0.20.68 candidate — first usable evidence export

In the existing BOM reconciliation scan select **Export description observations** even with zero approved writes. It creates a private, fingerprinted JSON file containing description proposals, exact planner before/observed values, source SHA-256, actor/time, vault-marker hash, target UID when resolved, PN/revision scope, original-note hash, disposition and related source grid cell candidates including struck text. Same source/target/value yields a stable observation ID across decisions; export fingerprints preserve decision events. The source cells are related candidates, not proof of the selected value's origin. Retain all export files privately outside the vault and preserve the original workbook. This is record-only, not an apply package. No database persistence, cross-shard aggregation, full held/intra-file conflict coverage, worksheet-level provenance, migration or resolution yet. Those remain D-0191 obligations. CI pending.
