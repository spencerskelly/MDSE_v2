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
