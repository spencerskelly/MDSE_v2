# BOM import normalization and controlled metadata — implementation contract

Status: Proposed for implementation
Date: 2026-12-01
Target: MDSE_v2 importer, core note serializer, Workbench metadata editor
Scope: All_BOMs, redline BOMs, BOM update scan; EA import behavior unchanged except shared schema separation.

## 1. Preserve lifecycle from BOM
- Read Parent State and Child State, plus recognized equivalent source columns, from the corresponding BOM observations, not from a global default.
- Map source vocabulary through a governed mapping (case/space insensitive); preserve raw values as provenance if unmapped. Never silently map unknown to Draft.
- Apply status to the relevant Part Master and/or CL1 note using an explicit status-resolution policy; source record can refer to a particular revision.
- Importing Production into a new note yields Production, not Draft.
- Existing lifecycle is never silently downgraded by subsequent import. Contradictions produce review findings with per-source evidence and dates; missing source state does not overwrite a known state.
- Separate product lifecycle `status` from data-quality/import `reviewStatus`. Unknown lifecycle remains unassigned/review rather than Draft.
- Do not use a global highest-state-wins rule: Obsolete, Superseded, Production, and Draft need effectivity-aware reconciliation.

## 2. Provenance is source-specific
- BOM-only notes omit `eaType: BOM`; `eaType` remains only for EA-derived classification when needed for traceability.
- BOM note body section title is `## Source: BOM`; `## Source: EA` is emitted only when real EA data is present.
- If the same note contains both sources, retain independent Source: BOM and Source: EA sections, each with truthful provenance.
- Keep `importSource`, `importedOn`, and `importHash` for importer evidence. No fabricated EA GUID.
- Source details must be additive and idempotent on reimport; avoid duplicate sections.

## 3. CL1 identity and CL2 history
- Part Master stays a separate note for a part number. Revision note identity/file name remains PN + CL1.
- `revision` YAML on a CL1 revision note is **CL1 only**, not the latest combined CL1+CL2 label. No CL2-only YAML `revision` field.
- Every observed CL2 gets a stable section under `## CL2 Revision History`, ordered by CL2. Example:
  `### CL2 02`
  `- Effective from: 2026-10-23`
  `- Effective to: Not specified`
  `- Notes:`
- Preserve source dates when available and label them with the exact semantics: effective-from/to, recorded-on, or imported-on. Never conflate import time and effectivity.
- Store human notes in an independent user-editable region of each CL2 section; importer re-runs preserve them verbatim.
- If no date exists, say Not specified; do not infer from CL2 order, filenames, import date, or source BOM timestamp.
- Alternate manufacturers and manufacturer PNs may be CL1-wide or CL2/effectivity-specific. Only assign a scope when supported by source evidence; do not promote a CL2-scoped alternate to all revisions.
- Native SysML v2 revision definition attributes must express CL1 only; historical observed full labels remain in source evidence or occurrence information, not an implicit current revision.
- Preserve full source label for source-specific line/usage references when needed.

## 4. Controlled metadata
- Publish a registry declaring for each field: key, display label, scope (master/revision/usage/source), data type (enum/text/date/number/link/list), allowed values/aliases, unknown-value behavior, editor, and lifecycle.
- Dropdown/select for controlled enum fields (not necessarily limited to status): status, reviewStatus, type, subtype, makeBuy and other governed classifications. Preserve text input for description, manufacturer, manufacturer part number, notes and identifiers.
- Obsidian Properties may display values with native UI limitations; Workbench can provide explicit dropdowns and validation. Registry must be shared by importer, validator and editor, rather than hardcoded independently.
- Use human-readable canonical values, case-consistent, and allow a `Review` disposition when a workflow needs an answer but evidence is missing. Review is not a product lifecycle state unless expressly defined as such.
- Unknown incoming values generate a review finding preserving the raw value; no arbitrary new enum created by import.

## 5. Acceptance tests
1. Fresh BOM Production source yields Production master/CL1 state and no Draft contamination.
2. Missing/unknown source state does not falsely claim Draft/Production; review finding retains raw evidence.
3. Re-import of identical BOM produces no write and preserves previously edited note sections.
4. Conflicting older Draft and newer Production source evidence does not silently downgrade Production.
5. CL1 D / CL2 01,02 generates one D revision note with `revision: D` and two CL2 body sections, no per-CL2 note.
6. Missing effectivity dates stay unspecified; import date is recorded only as importedOn.
7. CL2-specific alternate remains scoped to CL2; undated alternate is not assigned invented effectivity.
8. BOM-only note has no eaType and no Source: EA; EA-only note retains genuine Source: EA. Mixed-source note shows both independently.
9. Workbench enum dropdowns constrain allowed canonical values and preserve text fields.
10. Import/update scan/merge/serializer/validator round-trip existing legacy combined revision and Source: EA without destroying user content. Emit migration preview and changes, do not silently rewrite vault.
11. Part Master + CL1 notes remain distinct; native SysML v2 blocks still pass parser gate.
12. Conflicting applicability for the same CL2 creates a finding instead of silently choosing an arbitrary source.

## Source observations at drafting
- `tools/importer/src/notes.ts` currently hardcodes `status: Draft` and `## Source: EA`.
- `tools/importer/src/bom.ts` currently passes `eaType: BOM`, uses combined latest CL1+CL2 for YAML `revision`, and writes single-line CL2 observations.
- BOM parser already reads Parent State / Child State in the flat layout; additional layout/field propagation must be verified.
- Existing rules and code around `Source: EA`, `eaType`, revision, BOM stamps, and update scan must be reconciled before release.

Implementation must change importer + update scan + merger + validator + Workbench together, with fixture and parser gate evidence. This document is a specification, **not** a claim that importer code has been changed or tested.
