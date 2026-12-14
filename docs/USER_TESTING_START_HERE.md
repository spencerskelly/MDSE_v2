# MDSE user testing — start here

**Scope: bounded user evaluation; not a production release.** Historical verified candidates: 0.20.65 and 0.20.67; 0.20.69 passed the integrated build with redline working copies, desktop and upgrade acceptance pending. Use the exact manifest and approved pilot build, not the latest branch automatically. The package's candidate-manifest.json, successful workflow and artifact SHA-256 are the actual source and byte pins. This document is a test charter, not a test result. Do not install a package until the dedicated user-testing workflow has succeeded and its manifest has been checked.

## Start with one engineering task

Use the standalone Importer/Workbench or open a new, isolated Base Vault in Obsidian 1.13+ under your organization's plugin trust policy. Keep the original package, and verify versions and plugin-lock status in Bootstrap. A Base Vault is a template, **never copy it over an existing engineering vault**. A representative private vault must be copied to separate authorized storage; do not add a production remote, credentials or shared publication target. A separately enrolled copy needs an administrator and the existing approved deployment/enrollment process. Do not remove or edit an existing policy, Git marker, lease, journal or UID to bypass a hold. Stop if checks fail. Test only with disposable data; preserve before and after inventory and private evidence. Never upload engineering data into the tool repository or CI.

The synthetic native provider from the experiments is not part of the user package. Windows managed writes remain blocked if directory durability cannot be established; do not override. Start with read/preview/export and independently test local draft or ordinary disposable standalone actions that are permitted by the tool. macOS regression is green, but desktop acceptance remains pending. Managed mutation is only a separately authorized test on a qualified host. Git review is allowed, never commit/push/merge in this pilot. No production release.

## Test matrix

| ID | Task | Test scope and expected result |
|---|---|---|
| UT-01 | Startup | Open offline Importer, register author, open Workbench/Testbench in Obsidian; confirm versions, one contextual panel, no raw source or runtime error. |
| UT-02 | Find information | Search exact PN, alias, UID; open note and return to context; compare known result. |
| UT-03 | BOM and where used | View parent/child/revision/quantity; compare actual rows against private source, flag missing or duplicate identities. |
| UT-04 | Classification and model | Inspect product/system/kit vs assembly with BOM vs individual component, existing revision/controlMethod, relationship direction, AOE; record ambiguities, no inferred bulk reclassification. |
| UT-05 | Drawing/documents | Preview selected CL1 and master, compare known drawing candidate; no guessed associations. |
| UT-06 | Repeated BOM | Select vault, import-preview source A then B; same vault remains selected, stale decisions reset; compare physical row accounting, approve/deny/pending preview, export proposal outside vault. |
| UT-07 | Import integrity | Verify mismatched original source blocks apply; correct source preview; compare note/relationship changes independently; governed Apply only in separately qualified pilot environment. |
| UT-08 | ECO/workflow | Create local draft where permitted; defer Review field, save, close/reopen, resume same GUID; inspect My work. No approval or submission unless authorized. |
| UT-09 | Requirements and testing | Inspect verifies links, setup/state and case selection; create local synthetic run where permitted; resume unchanged case snapshot and responses; do not fabricate product verification. |
| UT-10 | Handoff/Git review | Preview scope and export draft handoff outside vault; private records excluded; no push or commit. |
| UT-11 | QEAX | Preview representative private copy, record unsupported mappings and source counts; no production Apply. |
| UT-12 | Restart/end state | Verify intended local data persistence, compare before/after paths, record held operations, no unexplained changed/deleted files. |
| UT-13 | Deferred discrepancies | Preserve both source files and package/report privately. Persistent cross-import review is not implemented (PILOT-007); mark Held, not Pass. |

If any action is unavailable or held, record it rather than circumventing the gate. Keep actual results separate from automated evidence. Use the private pilot record template included in the package. For each issue capture version, OS, Obsidian version, fixture scope, exact steps, expected/observed result, severity, affected test IDs and evidence location. P0 integrity means stop writes immediately and preserve evidence; P1 blocks the affected workflow; P2 performance/usability and P3 enhancement go into backlog. No issue is resolved by marking a test N/A. Run three typical search/table interactions and record actual timings; compare at representative vault size without transmitting private data.

## Stabilization decision

Prioritize user-reported P0/P1 blockers, repeatability, startup, preview/export, local draft persistence and actual import accounting. New features and native-provider production migration remain separate unless they unblock a defined test safely. Persistent discrepancy and classification refinement remain high-priority pilot work, not implemented by packaging. Do not claim 26-gate acceptance or merge to main based on packaging. One approved build at a time; use exact version and source pin in every feedback record.


## Preserve the team's work across updates

Use [Pilot upgrade continuity](PILOT_UPGRADE_CONTINUITY.md). Treat all pilot work as valuable. Retain the working vault and full private snapshot, update only approved tool payloads, and prove that existing records reopen and resume. Never reinstall the Base Vault over a working vault. The update continuity regression is a new candidate gate, pending its first CI result; it does not qualify actual Windows deployment. UT-14: create and save a draft, redline, model note, review observation and test run in the previous approved build; upgrade a separate copy, compare identity and hashes, reopen and edit, then repeat the update preview (no changes). Keep old build and snapshot, report failures before distributing.


## Current team baseline

0.20.69 is owner-designated on main. See the latest [Integrated Pilot baseline entry](INTEGRATED_PILOT.md) for exact source, artifact and test results. That entry supersedes older pending-build and no-merge statements above; desktop and managed Windows qualification remain pending.

## SharePoint personal identity — current direction (D-0196, D-0203)

See [SharePoint personal setup](SHAREPOINT_PERSONAL_SETUP.md). Use a disposable vault with explicit SharePoint collaboration mode, register one person at a time through Importer Users or Bootstrap, and select each user's own registered author on each PC. The old separate 0.20.71 profile-activation and release-lock procedure is superseded. Keep a complete backup and wait for sync convergence. Verify registration-only leaves the active author unchanged, each PC's drafts/settings/databases remain local, and the shared legacy author and existing UIDs remain unchanged. Missing or conflicting identity must hold writes. Actual three-PC qualification remains required; never bypass managed-write or journal holds.
