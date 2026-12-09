# Integrated MDSE pilot — feature freeze

The candidate build workflow is scoped to the approved alignment review branch. It runs source type checking and builds all three distributables, then checks deterministic output and JavaScript syntax. Only a successful build is eligible for the integrated pilot artifact and review-branch artifact synchronization. The separately published diagnostics are not installable releases. No main-branch merge or live-vault migration is authorized.

## Pilot package
The integrated artifact contains the Base Vault template with locked Bootstrap, Workbench, Testbench and vendored plugins, the offline Workbench and Importer pages, workflow documentation, and a SHA-256 manifest tied to the source commit. The Base Vault is not a user's initialized working vault. For an existing vault use the approved checkout and offline deployment procedure; do not copy the template over existing data. The artifact is not production-approved or desktop-qualified.

## First engineering pilot
Use an isolated disposable copy of a representative vault with separate Git remote/branch, never the production working tree. Save existing local drafts/runs and stop writers. Establish enrolled workspace identity and private-path ignore rules. Install using the controlled deployment instructions, then explicitly activate. Start Obsidian and inspect Bootstrap/Workspace versions and holds.

Execute one coherent engineering task rather than repeated infrastructure tests: search by part number, investigate BOM and where-used, open and resume a local draft, create a governed change, review related work, review a small BOM import preview, execute and resume a Testbench run, assemble the handoff manifest, and review Git scope. Use synthetic or authorized pilot data only. Record any failure, exact version, platform, reproduction steps and evidence; do not bypass a hold or publish to main. Verify persistence after closing and reopening. Record initial load/search/graph responsiveness against representative data. Require explicit approval for further distribution. Windows durability, independent parser acceptance, and external approval authority remain separate release gates.

Build finding: initial run 48045370363 generated Workbench, Testbench and Importer outputs but blocked publication on three DOM typing diagnostics in import_review.ts. Corrected the details/button element types without changing approval logic. Re-run the focused integrated build gate; no production approval implied.

## Verified integrated build and pilot execution

