# Legacy reconciliation — complete file disposition (2026-12-14)

Pinned baseline: `260af74c518c76c18adf17286a00938f36599b5b` (toolset 0.20.101). Common ancestor: `c1f4de8bcedc9f216d53d4efb1610de3152cbd96`.

| Code | Historical branch | Tip | Changes |
|---|---|---|---:|
| S | implementation/sharepoint-personal-identity | a6c533db6fd02a227fb8a3976314a62f9715b7fd | 31 files / 6 commits |
| Z | importer-output-integrity | 3f23a883beb6f07e452168f1c855a1a9d5f883e4 | 5 files / 6 commits |
| P | importer-output-integrity-pilot | 87adc0267b3332bcb62967823e2a19830d09a27f | 42 files / 34 commits |

All branch changes were enumerated by three-way diff against their common ancestor and main. Full raw audit: [GitHub Actions artifact](https://github.com/spencerskelly/MDSE_v2/actions/runs/49244536802/artifacts/16730178574). The workflow's initial full npm test stopped at missing pytest, after Node tests and generated checks passed. Corrected validation must install the pinned Python requirements and Chromium. The archive has all source diffs; generated files and lockfiles were compared by SHA and source/version disposition, not transplanted.

## File-by-file disposition

| File | Branches | Decision |
|---|---|---|
| `.github/workflows/importer-output-integrity-pilot.yml` | P | Supersede: historical branch-specific build; normal CI and current version/build policy replace it. |
| `.github/workflows/sync-alignment-candidate.yml` | S, P | Supersede: branch-specific trigger, guard and 0.20.71 comment; do not reactivate historical pilot CI. |
| `CHANGELOG.md` | S, P | Retain current monotonic history; historical entries are preserved in merge ancestry; add the new candidate entry via bump. |
| `docs/IMPORTER_OUTPUT_INTEGRITY_0.20.72.md` | P | Archive verbatim under docs/history/2026-12-09; current D-0200 port governs. |
| `docs/IMPORTER_RELIABILITY_0.20.74.md` | P | Archive verbatim; preserve physical acceptance and recovery boundaries. |
| `docs/SHAREPOINT_PERSONAL_SETUP.md` | S, P | Keep current D-0196/D-0203 setup, not old release-locked activation. |
| `docs/START_HERE.html` | S, P | Archive verbatim as a historical design reference, not current user setup. |
| `docs/USER_TESTING_START_HERE.md` | S, P | Adapt legacy user-testing note to current collaboration mode, per-PC identities, registration and qualification. |
| `package-lock.json` | S, P | Keep current dependency lock, do not regress to the old version. |
| `package.json` | S, P | Keep current scripts and increment candidate through existing version policy. |
| `scripts/prepare-integrated-candidate.mjs` | S, P | Current package includes SharePoint guide; do not include obsolete START_HERE as active instructions. |
| `scripts/sharepoint-setup.mjs` | S, P | Supersede obsolete release-locked CLI registration/activation with current Bootstrap/Importer UI. |
| `scripts/smoke-importer-browser.mjs` | S, P | Current UI smoke covers registration-only and held identity; extend with strict scan and separate post-write reconciliation regression. |
| `tools/base-vault/src/base_vault.ts` | S, P | Personal identity reader injection already ported; preserve later builder enhancements. |
| `tools/bootstrap/manifest.json` | S, P | Keep newer version and manifest; validate paired distribution; no rollback. |
| `tools/bootstrap/src/main.js` | S, P | Registered personal author and user management already ported; omit release-locked profile activation; retain modern guards. |
| `tools/core/src/mdse_core.js` | Z, P | Identical Git blob: complete ZIP implementation already on main. |
| `tools/core/src/personal_identity.ts` | S, P | Retain current explicit collaboration mode, registration and local adapter; omit superseded separate activation/backup/lock. |
| `tools/core/test/personal_identity.test.mjs` | S, P | Retain current tests including Git/unknown-mode checks; obsolete profile activation tests superseded. |
| `tools/core/test/zip_integrity.test.mjs` | Z, P | Identical Git blob: ZIP path, CRC and large archive regressions already on main. |
| `tools/importer/build.mjs` | S, P | Current bundle includes identity and later enhancement preflight; regenerate instead of replacing build. |
| `tools/importer/dist/mdse_importer.html` | S, P | Generated artifact: retain newer source and rebuild paired output; never transplant old distribution. |
| `tools/importer/src/bom.ts` | Z, P | Keep full Markdown findings and row-accounting per BOM-027; reject replacement with compact JSONL ledger; preserve old alternative in history. |
| `tools/importer/src/importer.template.html` | S, Z, P | Current ZIP verification, fail-before-write, collision checks, retry/readback, source fingerprints, per-operation progress and recovery flow retained. Port strict UTF-8 and separate post-write check outcome; stage/paused checks must not write reports; restore missing in-memory receipt-note accounting statement. |
| `tools/importer/src/workspace_guard.ts` | P | Keep D-0200 journal and retry budget; port strict Markdown decoder without changing valid BOM text semantics. |
| `tools/importer/test/bom.test.ts` | P | Retain governed Markdown tests for all findings and skipped rows (BOM-027, D-0059), not legacy JSONL expectations. |
| `tools/importer/test/bom_evidence.test.ts` | Z, P | Adapt useful 100,000-row regression to existing Markdown output in legacy_reconciliation.test.ts; historical JSONL variant preserved in ancestry. |
| `tools/importer/test/browser_create_retry.test.ts` | P | Identical Git blob: empty placeholder, no handle, changed identity and retry checks already ported. |
| `tools/importer/test/browser_guarded_retry.test.ts` | P | Identical Git blob: fresh-byte, external edit, committed-close and bounded retry checks already ported. |
| `tools/importer/version.json` | S, P | Keep current descending history; bump candidate with existing script. |
| `tools/testbench/build.mjs` | S, P | Retain current bundle with personal identity and later modules. |
| `tools/testbench/dist/plugin/main.js` | S, P | Generated artifact: retain newer source and rebuild paired output; never transplant old distribution. |
| `tools/testbench/dist/plugin/manifest.json` | S, P | Generated artifact: retain newer source and rebuild paired output; never transplant old distribution. |
| `tools/testbench/manifest.json` | S, P | Keep newer version and manifest; validate paired distribution; no rollback. |
| `tools/testbench/src/plugin.ts` | S, P | All legacy additions already present in current source; retain newer local state and shared features. |
| `tools/workbench/build.mjs` | S, P | Retain current bundle with personal identity and later modules. |
| `tools/workbench/dist/mdse_workbench.html` | S, P | Generated artifact: retain newer source and rebuild paired output; never transplant old distribution. |
| `tools/workbench/dist/plugin/main.js` | S, P | Generated artifact: retain newer source and rebuild paired output; never transplant old distribution. |
| `tools/workbench/dist/plugin/manifest.json` | S, P | Generated artifact: retain newer source and rebuild paired output; never transplant old distribution. |
| `tools/workbench/manifest.json` | S, P | Keep newer version and manifest; validate paired distribution; no rollback. |
| `tools/workbench/src/plugin.ts` | S, P | Personal settings, local drafts/checkpoints/database and Users UI already ported; retain newer validation and workbench behavior. |
| `tools/workbench/src/workspace_panel.ts` | S, P | Identical Git blob: Users navigation already present. |

## Reconciliation method

After the selected changes are rebuilt and tested, retain the exact legacy tips as merge parents of the reviewed integration tree. This is an explicit history-preserving resolution of all remaining old changes, not an assertion that the old implementations are still active. Verify all three original tips are ancestors, normal CI passes and no current files regress before retiring their branch refs. No destructive history rewrite. The separate Windows native managed-write directory durability failure remains fail-closed and unqualified; no change to the guard or tests is authorized by this reconciliation. Physical SharePoint, real Obsidian and private BOM acceptance remain separate from synthetic automation.

## Completion (2026-12-14)

The one-time Actions job (run 49246251283) stopped in the importer browser smoke test, which also failed on the pinned baseline: the seeded review item had no `kind`, so under D-0207 nothing was applicable and Apply stayed disabled. The fixture now seeds `kind:'add'`. `npm test` and the browser smoke then passed in a Claude cloud session, and the consolidation was done there. Not run: real Obsidian, Windows, SharePoint or private BOM acceptance.
