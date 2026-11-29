# Naming, values and lifecycle — draft audit

All 858 existing qualified names pass lexical lowerCamelCase segment check. Six targeted naming changes proposed, no IDs changed. All 43 category fields without value-set reference now have a candidate scoped set or explicit native/governance/deferred disposition. Existing 60 sets remain unchanged; these proposals are not migrations. Review test step N/A versus blank/not run: Testbench StepResult is empty, Pass, Fail, N/A; existing testStepOutcome lacks N/A. Add not_applicable only after preserving existing field subsets; empty is not automatically not_run. Current Flow section state is open/submitted/stale; completion timestamps may be historical, not current completion. Existing lifecycle defaults CHG Released and NEW In design remain unchanged pending owner review. No assumed release.

Standards reference crosswalk (public scope/abstract level only, checked 2026-11-29):
- ISO 10007:2017 https://www.iso.org/standard/10007 and https://committee.iso.org/sites/tc176/home/projects/published/iso-10007-2017.html — configuration identification, change control, status accounting and audit. Map to identity, exact baselines, change and release records.
- ISO/IEC/IEEE 15288:2023 https://www.iso.org/standard/81702.html — system lifecycle process framework; map to engineering/verification/operation/retirement topics.
- ISO/IEC/IEEE 12207:2026 https://www.iso.org/standard/90219.html — software lifecycle processes; map to firmware development, configuration and evidence.
- OMG SysML 2.0 https://www.omg.org/spec/SysML/2.0/ and KerML 1.0 https://www.omg.org/news/releases/pr2025/07-21-25.htm — formal modeling semantics; preserve native language authority.
- ISO 9001 documented-information/change-control clause crosswalk still pending licensed/current text review.

No claim of compliance or that standards prescribe MDSE labels. Lifecycle dimensions, exact transitions, authorities, missing-value policies and aliases require owner approval. Topic/focus/AOE remain interaction concepts; optional game-inspired aliases never bypass controlled semantics.

Acceptance candidates: stable ID across rename; scoped value validation; legacy raw value retained; unknown distinct from false/zero/N/A; no automatic released/active; revision E release preserves D applicability; current/stale derived correctly; alignment action may coexist with confirmed impact; native grammar not duplicated; no migration until approved.

