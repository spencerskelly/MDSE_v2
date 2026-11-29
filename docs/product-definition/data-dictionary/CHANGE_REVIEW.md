# Change, work scope, AOE and deviation — draft review

Existing ECO approval authority remains Jira (GOV-026/027), native model and controlled PDM authority unchanged. Logical records and fields are proposals, not physical schema changes. Current claims index identifies Flow subject/path and reason only; this does not implement complete AOE or collaborative locking.

## Review topics
- CHG-D01: Request, ECO, Issue and Flow identities and associations; no automatic equivalence.
- CHG-D02: Work scope is explicit active work, not an exclusive lock or global beingWorkedOn property.
- CHG-D03: AOE candidates from traversal are distinct from confirmed impacts and required alignment; include/exclude rationale and baseline.
- CHG-D04: Candidate traversal must preserve relationship type, exact configuration, direction and unresolved endpoints.
- CHG-D05: Existing inclusion checkbox is scope selection, not proof of confirmed impact.
- CHG-D06: Change proposal, implementation action, release and actual effectivity remain distinct.
- CHG-D07: Individual action owner and progress independent of ECO disposition.
- CHG-D08: Deviation exception tied to exact drawing/part/configuration and bounded applicability; expiry/closure policy pending.
- CHG-D09: Markup copy and controlled drawing separate; stale source warning and evidence association.
- CHG-D10: Legacy editable deviation registers are observations, not separate authority; reconcile before migration.
- CHG-D11: Candidate alternate selection and requested approval are not qualified substitution.
- CHG-D12: Preserve actual form-fit-function wording and assessment context; equivalence differs from impact.
- CHG-D13: Approval/release, firmware, document/export and common projections handled in subsequent slice; no premature authority transfer.
- CHG-D14: AOE state vocabulary, scope rules, concurrency and lifecycle require owner review.

## Acceptance candidates
1. Component-origin issue remains linked to component while affected products appear in AOE.
2. Active work can be queried across interfaces without exclusive locks or duplicate status fields.
3. Candidate path and exact baseline are retained, including unresolved references.
4. User can confirm or exclude candidate with rationale; reanalysis flags stale review rather than overwriting it.
5. Two changes overlapping same subject are visible; stale conflicting writes rejected by future transaction service.
6. Scope inclusion does not imply impact confirmation, approval or release.
7. Follow-up actions retain separate owners and completion evidence.
8. Deviation cannot silently apply to latest drawing or unspecified configurations.
9. Markup artifact does not replace controlled drawing; source change triggers review.
10. Legacy deviation register conflicts remain visible; no automatic merge by display ID.
11. Option assessment preserves raw comparison values and candidate identities.
12. Requested alternate authorization does not establish qualification.
13. Proposed effectivity does not imply actual effective build/serial/date.
14. Read-only Information Explorer cannot modify controlled records.

Source coverage register lists every scoped CHG/RDL/OPT field, EcoInput/EcoItem/EcoCheck/EcoImpactRow and claims column; other domains are explicitly deferred rather than claimed mapped. Existing generated controls and runtime behavior still require audit. No code, governed schemas or lifecycle changes.
