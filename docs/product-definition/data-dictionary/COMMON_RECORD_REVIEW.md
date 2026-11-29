# Common record and Flow dictionary — draft review

This slice defines reusable identity and record/Flow metadata. Existing governed UID, display ID and native SysML constraints remain binding. Shared record identity is an inherited contract, not an additional field to write alongside existing identity. Issue pilot IDs remain stable; review inheritance and read-only display ID behavior before finalization.

## Review items
- COM-D01: use existing UID/GUID as stable record identity; no replacement or reallocation.
- COM-D02: display identifiers remain readable but not foreign keys; resolve collision policy without changing existing note ID governance.
- COM-D03: Flow subject, issue origin and affected configuration remain distinct.
- COM-D04: authorship, raised-by, submitter and authenticated actor remain separate.
- COM-D05: Flow completion, section submission, issue disposition and lifecycle are separate states; audit exact started/completed/section derivations.
- COM-D06: retain raw legacy source references and person text; do not invent missing identity/timezone.
- COM-D07: local draft is not shared work; checkpoint and transaction semantics require foundation implementation.
- COM-D08: retain existing serialization container shapes until migration approved; common access may adapt without physical renaming.
- COM-D09: section fingerprint detects stale content, not approval signature.
- COM-D10: review ID namespace and shared definition inheritance across target slices before approval.

## Acceptance candidates
- UID/GUID resolution survives rename; duplicates flagged without guessing.
- Two Flows can reference same Issue without duplicating canonical description.
- All six common reason fields retain raw values and existing allowed subsets.
- Draft survives derived DB rebuild; shared checkpoint never depends solely on ignored local DB.
- Submission and event history retained on reopen; completion cannot close Issue automatically.
- Unresolved people and change IDs remain visible; no automatic authority inference.
- Information Explorer read/export only.

Scope exclusions: approvals, claims/AOE, FlowFile and generated evidence controls, full Testbench envelope, organization, physical schema and implementation. Lifecycle F10 remains deferred.
