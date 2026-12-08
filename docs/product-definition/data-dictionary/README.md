# Master Data Dictionary — as-built inventory, pass 1

Source baseline: [31623cb499ab3174354e9d68f25ea09b5f8a280e](https://github.com/spencerskelly/MDSE_v2/tree/31623cb499ab3174354e9d68f25ea09b5f8a280e). This inventory is observed implementation, not approved target schema. No runtime changes.

- [CSV for review](inventory.csv)
- [Machine-readable inventory](inventory.json)
- [Initial ownership findings](FINDINGS.md)

| Domain | Count |
|---|---:|
| note | 63 |
| flow field | 261 |
| flow table column | 165 |
| database column | 95 |
| Total | 584 |

Extracted governed property definitions (including numbered patterns as patterns), shared reason fields once, all eleven flow definitions including read-only fields and table columns, and explicit declared Workbench/Testbench DB columns. IDs are namespaced by domain, flow and table; uniqueness checked. Existing owner is only populated where the property schema declares it; other storage descriptions reflect observed implementation and are not target authority. Common reason fields apply to all eleven flows; runtime-generated Files and evidence table, implicit DB meta table, indexes/constraints, nested record payloads, runtime query outputs, native SysML, importer transformations, authors, external sources and proposed registry require subsequent passes. CSV and JSON are equivalent projections of the same extraction, not independent authorities.

Next: record payload fields, relationships and source mappings; classify semantic equivalence, determine field owner, distinguish live references from historical snapshots; then review migration and binding contracts. Lifecycle nomenclature deferred to F10.

## Pass 2 — Record and semantic inventory

- [Record inventory CSV](record-inventory.csv) / [JSON](record-inventory.json): 384 field declarations across Flow, Testbench, model index, SysML recognizer, BOM and EA source interfaces. Includes inline nested members when recognized; two ReaderLike methods excluded as methods, not fields.
- [Import support CSV](import-support-inventory.csv) / [JSON](import-support-inventory.json): 27 sales and identity allocation interface members.
- [Semantic inventory CSV](semantic-inventory.csv) / [JSON](semantic-inventory.json): 616 catalog, class, relationship, source disposition, family mapping and sales header entries.

These are source occurrences, not distinct canonical fields. Combined inventory: 1611 entries. The SysML catalog describes supported vocabulary, not proof of parser conformance. Legacy YAML relationship entries and EA dispositions are historical source contracts, not blanket authorizations to write them. Nested aliases, dynamic records, importer execution output and additional query DTOs still need coverage; no claim of exhaustive source analysis.

Next: complete remaining runtime and importer record inventory; normalize concepts and identify ownership without altering governed schemas. Lifecycle review remains deferred.

## Pass 3 — execution inventory and initial semantic consolidation

[Execution inventory CSV](execution-inventory.csv) / [JSON](execution-inventory.json) adds 409 declarations from six importer/Workbench modules; one index signature retained in skipped metadata. Combined inventory: 2020 source occurrences. [Concept candidates CSV](concept-candidates.csv) / [JSON](concept-candidates.json) maps 72 source occurrences to 26 initial concepts. [Mapping coverage](mapping-coverage.csv) explicitly marks 1948 unmapped occurrences; no claim of comprehensive consolidation. Groups are candidate semantic families, not instructions to merge values. Remaining runtime structures and mapping review are open. Lifecycle nomenclature deferred to F10.

## Pass 4 — semantic expansion and inventory triage

85 candidate groups (59 new); 192 source occurrences mapped. All 2020 entries have a preliminary triage category; this is not semantic completion. 1828 remain without explicit concept mapping. No runtime, governed schema or lifecycle changes.

- business or implementation field review: 610
- candidate concept: 192
- read-only field review: 64
- computed table projection: 19
- database projection: 40
- draft storage: 12
- flow definition metadata: 57
- runtime projection / recognizer: 357
- source mapping / provenance: 471
- governed vocabulary: 143
- legacy relationship review: 55

Next: resolve business-field review first, then remaining projections and provenance; capture per-occurrence binding behavior before approving any migration. Lifecycle vocabulary deferred.

## Pass 5 — business field ownership candidates

168 candidate groups (83 new), 368 mapped source occurrences. All governed YAML properties now have candidate mappings, including the 24 discipline-specific approval fields (Jira retains current approval authority). Expanded Flow/Testbench step, equipment and evidence mappings, part and BOM proposals, change, firmware, issue and plan information. Single-field groups are explicit review candidates, not proof of consolidation.

- candidate concept: 368
- read-only field review: 54
- business or implementation field review: 455
- computed table projection: 13
- database projection: 35
- draft storage: 12
- flow definition metadata: 57
- runtime projection / recognizer: 357
- source mapping / provenance: 471
- governed vocabulary: 143
- legacy relationship review: 55

[Storage and editing policy candidates](STORAGE_AND_EDITING.md). No runtime or governing schema changes. Lifecycle defaults remain deferred.

## Pass 6 — editable Flow coverage and foundation gap register

298 candidate concepts (130 added); 537 source occurrences mapped. All 320 inventoried editable Flow fields/table columns have candidate mappings. 109 remaining occurrences were captured as explicit single-occurrence review candidates; this does not prove semantic equivalence or approved ownership. Shared concepts expanded where context supports them. [Foundation gaps](FOUNDATION_GAPS.md) records 12 incomplete record contracts and dependencies.

- candidate concept: 537
- read-only field review: 54
- computed table projection: 13
- business or implementation field review: 286
- database projection: 35
- draft storage: 12
- flow definition metadata: 57
- runtime projection / recognizer: 357
- source mapping / provenance: 471
- governed vocabulary: 143
- legacy relationship review: 55

Next: review per-occurrence behavior (especially proposals, snapshot/reference and authorization), map read-only views and database projections, reconcile single-occurrence candidates into target field definitions, and prepare pilot identity/access implementation. No executable or governed schema changes. Lifecycle deferred.

## Pass 7 — human-readable nomenclature and controlled values

Owner direction: standard names and values understandable by people and AI. [Nomenclature strategy](NOMENCLATURE.md) defines proposed field identity, naming, value types, null semantics, units, aliases, validation and migration principles. [Naming candidates](naming-candidates.csv) / [JSON](naming-candidates.json) covers 298 current concepts; [Value candidates](value-candidates.csv) / [JSON](value-candidates.json) inventories 448 raw option occurrences across 117 existing explicit option fields. Names and lexical codes are proposals, not approved mappings. 0 naming candidates flagged for collision review; no runtime change. Lifecycle terminology remains deferred. Next: semantic value-set definitions, resolve candidate naming/ownership collisions, per-occurrence binding behavior and read-only/database projections. Do not infer equality from identical labels.

## Pass 8 — semantic value sets

[Value sets](value-sets.json) / [CSV](value-sets.csv) defines 24 proposed scoped sets with 75 defined values, including native boolean assertions. [Bindings](value-bindings.json) / [CSV](value-bindings.csv) covers every 448 raw option occurrence; 71 source fields have candidate set assignments. semantic candidate: 187; blank — review required: 50; unresolved semantic review: 189; deferred lifecycle review: 22. Existing per-field allowed subsets must be retained until reviewed; a shared set is not authorization to widen options. Severity criteria, conditional approval semantics, lifecycle, unknowns, and unassigned sets remain open. No runtime or schema changes. No automatic blank conversion or migration. Next: complete remaining semantic value sets and review per-field subsets and constraints.

## Pass 9 — non-lifecycle vocabulary and reference catalogs

60 proposed value sets (36 new), 233 defined values; 113 source fields assigned. semantic candidate: 382; blank — review required: 50; deferred lifecycle review: 16. [Catalog strategy](CATALOGS.md) separates fixed sets, catalogs and dynamic references. [Field-specific allowed subsets](field-value-subsets.json) preserves existing nonblank option restrictions, including native booleans. Blanks and lifecycle remain unresolved; semantics are candidates, not approved migration. Next: review names and per-occurrence field contracts, create target dictionary pilot. No runtime/schema changes.

## Pass 10 — target dictionary Issue pilot

[Target Issue dictionary](target-issue-dictionary.json) / [CSV](target-issue-dictionary.csv) combines 29 proposed field contracts covering all 30 Issue-specific source occurrences, including identity, source bindings, field types, value sets, contextual access, validation and migration notes. [Review questions and acceptance candidates](ISSUE_PILOT_REVIEW.md). Draft only; review before finalization. Common driving reason, Flow envelope and generated evidence controls are outside this slice. No runtime or governance changes.

## Pass 11 — common record and Flow dictionary

[Common target dictionary](target-common-dictionary.json) / [CSV](target-common-dictionary.csv) adds 47 draft definitions mapping 72 inventoried source occurrences, including all 6 common driving reason fields and 21 FlowRecord/FlowSubmit/FlowEvent members. Combined Issue/common target definitions: 76. Shared identity inheritance requires review; no physical duplication. [Review register](COMMON_RECORD_REVIEW.md). Approvals, claims/AOE, FlowFile, generated evidence, Testbench envelope and organization remain separate. No runtime/governance changes. Next: organization and people.

## Pass 12 — people and organization

[Organization target dictionary](target-organization-dictionary.json) / [CSV](target-organization-dictionary.csv) adds 48 draft definitions in 10 record families. Combined target definitions: 124. [Organization review](ORGANIZATION_REVIEW.md) records source evidence, open decisions and acceptance candidates. Existing attribution is not authentication; organization and authority remain separate. Exact person-note writer and physical mappings require audit. No runtime/governance changes. Next: part and configuration.

## Pass 13 — parts and physical configuration

[Configuration target dictionary](target-configuration-dictionary.json) / [CSV](target-configuration-dictionary.csv) adds 75 draft definitions across 15 logical record families, with 122 inventoried source occurrences mapped. Combined target definitions: 199. [Configuration review](CONFIGURATION_REVIEW.md) preserves PN+CL1 naming, raw CL1/CL2 pins, optional model bindings, multiple applicable revisions, current PDM authority and explicit unresolved states. No runtime/schema/governance changes; lifecycle deferred. Next: engineering definition.

## Pass 14 — engineering definition

[Engineering target dictionary](target-engineering-dictionary.json) / [CSV](target-engineering-dictionary.csv) adds 71 draft definitions mapping 88 source occurrences, including all 33 Specify and New Part concept/requirement fields. Combined target definitions: 270. [Language coverage](engineering-language-coverage.json) accounts for 123 native catalog entries, 38 linked to draft accessors/proposals; remaining entries retain native governance. [Engineering review](ENGINEERING_REVIEW.md) documents authority, proposal and projection distinctions. No executable, schema or governance changes. Next: verification and evidence.

## Pass 15 continuation — verification and evidence

[Verification target dictionary](target-verification-dictionary.json) / [CSV](target-verification-dictionary.csv) adds 118 draft definitions mapping all 171 explicitly scoped source occurrences. Combined target definitions: 388. Source counts: Change/New Part verification 19; Test Plan 23; Test Report 26; Testbench database 48; Testbench record 55. [Verification review](VERIFICATION_REVIEW.md) documents report identity, exact configuration, procedure snapshots, value differences, evidence associations and 14 acceptance candidates. No runtime/schema/governance changes. Next: change and deviation.

## Pass 16 — change and deviation

[Change target dictionary](target-change-dictionary.json) / [CSV](target-change-dictionary.csv) adds 144 draft definitions mapping 142 source occurrences across 25 logical record families. Combined target definitions: 532. [Source coverage](change-source-coverage.json) accounts for 199 scoped occurrences with 64 explicitly assigned to other slices or review. [Review](CHANGE_REVIEW.md) defines work scope/AOE, deviation and option distinctions and 14 acceptance candidates. Existing Jira/PDM authority retained; no runtime/schema/governance changes. Next: approval and release, including remaining firmware/document/export contracts.

## Pass 17 — approval and release

[Release target dictionary](target-release-dictionary.json) / [CSV](target-release-dictionary.csv) adds 139 draft field definitions in 27 record families mapping 140 source occurrences. Combined target definitions: 671. [Source coverage](release-source-coverage.json) accounts for 142 scoped occurrences; 2 already handled in change slice. [Release review](RELEASE_REVIEW.md) documents approval authority, exact manifests, firmware/documents, readiness and exports. No runtime/schema/governance changes. Next: commercial information.

## Pass 18 — commercial information

[Commercial target dictionary](target-commercial-dictionary.json) / [CSV](target-commercial-dictionary.csv) adds 87 draft definitions in 11 record families mapping 25 existing source occurrences. Combined target definitions: 758. [Commercial review](COMMERCIAL_REVIEW.md) records exact current sales calculation basis, source/privacy constraints, supplier observation and pricing proposals, cost and inventory distinctions, and 14 review/acceptance topics. No provider integration, production data, runtime/schema/governance changes. Next: calculated information and consolidated audit.

## Pass 19 — calculated information

[Analysis target dictionary](target-analysis-dictionary.json) / [CSV](target-analysis-dictionary.csv) adds 100 draft definitions across 13 logical record families. Combined target definitions: 858. [View disposition](analysis-view-disposition.json) classifies 262 existing view inventory occurrences as runtime projections, pending adapter audit. [Review](ANALYSIS_REVIEW.md) documents current BOM/compare limitations and 14 review/acceptance topics. No runtime/schema/governance changes. Next: consolidated dictionary audit, not further domain expansion.

## Pass 20 — master assembly and lifecycle terminology proposal

[Master dictionary](master-dictionary.json) / [CSV](master-dictionary.csv) assembles 858 draft definitions from all ten domain dictionaries without changing their IDs or meanings. [Structural audit](master-dictionary-audit.json) identifies 1 multiply bound source keys and 43 category fields without a value-set reference; semantic review pending. [Topic, focus and lifecycle](TOPIC_FOCUS_LIFECYCLE.md) captures owner direction and candidate terminology, shared lifecycle vocabulary pool, scoped state sets and standards alignment research. No final values or governance changes. Next: semantic duplication audit.

## Pass 21 — semantic consolidation audit

[Semantic groups](semantic-consolidation.json) proposes 40 groups covering 219 distinct fields; [classification](semantic-field-classification.csv) assigns all 858 preliminary treatment categories. 639 fields have classification only. [Review](SEMANTIC_CONSOLIDATION_REVIEW.md) distinguishes inheritance, common types, projection, snapshot and distinct semantics. All IDs preserved; no final reduced count or migration approved. Next: naming/value/lifecycle audit.

## Pass 22 — naming, values and lifecycle

[Lifecycle/value proposals](lifecycle-value-proposals.json) supplies 33 candidate scoped sets and dispositions for all 43 previously unbound category fields. [Naming audit](target-naming-audit.json) checks all 858 names and proposes 6 targeted changes. [Review](LIFECYCLE_VALUE_REVIEW.md) includes public standards scope crosswalk, legacy defaults, independent lifecycle dimensions and missing-value policy. No existing definitions, values, runtime or governance changed. Next: authority and storage audit.

## Pass 23 — authority, storage and editing contract audit

[Authority/storage map](authority-storage-map.csv) assigns all 858 stable field IDs a preliminary authority family, source candidate, durable-storage candidate, edit contract and review flags, as a joinable overlay rather than a new field register. [Taxonomy and counts](authority-storage-taxonomy.json) explain provisional classifications. [Review](AUTHORITY_STORAGE_REVIEW.md) separates native SysML, governed notes, controlled PDM/Jira, durable operating records, observations, analysis projections and drafts; it also covers one-panel Workbench access, transaction safeguards, acceptance tests and unresolved decisions. Lexical mapping coverage is not owner approval, parser proof or actual database inspection. No runtime, governed schema, external authority, lifecycle values or migrations changed. Next: adapter and bound-edit contract audit.

## Pass 24 — actual implementation and persistence audit

[Source audit](ADAPTER_IMPLEMENTATION_AUDIT.md) and [gap register](adapter-gap-register.csv) document 17 candidate findings, source anchors, proposed priorities, foundation dependencies and acceptance tests. Four P0 risk candidates include stale drafts, BOM apply safeguards, rollback conflicts and database save acknowledgment. Source review only; runtime failure reproduction, approved fixes and service implementation remain open. Next: common service contracts.

## Pass 25 — common foundation service specifications

[Service specification](COMMON_SERVICE_SPECIFICATIONS.md) and [machine-readable service register](common-service-contracts.json) propose 10 logical services, 23 error codes, 25 acceptance candidates, and trace all 17 adapter findings. Contracts cover exact identity and original source version, field access, guarded transaction and recovery, acknowledged drafts/checkpoints, adapter capabilities, authority, events and query. No executable API, schema, migration, physical store, authentication provider or governance changes. Next: consolidated owner review.

## Pass 26 — consolidated owner review

[Owner review](OWNER_REVIEW.md) and [decision register](owner-review-register.json) group 142 existing source review items into 12 architecture decisions and six proposed acceptance gates. All dispositions remain pending; merging this documentation does not authorize implementation, migration or governed changes. Review before expansion.

## Pass 27 — implementation readiness

[Readiness plan](IMPLEMENTATION_READINESS.md) and [implementation backlog](implementation-backlog.json) define 37 proposed tasks under existing packages A–H with dependency and acceptance references. All blocked pending scoped owner approval; no runtime/schema changes or test execution.

## Pass 28 — candidate source reconciliation (2026-12-08)

Targeted audit at 7c10700b0633f75ea2817930ca435df967edbe17; earlier master dictionary remains a draft, not an as-built schema. Its 858 fields, 337 unbound fields and 43 category fields without value-set references are historical structural audit counts, not a new extraction. No change to stable field IDs, schema or approved rules.

| Field/contract | Current authority and implementation | Gap / action |
| --- | --- | --- |
| objectType | D-0180/BOM-074, properties.json, bomMasterClassification; master-level, currently seeded from BOM role | Missing direct source binding in draft dictionary. Map separately from legacy level; commercial evidence classification is a proposal, not implemented. |
| partCategory | D-0180/BOM-074, properties.json; controlled broad category, Review fallback | Missing direct binding; do not conflate with source bomCategory (MDSE-FIELD-0136). |
| controlMethod | D-0180/0181 and BOM-074/075, master-only specification/revision/review | Missing direct binding. Preserve historical CL1 pins and transition semantics. |
| level / bomRole | MOD-178, BOM-041/042, properties.json, bom_category.ts; MDSE-FIELD-0134/0135 | Legacy positional classification remains governing compatibility behavior; BOM role is source-scoped. Owner review needed before change. |
| Persistent observations | D-0191/BOM-079; [design](../../BOM_OBSERVATION_REGISTER.md) | user_databases.ts only generic review-observation records; import_package.ts rejects zero writes; importer export requires approved changes. Approved requirement not implemented. |

Next: reconcile target domain definitions and regenerate master projections via their existing generation process; preserve IDs, classify source bindings versus proposals, verify coverage. Do not claim a full dictionary audit or invent new authority.