Build run [48045741010](https://github.com/spencerskelly/MDSE_v2/actions/runs/48045741010) passed compilation, bundle verification, assembly and artifact publication. Source 9e2fa766faa2f30ecac1923620c382246fc4c952; synchronized artifacts cd794fc616f952b0641f8eeeaef383074c00c0d9. Package contains 217 inventoried files. Desktop and production qualification are pending. Use the [step-by-step desktop pilot runbook](ENGINEERING_PILOT_RUNBOOK.md) and [private evidence template](../testing/acceptance/PILOT_RECORD_TEMPLATE.md). Documentation only; no build/version change.

## PILOT-001 — candidate 0.20.63 withdrawn from installation

The first user pilot showed source code displayed in the Importer and a selected BOM remaining unrecognized. Root cause: a raw closing script tag in the JSON-embedded Testbench phone-capture page. Candidate 0.20.64 fixes HTML-safe JSON serialization without modifying plugin bytes and introduces actual Chrome startup and BOM recognition as an artifact publication gate. Do not reuse the 0.20.63 Importer. Await a successful 0.20.64 artifact; desktop qualification remains pending. No change to live engineering data or main.

## PILOT-007 — persistent cross-import discrepancies

Owner requires deferred/denied BOM observations to be available across imports for later engineering review, without changing authoritative values. See D-0191 / BOM-079 and [design](BOM_OBSERVATION_REGISTER.md). Carry into corrective candidate alongside manufacturer/root/document reconciliation, source-heading and count improvements. Preserve existing source evidence during ongoing pilot; no feature implementation in this documentation increment.


## User testing stabilization checkpoint

The next bounded package is 0.20.65, not the experimental 0.20.66 Core delta or the withdrawn 0.20.63 archive. Use [User testing — start here](USER_TESTING_START_HERE.md) for the current scope and the read-only user-testing package workflow for a new source-pinned package. No acceptance or production qualification is implied by this checkpoint. The earlier pilot runbook is historical; do not reuse its artifact pin.


## Verified evaluation package — 0.20.65

**Bounded user evaluation only.** [Build 48226024614](https://github.com/spencerskelly/MDSE_v2/actions/runs/48226024614) completed successfully, including clean generated-file comparison, full Linux npm test, actual offline Importer browser smoke, assembly and native binary exclusion. Source `f2f7f04955737a5d30c71e76e68510afffcc3c08`. [Artifact 16247223184](https://github.com/spencerskelly/MDSE_v2/actions/runs/48226024614/artifacts/16247223184), 6,572,549 bytes, expires 2027-01-08 04:10 UTC; SHA-256 `6022a2fa1372752b8d9010fddf7b4551ca08855ccd20a68523aa782f336b15b7`. Independently downloaded and verified archive digest, exact inventory (219 manifest-listed files plus manifest), every declared size/hash, source identity, versions, and no .node files. Toolset/Importer 0.20.65, Workbench 0.17.53, Testbench 0.2.26, Bootstrap 0.1.5. Manifest desktopQualified=false and productionApproved=false. Read the included docs/USER_TESTING_START_HERE.md and private pilot record template. The archive is a template and offline tools, not an update to apply over an existing vault.

This exact archive remains the test baseline even when later documentation commits advance the development branch. Windows full native application regression is still failing; managed writes must remain held on an unqualified host. No production authorization, native provider activation, acceptance gate closure, or main merge. First testing wave: startup, search, BOM/where-used, classification review, drawing preview, repeated import proposal and export, local draft/test run where allowed, and restart/end-state checks on disposable authorized data. Record functional holds rather than bypassing them. Prioritize actual P0/P1 findings and Windows safe write integration over enhancement work.


## Standalone functional stabilization

The frozen 0.20.65 distribution already distinguishes ordinary standalone vaults from managed/Git-backed vaults. Existing standalone text transactions provide readback-only evidence, not native durability. Local DB checkpoints are private recovery images, not shared engineering writes. Never remove Git/enrollment/hold records to access standalone behavior. Use a genuinely new isolated Base Vault and synthetic data for first writable UI exercises.

Added a separate read-only CI workflow for real-filesystem standalone tests on Windows/macOS/Linux, using the actual Workbench/Testbench draft schemas, local DB checkpoint implementation and Core transaction/coordination gates. It tests saved/reopened draft identity and values, independent checkpoint readback, stale-writer refusal, unchanged model notes, guarded standalone text edit and no Git-backed downgrade. The filesystem adapter is test-only; no real Obsidian UI or power-loss claim. Pending CI. Existing evaluation archive unchanged, no new application version, and managed writes remain held. If the standalone tests pass, execute the corresponding UT-08/09/12 UI checks on Windows before expanding scope. Native production integration remains a separate blocker.


## 0.20.67 corrective candidate package

[Build 48228403625](https://github.com/spencerskelly/MDSE_v2/actions/runs/48228403625) passed full repository regression, deterministic generated checks and browser smoke; source 2cc99fe188ab4a982b211f1705c198945b30d68e, generated files synchronized at 86fc5bb0e6a5c9b5ad011142822b2e291f305643. [Artifact 16249381002](https://github.com/spencerskelly/MDSE_v2/actions/runs/48228403625/artifacts/16249381002), 6,574,910 bytes, SHA-256 9e7bf77d1fd5f4c4ffa845f68d55f4d583c09f988380d6d9b664782cf676daca; independently verified exact inventory and all 219 file hashes/sizes, no native addon. Manifest desktopQualified=false and productionApproved=false. Use for comparison on disposable data; 0.20.65 remains prior reference. Bot-generated follow-on PR workflows require approval (action_required); not full production acceptance. 0.20.68 source is a distinct corrective candidate, not qualified. No live vault change.


## 0.20.69 redline pilot correction

Adds real PDF/PNG/JPEG working copy creation in the Redline flow on an exact revision. See DOCUMENT_DISCOVERY_AND_LINKING.md. Standalone only; source retained and initial binary evidence plus separate revision-note transaction; interrupted association requires review. No in-app annotation or physical stamp, no managed writes. Do not distribute until new package verified. All 26 acceptance gates still open.


## Pilot upgrade continuity gate

[0.20.69 build 48341089274](https://github.com/spencerskelly/MDSE_v2/actions/runs/48341089274) completed full repository tests, generated consistency and browser smoke, artifact 16303162509 (published SHA-256 dc62139d503fd62fbe4a40dfeb35c1d563a5a98047fe27d9fa5bd3a3203150ec); synchronized source at 2f0c461feb6c5d6ab1b85ede6116e16477a62d56. Earlier PR checks failed because Workbench/Importer committed artifacts were stale before sync; this is not desktop qualification. See [continuity contract](PILOT_UPGRADE_CONTINUITY.md). Added pinned upgrade gate using prior .65/.67/.69 actual source and real-file synthetic populated vault. First run pending; no live vault modified. No production or native Windows write authorization.


## First import session — 2026-12-09

Start with verified 0.20.69 artifact 16303162509; archive SHA-256 and all 219 inventoried files independently verified. First upgrade run 48342556476 passed from .65 and .67 to .69; same-version .69 redline fixture rejected invalid synthetic author code before copy. Fixed the test author to a valid registered 13-character lowercase code and rerun; no application change. For the immediate session select an intentionally standalone authorized staging vault or generate a separate ZIP, run BOM + available sales first, review classification and source coverage, retain source/decision/observation exports privately, then scan drawings. Never remove managed markers or bypass holds. Keep original package and complete private snapshots. Managed Windows writes and actual desktop acceptance remain pending.


## Owner-designated team testing baseline — 2026-12-09

**MDSE 0.20.69 is the initial team test version on main.** Owner explicitly authorized the merge for engineering evaluation. PR #59 merged at acbb67e0b4e700c614a2f6ba65157ed09a832813; its tree was verified identical to tested source 6925e9c7918d9ba2956c37b3eb7d6860c32fa8bc. All 505 commits retained. Workbench 0.17.54, Testbench 0.2.26, Bootstrap 0.1.5. This is not a production-qualified release.

Use [integrated build 48343555127, artifact 16305475112](https://github.com/spencerskelly/MDSE_v2/actions/runs/48343555127/artifacts/16305475112), SHA-256 e177087e60a1a415affaeb2955ce6d1d639d39426b1efe54d8ae78772bca2e23. Full Linux regression, exact generated output, browser smoke, four-workflow integration, scale and version checks passed; all three upgrade-continuity cases passed, including 0.20.69 edited redline continuity. macOS regression passed. Full native Windows regression still fails 19 directory durability tests (EPERM); managed writes remain held. Actual Obsidian desktop acceptance, durable discrepancy register, team consolidation and production qualification remain open. No live vault or deployment modified by the merge.

Retain working vaults, full private snapshots and original source/decision evidence; update tools through the reviewed process, never overlay a fresh Base Vault. Future candidates must pass regression and pinned populated-vault upgrade continuity before adoption. The existing synchronization workflow is scoped to the historical alignment branch; deliberately configure and review the next candidate branch before relying on that workflow for future changes. Main is the shared test baseline, not an authorization for automatic updates or production publication. This record is a documentation-only follow-up; the test artifact and executable payload remain unchanged.
