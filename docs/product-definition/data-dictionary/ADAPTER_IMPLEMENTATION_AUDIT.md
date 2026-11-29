# Pass 24 — source-level persistence and field-binding audit

Status: **draft for owner review; source inspection only**. Source baseline: [d78b726f7d95aafb49cc5fc13c8379c78e9e0896](https://github.com/spencerskelly/MDSE_v2/tree/d78b726f7d95aafb49cc5fc13c8379c78e9e0896) (Pass 23 merged). No runtime changes, governance edits, migration or fault reproduction. Priorities are proposed engineering risk triage, not approved release gates. Findings describe the inspected code paths, not a claim that every host or deployment exhibits the failure.

[Finding register](adapter-gap-register.csv) is the single register for this pass. Join findings to foundation work packages, not new duplicate field definitions.

## Existing mechanisms to preserve

- Workbench native SysML relationships take precedence over mirrored YAML when native block exists (index.ts:32–35, readNote and resolveAll); EditPlan retains before/after text, and regular applyPlan checks actual bytes in vault.process.
- Workbench and Testbench serialize records into durable Markdown JSON fences and maintain separate local sql.js drafts/indexes. MdseDb.tx uses SQLite transactions; kept tables survive ordinary derived rebuild. This is not a multi-file transaction.
- Flow section hashes detect changed content and required visible fields are checked. Testbench validates required unit/test fields and outcome consistency; evidence hashes describe stored bytes.
- Importer reuses EA source GUID identity, tracks dispositions and preserves conflicts unless pre-approved. Ordinary import archives and verifies before-images and checks current bytes and readback. Configuration update has preview and verified backups. Preserve these strengths.
- BOM update distinguishes owned members, retains earlier revision evidence and explicitly selected changes. Its host write path needs the same protection as ordinary import.
- Merge preserves former UID and retired stubs; do not delete historical identity. No change to PDM/Jira authority or native semantics.

## Findings and priority rationale

### ADP-001 — P0 / F05–F07

**Source:** tools/workbench/src/flows_ui.ts:52–59,218–241; tools/workbench/src/flows.ts:360–366; tools/testbench/src/tb_view.ts:335–361; tools/testbench/src/tb_run.ts:215–221.

**Finding:** Stale editor/draft can be paired with current cached before-image at save; timestamp-based restore does not prove matching baseline.

**Acceptance candidate:** Open A and B on same record; B commits; refresh file map in A, then A submits; A must conflict, retain draft and show both versions.

### ADP-002 — P0 / F05

**Source:** tools/importer/src/importer.template.html:799–811; tools/importer/src/bom_update.ts:204–268,358–422.

**Finding:** BOM apply builds from scan.current and writes sequentially without the verified backup/readback path used by normal import.

**Acceptance candidate:** Change a target after scan, create a new-path collision, inject failure on second write; no overwrite, verified originals and explicit recovery.

### ADP-003 — P0 / F05–F06

**Source:** tools/workbench/src/plugin.ts:1162–1215; tools/testbench/src/plugin.ts:132–146; tools/importer/src/importer.template.html:590–630,718–748.

**Finding:** Rollback restores/deletes without checking whether a third party changed the already-written target; Workbench/Testbench rollback state is memory-only; importer backups are useful but not a durable completion journal.

**Acceptance candidate:** Inject concurrent edit during rollback and simulated host termination after first write; preserve third-party bytes, recover journal and report incomplete state.

### ADP-004 — P0 / F06

**Source:** tools/core/src/mdse_db.ts:98–110; tools/workbench/src/plugin.ts:624–629; tools/testbench/src/plugin.ts:124–129.

**Finding:** DB export clears dirty before asynchronous host write succeeds; retry can be skipped after disk failure.

**Acceptance candidate:** Fail writeBinary after export; pending generation remains dirty, retry persists exact latest draft; serialize overlapping saves.

### ADP-005 — P1 / F03

**Source:** tools/workbench/src/index.ts:9–25,116–126; tools/importer/src/run.ts:208–222.

**Finding:** Note UID exists, but runtime ModelIndex exposes byId/bySymbol/byName rather than UID multimap; duplicate display IDs reported while names/symbols overwrite entries. Importer reuses existing EA GUID mappings.

**Acceptance candidate:** Resolve UID after rename, duplicate UID returns ambiguous, same display ID/source GUID across namespaces cannot silently select record.

### ADP-006 — P1 / F05

**Source:** tools/workbench/src/plugin.ts:1182–1195; tools/testbench/src/plugin.ts:138–141.

**Finding:** Testbench checks read before process but callback does not compare actual current bytes; Workbench compares inside process for ordinary modification.

**Acceptance candidate:** Change content between read and process callback; Testbench rejects and preserves third-party edit.

### ADP-007 — P1 / F05

**Source:** tools/workbench/src/plugin.ts:1104–1139.

**Finding:** Category operation directly writes rules and multiple notes, not through applyPlan; rule file computed from cached table and undo may delete new file or set cache to before even if actual file was not restored.

**Acceptance candidate:** Concurrent rule update, partial write failure, and intervening edit before undo; no lost rules, no false cache or success.

### ADP-008 — P1 / F06

**Source:** tools/core/src/mdse_db.ts:39–80; tools/workbench/src/plugin.ts:611–619; tools/testbench/src/plugin.ts:113–120.

**Finding:** Unreadable DB reset creates new DB; host notices say unsaved drafts lost. Kept-table migration copies intersecting columns but does not establish recovery for unreadable bytes.

**Acceptance candidate:** Corrupt/truncate DB; quarantine original bytes and report recovery options before replacement; preserve readable kept rows on migration.

### ADP-009 — P1 / F04/F12

**Source:** tools/workbench/src/flow_db.ts:31–39; tools/testbench/src/tb_db.ts:29–37.

**Finding:** Rebuild marks BUILT cache version before transaction succeeds; after error same version may skip retry.

**Acceptance candidate:** Inject indexing exception; rollback preserves prior projections, next rebuild retries same version and exposes stale/error state.

### ADP-010 — P1 / F03/F07/F10

**Source:** tools/workbench/src/flows.ts:185–201; tools/testbench/src/tb_run.ts:83–98; tools/workbench/src/flow_db.ts:43–63.

**Finding:** Flow pick, Testbench case and requirement links use paths/display IDs; test hardware/firmware values are strings, not verified configuration pins.

**Acceptance candidate:** Rename model note and test case; resolve stable references, preserve executed snapshot and mark unknown revision rather than use latest.

### ADP-011 — P1 / F07/F09

**Source:** tools/workbench/src/flows_ui.ts:186–200; tools/workbench/src/flows.ts:235–269; tools/workbench/src/flow_db.ts:54–63.

**Finding:** Editable fields are rec.vals/rows; section submission checks nonblank visible fields and short FNV-style hash; not general typed canonical binding or authenticated approval.

**Acceptance candidate:** Edit same canonical field from two contexts; common resolver validates; changing content invalidates section state without conveying approval.

### ADP-012 — P1 / F07/F09/F10

**Source:** tools/testbench/src/tb_run.ts:112–146; tools/testbench/src/tb_view.ts:335–361.

**Finding:** Report validation covers required strings/outcomes, but markRun permits re-submission/reopen with current values and events; no immutable reviewed snapshot or verified identity.

**Acceptance candidate:** Submit report then correct result; original snapshot retained with reason, actor and exact revision; no inferred requirement pass or release.

### ADP-013 — P2 / F05/F06

**Source:** tools/testbench/src/tb_view.ts:250–271; tools/testbench/src/plugin.ts:148–154; tools/testbench/src/tb_pair.ts:56–60.

**Finding:** Evidence bytes written before report association; unique paths avoid filename collision, hash records stored bytes, resizing may discard original; remove keeps file. No demonstrated content dedup or atomic association.

**Acceptance candidate:** Same bytes in two steps preserve associations; fail between blob write and report save; recover orphan; original/resized distinction and hashes visible.

### ADP-014 — P1 / F05

**Source:** tools/importer/src/importer.template.html:688–748.

**Finding:** Vault configuration update checks expected contents before confirmation/backups; individual target writes do not recompare immediately before writing. Readback/backup checks present.

**Acceptance candidate:** Edit target after confirmation/preflight; per-target compare refuses overwrite and leaves recovery archive.

### ADP-015 — P1 / F02/F07

**Source:** tools/workbench/src/edit_plm.ts:59–93; tools/workbench/src/edit_eco.ts:43–88; tools/workbench/src/plugin.ts:1141–1158.

**Finding:** Dedicated field/action planners and direct Issue status/flag edits implement separate semantics; no common field registry enforcement demonstrated. Inverse PLM link is intentionally deferred to merge.

**Acceptance candidate:** Validate adapter per approved field; direct note edits, canonical write and regenerated inverse agree without treating derived inverse as editable.

### ADP-016 — P2 / F03/F10

**Source:** tools/workbench/src/merge_ops.ts:341–444.

**Finding:** Merge retains absorbed note as retired stub and records former UID; shared identity redirect resolution not demonstrated in ModelIndex.

**Acceptance candidate:** Resolve retired UID explicitly as historical record plus redirect; preserve source identity and never silently conflate two released configurations.

### ADP-017 — P1 / F06/F07

**Source:** tools/testbench/src/tb_view.ts:137; tools/workbench/src/flows_ui.ts:56–64,145–147.

**Finding:** Testbench creates FlowHost without store; shared Flow UI does not receive Workbench draft store there.

**Acceptance candidate:** Start and resume same Flow through both hosts; demonstrate coherent draft/checkpoint state or show unsupported capability explicitly.

P0 = potential loss or overwrite of engineering or irreplaceable working information; P1 = foundation correctness, authority or collaboration; P2 = important evidence or history completeness. Classification is a recommendation pending review.

## Candidate implementation sequence

1. Safety patch lane (independent of final dictionary names): ADP-001/002/003/004. Reuse verified write safeguards; preserve original open-time version; distinguish transaction intent, applied and verified steps. Do not assume a check performed at plan creation proves the editor's original baseline.
2. Identity and read contract (F03/F04): ADP-005/010/016. Typed locator including record kind, UID, source namespace, exact revision and optional historical redirect. Missing/ambiguous is a result, not fallback selection.
3. Shared write/recovery service (F05/F06): ADP-006/007/008/013/014/017. Pure planners produce explicit target operations; host adapters provide guarded reads and writes. Persist journal and before/after fingerprints; preserve conflicting third-party changes. Local DB save uses acknowledged generation; quarantine unreadable source before reset. Browser importer stays offline.
4. Field access adapter and projection contract (F07/F12): ADP-009/011/015. Existing stable field IDs remain keys; per-context adapters route reference, bound edit, proposal, observation and snapshot. No generated projection has independent editing authority.
5. Authorization and configuration lifecycle (F09/F10): ADP-010/012. Explicit approval/source authority, versioned submitted evidence, exact configuration pins. No external writeback or authentication provider assumed.

Sequence is dependency-based but urgent loss-prevention can be reviewed separately. Use synthetic fixtures only. No unreviewed lifecycle values or physical database choices are authorized.

## Test strategy

Run each source finding's acceptance candidate with fake vault adapters and controlled interleavings first; then browser/Obsidian integration using synthetic fixtures and representative scale. Include injected failure after every write, concurrent write, missing/deleted file, path/name collision, stale cached record, UID duplicate, failed database export/write and crash/restart. Compare exact before/after bytes, journal outcomes, event history, cache and remaining draft state. Test rollback conflicts separately from normal failure. Preserve unknown SysML statements and compare native parser results where supported; independent parser remains a separate acceptance gate.

Existing CI green does not prove these new cases pass. Do not call the findings resolved until reproducible acceptance evidence is reviewed. No local build or test execution in this documentation pass.

## Next: Pass 25 — common service specifications

Specify interfaces and result/error vocabulary for identity resolution, field read/binding, guarded write, journal/recovery, draft/checkpoint and adapter capabilities. Keep dependency boundaries independent of physical store and authentication-provider selection. Align with all open AUTH-D01–D12 and F03–F07; no final governance changes without owner approval.
