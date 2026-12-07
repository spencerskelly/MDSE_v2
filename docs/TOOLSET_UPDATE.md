# MDSE toolset update and Workbench acceptance

**Status:** source integrations PR #8 and PR #9 merged to `MDSE_v2/main` (2026-11-21). **Not an approved deployed release.** This is the staging/build/update procedure; real-Obsidian acceptance, real NTFS/APFS source import and independent SysML parser sign-off remain open. See [consolidated acceptance](../testing/WORKBENCH_IMPORTER_ACCEPTANCE.md) and [branch consolidation](BRANCH_CONSOLIDATION_2026-11-21.md).

**2026-11-29 (toolset 0.17.0, import check, D-0175):** every full import and every BOM update Apply now ends with an **import check**: the vault is read again and every EA element, connector and package, and every BOM record, is looked for in it. The result is on the page and in `99_System/11_Import/Import Check <time>.md`: *Complete*, or the records not in the vault, different in it, left alone, or left out by a rule, each with its reason. **Check import** (next to Write to chosen folder) runs the same check on the chosen QEAX and BOM against the vault without writing, and offers the report as a file. On staging: import the real BOMs; open the Import Check note and work through anything not *Complete*; then choose the same files again and run Check import, which should say Complete.

**2026-11-29 (toolset 0.16.0, company terms, D-0174):** the repository no longer holds the company's EA profile and stereotype names or its product family words. **Before the next import into a real vault**, create or fill `99_System/06_Config/Company Terms.md`: under *EA profiles* list the model's profile name for `Company Profile`, under *EA stereotypes* the model's requirement stereotype for `Company Requirement`, and under *Product families* the real Charger words, Charger prefixes and BMID words. Without it the importer writes the note with made-up values, EA tags of the company profile are kept in the note body as unlisted tags (with a warning naming the profile), the company's requirement stereotype is an unknown family, and sold top-level parts get no product family. On staging: import once without the note and confirm `COMPANY_TERMS_WRITTEN` and the profile warning; fill the note; import again and confirm the warnings are gone.

**2026-11-29 (toolset 0.15.0, external files, D-0173):** drawings and datasheets stay in their folders and are shown in the note from an `mdse-file` block. Set the folders on each computer in Settings → MDSE Workbench → **External file folders** (`drawings`, `datasheets`; add more by name). Add a file with the commands **Find and add a drawing to this note…** / **Find and add a datasheet to this note…**, or in the Change flow's **Pull the drawing** section. On staging: set the drawing folder to a copy of a PDM folder; run the drawing command on a revision note; confirm the part number's files are listed with the note's revision first; Add; confirm a `## Drawing` section appears above `## Source: EA`, the PDF's first pages draw in reading view and live preview, nothing was copied into the vault, and Undo in the notice removes it. Then rename or edit the PDF and reopen the note: it must say the file cannot be reached or has changed. Run a BOM update scan afterwards and confirm the Drawing section is untouched.

**2026-11-29 (toolset 0.14.1, write safety):** the BOM update **Apply** now writes through the same guarded path as an import: recovery copies of every replaced note under `99_System/11_Import/Import <time>/Replaced/`, a check that each note is unchanged since the scan (and that no new note appeared at a target path), read-back after each write, and rollback if a write fails (ADP-002). A failed Apply needs a new scan. Recovery copies are no longer read as notes by the importer's scans. The Workbench and Testbench count their local database as saved only after the write succeeds and run saves one at a time (ADP-004); a failed flow or run index rebuild is retried (ADP-009); Testbench writes compare the file inside the write (ADP-006). On staging: scan a second BOM, edit one listed note by hand, Apply, and confirm Apply refuses and the edit stays.

**2026-11-26 (toolset 0.14.0, D-0172):** the BOM importer changes what it writes, so re-run a staging import before any real one and compare the findings note. Dates are now imported by default and a flat BOM's repeated line is pinned to the child revision in effect (BOM-045); the other revisions are listed under **Child revision history** in the assembly's revision note. Document lines are found by name, part-number suffix and the unit `ZST` and go to `BOM/Drawings` or `BOM/Documents/<code>` with `docType` (BOM-069). CL1 `-0` makes no revision note (BOM-073); a `-0` assembly's structure is on its part number's note. Prototype revisions (CL1 `#`) share one `<PN> PROTO` note (BOM-064). Lines marked in `New Rev` or `Update Drawing` are listed in `99_System/11_Import/BOM Revision Marks.md` (BOM-071); ECO numbers are written as `bomEco` (BOM-072). `makeBuy` is no longer written without a source value (BOM-061); the update scan adds a missing value and offers a different one as an unticked change, and it adds missing ECO numbers. Notes written by an earlier importer are not migrated: an earlier `-0` revision note, `makeBuy: other` from a redline, or a drawing-location ECO stays as it is until the update scan offers the change. `properties.json` is 1.7 (adds `bomEco`, `docType`).

