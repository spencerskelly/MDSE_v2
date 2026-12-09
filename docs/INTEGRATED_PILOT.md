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
