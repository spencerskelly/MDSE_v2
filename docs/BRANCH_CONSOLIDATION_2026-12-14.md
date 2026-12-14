# Branch consolidation — 2026-12-14

Owner direction: consolidate development into main before Starter Package work. Source consolidation is not production deployment or qualification.

## Disposition
- PR #63: decision reconciliation merged.
- PR #64: engineering-intake-foundation is the forward candidate, including workspace and enhancement contracts; qualification checks must complete. The candidate preflight is not a complete enhancement writer.
- PR #60 / implementation/sharepoint-personal-identity: D-0203 and D-0196 replace the pilot release-locked profile activation with vault collaboration mode and registered personal identity. Retain historical branch, not its older runtime or setup workflow.
- importer-output-integrity and PR #61 / importer-output-integrity-pilot: current D-0200 pipeline and 0.20.89–0.20.91 ports are the forward implementation (see TOOLSET_UPDATE.md). Do not merge older journal, recovery archive or generated distributions over these. BOM-027 requires full Markdown findings; the compact JSONL implementation and its 100,000-row test are historical alternatives, not active requirements.

## Evidence checked
ZIP integrity, browser create retry and guarded retry test files have identical Git blob SHAs on main and the pilot. Personal identity source/test and browser smoke differences reflect the superseded profile activation path. The pilot's START_HERE.html and integrated candidate packaging remain reference material for the planned Starter Package, not current setup instructions. Pilot docs IMPORTER_OUTPUT_INTEGRITY_0.20.72.md and IMPORTER_RELIABILITY_0.20.74.md are retained on the historical branch; their physical platform, interruption and sync qualification requirements remain open. See [pilot PR](https://github.com/spencerskelly/MDSE_v2/pull/61) and [personal identity PR](https://github.com/spencerskelly/MDSE_v2/pull/60).

## Boundaries
No historical branch deletion or forced merge. Code-level comparison is selective, not exhaustive; retain refs until all unique applicable changes are accounted for. No change to BOM-027 or approved governance, no live vault updates. Independent SysML parser and physical Obsidian/SharePoint acceptance remain separate release gates.
