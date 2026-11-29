# Workflow gate — Review and carry-forward

Status: owner direction received 2026-11-29: required information may be unavailable at its expected phase; support carrying it forward and bringing awareness to missing data through Review. Detailed mechanisms below are proposed for review; no runtime, governed schema, approval policy or safety exception is changed.

## Principle

A required information item is an obligation to address, not a reason to enter a fabricated answer. Review is a disposition of the obligation, not a value inserted into a typed field. Progression, gate decision and final acceptance are distinct. Keep the original expected gate and the current destination gate visible. Never treat Review as satisfied engineering evidence, approval or release.

## Proposed dispositions and gate policy

Provided: valid authoritative information is present (not automatically verified). Review: explicitly outstanding investigation/confirmation, carried forward. Not applicable: allowed only by the field/gate policy with reason and authorization where required. Missing: no value or explicit disposition; remains visible and does not qualify as deliberate handoff.

Each gate requirement has a proposed policy: required here (cannot defer), required by later gate (may defer within policy), or advisory (not a blocker). The policy is scoped to workflow, gate, record type, configuration and governing requirements. Default for undefined policy is unresolved, not automatic permission. An authorized gate owner may accept a handoff with Review items only if applicable rules permit; safety, compliance, exact release baseline, required approvals and mandatory verification cannot be bypassed. Next-phase investigation may proceed while a formal approval remains pending. Existing restricted-pilot/waiver processes remain separate and require their own authority.

## Carry-forward obligation

Candidate metadata: obligationId, workflowRecordId, fieldId (existing master ID), recordRef, occurrenceRef if needed, originalGateId, targetGateId, reason, responsibleOwnerRef, createdAt, createdBy, expectedSourceVersion, status, resolutionEvidenceRef, history. A single obligation remains linked across phases; no duplicate checklist entries or copied editable field values. Field may remain absent or retain a clearly provisional value if policy allows. Owner/due gate required before accepted handoff; unknown owner remains visibly unassigned and blocks that handoff until assigned. Calendar due date optional unless policy requires it. Re-deferral requires reason, permitted destination and recorded decision; never silently moves deadline. Preserve original gate and historical decision when resolving. Revalidate against actual current source, exact configuration and applicable constraints. Mark resolution stale if evidence/version changes, without erasing history.

## Workbench interaction

For a required unanswered field, show Review action adjacent to the input, not as an enum value in numeric/date/Boolean/reference fields. Offer target phase, reason and owner; default destination next eligible phase as suggestion only. Display previous-phase Review obligations in current gate, with direct link to canonical field and originating context. Group open/overdue and blocking items; one master obligation list with filtered views by phase, owner, topic and focus. Distinguish phase ready, ready with carried review, and blocked (candidate UI labels, not new global lifecycle states). Submit and gate decision record snapshot of actual dispositions and unresolved items. A subsequent phase is not forced to reconstruct an earlier checklist. No false claim that a section hash or submission is approval.

Example: during requirements, exact connector current derating is unknown; mark Review, assign HW owner, target architecture/design gate. During design, provide source-backed derating curve and resolve obligation. If required before verification, block the formal verification gate until valid evidence or authorized exception. Release remains blocked for mandatory unresolved requirements.

## Source integration

- Workflow 09 roles/gates: apply as proposed cross-workflow behavior, not a changed authority matrix.
- Workflow 03 requirement gaps and Workflow 07 G4/G5 evidence/conditional pilot: retain mandatory criteria.
- ISS-D08 requiredness at section submission remains subject to policy; review disposition is distinct from a valid answer. Pass 25 field access/working state/event/transaction contracts apply. Proposed task E-01/E-02/E-03 pilot; no new approved IDs or physical keys.
- Current code tools/workbench/src/flows.ts missingRequired/submitSection rejects empty required visible fields, with rec.vals strings. That logic does not yet implement Review carry-forward. Testbench runProblems/markRun required execution evidence remains unchanged; do not weaken submission rules.

## Proposed acceptance tests (GATE-REV-T01–10)

1. Empty typed required numeric field can be explicitly deferred when policy permits; remains absent, not the string Review or zero.
2. Missing field with no explicit disposition is distinguished from a deliberate Review handoff.
3. Handoff with eligible Review shows open obligation in next phase with same identity, original phase, owner and rationale.
4. Mandatory nondeferrable gate blocks formal acceptance; downstream permitted preparation does not imply approval.
5. Re-deferral respects deadline policy and records history; overdue Review remains visible.
6. Resolution validates authoritative field and exact configuration; stale source/evidence reopens review visibility without rewriting history.
7. Multiple views show one obligation, not duplicate editable data or checklist rows.
8. Not applicable needs allowed policy and required rationale; cannot be used as alternate bypass.
9. Required safety/regulatory/verification/release approvals cannot be satisfied by Review; existing authorized exceptions remain separately recorded.
10. Resume/restore/concurrent edit preserves original version and unresolved obligations; export identifies review status and gate decision separately.

Open detail: exact gate-by-gate deferral policy and final mandatory fields, required reasons/owner/target, authorization to re-defer, durable obligation storage and event schema. Owner has requested the principle; specific implementation details remain proposed. No migration or changes to runtime until reviewed under existing governance.
