# MDSE toolchain handover

**Current review branch — 2026-12-08:** Read [development checkpoint](DEVELOPMENT_CHECKPOINT_2026-12-08.md) and [current capabilities](product-definition/CURRENT_CAPABILITIES.md) first. The November handover below is historical orientation, not the as-built status of the 0.20.65 candidate. For managed/Git vaults use [offline deployment](TOOLSET_DEPLOYMENT.md), not the older browser Step 4 procedure.

**Orientation — 2026-11-26 (toolset 0.13.x).** This describes the as-built toolset on `MDSE_v2/main` and distinguishes source implementation, distributable output and live-vault runtime acceptance. Everything below is merged source with automated tests; none of it has passed real-Obsidian or real-data acceptance yet. Original decisions and milestones remain in governance.

## Start here

The active [product definition and foundation plan](product-definition/README.md) now reside in this repository. MDSE_v2_live is paused; do not maintain a second active definition there.

1. Read [the canonical toolset build/update and acceptance instructions](TOOLSET_UPDATE.md) **before rebuilding, replacing a plugin, or updating an existing vault**.
2. Read [governance/README.md](../governance/README.md), then the relevant active decisions, [RULESET.md](../governance/RULESET.md), [OPEN_DECISIONS.md](../governance/OPEN_DECISIONS.md) and [ARCHITECTURE.md](../governance/ARCHITECTURE.md). Approval/status takes precedence over historical handover language.
3. Inspect the exact source branch and SHA. Do not assume the source, committed `dist/` artifacts, installed plugin and historical `MDSE_v2_live` snapshot are synchronized.
4. Validate independently: unit tests, committed build consistency, parser/synthetic checks, real-vault index integrity, Obsidian runtime interaction and approval/release.

## Current handoff gate — 2026-12-08

