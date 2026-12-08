# Engineering desktop pilot — 0.20.63

**STOP — historical version pin:** 0.20.63 Importer was withdrawn (PILOT-001). The steps below remain a proposed engineering procedure, but the artifact version and hashes are historical and must not be used to qualify the corrected candidate. Establish a fresh verified source/artifact pin before execution. See [checkpoint](DEVELOPMENT_CHECKPOINT_2026-12-08.md), [integrated pilot](INTEGRATED_PILOT.md) and [engineering imports](ENGINEERING_IMPORTS.md) for 0.20.64/65 changes. PILOT-007 remains held pending persistent discrepancy implementation.

Status: proposed pilot protocol; not executed. No production release or change to governance. Feature freeze remains in effect.

## Candidate and boundaries

- Toolset/Importer 0.20.63; Workbench 0.17.53; Testbench 0.2.26; Bootstrap 0.1.5.
- Build source: `9e2fa766faa2f30ecac1923620c382246fc4c952`; synchronized artifacts: `cd794fc616f952b0641f8eeeaef383074c00c0d9`.
- [Successful build](https://github.com/spencerskelly/MDSE_v2/actions/runs/48045741010); [integrated ZIP](https://github.com/spencerskelly/MDSE_v2/actions/runs/48045741010/artifacts/16161146028). Archive SHA-256: `13c354f37a8598a2735c0bd98a56e76a5cdb4595173a101dbcbf65b98f7362d1`. Check the extracted manifest and versions.
- First pilot: one engineer and independent reviewer; desktop platform with verified durability; approved, private disposable engineering vault. Do not work on the live vault, use a production Git remote, or copy the Base Vault over existing data. Real sources and evidence remain on authorized private storage (DAT-002).
- Choose a small existing assembly with previous and current revision BOMs, a known child and where-used relationship, a drawing, and a requirement/test case. If links or a compatible workbook layout are missing, record this and use an independently known fixture for that step. Do not fabricate links to obtain a pass.
- Start with a bounded assembly update; QEAX, full BOM + sales, cross-user concurrency and second-platform qualification are follow-on gates, not silently waived.

## 0. Establish a safe baseline (administrator)

Save local drafts and runs explicitly; close Obsidian and stop Git/sync/editing processes. Retain a read-only backup of the representative vault, including original engineering notes, documents, local databases, settings, and journals. Do not reuse or delete a live lease, recovery record, or existing enrollment marker to make the clone writable. Use an independently approved pilot vault identity/policy and a separate private pilot Git repository with no production remote or credentials configured for publication. If using an existing isolated clone, verify its enrollment against the approved pilot policy. Do not change UID or policy as a bypass. Do not import confidential data into the tool repository or Actions.

From the synchronized toolset checkout with Node 22+, verify `git rev-parse HEAD` matches the approved artifact commit and `npm ci`. Follow [workspace enrollment](WORKSPACE_ENROLLMENT.md) when enrollment is needed; follow [offline deployment](TOOLSET_DEPLOYMENT.md) for update preview/apply and separate activation preview/apply. Use actual approved actor/ticket references. Retain plans outside the vault. Obsidian must remain closed during Apply. Inspect holds and stop if native directory durability is unavailable. No browser Apply for managed workspaces. Use an approved Obsidian desktop installation and trust policy.

Record the clean, approved pilot Git baseline HEAD after administrative setup, `git status --porcelain=v1 --untracked-files=all`, configured remotes and private ignore/untracked checks. Inventory all engineering files, documents and local work DBs separately from settings and generated files; retain before hashes or a read-only exact copy for independent comparison. Include ignored/private evidence in the local inventory, not Git. For each later mutation record intended paths, actual changes relative to its before state, and retained receipt. Do not use the application report as the sole proof of data integrity.

## 1. One continuous engineering task

Perform the rows in order. Use the same selected assembly and pilot ECO where possible. Record observed outcome and evidence in the [private pilot record template](../testing/acceptance/PILOT_RECORD_TEMPLATE.md). Pass, Fail, Held, Not run and Not applicable are distinct; only actual observed results count.

| ID | Action | Acceptance criterion / evidence |
| --- | --- | --- |
| P00 | Open Obsidian; Bootstrap Toolset versions and activation status; Workspace overview | Exact installed and loaded versions; matching locked files; expected core plugins; no unresolved holds; correct pilot vault UID and Git target. Capture status. |
| P01 | Search exact PN and an alias; investigate result in Workbench; open note separately | Exact known record found; correct revision and UID; one Workbench; artifact opens in note tab; return to pinned context after workspace review. Record result and timings. |
| P02 | Open BOM and where-used tables for selected assembly and a known child | Compare independently with source BOM: parent/child PN, CL1, quantity, units, reference/usage and revision. Verify at least one alternate or CL2 representation if present. No unexplained missing/extra row or duplicate identity. Record exceptions by source row. |
| P03 | Create an engineering change flow, enter reason and one deferred review field; save local draft, close/reopen, resume | Same GUID, target, entered values and deferred fields survive; no unintended shared note or approval. Local DB save/checkpoint is verified. Record save and reopened values privately. |
| P04 | Submit one reviewed flow section and make a small authorized note change in the pilot only | Exact preview/approved paths and before/after evidence match actual writes; no unrelated changes or unauthorized deletion; existing engineer-owned text and UID retained. Open My work and check related flow. |
| P05 | Open document scan for selected revision; inspect drawing association | Correct revision and PN scope; ambiguous or absent matches flagged rather than guessed; no writes during preview. If applying a link, independently compare source hash and exact note diff. |
| P06 | Prepare current-revision BOM proposal in standalone Importer; review categories, removal candidates and one denied replacement if available; export package | Recognized worksheet layout and complete row disposition accounting; denied changes not written; missing/removal candidates explicitly reviewed. Keep original files and proposal private. If layout unsupported, hold rather than transform silently. |
| P07 | Workspace Imports: preview package, verify original source bytes, inspect projected reconciliation | Wrong/nonmatching source selection blocks Apply; correct files match declared SHA-256. Preview does not mutate engineering data; no unexplained coverage discrepancies or scalar mismatches. Record projected statuses and proposed write paths. |
| P08 | Explicitly approve bounded package in pilot; inspect history and reconciliation | No unapproved deletes/replacements. All actual writes in approved dependency-closed plan; receipt verifies completion. Current row/fact evidence accounts for all accepted, denied, held and by-rule rows. Re-preview same source: no duplicate/new unintended changes; any remaining proposal explained. |
| P09 | Open existing case linked to requirement; create pilot Testbench run; save unfinished run, reopen, resume | Same run GUID, case snapshot, step responses, configuration and evidence retained. Resume first unfinished step. Record actual test outcome; do not manufacture Pass. Submit only if actual evidence supports it, otherwise retain appropriate incomplete/fail result. |
| P10 | Prepare handoff from same flow/ECO; inspect scope and export JSON outside vault | Correct flow/claim identities, document/report links, missing/deferred findings, source hashes and Git changes. Unrelated approved-path changes marked outside scope; private paths excluded. A changed reviewed input requires new preview. No approval, push or release performed by export. |
| P11 | Workspace Git review; review proposed publication scope | No private DBs, journals, receipts, sources, or unrelated paths included. Local commit/push is optional and separately approved on isolated pilot remote only. No production release. |
| P12 | Close/reopen; compare end state independently to before snapshots and receipts | Persistent intended changes only; zero unexplained file deletion, overwrite, identity drift, or lost local work; complete terminal evidence for each approved mutation; no unresolved holds. Capture final status and reviewer disposition. |

For P07 use an ordinary mismatching file and confirm disabled Apply; do not bypass gates. For P08 if there is no genuine change, use a small clearly labelled synthetic fixture in a separate disposable pilot vault; do not invent a real BOM revision. For P09 use actual authorized verification activity or a clearly synthetic dry-run; do not treat a tool workflow test as product verification. If a source is unsupported, report Held and preserve the input.

## 2. Performance observations — proposed pilot targets

Record platform, Obsidian version, RAM, note count, relationship count if available, dataset and operation. Use cold start to usable model, exact search response, BOM/where-used display and normal edit/save. Record 3 typical interactions, median and maximum; these are engineering targets, not contractual requirements: cold load <=60 s at representative 10k notes; search <=2 s; ordinary context/table response <=3 s; no UI freeze >2 s during normal navigation. Long imports and large traversals may take longer if progress and cancellation/hold behavior are clear; record time, peak memory where measurable and scope. Do not extrapolate synthetic ranking results to 100k-note acceptance.

## 3. Stop and disposition

- P0 integrity: unexpected data loss, unauthorized mutation, duplicate or reassigned UID, private data staged/published, unverifiable transaction, disappearing hold or bypass. Stop writes immediately, preserve state and logs; no retry, journal deletion or blind rollback. P0 blocks pilot acceptance and wider distribution.
- P1 functional blocker: required workflow cannot complete, local save/resume fails, import accounting fails, or platform prevents intended writes. Hold affected workflow; report exact scope. No broader release until resolved or formally restricted.
- P2 usability/performance: workflow completes correctly but has confusing behavior or misses provisional target. Record, prioritize and fix if needed; no feature expansion.
- P3 enhancement: out-of-scope suggestion; backlog.

An observed fail/hold requires an issue record; one record per root symptom, linked to all affected steps. Verify a fix on the failed step and its immediate dependencies, then rerun only the final state comparison. Escalate to full regression when a shared integrity boundary or release gate changes. Existing production gates remain separate; this procedure does not close them. Record reviewer acceptance only when every applicable P00–P12 criterion passes with evidence, zero open P0/P1 for the intended scope, and explicit decision on P2 issues. A not-run gate is not a pass. Record limits by platform and dataset. No production release without separate approval.

## 4. Follow-on qualification

After bounded pilot passes: full IPC BOM and sales enrichment, QEAX coverage and independent SysML parser checks, representative document inventory, 10k–100k note workload, two private enrolled clones with stale/overlapping work, platform qualification including Windows durability. Use current acceptance gate register; preserve evidence without putting real data into the tool repository. Only then consider broader engineering distribution.

## Additional acceptance requirement (PILOT-007; implementation pending)

After several BOM imports, verify the same part with differing description observations, including a no-model-change import. The authoritative note must remain unchanged until approved, and every conflicting observation must remain reviewable with source fingerprint, worksheet/row, exact values and original disposition. Verify cross-import aggregation, repeat-source deduplication and explicit later resolution. See [BOM observation register](BOM_OBSERVATION_REGISTER.md). This is a held acceptance item for 0.20.64, not a claim that the current candidate supports the register.