**2026-11-24 (toolset 0.11.4):** the base vault adds Inkling 1.0.1 to the pinned plugins (D-0167), and the Workbench carries the vendored d3-dag 2.0.0 for canvas ordering (D-0168). Rebuild both distributions as below; Bootstrap checks Inkling's hashes like the other plugins.

**2026-12-06 (candidate 0.20.1, D-0179):** BOM update decisions distinguish Approve, Deny and Pending. Unedited additions are pre-approved; edited notes, changes and removals remain pending. Bulk actions operate on the full category or kind, including rows not yet displayed. A denied required new note blocks Apply before writing. Test in a staging vault: approve an added usage, deny the new part it requires, confirm no write; change the denial to Pending and confirm dependency inclusion is disclosed; deny a removal and confirm the existing usage is retained and the report records the denial. Source candidate only until paired build and tests pass.

**2026-12-06 (candidate 0.20.2, D-0180):** new revision-shape BOM masters get objectType, broad partCategory and controlMethod review; existing masters get missing fields via update scan only. Classification edits in Workbench are master-only; method transitions and folder migration are deferred to the next increment. Stage and check magnetics → Electrical, unknown → Review, and existing reviewed values preserved. No revision links or identities migrate in this increment.

**2026-12-06 (candidate 0.20.3, D-0181):** stage a part with existing CL1 A; set specification with reason through Workbench preview, import a BOM naming B, confirm no new B revision note, preserved A identity, master history and review finding. Set revision and scan again: explicit B is proposed as a new revision note. No retroactive rewrites. Full CL1-only migration and new-PN enforcement are not in this slice.

**2026-12-06 (candidate 0.20.4, D-0182):** verify new CL1 revision notes have CL1-only YAML and definition attribute; source usage pins retain exact joined labels. Existing joined metadata is separately approved. CL2-only imports add history without changing definition revision. BOM report never substitutes a later revision for an explicitly pinned empty revision. Drawing and redline history are pending.

**2026-12-06 (candidate 0.20.5, D-0183):** verify CL1 B matches B02/B03 drawings, not C; master scan retains all revisions; current designation preserves previous reference; redline bulk skipped and explicit baseline required; changed hash blocks replacement. No archive migration. Desktop acceptance remains required.

**2026-12-06 (candidate 0.20.6, D-0184):** check source-grid row count equals ledger rows, duplicates and holds retain reason and evidence, generated rows distinguish document/part. This is not a write receipt; full proposal-to-row verification remains pending.

**2026-12-06 (candidate 0.20.7, D-0185):** scan empty and populated vault, remove a child revision or change quantity, check row-level missing/different state and incomplete post-write report. First-import routing and field-level verification are pending.

**2026-12-06 (candidate 0.20.8, D-0186):** inject stale targets, journal failure, write failure and third-party edits; verify rollback restores only exact transaction postimages, guarded undo retains voided business numbers and completion receipt failure preserves verified source. Workbench journals under `_ops/Transactions`; importer journals beside verified recovery copies. No restart UI or cross-file atomic guarantee.

**2026-12-06 (candidate 0.20.9, D-0187):** verify two synthetic owners, combined results/provenance, duplicate diagnostics, incompatible shard hold and guarded append. Private vault only; no draft publication or automatic synchronization. Desktop and second-host acceptance pending.

**2026-12-06 (candidate 0.20.10, D-0188):** compare enum lists with governance, preserve unchanged legacy values, refuse invalid fields, calendar dates, URLs and complex YAML; preview through existing guarded edit pipeline. Flow Review deferral follows in this candidate. No dictionary migration.

**2026-12-06 (candidate 0.20.11, D-0189):** pin item A, open B from search, generate Canvas from A, check Review scoped to A/all with saved deferred fields and shared observations; verify review writes use guarded plan. Desktop acceptance and broader integration outstanding.

