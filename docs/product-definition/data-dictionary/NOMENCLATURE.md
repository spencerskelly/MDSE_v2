# Information nomenclature and value definition strategy

Status: owner-directed naming objective (2026-11-28); specific conventions below are proposed and not yet governed schemas. Applies across vault notes, SysML-adjacent administrative records, Flow, Testbench, Workbench, future Information Explorer, import and database contracts. Existing identifiers and values remain readable; no silent migration.

## 1. Field identity

Use a stable dictionary field ID independent of display labels and physical storage. The proposed human-readable qualified name is lowerCamelCase segments separated by dots: record domain, optional context, descriptive property. Names use nouns for facts, explicit state/result/decision distinctions, is/has/can for true booleans only, Reference for references, At for timestamps, Date for calendar dates, Count for counts. Avoid generic id, type, status, source, owner and abbreviations without a domain. Use singular names for scalar properties, plural for collections. Do not embed units in names except a fixed unit required by contract (fileSizeBytes); quantities otherwise carry explicit units. Never rename a native SysML language keyword.

Canonical name, immutable field identity, storage key, display label and aliases are separate. Once an ID is approved it is not reused or silently renamed. Human-readable name can evolve via a versioned alias. Existing YAML/Flow/DB keys stay as legacy source mappings until explicit migration. Do not generate final names by abbreviation expansion alone; context must determine meaning.

## 2. Definition contract

Each field requires: stable field ID; canonical name; display label; concise definition (what it means, not how to render it); owning record; type; cardinality; requiredness by context; allowed values or value-set reference; units/dimension where applicable; null/unknown/not-applicable semantics; default and reason; validation; reference target; authority/storage; per-occurrence access mode; source aliases; provenance and version; examples and counterexamples. Descriptions must distinguish planned, actual, proposed, approved and derived values. Shared fields use one definition, context-specific labels only where needed.

## 3. Value types and controlled vocabulary

Use native booleans for binary assertions, numbers for quantities, dates YYYY-MM-DD, timestamps ISO 8601 with offset or UTC, typed record references for identity, and free text only for genuinely narrative information. Identifiers and part numbers are strings: never strip leading zeros or normalize external identifiers without an approved rule. For controlled categorical values use a scoped value set (e.g. testOutcome) with stable lower_snake_case codes, readable labels, definitions, aliases, applicability, ordering if meaningful, deprecation/replacement, and version. Do not use an unscoped global yes/no/status vocabulary; different domains may have different allowed values. Preserve imported raw tokens and provenance. Code and label are distinct.

Missing/unentered is null or absent as defined by the field; unknown means fact not established; not_applicable means the question does not apply; not_evaluated means evaluation has not occurred. These are distinct and only allowed where the value set defines them; do not convert blank to false, pass, active or released. Other requires explanation where appropriate. Do not map unknown legacy tokens automatically: flag them for review. Lifecycle nomenclature and defaults explicitly deferred to F10.

Quantities: decimal value plus unit reference, dimension and conversion policy. Currency values: amount, ISO 4217 currency, price basis/quantity, observation date and source. Dates: distinguish planned/actual and event dates. References: record GUID/UID plus record kind; path/display label are resolved presentation, optional historical snapshots. External IDs retain original representation. Measurements distinguish numeric observation from textual or categorical result.

## 4. Example value set (proposal, not migration)

| Value set | Code | Label | Definition |
|---|---|---|---|
| testOutcome | pass | Pass | Executed acceptance criteria satisfied for the applicable configuration |
| testOutcome | fail | Fail | One or more applicable acceptance criteria not satisfied |
| testOutcome | pass_with_deviations | Pass with deviations | Pass reported with documented deviations; not itself approval of those deviations |
| testOutcome | incomplete | Incomplete | Execution or evidence insufficient to report a completed result |

Execution state, approval decision and lifecycle are different value sets. Unknown and blank are not automatically incomplete. A result may be reported but not reviewed or approved.

## 5. AI and UI use

Expose dictionary definitions, type/constraints, valid codes and labels, aliases, context, authority and examples to AI and UI. UI renders labels and validates values; AI should resolve aliases and request clarification when meaning is ambiguous, never infer an unknown value or bypass authorization. Search may recognize synonyms while writes require canonical codes or an explicitly versioned legacy adapter. Use value-set definitions to generate help, forms, validation and tests. Never accept arbitrary model-generated identifiers as approved fields.

## 6. Acceptance and migration

Reject duplicate canonical names within their namespace; validate type, cardinality, allowed codes, reference resolution, unit compatibility and context-specific write authority. Round-trip every existing value with exact raw provenance; resolve collisions and unknowns before conversion; preserve immutable approvals and submitted snapshots. Migration must be versioned, dry-run reportable and reversible where feasible. No schema or runtime migration in this pass. Existing Jira/PDM authority unchanged.

The attached naming candidates and lexical value register are review aids, not final identifiers or semantic mappings. Generic owner/label-derived names and collisions require human review. A lexical code is not a definition. No automatic writes using either register until approved.
