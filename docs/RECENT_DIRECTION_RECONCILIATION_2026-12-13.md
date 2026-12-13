# Recent owner direction — reconciliation 2026-12-13

Scope: documentation-only intake from accessible owner discussions Dec 6–13 (and immediately preceding foundation decisions); no new binding rules, schema change or release claim. Governance/DECISIONS.md and RULESET.md remain authoritative. No real engineering identifiers or source data belong here (DAT-002).

## Already governed — do not restart or reverse

| Area | Latest decision references and interpretation |
|---|---|
| Authority | GOV-005: MDSE_v2 is sole tool/governance home. Archived repositories do not govern. |
| Identity | D-0180–0182, D-0209: permanent UID, master plus CL1 where revision-controlled, CL2 in history; specification-controlled incompatible substitution uses new PN; controlMethod review for unknown. |
| Import review | D-0198/0199: immutable JSON import receipts preserve differing observations, even deferred/denied; intrinsic differing values not overwritten. No separate discrepancy DB. D-0194/0195 resolution views subject to later supersession. |
| Structure exception | D-0207: latest import replaces structure of the same supplied revision, with history; this does not authorize intrinsic fact replacement. Do not apply a partial/older configuration indiscriminately; record source/order and scope. |
| Import integrity | D-0184–0186 and D-0200–0205: row accountability, guarded direct/staged pipeline, recovery, history/review accounted for, post-write check. Distinguish accounted-for review from semantic correctness. |
| Collaboration | D-0187, D-0196, D-0201/0203: per-owner shared operational data, SharePoint or Git modes, local recovery and identity; receipts are immutable files (D-0198). |
| Classification | D-0204/0206/0208: explicit Type/Subtype before keyword inference; product lines not mere root/sales position; Part/Assembly share Type folders; subtype as property. Top non-product assemblies at Assembly root. No 75-note cap or arbitrary subdivisions. D-0209: path not part of data contract. |
| Verification/workflow | D-0188–0190: common validation, progressive review gates, contextual Workbench, report-first and progressive model-guided test reuse; do not force all decomposition up front. |
| Documents | D-0183 superseded where relevant by D-0210: external link/cache/search/full view and standalone redline flow; preserve original. MOD-179/184 document identities and associations. |
| Pilot | Integrity before stability/functionality; disposable/private pilot; actual build pins and acceptance evidence, not claims based on source inspection. |

## Newer owner direction to carry into design review

These are owner workflow directions, not claims of existing schema support or fully approved implementation details. Reconcile through the normal decision process before changing semantics; no invented D-number.

- Build part history and classification first, using multiple representative BOMs before final placement. Keep original BOM evidence and additions/enrichment traceable; organize/enrich before import without duplicating authoritative facts or changing part data except verified errors. Every part master needs a human-readable description. Separate physical items, engineering definitions, documents and commercial/order information.
- Keep separate enterprise/numbering domains separate; candidate matches across domains are evidence, not identity merges, replacement authorization or equivalence. Review each unique BOM/configuration; do not infer duplicate from name or size.
- Maintain shallow high-level folder placement. No note-count cap. Only confident classification is applied; ambiguous evidence is reviewable. Preserve existing UID, links, and reviewed placement until an explicit migration.
- Selected components initially serve as specification; drawings retain detailed design authority. Establish a reusable abstract-part dictionary before broad import, in parallel abstract Products/Assemblies/Parts/Materials navigation; link to numbered definitions using valid SysML v2 specialization only when semantics warrant it. Folder grouping is not inheritance; reuse existing compatible definition, not duplicate properties. Candidate Product/Assembly/Component/Material design must be reconciled with current Object schema and existing classification fields, not silently implemented.
- Circuit is a design model element, not a manufacturing PN/BOM item. Manufacturer project archives are potential evidence subject to contents; capture available connections and component occurrence/reference designators, explicitly model inter-circuit interfaces for reuse, derive circuit BOM views rather than duplicating manufacturing structure. Detailed internal connection graph need not all be formal model relations.
- Strict SysML v2 relationship conversion: legacy relationships are evidence, not authority; validate endpoint semantics and syntax. Build an engineer-readable per-element-type relationship matrix/reference that mirrors the governed tool rules (not an independent authority); native parser and semantic qualification remain separate.
- Retain original test reports; progressively model cases, requirement verification, setup and before/after states; inventory and production outside initial scope.
- Vault selection immediately after author, retained across source imports and maintenance until explicitly changed; preserve current session boundaries and guards.

## Specific implementation gaps to audit (not owner-approved fixes)

1. Align bomMasterClassification legacy exact-category map with current taxonomy Type/Subtype (including recognized product lines and electrical magnetics). Distinguish independent classification dimensions from genuine contradiction.
2. Validate keyword inference against private reviewed data without shipping it; use synthetic fixtures in tool repo. Audit explicit category conflicts, partial sources, unknown type, duplicate source/configuration, alternate manufacturer pairs and continuation rows.
3. Define nonduplicative portable enrichment/pre-import staging contract and review semantics; preserve source provenance and note identities. Do not silently change schema or overwrite reviewed facts.
4. Reconcile abstract dictionary and relationship matrix against live schemas, actual SysML v2 syntax, test coverage and existing decisions. No whole legacy-model import by default.
5. Review stale explanatory documents (BOM_CLASSIFICATION_REVIEW, ENGINEERING_IMPORTS, BOM_OBSERVATION_REGISTER) against newest decisions, preserving historical evidence but prominently directing readers to current rules. Current decisions already supersede earlier sales-driven product classification and separate discrepancy-register proposal.
6. Verify existing source/build pins and actual UI/native/Windows/SharePoint acceptance before claiming production readiness.

This intake is not a full export of every chat. It is a map of retrieved owner direction and outstanding reconciliation work. No rule registry, runtime, generated file or version changed. For semantic changes, record D-nnnn, update RULESET and schemas where required, regenerate rules and artifacts, run tests, and follow merge policy.