**2026-12-06 (candidate 0.20.12):** trace synthetic case to requirement, inspect candidate selection and setup/state grouping, snapshot case source, refuse replacement of submitted report. Legacy registration and full configuration/scheduling pending.

## Version and age checks

The Importer now has an **independent semantic version** in `tools/importer/version.json`. The offline header identifies **Importer vX.Y.Z**, **toolset vX.Y.Z** and a content build hash; `package.json` governs the paired toolset release. Workbench and Bootstrap versions are separately pinned in their `manifest.json` files and checked against installed versions by the Importer toolset comparison. For each shipped code change the applicable component and toolset version must increase; the CI version gate enforces this against PR base. The complete policy and release steps are in [VERSIONING.md](VERSIONING.md). An offline Importer cannot know if a newer release exists unless compared to an approved release record; do not infer currency from a matching file hash alone.

## Repository responsibility and release boundary

- `MDSE_v2` owns the tool source, governance, build outputs and importer release payload.
- `MDSE_v2_live` is the main-only engineering-definition and integration vault. Its installed `.obsidian/plugins/mdse-workbench/` files are **built runtime artifacts**, not source code. Do not push experimental source or unvalidated plugin builds to live `main`.
- The persistent Workbench is merged through [PR #8](https://github.com/spencerskelly/MDSE_v2/pull/8); hardened existing-vault importer/update behavior is merged through [PR #9](https://github.com/spencerskelly/MDSE_v2/pull/9). No experimental branch needs to be checked out for these features.
- A successful source build or merge is **not** a new pinned release or verified Bootstrap lock. Never describe the source from `main` as already deployed to live.
- Engineering data stays out of the public tools repository (DAT-002). Run real-vault checks only in the private/live vault; do not upload private model content to tool CI.

## Step 1 — Choose and record the exact source

In a local `MDSE_v2` checkout, fetch the merged source on `main`. Stage only in a separate vault copy until release gates are accepted:

```sh
git fetch origin
git switch main
git pull --ff-only
git status --short
git rev-parse HEAD
node --version
```

Require a clean working tree before regenerating tracked outputs. Node **22** is the repository baseline (`.nvmrc`). Record the exact SHA, branch, date and intended target vault. Do not assume the tool source in a separate local checkout matches GitHub.

## Step 2 — Rebuild *both* dependent distributions

At the `MDSE_v2` repository root:

```sh
npm run build
npm run test:workbench
npm run check:workbench
npm run check:importer
npm test
git status --short
```

`npm run build` is the required order: `build:workbench` then `build:importer`. The importer builds its Base Vault payload using `tools/workbench/dist/plugin/`. A Workbench-only rebuild leaves the committed importer HTML **stale**, so do not distribute a mixed-version pair.

Expected generated deliverables:

| Output | Purpose |
|---|---|
| `tools/workbench/dist/plugin/main.js` | Obsidian Workbench runtime |
| `tools/workbench/dist/plugin/manifest.json` and `styles.css` | Runtime metadata and styling |
| `tools/workbench/dist/mdse_workbench.html` | Offline Workbench page |
| `tools/importer/dist/mdse_importer.html` | Single-file offline importer, including controlled Base Vault/plugin payload |
| `tools/importer/TRANSLATION.md` | Importer-generated translation reference |

Review the generated diff and commit **source, tests, documentation and generated outputs** before requesting merge. The CI `check:workbench` and `check:importer` gates compare committed artifacts byte-for-byte to current source. A source build may pass while CI remains red for stale committed outputs.

`npm test` additionally requires the repository's Python/browser oracle prerequisites described in the root README. A green synthetic suite is not proof of Obsidian runtime, independent SysML parser, or real vault acceptance. Record each gate separately.

## Step 3 — Deploy to a *staging copy* of the vault first

**Recommended controlled update:** Build a paired importer and Workbench as above. Open `tools/importer/dist/mdse_importer.html` in a Chromium browser (Chrome/Edge), select the staging vault folder, then use the importer's **Step 4: Preview vault update** and inspect its exact file changes. Only then choose **Apply**.

The updater replaces controlled schemas, templates, plugin lock/config and Workbench runtime as documented in [importer/README](../tools/importer/README.md). It preserves model notes, attachments and user plugin `data.json`; the managed configuration replaced by the updater is archived in `99_System/11_Import/Update <date>/Replaced/` where applicable. The update produces a `Vault Update <date>.md` record. Inspect the preview carefully: managed settings **can** change.

**Manual Workbench-only pilot (not a full toolset update):** after closing Obsidian or disabling the Workbench, back up the staging vault's `.obsidian/plugins/mdse-workbench/`, then copy the three files from `tools/workbench/dist/plugin/` into that folder. Reopen Obsidian and enable/reload the plugin. This does *not* synchronize schemas, templates, importer, release metadata or plugin lock. If Bootstrap's controlled plugin hash check is enabled, a manual swap can fail verification. **Do not bypass, forge, or hand-edit `plugin-lock.yaml`; use the paired controlled update instead.** In `MDSE_v2_live` the historical baseline records Bootstrap as disabled pending release-lock acceptance; recheck the present state before deployment.

For `MDSE_v2_live`, keep its no-branches policy: first validate with an isolated local clone or test vault. Do not replace runtime files in live `main` or modify its model files merely because CI compiled. Deploy to live only after explicit approval, with a reproducible artifact-to-source record. If using a Git-tracked vault, stage and review only intended configuration/runtime updates.

## Step 4 — Runtime acceptance in Obsidian

On the staging vault, verify **without changing any model semantics**:

1. Open Document / Define / Structure / Verify in the **same Workbench sidebar or pop-out**. Changing workflows, tools, or table lenses must not create editor tabs. Notes and Canvases remain independent editor artifacts.
2. Test **Follow / Pin** in the persistent Workbench while notes and Canvases change in the editor. A pinned or actively edited item does not change from external selection. Check optional pop-out and session restoration.
3. From a governed note choose **Open in MDSE workflow…**; from the Workbench header or related-result lists choose a workflow. The current Workbench changes to the selected workflow and correct note, without creating a new Workbench tab. Ensure the related result, not the previous selection, becomes the context.
4. Open **Find shared terms** from Find. Confirm the disposable index builds without freezing Obsidian, common terms show unique note counts and the number of element types, and searches match full tokens (e.g. `battery cooling` requires both) across names, aliases, descriptions, note bodies and SysML. Verify Requirement and Verification results are grouped with exact type counts, matching-field excerpts and type filtering. Select individual hits or **Select displayed**, then **New grouped Canvas**; it must preserve existing tabs and draw *only real pre-existing model links*. Test the separate **Add to current Canvas** action only in an explicitly disposable scratch/saved staging Canvas, because it can modify that file. The search must never create model relationships. The behavior and limitations are defined in [Shared-Term Discovery](TERM_CONNECTION_DISCOVERY.md).
5. Select one and several governed Canvas cards. Verify common neighbors rank N-of-N down to 1-of-N, each selected source counted once. Open discovery with an appropriate workflow filter, then use **All relationships** to inspect the unrestricted set.
6. On the scratch discovery Canvas, ensure temporary candidates are distinct from kept cards. **Keep selected**, **Dismiss selected**, and save: only kept cards and valid edges may survive. Select different kept cards to refresh candidates; selecting a temporary candidate must not destroy the opportunity to Keep it.
7. Draw a proposed relationship and ensure the governed editor validates/commits the SysML text transactionally, or cancels and removes the line. Canvas-only Keep is **not** a SysML relationship edit. Check ordinary saved Canvases remain unaffected by discovery refresh. In the **Note** lens open **Members and explicit connections**: inspect a typed part/port/action usage, its individual declaration, actual type definition, multiplicity, subsets/redefinitions and its explicit `connect`, `bind` and `flow` endpoints. Missing ports and external endpoints must stay visible as unresolved, never silently map to a sibling note. The **↗ Workflow…** action on a type definition should switch the current Workbench to the selected type definition without creating a Workbench tab. Each expanded usage also offers **Canvas connections**: verify it opens a *new scratch Canvas tab* and shows the owning note as one genuine file card, the selected usage as a distinct visual card, and only explicit `connect`, `bind`, `flow` lines. Directed `flow` arrows must retain source/target direction; `connect` and `bind` must be undirected. Missing ports and unknown external endpoints must remain labeled unresolved. Repeated statements may share an endpoint card but must not be merged into one line. Verify the default 24-connection cap, no new SysML/member notes, no edits to the original Canvas or parent Workbench, and that optional Save merely captures a static visual snapshot. Verify member filtering, 40-at-a-time pagination and retained expanded detail on Show next, including on a large synthetic note. This inspector and Canvas are read-only model projections and must not scan the full vault.
8. From each workflow use **+ New…**. Document offers Daily, Meeting, Transcript and Engineering Note as **plain Markdown** plus a governed Document; Define, Structure and Verify offer only currently supported governed element classes/subtypes. Confirm the modal requires **Preview** before **Create**. A plain note must have no UID, class, status or SysML block; a governed note must use the existing `planAddElement` writer for an authoritative ID/UID and native SysML when applicable. Confirm creation opens a new tab without changing the original Workbench context, rejects duplicate files and provides an undoable file write.
9. Verify that the Base Vault ships `Template - Daily note.md`, `Template - Meeting note.md`, `Template - Transcript.md` and `Template - Engineering note.md` under `99_System/05_Templates`. The quick-create dialog and those stored template files use the same sections. Their absence in an older installed vault means it has **not** received the latest paired importer update.
10. Create a governed note while another governed element is selected. After the first **Preview**, the dialog must show **Potential relationships — preview only**, with eligible directions evaluated using a **two-note in-memory index** (selected source and exact hypothetical new-file content), not a complete vault re-index, and specific native kinds before generic dependencies. Changing Name, Folder, or Text must clear the stale creation and relationship preview; no note or relationship may be written at this stage. Verify that plain Markdown never shows a native model relationship proposal. The Create action must write only the new note (no automatically inferred relationship). Where SysML allows a relationship in either direction, the creation modal offers a **Review relationship…** follow-up, but **Done — leave unlinked** must preserve the standalone new note. The second dialog must show eligible native relationships, their written direction, and an actual SysML diff. **Apply relationship** is a separate, explicitly approved transaction with its own Undo. Canceling must leave both notes unchanged. Try Verification Case from Requirement and confirm `verify` is written from the verification case to the requirement, not the reverse. Plain Markdown must not offer model links. The original Workbench/Canvas must remain in place.
11. Verify the existing importer preview is idempotent on a second run and does not overwrite model notes or personal state.

For live-vault index integrity, the existing `MDSE_v2_live/scripts/check-live-workbench.mjs` imports Workbench sources from a separately checked-out exact tool commit via `MDSE_TOOLS_ROOT`. Run it only where both repositories are available; it verifies model relationships and synthetic deduplication, **not** the Obsidian GUI or parser. The live vault also has separate independent SysML parser/lineage validation. Record their evidence independently.

**Flows (Workbench 0.11.0, D-0169):** on the staging vault, with an author code registered, select a part note and choose **Flow → Change**. Confirm the form opens in the Workbench panel with no new tab; fields are filled from the part; the Where used and BOM lines tables match the Structure view. Fill Reason type and Reason statement, tick **Submitted** on Driving reason, and confirm one new file `_ops/Flows/CHG-yymm-0001.md`, no change to any model note, and the Workbench note count unchanged. Edit the statement and confirm "Edited since submitted"; use Undo once and confirm the file returns to its previous state. Close the flow, reopen it from **Open a saved flow**, and confirm the unsubmitted edits are back. Repeat the start for each of the other ten flows and record any section that fails to draw.

**Flow guides (Workbench 0.12.1, D-0171):** in an open flow, click **?** at the top right; confirm `99_System/07_Guides/Flows/<flow> flow guide.md` opens in its own tab at the first section not yet submitted and lists the same fields as the form.

**Flow database (Workbench 0.12.0, D-0170):** after the flows check above, confirm `.mdse/workbench.db` appears and is not listed by `git status`; type in a flow without submitting, restart Obsidian, reopen the flow from the Flow menu and confirm the text is restored; start a second flow on the same part and confirm the first is listed as another open flow.

**Testbench (0.1.0, separate plugin, D-0170):** install it in the staging vault as described in `tools/testbench/README.md`. With a Verification note that has a numbered procedure: Start run; fill the unit; attach a photo with **＋ File**; on one bench, set the capture inbox to the scope's export folder and attach a scope CSV; with a phone on the same Wi-Fi, use **📱 Phone** and take a photo (record whether the company network allows it); set every step, the overall result and Submit. Confirm the report folder holds the note and the files, the images show in the note, and no model note changed. Record the phone capture result per network (office Wi-Fi, guest, lab).

## Step 5 — Release and traceability gate

Do **not** deploy solely because source tests passed and PRs #8/#9 merged. Before promoting a built toolset into a live vault, require:

- Source and generated files match at the **same SHA**; complete CI including artifact checks is green.
- No unexpected changes to template/schema/base-vault settings or engineering notes.
- Obsidian manual UX test evidence for tab focus, Follow/Pin, discovery/Keep/Save and pop-out.
- A recorded version/payload SHA and, when a governed release is made, matching Bootstrap lock/release metadata.
- Verify the reviewed sources and built artifacts are already on tool `main`; obtain separate authorization for any update to `MDSE_v2_live/main`.

Record the source SHA, test run URL, artifact hashes, deployed files, target vault commit (if deployed), observed Obsidian version and operator's acceptance. If a test fails, restore the backed-up plugin files or staging vault; preserve the failure report and do not declare the release complete.

## Prototype capabilities, limitations and documentation

Implemented in *merged `main` source* (not yet runtime-accepted): a **Find shared terms** view for cross-type term frequency, grouped governed-note matches and Canvas placement (no inferred links); contextual **+ New…** menus in all four workflows, preview-first creation, ordinary Markdown templates without model identity and governed creation through the existing identity/SysML planner, plus an in-memory **Potential relationships** preview before creation, a separate optional **Review relationship…** and **Apply relationship** transaction for a newly created governed element, and a read-only member-level inspector and scratch Canvas for explicit `connect`/`bind`/`flow` endpoints and resolved/unresolved usage references; four work areas; global model-note search; workflow-filtered neighbor discovery and unrestricted override; ranked multi-selection; scratch-Canvas temporary / kept / dismissed candidates; automatic neighbor refresh on selecting kept cards; one persistent Workbench sidebar/popout; Follow/Pin with editing protection; contextual **Open in workflow** from selected items, note menus and individual related-result rows.

Not yet validated or complete: real Obsidian UX/focus/session behavior; broader multi-hop/cross-context member-level discovery beyond the explicit owner-local connection Canvas; generalized ordinary-Markdown search; full editable template-creation customization; Verify test-execution forms; Document publishing; bundled/signed release and controlled live deployment. Class templates and the four ordinary Markdown templates are generated under `99_System/05_Templates` by Base Vault. More specialized form-based creation and document publishing remain separate work.

Related documentation: [Shared-Term Discovery](TERM_CONNECTION_DISCOVERY.md), [consolidated acceptance contract](../testing/WORKBENCH_IMPORTER_ACCEPTANCE.md), [historical PR #4 staging acceptance ledger](STAGING_VALIDATION_PR4.md), [Workbench](../tools/workbench/README.md), [Importer](../tools/importer/README.md), [Base Vault](../tools/base-vault/README.md), [handover](HANDOVER.md), [pop-out acceptance](../tools/workbench/POPOUT_ACCEPTANCE.md), [live-vault baseline](https://github.com/spencerskelly/MDSE_v2_live/blob/main/LIVE_BASELINE.md).


## Collaboration preflight — candidate only

Run `node scripts/git-collaboration-preflight.mjs <staging-vault-path>` from a trusted local tool checkout. The command is read-only: it reports branch, HEAD, cached upstream and divergence, local modifications, unmerged entries and Git operations in progress. Exit 0 means only that this local snapshot has no reported blocker; exit 2 means review is required; exit 1 means inspection failed. The cached upstream may be stale even when the check is clear. The command does not fetch, commit, pull, push, merge, reset, stash, resolve conflicts, allocate numbers, or authorize release. Do not interpret a clean snapshot as remote agreement. No automatic collaboration integration, strong identity, or remote allocation has been enabled. These require separate implementation and acceptance, including recovery and simultaneous-user tests. The tool reports local filesystem paths; keep its output private when using real vaults.


### Shared synchronization controller — implementation candidate

`tools/core/src/sync_controller.ts` provides a host-independent synchronization monitor with a configurable default cadence of 60 seconds (5 seconds–1 hour), explicit manual check, periodic retry, offline/review/error states, and an in-process exclusion gate. Monitoring is opt-in; manual check is available without enabling periodic monitoring. It never commits, fetches, pulls, pushes, merges or modifies files. The future host must implement a trusted, bounded remote HEAD observation and a fresh local inspection; matching HEADs mean point-in-time equality only, not release approval. Dirty, conflicted or behind/divergent local states require review; a remote mismatch also requires review. A second local inspection detects changes during a remote observation. An active transaction defers the check; concurrent checks share a single flight. Stopping monitoring discards late observations while retaining exclusion until the outstanding host operation finishes.

Integration still required: a desktop Git host with bounded operations and explicit target repository/branch, a single shared gate across all cooperating mutation adapters, Workbench status/settings and review interaction, and guarded synchronization of committed work. The gate is not cross-process or cross-machine locking and cannot exclude ordinary Obsidian edits. No automatic Git mutation or release is enabled. A hung host operation retains exclusion: implement cancellation/timeout at the host boundary before deployment. The tests exercise the controller with synthetic hosts, not a remote server or Obsidian.


### Desktop Git monitor — candidate 0.20.13 / Workbench 0.17.10

In Workbench settings, enter the trusted configured Git remote name and exact shared branch, select an interval (default 60 seconds), and Apply. Periodic checks are off by default; use **Check Git** in the Workbench panel or the read-only collaboration command. The vault must be the repository root; current branch and configured tracking ref must match the target. The adapter uses argument-vector Git commands with no shell, 5-second local command and 15-second remote command timeouts, disabled terminal prompts and no fetch/pull/push. Only an exact remote HEAD response can establish a point-in-time match. Remote failures may also represent missing credentials; the UI does not expose raw command output. A check defers while a guarded Workbench transaction is active; if a user submits a planned edit during a check, the edit is rejected before writes and can be retried. The gate covers Workbench note transactions, Undo and shared observation publication only; ordinary editor changes, Testbench, importer, external processes and other machines are not excluded. No automatic mutation, branch creation, merge or release is authorized.

Desktop staging acceptance: use a disposable private clone with its intended upstream. Test manual check, opt-in interval, clean matching state, untracked/dirty state, ahead/behind/diverged state, detached/wrong branch, absent Git and inaccessible remote, connection restored, concurrent edit and Undo, changing settings during a check, and sidebar/pop-out layout. Verify no worktree or ref mutations from checks. Timeout applies to Git subprocess invocation, not a proof of termination of external credential/SSH helpers. Remote URL and credential configuration are trusted local administrative inputs; do not enable the monitor against an untrusted repository. The monitor is not authenticated approval or production release evidence.


### Guarded committed synchronization — candidate 0.20.14

The Core service `gitSyncOperations` accepts only explicit reviewed plans tied to the configured branch, local and observed remote commit IDs, cached upstream and endpoint fingerprint. Preview can fetch objects without updating tracking refs or FETCH_HEAD; it is not a strictly read-only disk operation. A dirty worktree, ongoing Git operation, default/protected branch, ambiguous fetch/push endpoint, missing remote, changed preview, or divergent history blocks application. Publication requires proof that the remote commit is an ancestor of the pinned local commit and uses an explicit expected-remote-OID lease to prevent a concurrent remote advance, rewind or deletion from being overwritten. The Git lease syntax is not authorization for a non-fast-forward rewrite; the service refuses any such plan. Incoming changes use only fast-forward merge, and only where the host positively establishes an independently quiescent worktree. The current Obsidian host cannot establish that capability. No automatic conflict resolution, reset, stash, branch creation, commit creation or release is performed. A failed/ambiguous mutation returns uncertain and requires inspection before retry; no automatic mutation retries. Receipts are returned in memory; durable operation journaling and restart recovery are separate work.

This is a Core implementation, not a deployed Workbench publishing feature. Before exposing publication, add explicit commit/path/history scope review (including sensitive and ignored files), durable receipts, protected target policy and desktop acceptance. The host must trust local Git configuration, provide bounded commands and exclude competing writers; URL fingerprinting does not authenticate a repository or replace access controls. Direct URL publication does not promise cached upstream refresh. The synthetic regression suite uses real disposable local repositories and translates a synthetic HTTPS endpoint to a local bare repository only inside the test harness. No live engineering repository is touched. Toolset and Importer candidate metadata advance; Workbench distributed plugin version stays 0.17.10 because its source and bundle are unchanged.
