# Approval, release, firmware and documentation — draft review

Existing Jira ECO approval authority (GOV-026/027) and PDM control remain unchanged. Advisory Flow decisions, copied Jira observations, verified decisions, role requirements and aggregate approvals are separate. No local field, hash, submission or readiness result grants authority. Draft logical fields do not establish physical storage or migration.

## Review register
- REL-D01: Role-specific approver assignment vs signed decision, aggregate approval date vs individual date. Preserve all twelve existing role pairs and raw source ticket context.
- REL-D02: Advisory decisions and authoritative approval observations; no inferred authentication.
- REL-D03: Verified identity, authority scope, exact subject version and evidence; fail closed for unknown authority.
- REL-D04: Comments vs binding conditions; approval-with-comments semantics pending.
- REL-D05: Release manifest canonical serialization, content identity and immutable revision references.
- REL-D06: Release authorization, ECO issue date, effectivity and distribution distinct.
- REL-D07: Firmware proposal vs exact issued artifact, source commit, bootloader and hardware applicability.
- REL-D08: Fault report limit semantics, protocol/version and configuration schema references need technical review.
- REL-D09: Controlled document identity, revision and native file version distinct; PDM authority retained.
- REL-D10: Document presence and readiness checks are not release authorization.
- REL-D11: Export full BOM vs changed-line summary; exact baseline and export provenance.
- REL-D12: Record-level access and immutable historical approvals; no automatic transfer of authority.
- REL-D13: Missing lifecycle, approval transitions, revocation and distribution details require consolidated review.

## Acceptance candidates
1. Preserve twelve role-specific Jira actor/date pairs and aggregate approval date without converting assignment to approval.
2. Advisory Flow decision cannot release configuration.
3. Approval for older content cannot authorize changed manifest.
4. Unknown or expired authority does not authorize action.
5. Comments and binding conditions retained separately when source permits; mixed historical text retained.
6. Exact released manifest references immutable revisions/artifacts; no latest fallback.
7. Firmware tag or version label alone does not establish binary identity.
8. Document revision and native PDM version remain distinct.
9. Document presence and submitted sections do not establish readiness or release by themselves.
10. Export identifies exact source baseline, artifact and generation time.
11. Historical approval observations remain traceable to source.
12. Information Explorer remains read/export only.
13. Rebuild projections without modifying source authorization or evidence.

Scope covers explicit REV/FWC/DOC fields, remaining CHG/NEW firmware/release/document/export/approval fields, RDL approval and submission summaries, role-specific YAML and approval DB projections. CHG model-update list and closure feedback remain mapped in change slice. No runtime/schema/governance changes. Lifecycle F10 deferred; actual release service and identity provider not implemented.
