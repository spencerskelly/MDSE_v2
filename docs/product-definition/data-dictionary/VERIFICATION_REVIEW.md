# Verification and evidence — owner review draft

Retain Campaign → Plan → Leg → Tests + Activities; native verification case remains engineering authority, controlled procedure defines execution instructions and criteria, test report records actual results and tested configuration. Existing Test Report Flow and Testbench run are not assumed identical; explicit reconciliation and stable associations required. Proposed shared report is not implemented.

## Review topics

- VER-D01: Campaign, plan, leg and activities; exact physical record representation and optional grouping.
- VER-D02: Native case and procedure revision identity; step snapshots preserve executed criteria.
- VER-D03: Planned configuration vs actual tested configuration; no latest revision fallback.
- VER-D04: Shared report identity vs Flow GUID; reconcile legacy conflicts and retain both original records.
- VER-D05: Existing report and step value subsets differ; Pass with deviations, Not run, N/A and incomplete are distinct. Review before expanding any interface.
- VER-D06: Raw measurement vs validated numeric observation and dimensioned units; stocking-unit catalog inadequate.
- VER-D07: Instrument identity and calibration evidence; due date alone is not proof.
- VER-D08: Artifact bytes vs evidence association, step references, capture vs addition timestamp, resized vs original image.
- VER-D09: Submission, review, test outcome, requirement verification and release authorization distinct.
- VER-D10: Exact applicable result per requirement/configuration not inferred from overall report pass.
- VER-D11: Run checkbox in Change/New Part is selection intent, not report reference. Legacy issue Flow ID is not Issue UID.
- VER-D12: Derived database projections, local drafts and shared checkpoints; retention and recovery.
- VER-D13: CSV analysis provenance, original bytes and storage/large-file policy.
- VER-D14: Audit exact Testbench enum types and runtime adapters; no assumed authentication.

## Acceptance candidates

1. Plan case selection does not generate a fabricated execution result.
2. Two report interfaces resolve the same report identity and reject stale edits.
3. Legacy Flow/run conflicts retained and flagged; no automatic merge on display ID.
4. Report links exact executed configuration and procedure revision or indicates unresolved.
5. Raw serial/hardware/firmware strings survive migration.
6. Pass with deviations and N/A do not silently map to pass or not run.
7. Numeric measurement retains unit and raw value; unknowns remain explicit.
8. Instrument calibration applicability determined at execution date using evidence.
9. One artifact can support multiple steps/issues without duplicating identical bytes; altered bytes get separate hash.
10. Report submission/reopen preserves event history; no automatic issue closure or release.
11. Derived indexes rebuild without deleting drafts or evidence.
12. Requirement coverage uses applicable evidence, not latest result alone.
13. Read-only interfaces do not acquire edit authority through shared access.
14. A missing or unresolved case/requirement link remains visible.

Scope: explicit inventoried Test Plan, Test Report, Change/New Part verification fields, RunRecord/RunStep/RunEquipment/RunAttachment/RunEvent and Testbench database columns. Campaign/leg/procedure/measurement and artifact contracts are proposed additions. Common generated evidence controls, CSV summary internals, equipment master details, test activity subtype and per-requirement verdict contract require further work. No runtime/schema/governance changes. Lifecycle deferred.
