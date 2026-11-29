# Vocabulary and reference catalog strategy

Proposed, not approved runtime schema. Distinguish fixed enumerations, managed catalogs and dynamic record references. The current value-set file contains seed values and semantic candidates, not complete catalogs or authorized release vocabulary.

| Kind | Authority | Examples | Change behavior |
|---|---|---|---|
| Fixed enumeration | Governed dictionary | Test outcome, approval decision, verification method | Versioned decision, validation and migration |
| Managed catalog | Governed catalog record | Material, finish, color, unit, business line, document type, network protocol, review discipline, markup tool, setup category | Add/version/deprecate entries without rebuilding UI; validate references and preserve snapshots |
| Dynamic record reference | Owning business/model record | Person, supplier, part revision, candidate, test case, configuration | Search existing records by stable identity, filter applicability and permissions |

Catalog entries require stable identity, code, label, definition, aliases, status, source, applicable context, effective/version information and replacement reference when deprecated. A material family is not a material specification; a unit label is not a conversion contract; business-line codes are not assumed to be expanded without owner confirmation. Setup categories are not actual setup records. Review disciplines are not authorization roles. No silent conversion of historical values or unknown tokens. Catalog IDs and entry codes are not a substitute for record GUIDs. Field-specific option subsets are retained explicitly in field-value-subsets.json, and legacy blanks remain unresolved. Dynamic choices (e.g. candidate selection plus special keep-current action) need separate action/reference fields rather than storing labels as identities.

Remaining owner reviews: lifecycle F10; business line scope; severity thresholds; approval with comments and authority; numeric unit conversion; exact material/finish specification; organization role mapping; catalog management and migration. Existing Jira/PDM authority unchanged. No runtime changes.