**For engineering and AI collaborators:** use [draft PR #59](https://github.com/spencerskelly/MDSE_v2/pull/59) as the development review surface, not as a production release. At the inspected source pin `83dd24b1f2f74accab2875605e70eda1862db438`, main was the earlier 0.20.0 baseline; candidate source was 0.20.65. Do not mix files from those branches or from the paused MDSE_v2_live repository.

### Read in this order

| Need | Authoritative starting point |
| --- | --- |
| Project orientation and contribution rules | [README](../README.md), [AGENTS](../AGENTS.md), [CONTRIBUTING](../CONTRIBUTING.md) |
| Product intent and workflows | [Active product definition](product-definition/README.md) |
| Model and policy contracts | [Governance](../governance/README.md), [decisions](../governance/DECISIONS.md), [rules](../governance/RULESET.md), [schemas](../governance/schemas/) |
| Candidate implementation and unresolved decisions | [Development checkpoint](DEVELOPMENT_CHECKPOINT_2026-12-08.md), [open decisions](../governance/OPEN_DECISIONS.md) |
| Build, installation and verification | [Toolset update](TOOLSET_UPDATE.md), [deployment](TOOLSET_DEPLOYMENT.md), [acceptance register](../testing/acceptance/register.json) |

### Stabilization queue (evidence at the inspected pin, not current test results)

| ID | Observed finding / evidence | Required exit |
| --- | --- | --- |
| H-01 | [Native Windows](https://github.com/spencerskelly/MDSE_v2/actions/runs/48125965657/job/147688912571) and [macOS](https://github.com/spencerskelly/MDSE_v2/actions/runs/48125965657/job/147688913147) stop at stale IM-02 route anchor after vault-first event binding. | Match actual handler, retain all gap and pending acceptance records, rerun native jobs. |
| H-02 | [Workbench tests](https://github.com/spencerskelly/MDSE_v2/actions/runs/48125965730/job/147689356162): 307 passed, 2 failed. Old draft test expects timestamp-only restore and automatic discard, conflicting with exact baseline and retained-review policy; navigation test expects edit-only guard while flow is now guarded too. | Test matching baseline, conflict/legacy retention, edit/flow protection; rerun unit and integration jobs. |
| H-03 | [Browser oracles](https://github.com/spencerskelly/MDSE_v2/actions/runs/48125965730/job/147689356283): 14 failed, 47 passed. Importer vault-first/maintenance/second-BOM, Testbench checkpoint, Workbench flow menu and recovery UI paths need investigation. | Exercise the current visible UI and verify actual writes, no-write failures, retained evidence and recovery. Do not skip assertions or use longer timeouts as a substitute for diagnosis. |
| H-04 | Independent parser skipped; 26 acceptance gates remain pending. | Pin source and generated artifact; gather parser, private desktop/source reconciliation, native durability, privacy and authority evidence using existing acceptance register. |
| H-05 | D-0191/BOM-079 persistent BOM discrepancy register is approved but unimplemented. | Implement and test retention for pending/denied and zero-write imports without changing authoritative data. |
| H-06 | Classification concern: inspected candidate still maps final BOM role directly to product, even without confirmed commercial evidence; existing note paths stay fixed. | Review proposal below, decide governing change, then implement and test separately; do not silently move existing records. |

### Stabilization evidence update — 2026-12-08

At source pin `fd6bf185ea8266889a4d9a329479b252c64ac75d` (0.20.65, test/document increments only):

- H-01: native macOS progressed beyond the corrected route anchor and missing-enrollment test; its next observed failure was the Bootstrap plugin-lock expectation omitting Testbench. This increment corrects the expectation and adds a tampered-Testbench refusal case. Native verification remains open.
- H-02: [Workbench build/tests](https://github.com/spencerskelly/MDSE_v2/actions/runs/48142581760/job/147748146529) and [four-workflow integration](https://github.com/spencerskelly/MDSE_v2/actions/runs/48142581777/job/147747962781) passed. Earlier 309/309 Workbench tests were observed at `dc3b208abf3d9a062b2e03d7228d39aab84e2096`. Do not extrapolate prior success to an untested new pin.
- H-03: browser oracles were updated for the explicit vault context, maintenance selection, busy lock, flow navigation and checkpoint review. [Browser job](https://github.com/spencerskelly/MDSE_v2/actions/runs/48142581760/job/147748146808) was still running when inspected. No pass claimed. Preserve full data-integrity assertions; investigate any remaining runtime failure.
- All six synthetic inventory benchmark jobs passed at `fd6bf185`; rules/core/importer build, TypeScript, version policy and repository data check also passed. These are synthetic/automated results, not pilot qualification.
- H-04: independent parser job is intentionally skipped for ordinary PR runs. Use the existing CI workflow's manual `parser` input on the exact candidate branch; preserve the parser provenance and results. All 26 acceptance gates remain pending.
- H-05 and H-06 are unchanged. Do not promote, merge or distribute as production merely because some jobs pass.

Before the next corrective push, inspect the latest browser job's completed results where available. Rapid successive commits can cancel the previous run and leave no complete regression evidence.


### Completed regression evidence — 2026-12-08

At exact pin 7c10700b0633f75ea2817930ca435df967edbe17, 13 of 16 check runs passed, two failed and the independent parser was skipped. [Browser CI](https://github.com/spencerskelly/MDSE_v2/actions/runs/48143359918/job/147750860994): 55 passed, 6 failed, all six Importer BOM selection/repeated-import paths (previously 47 passed, 14 failed). Tests using set_input_files bypass the inert UI and can dispatch a change while asynchronous vault scan, toolset inventory or previous import still owns the operation lock. This increment adds explicit idle waits at source-selection call sites and checks the retained UID across consecutive imports. Hypothesis, not a confirmed runtime fix; rerun before claiming resolution. No production code changed.

[Native macOS](https://github.com/spencerskelly/MDSE_v2/actions/runs/48143359991/job/147750669105) passed. [Native Windows](https://github.com/spencerskelly/MDSE_v2/actions/runs/48143359991/job/147750669469) failed: final core suite 167 passed / 19 failed, including directory durability EPERM refusals, not merely five terminal recovery cases. Earlier in that job, importer 178/178, Workbench 309/309, Bootstrap 15/15 and experimental native-journal 8/8, filesystem transaction 11/11, staged replacement 8/8 and integrity-filesystem 15/15 passed. The controlled-recovery test explicitly recorded refusal rather than qualification. Native Windows managed writes remain blocked. See [Windows investigation](WINDOWS_DURABILITY_REVIEW.md). AC-001/002 and other acceptance gates remain pending. No skip, error suppression, or production fallback is authorized.

### Regression completion and remaining Windows blocker

At exact pin 51364dfa3d4cdc109437af239d49bec78bba3487, 14/16 checks passed, one failed (Windows native) and one was skipped (independent SysML parser). Browser regression completed 61 passed plus four subtests in 66.17 seconds. All six remaining source-selection timeout cases cleared; this verifies the current synthetic UI suite, not a real-vault pilot. Windows core regression still had 19 failures, including eight isolated Git-stage and eleven transaction-evidence tests. This increment adds an isolated Win32 capability probe to the native CI workflow; it must not be used as a production adapter or interpreted as durability qualification. See [Windows review](WINDOWS_DURABILITY_REVIEW.md). H-03 synthetic regression passed at the prior pin; H-01 Windows and H-04 qualification remain open; all 26 acceptance gates remain pending.

### Native probe evidence — 2026-12-08

At head 0bab6e7c56b6d1ae557ce47cc6d014e4d31c752f the Win32 synthetic test succeeded in directory flush using write-capable handles (16/16), file flush with write-capable handles (8/8), exclusive-create refusal, locked/no-replace refusal and write-through replacement readback. Read-only directory flushes failed (0/8, access denied). Runner had administrative token, so no standard-user or power-loss claim. Windows native job still failed 19 core tests. [Windows durability review](WINDOWS_DURABILITY_REVIEW.md) records exact job evidence, preferred adapter investigation and the new restricted-token experiment. Preserve current runtime refusal; no architecture change or qualification implied.

### Restricted token and adapter boundaries

At 93bf17197de57398b946e9c9ba1b9828c2683e38, restricted token with Administrators disabled successfully opened and flushed two directory handles and one file handle (all open/flush error pairs 0/0). Full standard-user workflow and power-loss tests remain pending. Native Windows remains failed; all other prior passing checks passed. [Windows provider proposal](WINDOWS_DURABILITY_PROVIDER.md) and [targeted route overlay](../testing/acceptance/windows-durability-routes.json) identify the shared boundary, four direct bypasses and lease durability gap. No runtime changes or authority inferred. Use the existing acceptance register, not the proposal, to decide qualification.

### Native directory provider prototype

A bounded C# provider and PowerShell test now exercise native handle identity, root binding, exact paths, actual directory substitution, reparse rejection, missing-provider refusal and native directory flush. See [provider contract](WINDOWS_DURABILITY_PROVIDER.md). Added to Windows CI; new code has not yet been compiled or run on Windows at this increment. This is not a production adapter, and no write permissions, release status or acceptance gates changed.

### Native provider verified; transaction interruption experiment

At exact source head ad1dc269aff90133f2e4012f07294b450080955c, [Windows CI job 147794705701](https://github.com/spencerskelly/MDSE_v2/actions/runs/48155811295/job/147794705701) compiled and ran the native prototype. All 14 cases passed (including 10 refusals), source SHA-256 23ffb256ddf724d6e6a00ecabefca4006f961070770faf580a25fa583058ef4f. Windows Server 2025 10.0.26100.0, Node 22.23.5, PowerShell 7.6.10, administrative token. Overall 14/16 checks passed; independent SysML parser skipped and native Windows production-path job failed. No qualification inferred.

Six new process-termination boundaries are wired into Windows CI. Fresh post-exit inspection asserts source/intent/stage/receipt state; no actual recovery or power-loss guarantee. New code remains untested on Windows at this increment. See [provider contract](WINDOWS_DURABILITY_PROVIDER.md). All production gates remain held.

### Process termination results and Core evidence integration

At exact source head 51c9610346089f88772fad49bac2a81f5b840bfc, [Windows CI job 147801859755](https://github.com/spencerskelly/MDSE_v2/actions/runs/48157805463/job/147801859755) passed all six process-termination cases: untouched before intent, held-before after intent/stage, held-after after replacement/target flush, receipt and intended content observed after receipt flush. Provider source SHA-256 27dc75128a7c0ac967428219e2a93c16a8950f835e59f0773b6b5a520b54f474. Windows Server 2025 NTFS, Node 22.23.5, PowerShell 7.6.10, administrative token. Overall 14/16 checks passed; 19 core failures remain and parser skipped.

New native-provisioned Core-format evidence inspection tests check 13 cases using the existing read-only recovery inspector. Pending CI; no recovery writes or production integration. All acceptance gates remain pending. See [provider contract](WINDOWS_DURABILITY_PROVIDER.md).

### Core recovery observer correction and packaging investigation

At review head 60970e00b8bc7113aa16f7772535709ea772d69c, [Windows job 147806429166](https://github.com/spencerskelly/MDSE_v2/actions/runs/48159091614/job/147806429166) stopped in the new Core recovery observer at line 54 (missing expected rejection); the job did not reach the final production core suite. The first observer branch grouped missing/corrupt prepared intent and corrupt receipt together. Source inspection shows review() parses prepared intent, but inspectOne() catches malformed receipt and retains a review state; reviewWithEligibility() catches refused terminal preview and returns held with authorizesWrite=false. Corrected the corrupt-receipt test to require diagnostic inspection, nonnull receipt hash, exact after target, held eligibility, no disposition, explicit terminal refusal and uncleared write gate. Missing/corrupt intent still require rejection. Added scenario and completed-case names to failure diagnostics. No production logic or safety assertion was relaxed. New pin not yet executed. Overall previous head 14/16 check runs passed, one failed, one skipped.

[Windows provider packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md) records the preferred Node-API addon experiment, trusted artifact requirements and compatibility verification boundaries. No production provider, no version bump, no acceptance or merge approval.

### Native-to-Core evidence verified; addon build spike

At exact review head 212429e9403a613eceea99804aae31ae03988985, [Windows CI job 147812610378](https://github.com/spencerskelly/MDSE_v2/actions/runs/48160845899/job/147812610378) passed all 13 Core evidence cases, including corrupt-receipt diagnostic inspection while held. Provider source SHA-256 fadeec4d45fbe1f80af441506dac7ad5adc7648fd78b149db8104811e38510bc; observer 30e9ae0e0239adaab9ebd080a88aecd2557a8f2c00173611ec4905f496ea6ee2. Prior 14 provider and six termination cases reran before this matrix; 33 synthetic cases passed. The job reached the existing native Core suite and still failed 19 tests. 14/16 checks passed and parser skipped. No production qualification.

Added separate Windows CI job for a minimal synthetic Node-API addon build/load experiment. It accepts no vault paths and ships no binary. See [packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md). New code not yet verified; no production integration or acceptance changes.

### Addon build environment blocker

At exact review head 5d4e6296d4ef7a170b6e8428e9568b7d8c45d76e, [addon CI job 147895213637](https://github.com/spencerskelly/MDSE_v2/actions/runs/48184314801/job/147895213637) failed during Visual Studio discovery, before C++ compilation. Node v22.23.5, npm-bundled node-gyp 11.5.0, Python 3.15.2. Node headers and x64 import library downloaded; runner had VS 18 Enterprise (Visual Studio 2026) and node-gyp reported unknown version. No native binary was built or loaded. Fourteen of 17 checks passed; two failed (existing native Windows and addon spike), independent parser skipped.

The isolated addon job now requests Windows 2022 / VS 2022 with exact Node 22.23.5 and explicit C++ toolchain discovery. Existing native Windows 2025 regression remains separate and unchanged. New configuration has not yet run. See [packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md). No runtime change or release approval.

### Node addon build/load verified; Electron experiment

At exact head 45c4b6f636fa931bf6177f4316e9b7437d0fade9, [Node addon CI job 147899168758](https://github.com/spencerskelly/MDSE_v2/actions/runs/48185454528/job/147899168758) passed. VS 17.14.37906.3, node-gyp 11.5.0, Node 22.23.5 (runtime Node-API 10, addon minimum 8), Windows Server 2022 x64. Binary SHA-256 bd2af4db56b883389ef513b9aa49db6d9671f49ff92cf128dd96a927b8f07a02, source addon.cc EDDBB092F731FAE4AE762334BB6514C3D840BDCDC22AABF1530D56D27CE80CA6, binding.gyp DB5CC2C63CDBFB32DF308E677CAC20073CBA3F2D2E5318BF1256B921F26A75A5. All eight verification groups passed, including five successful probes (3.8223, 3.0265, 3.3822, 2.7341, 2.6112 ms); load 28.6763 ms. Timings are a single CI fixture run, not a production performance guarantee.

Added a separate dependent Windows 2025 job to verify the same-run Node-tested binary in pinned Electron main runtime. The unsigned test artifact expires after one day; never distribute it as a toolset update. New test pending; actual Obsidian compatibility, full native provider implementation and production integration remain open. See [packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md).

### Same native binary loaded in Node and Electron

At exact review head 6ecb19128806b8b982bcd4c0f2722735ae05ecf9, [Node CI job 147901202547](https://github.com/spencerskelly/MDSE_v2/actions/runs/48186035930/job/147901202547) and [Electron CI job 147902500217](https://github.com/spencerskelly/MDSE_v2/actions/runs/48186035930/job/147902500217) passed all eight verification groups. Both loaded binary SHA-256 f685aa38f4753f93979a999a745ac2c843b26803eb8c6038223bbf0488930116, Node 22.23.5 on Server 2022 (modules ABI 127) and Electron 45.6.0 main process / Node 24.23.0 on Server 2025 (modules ABI 150); both runtime N-API 10. Electron archive digest db3d574a51ccedc5b113002b364a9f5d89def2764dc42f9c3bbcf4fb49759ce9. Node load 26.3358 ms, probes 3.4003/3.1167/2.7818/2.5389/2.4935 ms; Electron load 1.6259 ms, probes 3.7837/3.4331/3.2372/3.2865/3.5278 ms. Exact binary transfer and loading succeeded; no Obsidian plugin or production claim. All 18 checks completed, 16 success, existing Windows native failure, independent parser skipped.

Ported the bounded directory binding and 14 identity cases into the C++ addon; both hosts now require the new matrix. New code pending CI. No actual Obsidian compatibility or production integration yet. See [packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md).

### Native C++ identity verification and combined interruption test

At exact review head 120443eafa78e2071d8eddd9db940c1910527b6e, [Node CI job 147903599513](https://github.com/spencerskelly/MDSE_v2/actions/runs/48186721980/job/147903599513) and [Electron CI job 147904412336](https://github.com/spencerskelly/MDSE_v2/actions/runs/48186721980/job/147904412336) passed nine verification groups, including all fourteen C++ identity cases in each host. Both loaded SHA-256 3fa9835806019dacfb4a0d822b6b4419c1340e92dad3d5e900c4ef73b2275732. The [native Windows production-path job](https://github.com/spencerskelly/MDSE_v2/actions/runs/48186721980/job/147903599412) still failed 19 core tests. One benchmark check showed inconsistent in_progress/success metadata when inspected; no new all-check completion claim.

Added six native-worker termination cases with actual Core-format journal records and read-only Core recovery inspection in a single experiment. No actual production writer, no vault input or recovery authority. New tests pending CI; existing Electron identity matrix remains. See [packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md).

### Combined interruption verified; signed load-gate experiment

At exact review head 10be4a339f696d3c007be3f574ca6d3ebd3cf6d8, [Node CI job 147910333243](https://github.com/spencerskelly/MDSE_v2/actions/runs/48188649183/job/147910333243) passed all six native worker termination/Core recovery cases and nine load/identity groups. [Electron CI job 147911258425](https://github.com/spencerskelly/MDSE_v2/actions/runs/48188649183/job/147911258425) passed all nine load/identity groups. Both used binary SHA-256 1d0506f2ebfbc15f91cd5d36bb0196ac107adb5ccfc149fbb0358901956c2a60. Overall 16/18 checks passed; existing Windows production-path job failed and independent parser skipped.

Added an isolated Ed25519 signed manifest/load gate with independent synthetic policy and refusal tests. No production signing key, installed binary, production loader or write authorization. See [packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md) for next integration boundary and qualification gaps. New test pending CI.

### Signed synthetic load verified; Core evidence writer experiment

At exact review head f6e77215e3c06cd01349e15fdc161cfc6db12943, [Node CI job 147915376727](https://github.com/spencerskelly/MDSE_v2/actions/runs/48190103191/job/147915376727) passed all sixteen signed synthetic loader cases, binary SHA-256 da878fb8851fb60f6b74667469ae87e28fc6d56101ca3e248167d07f0b30ecb4. The same job also completed earlier native and combined interruption tests. At inspection, dependent Electron and native Windows regression were still running; 15 checks succeeded, one skipped, two in progress. No production trust or release qualification.

Added seven cases exercising the actual Core journal writer through a native-backed fixture-only filesystem port. Includes explicit registration and genuine replacement refusal; no production source changes or deployment. Pending CI. See [packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md).

### Actual Core writer verified; explicit provider candidate

At exact review head f018a3bf90f8af3319b16d54b4cc42829f4171dd, [Node CI job 147917575425](https://github.com/spencerskelly/MDSE_v2/actions/runs/48190742752/job/147917575425) passed seven native-backed actual Core evidence writer cases with 20 successful directory flushes. Binary SHA-256 a00cd7fbffff9f16468a5da3857f17683c634c98a61f1721e9990670490b2434. Tests verified unavailable provider refusal, exclusive intent, authority refusal, terminal evidence, actual directory replacement refusal and restored-identity receipt. Subsequent check snapshot: 16 passed, one skipped, native Windows regression in progress. No production qualification.

Added an isolated source candidate for explicit directory provider dependency injection in Core and a CI runner that verifies the actual writer, type check and regenerated paired artifacts in a detached worktree. No committed shipped source/artifact change or production loading authority. See [packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md). New tests pending.

### Explicit Core interface and paired build verified

At exact review head 30cf97df34fba76b69541d57e16aebaa5f862083, [Node CI job 147919365890](https://github.com/spencerskelly/MDSE_v2/actions/runs/48191260514/job/147919365890) passed all eight explicit Core provider cases with 20 actual native flushes, SHA-256 3d215e8f15d2e04f97ce8fbed0b180e25fe9a81f3dbd380188f76fd13a196f6c. Disposable Core candidate passed TypeScript and Workbench, Testbench, Importer build and generated checks. Six files changed in that unversioned build. Full source head checks: 16 passed, existing Windows regression failed, independent parser skipped. No distributed code was changed or qualified.

Prepared versioned candidate 0.20.66 (Workbench 0.17.54, Testbench 0.2.27) in disposable CI, with exact Git blob delta export for synchronized source and generated artifact commit. No CI push permission, no distributed changes yet, no native production authorization. Next verify new export and reconstruct exact blobs before landing. See [packaging evaluation](WINDOWS_PROVIDER_PACKAGING.md).

### Pending classification proposal — not a governing decision

Distinguish observed BOM position from object type. Product requires positive commercial system/kit evidence, not root status or spare sales; Assembly requires a controlled physical BOM unless Product; Part is an individual item; incomplete/conflicting evidence goes to Review. Use existing part-master and revision identity, existing vault evidence, optional source classification, a Workbench-managed product view and retained review decisions. Keep approved classifications until explicit change. Separate document/administrative links from physical composition. Resolve overlapping level/objectType and category fields through governance before implementation. Relocation must preserve UID, revision pins, links and recoverability, and require reviewed changes. No mass moves or source BOM edits before representative private-data audit.

### What may be handed to others

Share the pinned source, governance, synthetic fixtures, test commands and known gaps for review and development. For a pilot use isolated disposable or private staging data only after exact artifact checks and the applicable pilot gates. Never add company BOMs, names, identifiers or private evidence to this public repository. A review handoff is not a qualified engineering rollout. Maintain a single authoritative definition; mark proposals separately and link to decisions rather than copying rules.

## Repositories and authority

| Repository | Responsibility |
|---|---|
| `spencerskelly/MDSE_v2` | Tool code, product definition, workflows, build distributions, controlled Base Vault payload, governance and tests |
| `spencerskelly/MDSE_v2_live` | Paused historical definition and integration snapshot; no active development until owner resumes it |
| `Test_Vault_` and `MDSE_Workbench` | Historical/archived reference only |

SysML v2 text is authoritative for native model semantics. Markdown and YAML provide context/provenance; generated Canvas views are not semantic authorities. Do not import real engineering data into the public tools repository (DAT-002).

## Actual implementation areas

| Area | Current source implementation | Open acceptance |
|---|---|---|
| Shared core | Markdown/YAML and engineering model support | Reconcile known legacy merge paths and current rules before assuming all edits share one contract |
| Importer | Offline HTML; QEAX and BOM intake; merge/update flows; controlled vault-update Step 4 | Real-source/approval acceptance, parser and release synchronization |
| Base Vault | Vault scaffold, governed templates, pinned vendor plugin payloads, Workbench/Bootstrap payload | Controlled release hash/lock and cross-platform first-open acceptance |
| Bootstrap | Obsidian lock check, governed settings and plugin activation support | First-open real-Obsidian and release lock acceptance |
| Workbench | Viewer, trace tables, Canvas, editing, review and exports; Document / Define / Structure / Verify work areas; **Flow** drop-down with eleven PLM flows (D-0169), their guides (D-0171) and a local flow database (`.mdse/workbench.db`, D-0170) | Obsidian new-tab/focus selection, flows, save, editing and pop-out regression acceptance |
| Testbench | Separate desktop plugin (D-0170): Plan and Run, evidence by phone (QR), capture inbox or file, run reports in `Test Reports/`, local index `.mdse/testbench.db` | Real Obsidian, phone capture on the company network, base vault and plugin lock |
| Core | Note format, identity, SysML block; SQLite layer (`mdse_db.ts`, vendored sql.js) shared by both plugins | TypeScript port of `mdse_core.js` (GOV-002) |

The older "Workbench not built" and "Phase 3 editing not started" descriptions are no longer valid as a description of source; they do **not** imply production release acceptance.

## Four-workflow UX being developed

- **Document:** engineering note and content investigation; the first contextual **+ New…** launcher now supports ordinary Daily, Meeting, Transcript and Engineering Note templates without SysML identity, plus governed Document creation. Full ordinary-Markdown search and publishing remain open.
- **Define:** needs, requirements, behavior/functions and semantic trace/editing.
- **Structure:** parts, BOMs, configurations, interfaces, ports and connections.
- **Verify:** requirement coverage and verification relationships; Testbench now implements candidate test-plan/execution and evidence capture; end-to-end configuration applicability remains open.
- **Connection discovery:** Find → Find shared terms creates a disposable, incrementally built word index over governed notes, surfaces common terms and type-grouped Requirement/Verification/other hits, and places selected candidates on a new Canvas with no inferred model links. See [workflow specification](TERM_CONNECTION_DISCOVERY.md).
- **Member-level navigation:** the Note view has a read-only expandable member inspector that differentiates a usage from its typing definition, maps explicit port/part endpoints and `connect`/`bind`/`flow` only, flags unresolved endpoints and retains the parent working tab. Each usage offers an isolated scratch **Canvas connections** projection without new notes or automatic model edits.
- **Shared interaction:** workflow-specific **+ New…** menus for model records (using the validated element planner) and plain documentation (no UID/SysML); selected item and global governed-note search; ranked shared-neighbor discovery from N-of-N to 1-of-N; temporary/kept/dismissed candidates on scratch Canvases, workflow filters and All relationships; explicit modeled relationship editing.
- **Workspace preservation:** the four workflows and tools change inside a single Workbench sidebar or optional pop-out, never opening a Workbench editor tab. Follow / Pin controls selection; Edit pins the item. Model notes and Canvas remain independent, focusable editor artifacts.

All of these statements concern review-branch **source**, not an installed or runtime-accepted release. See [Workbench README](../tools/workbench/README.md) and [update and acceptance checklist](TOOLSET_UPDATE.md).

## Developer build and evidence

```sh
# Node 22; at the exact source commit selected for testing
npm ci                    # once: the pinned TypeScript compiler for the type check
npm run build             # Workbench, Testbench, then importer
npm run test:workbench
npm run check:workbench
npm run check:importer
npm test
```

The importer bundles the Workbench plugin distribution into its managed Base Vault payload. Updating a Workbench TypeScript file but not rebuilding and committing `tools/workbench/dist` **and** `tools/importer/dist` will fail build-freshness checks and must not be distributed. CI's check and build jobs are separate; a passing build does not prove committed outputs are current.

Deploy first to a staging clone, choose the controlled importer's **Preview vault update** and inspect changes, or use an intentionally isolated manual Workbench-only pilot with backups and no Bootstrap lock mismatch. The production/live vault should only be updated after explicit owner approval.

The `MDSE_v2_live/scripts/check-live-workbench.mjs` test is an actual model-index smoke test against an exact tool source checkout; it is not a graphical Obsidian test, a parser certificate or a release.

## Working rules and next increments

- Use [AGENTS.md](../AGENTS.md) and [CONTRIBUTING.md](../CONTRIBUTING.md). Model-semantic or tool-contract changes require owner decisions and corresponding rules/schema updates; implementation-only UX refinements do not themselves imply a new SysML construct.
- Work on a short-lived branch, open a pull request, merge to `main` when CI is green and the owner wants it tested. Delete the branch after the merge.
- Bump versions with `npm run bump -- patch "summary"` (or `minor`): it raises only the components whose source changed, writes the Importer history and the CHANGELOG entry, and rebuilds the paired outputs. Then `npm test`.
- `npm test` includes the TypeScript type check (`npm run check:types`, needs `npm ci` once).
- Next increments, in the owner's order: a first real-Obsidian pass in a staging vault (both plugins, one flow, one Testbench run with a phone photo); Change flow writing the ECO note through the existing ECO planner; Testbench in the base vault and plugin lock; review of the Unreviewed P1 rules.
- After a coherent feature set, validate on real Obsidian in a staging vault, collect release evidence and obtain the owner's promotion decision.

## Governing sources

| Topic | Canonical reference |
|---|---|
| Current approved rules and decisions | `governance/DECISIONS.md` and `governance/RULESET.md` |
| Open issues/gates | `governance/OPEN_DECISIONS.md`, `governance/ROADMAP.md` |
| Tool boundaries | `governance/ARCHITECTURE.md` |
| Build and safe deployment | [TOOLSET_UPDATE.md](TOOLSET_UPDATE.md) |
| Workbench UX source and usage | [Workbench README](../tools/workbench/README.md) |
| Importer update behavior | [Importer README](../tools/importer/README.md) |
| Live integration baseline | [MDSE_v2_live LIVE_BASELINE.md](https://github.com/spencerskelly/MDSE_v2_live/blob/main/LIVE_BASELINE.md) |
