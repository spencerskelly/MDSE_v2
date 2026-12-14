# Base vault taxonomy revision — Concepts, Structures and Designs

2026-12-13 · Owner strategy answers recorded. The original D-0211 workspace foundation remains the implementation baseline; this candidate revises the engineering folder profile and proposes a semantic distinction requiring review before activation. No production changes.

## Owner decisions

- Concepts: abstract Objects only; preserve reusable definition identity and meaningful multi-level specialization.
- Structures replaces BOM/Parts. Controlled product, module, assembly, component, firmware and material masters/revisions have one home. Do not duplicate notes per BOM or application.
- Modules distinguished from assemblies by function, grouping and configuration. A module can gather elements spread across different physical assemblies so requirements apply coherently.
- Packaging and shipping materials are Shipped_Part; a sold spare is not a second class merely because it ships separately. Dedicated Material category for raw materials and consumables.
- Firmware belongs under Modules; other software under Digital. Unclassified new elements use the appropriate Review folder; already classified notes remain in place when review is needed.
- Add Validation only to engineering top-level folders. Context belongs in Use Cases / Where; scenario may reference Who, What, When and Why. No separate context or documents root.
- Manuals belong in marking/documentation; source documents that support an engineering definition should be linked from the defining note instead of creating a document note per file wherever possible.
- Owner initially selected logical circuits in Structures without PN, then explicitly raised moving circuits and modules to Designs to prevent BOM confusion. The following split is a recommendation, not a settled owner decision.

## Proposed structural versus design architecture split

Structures contains physical or independently configuration-controlled elements (including digital deliverables). A PN is a controlled business identifier, not required for every model element; absence does not justify making a logical grouping into a physical usage. Product and assembly definitions may be draft until controlled evidence arrives.

Designs / Architecture contains logical modules, circuits and system architecture, including groupings which cross BOM ownership. A module that is itself an independently controlled physical assembly or configuration item lives in Structures; its design view refers to that item, not a second master. A logical circuit without a distinct manufactured assembly belongs in Designs / Architecture / Circuits; retain Circuit_ASM under Structures only for independently controlled physical circuit assemblies. A released PCBA is a structure; its schematic circuits are design definitions.

Model design membership against specific usages/occurrences in an applicable system configuration where needed, not merely a global PN or vague folder containment. Preserve the original BOM composition and quantities; a design reference must not count as an additional manufactured occurrence. Membership can be many-to-many; support reverse queries. A reused part master has a single UID, with multiple usage paths and potentially different module memberships per context. Model the architecture with governed native SysML v2 constructs, not invented YAML relationships or generic links. Exact native relationship/usage mapping requires the existing relationship matrix, independent parser and semantic validation before implementation; do not assume that all design membership is allocation or composition.

Example (synthetic): housing, gasket and filter reside under different physical assemblies but are referenced by one enclosure design module. The module owns or relates to the applicable environmental requirements, design interfaces and verification; physical composition remains unchanged. An internal block diagram view should show contextual parts/ports/connections, not derive interface connections from BOM co-occurrence. Traverse component master -> contextual physical occurrence -> physical owner/product, or occurrence -> logical circuit/module -> system architecture -> product. From a requirement, traverse affected modules and referenced occurrences to verification evidence. User-visible views must distinguish physical, logical and interface edges and show revision/configuration scope.

## Document policy

External document roots and D-0210 link/hash/cache remain. A datasheet, drawing, schematic, source archive file or test report normally links directly from the part/design/requirement/test note via a canonical external file reference, recording revision, applicability, original source and hash. Do not duplicate the part definition or create a document model element just because a file exists. Create a separate governed Document element only when independent identity/lifecycle, multiple independently traced relationships, a controlled document PN or requirement-level traceability requires it; do not discard existing controlled document notes or BOM document line evidence. Route standalone marking/documentation definitions to Designs / Marking_Documentation. For existing D-0210 / MOD-181 / PLM-002 document intake behavior, reconcile direct link versus independent note explicitly before activation. No automatic note deletion. Source and licensing authority remain external.

## Folder profile and routing

Companion candidate: governance/schemas/workspace-layout.0.2.candidate.json. Numbering follows the owner's proposed hierarchy. Symmetric product categories are added under Concepts; 049/179 are Materials. Shipped_Part naming is retained but restricted to packaging/shipping. Electrical third-level folders numbered consistently. Proposed cross-disciplinary Marking_Documentation moves from Mechanical (524/525) to 58 with its own children; Software is 59. Architecture is 57 with modules, circuits and system architecture. Validation subfolders are suggested from campaign/plan/leg/verification/activity/results workflow, not yet final. Existing ECO, 99_System and _ops are operational roots, not engineering model domains. Workspace sibling folders remain unchanged. No legacy BOM/Parts folder in the new engineering profile.

Folder path is a presentation/routing result, not identity or semantic type. Maintain versioned mapping from prior BOM type/subtype and abstract UID to target folder; approved classification outranks keywords; ambiguity held. Preserve existing UIDs, IDs, SysML qualified symbols, note links, external references, receipts and source archives through a separately approved migration plan. Do not rename or move existing notes automatically. Handle legacy BOM/Drawings and BOM/Documents via reviewed direct-link vs independent document disposition.

## Import and validation implications

- Both independent enrichment and BOM import use same canonical internal identity resolver, revised placement map and guarded merge. Native BOM updates physical configuration only, not design membership or classification by heuristic. A BOM-only imported part can gain a design grouping later without moving identity.
- Enhancement contract must support logical Object definitions without PN via governed UID or explicit proposed local identity, reviewed scope and approved relationships. Do not use fake PNs to satisfy a PN-specific schema. Separate engineering model intake from PN fact rows where necessary. Existing v0.1 preflight currently requires PN; a new schema/version and validation are needed.
- No design group created merely from shared description, PN similarity or folder path. Trace exact source and engineering rationale. Never infer connectivity from BOM.
- Validate folder completeness, object-only Concepts, no duplicate master, design-only memberships excluded from BOM totals, scoped reverse traversal, reusable configuration, independent document reference, both import orders and idempotency. Native syntax, model semantics, real BOM pilot and Windows/SharePoint qualification remain required.

## Open design choices

Recommended but awaiting explicit approval: physical/configuration module vs logical module/circuit split; Marking_Documentation cross-disciplinary folder placement; Software design folder and Validation subfolders. Keep owner's original compliance/durability/serviceability placement under Useability for this candidate; revisit only with owner. The profile does not replace deployed base vault, importer routing, governance rules or any previous private data. Reconcile D-0211, D-0208, BOM-062, document rules and versioned schemas in one tested release change.
