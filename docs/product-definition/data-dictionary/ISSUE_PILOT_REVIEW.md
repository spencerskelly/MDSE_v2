# Issue dictionary pilot — owner review draft

This vertical slice covers all 30 Issue-specific source fields/table columns from the current explicit inventory. Common Driving Reason, Flow envelope, generated evidence controls, database adapters and actual note schema are separate work. The target dictionary contains 29 field definitions, including two new identity/subject contract candidates. It is not a runtime schema or a migration.

## Review points

| ID | Proposed decision | Why it matters |
|---|---|---|
| ISS-D01 | Existing Issue note owns description, severity, disposition and resolution; Flow owns investigation progress | Avoid duplicate issue status and independently edited fields |
| ISS-D02 | Issue subject remains component/assembly or model element; AOE is distinct | Avoid falsely promoting issues to product level |
| ISS-D03 | One resolution owner initially; follow-up action owners remain separate | Accountability without conflating roles |
| ISS-D04 | Existing risk single-selection preserved; consider multi-category later | Avoid silent cardinality changes |
| ISS-D05 | Verification references are evidence/results, not inferred from legacy Verified by text | May need separate verifier identity |
| ISS-D06 | Evidence and resolved revisions may have multiple references | Migration must retain raw legacy values and unresolved references |
| ISS-D07 | No new disposition defaults or automatic closure transitions | Existing generic note.status is not the proposed issue disposition state |
| ISS-D08 | Required fields checked at section submission, not draft creation | Preserve staged work |
| ISS-D09 | Proposed logical storage paths are not approved YAML keys | Existing rule/schema authority retained |
| ISS-D10 | Stable dictionary IDs distinct from record GUIDs | Field identity survives naming changes |

## Pilot acceptance candidates

1. Create a draft investigation without inventing required values; enforce required fields at submission.
2. Resolve Issue UID after rename; never confuse Flow GUID with Issue UID.
3. Change title/description from either authorized interface and read same record; stale version rejects overwrite.
4. Preserve legacy issue text, person names, links and revisions that cannot resolve; report unresolved, no silent inference.
5. Display existing issue severity/status from authoritative record; do not independently edit projection.
6. Explicit false and null verification-required remain distinct.
7. Validate existing option subset; unknown code rejected for new writes, preserved on import.
8. Follow-up Flow completion does not automatically close Issue.
9. Test evidence links exact report/configuration; retain historical association.
10. Where-used candidates are not confirmed AOE; Information Explorer read/export only.

No code, governance, schema or lifecycle changes. Review before finalization.
