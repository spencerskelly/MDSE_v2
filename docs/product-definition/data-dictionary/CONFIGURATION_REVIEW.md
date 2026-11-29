# Part and configuration — draft review

Preserve established part-number + CL1 note naming and base part-number YAML. The logical PartMaster and exact PartRevision identities do not require one note per logical record. Existing note revision label may represent latest CL2 under CL1; exact historical CL2 resolution requires audit. No automatic latest-revision selection, no implied lifecycle, no one-to-one model/part requirement. Existing PDM authority unchanged.

## Review items

- CFG-D01: Part master identity namespace and issuance authority; use existing part number and UID mappings, do not reallocate.
- CFG-D02: CL1 note identity versus exact CL1/CL2 historical revision identity; retain existing storage until migration approved.
- CFG-D03: BOM occurrence identity independent of line number, child revision and path; resolve duplicates and repeated usages.
- CFG-D04: Exact revision pin versus explicit approved selection rule; unresolved if neither exists.
- CFG-D05: Quantity/unit, zero quantities, optional/reference usages and unknowns; no silent default for demand calculations.
- CFG-D06: Manufacturer/MPN paired associations distinct from internal alternate parts, suppliers and qualification.
- CFG-D07: Optional many-to-many model bindings; general and revision-specific applicability distinct; native SysML semantics retained.
- CFG-D08: Drawing/document revision distinct from part revision and native artifact version.
- CFG-D09: Configuration baseline, options, effectivity and applicability; multiple active revisions allowed; lifecycle F10 deferred.
- CFG-D10: Part master/revision property ownership, source classification/provenance and proposal versus released baseline.
- CFG-D11: Raw source fields (SSC, previous child, effectivity, grouped alternates) require exact source interpretation and migration review.

## Acceptance candidates

1. Part number with leading zeros survives import and export unchanged.
2. Revision note name follows PN+CL1 while base PN remains separately queryable.
3. Exact CL1/CL2 historical pin resolves or is explicitly unresolved; no fallback to latest.
4. Two products can reference different revisions of same part concurrently.
5. Multiple occurrences of same child preserve distinct identity, quantity, unit and designators.
6. Unknown or zero quantity is not silently treated as one; unit conversion requires approved rule.
7. Manufacturer/MPN pair stays associated; supplier offer and alternate qualification do not imply authorization.
8. Model element may bind to part master or specific revision, or remain unbound; no artificial reciprocal note creation.
9. Part revision proposal cannot modify released baseline before controlled authorization.
10. Test configuration and change impact can reference exact baseline, including firmware and document evidence.
11. Imported unresolved source labels, dates and associations remain traceable.
12. Multiple applicable revisions visible by configuration without asserting a single global latest active revision.

Scope: logical target definitions, not physical schemas or exhaustive BOM runtime inventory. Lifecycle nomenclature, source authority transfer, release manifests, supplier observations, document master contracts, configuration rules and actual identity migration remain open. No executable/governance changes.
