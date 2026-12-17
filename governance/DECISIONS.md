# Decisions

One entry per owner decision. Newest last. Each entry names the rules it creates (+), changes (~) or retires (−). A decision is never edited after the fact; a later decision supersedes it and says so.

Entry format:

```
## D-nnnn — Title
Date · Decided by · Status (Accepted | Superseded by D-nnnn)
Decision. Why. Rules: +ID ~ID −ID.
```

---

## D-0000 — Baseline from the Rules Register

2026-10-19 · Spencer · Accepted

The ruleset starts from the owner-reviewed MDSE Rules Register of 2026-10-19, which consolidated Ruleset 1.23, the Workspace Decision Log (W-01 to W-398), the V2 ADRs and contracts, and the owner's merge rules. Those sources are archived in `Test_Vault_` at commit `4a2b1540fd69d86c6953ae34139a02f8a983de25`. Their W-, V2-, R- and REG- identifiers remain valid as origins in RULESET.md and nowhere else.

Rules: + all rules in RULESET.md not created by D-0001 to D-0014.

## D-0001 — One repository: MDSE_v2

2026-10-19 · Spencer · Accepted

MDSE_v2 is the single home for MDSE rules, schemas and tools. `Test_Vault_` and `MDSE_Workbench` become read-only archives. Why: the old repository mixed V1 and V2, held decisions in five places, and could not be tidied without breaking links and workflows.

Rules: +GOV-005. −REG-039 (old tool-authority split). Resolves C-16, DEC-1, DEC-4.

## D-0002 — Workbench lives in this repository

2026-10-19 · Spencer · Accepted

Workbench is developed in `tools/workbench/` alongside the other tools, under one release manifest. Why: importer, Base Vault and Workbench must move in lockstep; two repositories drifted.

Rules: none directly; ARCHITECTURE.md updated. Affects BAS-002 (candidate/pin split may disappear).

## D-0003 — SysML defines it, SysML holds it

2026-10-19 · Spencer · Accepted

Anything SysML v2 can define is written only in the note's `## SysML v2` block. Everything else is written in YAML frontmatter. Nothing is written in both places. There is no YAML mirror of SysML relationships. Why: one authority per fact; the V1 relationship fields duplicated SysML meaning.

Consequences: `relationships.yaml` shrinks to MDSE-only relationships (OD-01). Rovo cannot read SysML relationships from YAML (OD-02).

Rules: +MOD-117. −REG-023, −REG-025, −REG-026 (V1 relationship endpoint rules). Resolves C-19 and ADR-V2-06 Q2.

## D-0004 — Carry proven code with its tests

2026-10-19 · Spencer · Accepted

From `Test_Vault_`, only code with passing tests comes across: core note library, QEAX reader, importer build, note-format oracle, cross-check and browser tests, Golden Charger and Sample Instrument fixtures, the parser gate. Everything else is specification. See docs/HISTORY.md.

Rules: +TST-001.

## D-0005 — Direct push to main

2026-10-19 · Spencer · Accepted

Changes are pushed directly to `main`; CI must stay green. No pull-request gate. Why: small team, fast iteration; CI is the gate.

Rules: +GOV-001. GOV-006 (W-07) continues under this decision.

## D-0006 — One ruleset file

2026-10-19 · Spencer · Accepted

`governance/RULESET.md` is the only ruleset. The register CSV is generated from it. Why: rules were spread across Ruleset 1.23, the Decision Log, ADRs, contracts and schemas.

Rules: +GOV-004. −REG-044 (shared-contract list that named multiple rule sources).

## D-0007 — TypeScript everywhere

2026-10-19 · Spencer · Accepted

All tools are TypeScript sharing `tools/core`. Python and Java are CI oracles and the parser gate only. Carried JavaScript is ported first.

Rules: +GOV-002.

## D-0008 — Unreviewed rules are carried but not binding

2026-10-19 · Spencer · Accepted

Register rows the owner has not reviewed (REG-080 onward, except rules the owner approved in conversation) enter RULESET.md as `Unreviewed`. No build work depends on them until reviewed.

Rules: +GOV-003.

## D-0009 — Requirement ids keep STD and STK prefixes

2026-10-19 · Spencer · Accepted

Standard requirements take `STD-NNNNN`, stakeholder requirements `STK-NNNNN`, other requirements `REQ-NNNNN`. External designators never go in `id`; they are kept as a `Designator` line in `## Source: EA`.

Rules: ~MOD-016, ~MOD-017. −REG-065, −REG-066. Schema change done in D-0015.

## D-0010 — flagLink replaces tracesTo

2026-10-19 · Spencer · Accepted

There is no provisional relationship field. An unresolved link is a `flagLink`.

Rules: +MOD-073. −REG-024.

## D-0011 — One vault in Phase 1

2026-10-19 · Spencer · Accepted

Phase 1 delivers one vault with no cross-vault links. A later phase will likely add cross-vault support.

Rules: ~GOV-017.

## D-0012 — Rules say "latest version"

2026-10-19 · Spencer · Accepted

Rules and documentation name schemas and tools without version numbers. Exact pins live only in the release manifest.

Rules: +MOD-146. ~BAS-002, ~BAS-004, ~MOD-147.

## D-0013 — Register review edits (REG-001 to REG-079)

2026-10-19 · Spencer · Accepted

- Workbench scale smoke uses 10,000 notes, not 60,000 (~TST-002).
- Public repositories hold synthetic content only; the `v2_test` reference is removed (~DAT-002).
- A translated note *includes* a `## Source: EA` section; it is not necessarily last, because `## SysML v2` is last (~MOD-034).
- Obsidian-native-first is kept as a principle; its Local Model block-ID clause is dropped (~GOV-009).
- GOV-010 (Current State registry) is to be checked for use.
- REG-038 (documentation clean-up) retired as having no value as a rule; REG-041 and REG-042 moved to ROADMAP.md as plans.

## D-0014 — Owner merge and import rules

2026-10-19 · Spencer · Accepted

Import is mechanical and additive. Empty YAML may be filled; changing an existing value needs pre-approval (field selection at Start, for the whole run) or review approval. Conflicts are listed in the body with `flagConflict`; an engineer resolves them. Missing source records get `flagImport` and are never deleted. One dated changelog per run, linking each changed file. Re-importing the same input changes nothing and writes no changelog. A parent pinning an older child revision is flagged; the child body lists that usage. Template fields are always present; empty non-template source fields are not written. Flag types are `flagImport`, `flagConflict`, `flagLink`, `flagNote`; only an engineer removes a flag.

Rules: carried as Active in the IMP (Merge, rerun and conflicts), BOM and MOD (Flags, Note format) sections. Full text: MDSE_DEFINITION.md, Merge rules.

## D-0015 — STD is regulatory, STK is customer or internal business

2026-10-19 · Spencer · Accepted

Requirement subtype `standard` is any regulatory or standards requirement and takes `STD-NNNNN`. Subtype `stakeholder` is any customer or internal business need and takes `STK-NNNNN`. Every other Requirement subtype keeps `REQ-NNNNN`. `element-types.yaml` declares this with `prefix_by_subtype`; core and the Python oracle check the prefix against the subtype. Closes OD-07.

Rules: ~MOD-017.

## D-0016 — Build the importer on provisional rules to find where they break

2026-10-19 · Spencer · Accepted

M2 and M3 are built now, before OD-01 (relationship split) and OD-03 (usage identity) are closed. The importer follows the Unreviewed MOD and IMP rules as written and takes these provisional choices, each reported on the ledger or in the run record:

- Native SysML is limited to definitions, owned part, port, action and state usages, specialization, and composite or shared aggregation. Every other connector family is a `flagLink` and a `deferred_review` ledger row.
- The importer overrides `emission_enabled: false` in `ea-family-mapping.json` with a run option (default on). Blocks written this way are reported "not parser-checked"; the pinned parser gate runs in CI, not in the page.
- Package name per note comes from the note id; definition and usage identifiers are derived from the EA name.
- The importer is tested on a synthetic QEAX generated at test time with `node:sqlite`; no QEAX is committed.
- When the output folder holds no vault, the base vault is written with the notes. The plugin payload is not bundled yet (`plugin-lock.yaml` says `NOT_BUNDLED`).

Rules: none edited. Revisit when OD-01 and OD-03 close.

## D-0017 — Part usage wins over aggregation; relationship translations; error log

2026-10-19 · Spencer · Accepted

An EA Part usage wins over an Aggregation to the same part: when the whole already owns a part usage typed by that part, the aggregation is `alias_merged` (`USAGE_WINS`) and adds nothing. An aggregation with no matching usage still becomes an owned part usage. Flows are translated: FlowProperty to `in`/`out`/`inout` item usages in the port definition (direction from the EA tag `direction`, else `DIRECTION_EVIDENCE_MISSING`); ControlFlow to `succession` and StateFlow to `transition` inside one owner. The remaining relationship families are translated per connector by endpoint kind, or deferred with a named code. `tools/importer/TRANSLATION.md` is generated from the mapping and the code and lists every family and every exception code; CI fails if it is stale. A row that throws is skipped, written to the Error Log in `99_System/11_Import`, and shown in the ledger as `error`; a failure that stops the run produces a downloadable report naming the stage.

Rules: none edited. Statement forms marked `UNVERIFIED_SYNTAX` await the parser gate.

## D-0018 — Everything except diagrams is translated; dependency kinds are listed; derivedFrom runs new to informing

2026-10-19 · Spencer · Accepted

Added to the importer: attachments (Artifact note plus file in `Attachments/`, read from `t_document`, never overwritten), fork and join nodes, triggers (recorded on the owning state), `extend` as an optional use case, and port connections across parts through the owning assembly. Dependency-like relationships are listed as separate kinds in `tools/importer/TRANSLATION.md` (derivedFrom, refines, trace, dependsOn, uses, allocate, satisfy, verify, realises). `derivedFrom` is written in the new note and points at the informing note. Still not translated: diagrams, Sequence (interaction diagram content), Association (no proof of connectivity), unknown families.

Rules: none edited.

## D-0019 — Workbench v2: one core, page and plugin shells, read-only, built from SysML text

2026-10-19 · Spencer · Accepted

The V2 Workbench is a single TypeScript core (scanner, index, views, UI) with two shells, an offline HTML page and an Obsidian plugin, both produced by `tools/workbench/build.mjs`. It is read-only (Phase 1). Relationships are derived from the SysML block text plus MDSE-only YAML links such as `describes` (D-0003); the index is disposable. Views: dashboard, notes, note, structure with parts list, where used, traceability, behavior, interfaces, graph with profiles, relationships, review. From V1 it carries the view-profile idea, staged startup and where-used. It does not carry Local Model, editing, the semantic cache or runtime health. This closes OD-09.

Rules: none edited. The plugin is not yet tested in real Obsidian; the base-vault plugin payload stays `NOT_BUNDLED` until it is.

## D-0020 — Workbench shows data as table or Obsidian Canvas; canvases are generated files in 99_System/12_Views

2026-10-19 · Spencer · Accepted

The Obsidian plugin presents the model as tables (Notes, Relationships, Traceability, parts list) and as an Obsidian Canvas generated from any view profile around a note. A canvas has file cards for notes in the vault and text cards for references whose note is missing. Canvases are written to `99_System/12_Views/`, overwritten on regeneration, ignored by the indexer, and carry no model meaning; they are the only files the Workbench writes, and no model note is touched (D-0019 stays read-only). An allocate or dependency whose source note is missing is kept as an unresolved edge on the target note, never a self-loop; Structure lists typed parts whose definition is not in the vault.

Rules: none edited.

## D-0021 — Workbench view settings and classifier grouping

2026-10-19 · Spencer · Accepted

The Graph tab and the canvas share one set of view settings: connections away, max notes, relationships followed, note types and statuses shown, a folder limit, and a classifier. A classifier (type, subtype, status, folder or EA type) groups notes that share a class at the same distance from the selected note into one card once more than N do; edges between groups are merged with a count. Filters hide a note and do not traverse through it. Settings are presentation only and not stored in the model. Interpretation of "classifier" is mine; the owner may redefine it (for example as a stored tag or a named view).

Rules: none edited.

## D-0022 — Canvas views are transient previews; a canvas is kept only when the user saves it

2026-10-19 · Spencer · Accepted

Replaces the file-per-view behaviour of D-0020. The Workbench writes a canvas preview to one scratch file (`99_System/12_Views/Preview/Workbench Preview.canvas`) that each preview overwrites and that is deleted when the plugin loads or unloads. Obsidian can only open a canvas that is a file, so one scratch file is the smallest footprint. A canvas is kept only when the user chooses Save: the folder is the configured default (`99_System/12_Views` unless changed), the last folder used, or any project folder picked from the vault's folders. Saving copies the preview as the user left it and never overwrites. The indexer ignores `99_System`, so previews and saved canvases in it are not model notes; a canvas saved to a project folder is not a note either (the indexer reads only `.md`).

Rules: none edited. Caveat: if the vault is synced or committed while a preview is open, the scratch file may be captured; it is overwritten or removed on the next load.

## D-0023 — View folders, vault .gitignore, Workbench tool rules, and decisions confirmed this session

2026-10-19 · Spencer · Accepted

1. **Folders (supersedes the folder names in D-0020 and D-0022).** Temporary views go to `99_System/22_Views/` (one scratch file, `Workbench Preview.canvas`). Saved views default to `99_System/23_Saved_Views/`; the user can save into any folder, including a project folder. Both folders ship with a README from the base vault.
2. **`.gitignore`.** The repository `.gitignore` and a vault `.gitignore` shipped in the base vault list the files users keep local without committing: Obsidian workspace, layout and per-user settings (`workspace*.json`, `workspaces.json`, `appearance.json`, `hotkeys.json`, `graph.json`, `cache`), plugin `data.json`, the temporary-views folder (its README is kept so the folder exists), and OS, editor and sync leftovers. Committed on purpose: controlled files (`app.json`, `core-plugins.json`, `community-plugins.json`, `plugin-lock.yaml`), plugin builds, saved views, and `99_System/11_Import` (review items must resolve from the vault alone, IMP-042). The ignore list for per-user Obsidian files is the proposed default and the owner may change it.
3. **Workbench rules are written into the tool documentation.** The twelve rules in `tools/workbench/README.md` ("Rules this tool follows") are the agreed behaviour: read-only on the model, disposable index, relationships from SysML text, no invented ends, views hold no meaning, previews are temporary, saved only on user action and never overwritten, filters hide and do not connect through, indexer reads only `.md`, per-user settings stay local, honest parser status, staged startup. They are not entered in RULESET.md; the WKB rules there stay Unreviewed.
4. **Confirmed by the owner this session:** D-0019 (one core, page and plugin shells, read-only), D-0020 (table and Obsidian Canvas, unresolved sources kept as unresolved edges), D-0021 (view settings and the classifier as grouping), D-0022 (transient previews, saved on request).
5. **Other decisions taken this session and recorded here:** "canvas" means an Obsidian Canvas file generated from a view profile; "table" means the Workbench tables with CSV export; a filtered note is hidden and not traversed through (a pass-through option is not built); a classifier groups notes at the same distance once more than N share a class (default 6); the AI instructions treat both view folders as pictures, not sources.

Rules: none edited.

## D-0024 — The importer can update an existing vault's configuration without a data source; the base vault bundles the Workbench

2026-10-19 · Spencer · Accepted

With a vault folder chosen and no source, the importer previews and applies a vault update: the Workbench plugin, schemas, templates, AI instructions and governed Obsidian settings are brought up to the importer's release. Nothing is written by the preview; nothing is deleted; notes, attachments, plugin `data.json` and workspace files are never read or changed. Per file class: AI, schemas, templates and `plugin-lock.yaml` are replaced when different with the old copy saved under `99_System/11_Import/Update <date>/Replaced/`; plugin builds are replaced; `community-plugins.json` and `core-plugins.json` gain the shipped entries and keep the user's; `app.json` has its governed keys set and keeps the rest; `.gitignore` gains missing lines; `.vault.yaml` keeps identity and updates `mdse_release` and `schema`; `README.md`, the view-folder READMEs and anything else are created if missing and never overwritten; malformed JSON is left alone and reported. A folder with no vault gets the whole base vault. A `Vault Update <date>.md` note records every change. The base vault now bundles the Workbench plugin and lists its SHA-256 in `plugin-lock.yaml` (status PARTIAL); the third-party plugins stay `not_bundled`. Because the importer embeds the Workbench build, `npm run build` builds the Workbench first.

Rules: none edited. Open: whether a hand-edited template should block replacement instead of being saved aside (a locally-modified check needs a stored hash of each shipped file); replaced copies accumulate under `11_Import` until the user deletes them.

## D-0025 — The Workbench is a right-sidebar panel that follows the selected note; Review may update issues

2026-10-19 · Spencer (request) · Proposed: owner to confirm the write scope and the status list

1. **Layout.** No separate Workbench browser: Obsidian's file explorer selects the note. The Workbench opens in the right sidebar and reflects the open note. Lenses: Dashboard, Note, Tables, Structure trace, Functional trace, Requirements trace, Review. A lens's table or canvas opens in the main window for the selected note. The standalone page keeps its own browser because it has no Obsidian.
2. **Write scope (amends D-0019 rule 1, "read-only on the model").** Review needs to update issues, so two narrow writes are allowed, each started by a click and each undoable (the undo is refused if the note has changed since): set an Issue note's `status`; resolve (remove) one flag callout in the user zone. The `## SysML v2` block is never edited. AI agents still must not remove flags: resolving a flag is the engineer's decision, and the button is the engineer acting.
3. **Open.** The status vocabulary is not defined in the schema. The picker offers the statuses in use in the vault plus Draft and Retired; define the Issue lifecycle (for example Open, In review, Resolved, Retired) in the schema and the picker will follow it. Whether "Resolve" should instead stamp the flag as resolved and keep it (an audit trail) is undecided; removal is what the format check already tolerates.

Rules: none edited. Caveat: tested only against a fake Obsidian API in Chromium; main-area placement of a view opened from a sidebar is not verified in real Obsidian.

## D-0026 — The V1 EA tag and field dispositions are brought into v2; no GUIDs on Source: EA lines; unnamed usages take their type's name

2026-10-19 · Spencer · Accepted

1. **One list, already decided.** `governance/schemas/ea-tag-dispositions.json` (121 tags: 80 drop, 38 body, 3 structure) and `ea-field-dispositions.json` (element, connector, package and diagram fields) are the V1 files from Test_Vault_ (`99_System/03_Schemas`), converted to JSON without changing a disposition. The importer reads the tag list. The eight tags the owner named (Priority-Trace, Responsible, Special Characteristic, Special Characteristic Comment, Special Characteristic-Trace, Supporting, Target, Target-Trace) were already `drop` under W-29. v2 had only a seven-name subset hard-coded, so the rest leaked into notes as `unassigned` lines.
2. **Placeholders** (`unassigned`, `<memo>`, empty) are never written. A tag missing from the list is kept and reported under Warnings in the Import Run note, so a new tag cannot pass unseen.
3. **GUIDs.** `## Source: EA` keeps one `EA GUID` line, the note's own: re-import matches notes by it (uid can shift on a collision and the `primarySymbol` is not stable), so removing it would break merges and the "Missing from source" flag. All other lines name the target note instead. Flag callouts keep the connector GUID, the handle to the ledger row. Overturn this if you accept re-import by uid and path only.
4. **Unnamed usages** take the typed element's name (IMP-095).
5. **Not ported from V1 (the importer has no code for them):** State entry/do/exit actions (`t_operation`), `t_xref` links (Represents, Target pin, Entry/Do action), connector Name/Notes lines, `text`/`SysML1.4::text` as normal text under the Note, comment tags as normal text (W-104), discussion posts, `quantity of` lines (SysML multiplicity may replace), Class `Attribute:` lines, NoteLink bodies, the Import State transaction file, and the source-count check (IMP-046). Each needs a decision: port, replace by SysML, or drop. See the session notes.

Rules: IMP-093, IMP-094, IMP-095 added (Active). IMP-003 and IMP-005 are now implemented but stay Unreviewed until the owner reviews them.

## D-0027 — SysML v2 defines structure and links; Source: EA is reduced to what is stored nowhere else

2026-10-19 · Spencer · Accepted

1. **Boundary.** Structure, linking, quantities and multiplicity are defined by the SysML v2 block. Relationships SysML v2 cannot express, and the identifying properties, stay in the YAML. Nothing is written twice.
2. **Removed from `## Source: EA`:** the Usage, Flow, Control node, Aggregation, Specializes, Satisfies, Verifies, Allocated to, Realises, Performs, Derived from, Dependency, Connection, Includes, Extended by and Link-describes lines (all restate a SysML statement or a YAML link); EA type, stereotype, author, created and package (uid carries author and date, `eaType` carries type and stereotype, the folder follows the package).
3. **Kept:** the EA GUID (re-import identity, D-0026), `Name` when the file name differs, alias, tags with a `body` disposition, trigger lines, succession and transition lines that carry a guard or trigger text, unresolved connector lines, attachments.
4. **Consequence for re-import.** The merge is additive, so notes already imported keep their old lines; a fresh import writes the short form.
5. **Open.** Guard and trigger text has no SysML form in the block today. SysML v2 has `accept` and `if`; moving them there is a separate change.

Rules: IMP-096 added (Active).

## D-0028 — The SysML v2 language is defined once, one note per construct, and the Workbench recognizes all of it

2026-10-20 · Spencer · Accepted

1. **Catalog.** `governance/language/catalog.json` lists 108 constructs: 25 definition kinds with their usages, the relationships (specialization, typing, subsetting, redefinition, reference subsetting, cross subsetting, conjugation, dependency, import, alias, allocate, satisfy, verify, perform, exhibit, include, connect, interface, bind, flow, succession flow, message, succession, transition, expose), behaviour statements (accept, send, assign, control nodes, if, loops, terminate, entry/do/exit), annotations (comment, doc, metadata, textual representation), and structure words (package, visibility, modifiers, multiplicity, value, parameters, return, expression, variation). Keywords checked against the Pilot Implementation grammar (`SysML.xtext`).
2. **Notes.** `node scripts/build-language.mjs --write` writes one note per construct and an index into `governance/language/sysml-v2/`. Each note has: description, eligible from, eligible to, what separates it from the most similar construct, an example, and whether the importer writes it and whether the Workbench draws it. The importer column is measured (the importer runs on the synthetic model), not stated.
3. **Use levels.** Every construct is available. Each is marked Everyday (28), Common (38), Occasional (27) or Rare (15), so the index leads with the handful engineers use most.
4. **Shipped.** The notes ship in the base vault under `99_System/04_Language` and are updated by the vault update like schemas and templates. `99_System` is skipped by the Workbench index, so they are not model notes. The AI instructions send AI tools there first and forbid constructs that are not in the notes.
5. **Integration.** The Workbench scanner classifies every construct in the catalog by keyword (`sysml_lang.ts`) and walks the nested members of any construct. A test scans every catalog example and requires the right construct and no warnings. Constructs the Workbench draws as relationships are marked in each note; the rest are recognized and kept, not drawn.
6. **Limits.** The scanner classifies by keyword; it is not a parser, and the pinned parser gate remains the conformance check. Eligibility lists are written from the specification's metamodel and are Draft until the owner reviews them.

Rules: MOD-165 and MOD-166 added (Active).


## D-0029 — Requirement text is the definition's `doc`; transition triggers, guards and effects follow SysML v2

2026-10-20 · Spencer · Accepted

1. **Requirement text.** A `requirement def` carries its wording as `doc /* … */`: the EA Note, plus any `text` / `SysML1.x::text` tag (the wording sits in the tag's Notes column when Value is `<memo>`; the reader now takes it). The text is no longer repeated in the note body. `*/` inside the text is written as `* /`.
2. **Display.** Wherever the Workbench shows a requirement it shows name, subtype and text: Requirements trace and the traceability page (Requirement, Subtype, Text columns), canvas cards (name link, subtype, text), Note lens and panel.
3. **Transitions.** EA connector PDATA1 / PDATA2 / PDATA3 are trigger, guard and effect (V1 decision). A StateFlow becomes `transition first a accept <trigger> if <guard> do <effect> then b;`; a ControlFlow becomes `succession first a if <guard> then b;`. Free text cannot be an expression, so each part is a small helper usage in the same definition (`item trigger…`, `constraint guard…`, `action effect…`) whose `doc` holds the wording. A connector with only a name uses it as the guard (ControlFlow) or the trigger (StateFlow).
4. **Source: EA.** The `- Succession` / `- Transition` lines are gone; the Workbench reads the wording from the SysML block ("Triggers, guards and effects" table).
5. **Not yet.** StateMachine, ActivityPartition, ActionPin, ActivityParameter, InformationFlow and the t_xref / t_operation / t_attribute tables have no path yet; `governance/schemas/EA_TO_V2_PATHS.md` lists them.

Rules: IMP-097, IMP-098.

## D-0030 — Workbench Edit lens: add relationships, elements and requirement text

2026-10-20 · Spencer · Accepted

1. **Where.** A new Edit lens in the right panel (hidden when the host cannot write). Three tabs: Add relationship, Add element, Requirement text.
2. **Relationships.** Drop-down of kinds eligible for the selected note's definition: has part/port/action/state/item (typed, with name and quantity), satisfies, verifies, allocated to, performs, derived from, refines, traces to, depends on, specializes, includes, extended by. The target is chosen in a browser with search, a type filter and folder groups; each entry shows id, type and, for requirements, the text. The statement is inserted in the source note's SysML block with the same forms the importer writes. Repeats and ineligible pairs are refused.
3. **Elements.** Class and subtype drop-downs, name, text, folder (searchable list or a new path). The note gets uid, id, status Draft and a one-definition SysML block (requirement text becomes `doc`). Classes with no SysML form become plain notes.
4. **Safety.** Preview diff, apply on click, stale-file check, all-or-nothing write, undo (WKB-009). Nothing is renamed or deleted by an edit except undoing a note the edit created.
5. **Not yet.** Removing or changing a relationship, connections between ports, transitions and flows, renaming, moving a note, editing a usage's quantity. Eligibility follows the importer's endpoint rules, not a full SysML type check; the parser gate remains the conformance check.

Rules: WKB-008, WKB-009, WKB-010.

## D-0031 — Change and remove relationships, relationship properties, and "?" help

2026-10-20 · Spencer · Accepted

1. **Selecting.** A relationship opens in the Edit lens from the Relationships tab (the selected note's list), the Edit button on a relationship table row (panel or main window), or the canvas: a canvas edge's id carries its location, so the command "Edit the relationship selected on the canvas" (and the line's right-click menu, where Obsidian offers one) opens it. The canvas is a disposable preview; regenerate it after an edit.
2. **Change.** Target (searchable browser, eligible notes only), dependency kind, and properties. Remove deletes the relationship and everything written inside it. Both show a diff first, are undoable and refused if the file changed (WKB-009).
3. **Properties ("attributes").** Written inside the relationship in SysML: `doc` (description), `attribute name = value;` for free attributes, quantity, direction, `ordered`, `nonunique`, name. A drop-down offers the options that relationship has; "Other attribute…" takes a typed name and value only where allowed (owned usages, satisfy, allocate, perform, include, extend, dependency kinds; not specializes or verifies). Values that are not a number or simple text are stored in a `doc` inside the attribute, so text such as `;`, `}` or `*/` cannot break the block.
4. **Scanner.** Attributes and docs inside a usage or statement are kept on it as properties, not as usages of the definition; `ordered` / `nonunique` are read; a `// kind` tag after a closing brace is read, so a dependency keeps its kind when it has a description.
5. **"?" help.** A button beside each option opens a popover with a one-sentence definition, up to three option lines and a link to the full note in `99_System/04_Language`. The text is bundled (no lookup, no delay); a test checks every linked note exists and every topic is concise.
6. **Form state.** The Edit lens keeps a form being filled when the index refreshes; it is reset after an applied edit, a lens change or a different selected note.
7. **Not yet.** Changing a relationship's kind across groups (for example satisfy to allocate), reordering, connections between ports, transitions and flows, members with more than one definition per note (the index reads the first definition of a note, as before).

Rules: WKB-011, WKB-012, WKB-013.

## D-0032 — Importer builds the full vault: plugins, Bootstrap, name prompt, BOM

2026-10-20 · Spencer · Accepted

1. **Vault contents.** The base vault now ships Bootstrap 0.1.0, the Workbench, and unmodified releases of Templater 2.25.0, Advanced Canvas 7.1.0 and Obsidian Git 2.40.0 (files kept in `tools/base-vault/vendor`, hashed in `plugin-lock.yaml`). Fileclass and Breadcrumbs (BOO-001 "provisional") are not shipped.
2. **Settings.** Templater and Obsidian Git start from the V1 vault's values with two changes: Obsidian Git does not pull on boot (a new vault has no remote, so every start would raise an error), and Templater keeps `trigger_on_file_creation_mode: none` so imported notes are never templated. Advanced Canvas runs on its defaults. The settings are seeded into `data.json` and written into the lock; Bootstrap merges them back at each start. This differs from BOO-005's "data.json is hash-locked": a hash lock would reject any change the person makes through the plugin's own settings page.
3. **Licences.** Templater is AGPL-3.0 and Advanced Canvas is GPL-3.0. They are shipped unmodified with source links in `99_System/THIRD_PARTY_NOTICES.md`. If a vault is given to other people, those licences apply to what is given.
4. **Trust.** Obsidian's "Trust author and enable plugins" choice cannot be set by a vault file. The page says so, and Bootstrap acts after it.
5. **Page.** Name prompt first; stage progress bar; sources (QEAX and/or BOM); destination; build; Obsidian steps. A BOM alone builds a vault with the BOM notes; a QEAX alone behaves as before.
6. **BOM.** Flat and redline layouts, `.xlsx` (in-page reader that keeps struck-out runs), `.csv`, `.tsv`. Latest revision only (ADR-V2-08). Mapping and findings per BOM-015..017.
7. **Not yet.** No real BOM workbook has been run; the redline layout is inferred. The EA key for a part number is undecided, so EA to BOM matching is a report. A part number already in the vault is not refreshed from a newer BOM. A replaced part number (struck in a redline) is recorded as text, not as a `supersedes` link, because the old number has no note. The pages and plugins have not been run in a real Obsidian.

Rules: IMP-099, IMP-100, BAS-012, BOO-007, BOO-008, BOM-015, BOM-016, BOM-017.

## D-0033 — Ports in full SysML v2 (first tranche)

2026-10-20 · Spencer · Accepted

1. **Scope.** The EA model comes into v2 with its functionality. This tranche covers ports and their connections: port definition features, conjugated and counted port usages, interface ends, connections in three forms, flows and bindings. Language: SysML v2 as pinned; the real parser gate runs in CI only.
2. **Workbench.** The scanner reads all of it; the Interfaces view shows ports (with conjugation and directed features seen from the owner), ends, connections, flows and bindings; the Edit lens has a Ports tab (WKB-014..016).
3. **Importer.** Port multiplicity, conjugation from an `isConjugated` tag, and no interface-typed ports (IMP-101). EA stores port conjugation in a way not yet seen in a real model; only the tag is read.
4. **BOM filenames.** A BOM note is named by its part number alone; the part number is also the title of the note's file. This corrects BOM-016.
5. **Not yet.** InformationFlow to `flow of Signal from a.x to b.y` (needs the conveyed items from t_xref, layout unverified); attributes from t_attribute; the assembly merge tool (alias, then merge); dependency kind as real metadata instead of a comment tag.

Rules: IMP-101, WKB-014, WKB-015, WKB-016, BOM-016.

## D-0034 — Alias, then merge (one note per part)

2026-10-20 · Spencer · Accepted

1. **Two steps.** A note that is the same part as another is first marked `aliasOf` the one that stays (MOD-167). Merge acts only on aliases, so each match is reviewed before anything is combined.
2. **Finding matches.** The EA part number line (`- PN:` / `- Part Number:`) equal to the BOM number; then the BOM number inside the EA title; then a close name (never pre-ticked). Only a single candidate, not claimed by another BOM part, is ticked. Hundreds of parts become one reviewed batch plus a manual remainder (WKB-017).
3. **Merge.** The BOM note stays by default, because its file name is the part number. Content is combined without loss (WKB-018): conflicts are kept apart under a heading, the removed id and uid are under Former ids, and every link and SysML symbol that named the removed note is rewritten (WKB-019). Undo restores the removed notes.
4. **Generic and specific parts.** Merge is for an EA element that is the part. An EA element that is a generic design a part number realizes stays separate; use Specializes (the part number's definition specializes the generic one).
5. **Not yet.** Re-importing EA after a merge: the removed note's uid is only in Former ids, so the importer would see a new element. Canvases that show a removed note are not updated. Notes with more than one definition are refused. Matching when the EA part number is absent and the name differs is manual.

Rules: MOD-167, WKB-017, WKB-018, WKB-019.

## D-0035 — Names the folder writer refuses

2026-10-21 · Spencer · Accepted

A full EA import translated all 23,112 notes and then stopped at the folder write: `getFileHandle … Name is not allowed`, with no path in the message. The name rules covered a whole name equal to a device name but not `Con.pdf` (attachments add an extension after the name is made safe), nor invisible or bidi characters. Names are now made safe at the source so links stay consistent (IMP-102), the page lists every unwritable path before it writes, and a write error carries its path.

Rules: IMP-102.

## D-0036 — Path length and write retries

2026-10-21 · Spencer · Accepted

The same EA import built a ZIP that Windows would not extract, and a folder write that stopped with `InvalidStateError`. A folder path shortener was tried and removed: it broke the standing rule that no name is cut for path length (the limit is 400 characters and shortening is a post-import task), and it spelled one folder several ways (`00 Abstracts`, `00 Abst~1pt`, `00 A~1pt`). The importer keeps full names; only IMP-102 safety changes apply. The write retry stays: a file is tried up to six times with a growing delay on the browser's state errors, and an error carries the file path (a DOMException message cannot be edited, so a new Error is thrown). The cause of the state error (antivirus, OneDrive or the indexer touching a new file) is diagnosed, not confirmed.

Rules: IMP-103.

## D-0037 — Parts, ports and connectors follow the EA fields V1 proved

2026-10-21 · Spencer · Accepted

A real EA run came in with every Part usage (1,824) and every Port usage (2,337) untyped, 2,100 Ports and 746 flow pins deferred, and Part-level connectors lost. Cause (confirmed against the vault output and V1 evidence W-44, W-113, W-114, W-120): PDATA1 holds a GUID, which was read as a number; a Port's type is its PDATA1, not Classifier; EA interface Classes were written as `interface def` although ports are typed by them; and Ports under Parts, the V1 instance ports, were not merged into the block's port. Changes: IMP-104 to IMP-109 and IMP-111. Not changed: the approved family mapping file still names `InterfaceDefinition` for the interface stereotypes; the importer writes them as `port def`. Open: PDATA2 (port redefinition) is not yet written as `:>>`; `isReference` Parts are not yet `ref part`; Ports under an Object and ports on nested Parts still follow the older owner rule. Not run on the real `.qeax`.

Also: usage names keep an acronym's case (IMP-112). The the private engineering data store mini `.qeax` holds 7 Parts and 16 Ports (the full model 3,134 and 4,790), so these changes are tested on the synthetic fixture only, not on real Part and Port rows.

Rules: IMP-101, IMP-104, IMP-105, IMP-106, IMP-107, IMP-108, IMP-109, IMP-111, IMP-112.

## D-0038 — Relationships follow the approved Test_Vault_ policies

2026-10-21 · Spencer · Accepted

The 2026-10-17 approved decision docs in Test_Vault_ `24_Workbench/docs` (aggregation by kind, repeated aggregations as distinct usages, nested states, activities and requirements, ownership cycles, generated usage names, multiplicity, realisation, association) were not in V2. They are now: IMP-113 to IMP-118. On the mini model the connectors left for review fall from about 1,700 to 370. What is still open and needs a decision: Association between components (no connectivity evidence), Generalization from an interface to a part, flows touching StateNode, Synchronization or Decision nodes that have no owner, PDATA2 redefinition, `isReference` Parts, Part data on the assembly, and the provisional `tracesTo` for Issue and Change links.

Rules: IMP-113, IMP-114, IMP-115, IMP-116, IMP-117, IMP-118, IMP-119.

## D-0039 — Families found only in the full model, and what stays open

2026-10-21 · Spencer · Accepted (the mapping rows follow existing approvals; the open items are his to decide)

The full EA model has 12 element families and 4 connector families that the reduced QEAX (60/26) does not contain. They are in `ea-family-mapping.json` now, so the first full-model run flags nothing as UNKNOWN_FAMILY by accident:

- Requirement:Regulatory Requirement and Requirement:physicalRequirement are requirement defs (REG-289). Port:ProxyPort, Port:FullPort, Signal:Environmental Effect, Class:Environmental Interface, State:Fault State and StateMachine follow their base family. Artifact:CustomDocument is an attachment.
- ActivityPartition, ActionPin and ActivityParameter have no approved rule and are review rows (grouping is not ownership; pins have no rule).
- Connector:BindingConnector (`bind`) and InformationFlow:itemFlow (`flow`) are IMP-120. Dependency:ASILDecompose has no rule and is a review row. Realisation:refine follows Dependency:refine.

Settled by searching the earlier work: PDATA2 is not applied (REG-189); isReference is `ref part` (REG-293); ports under an Object already work because an Object is a part def, and ports under a Part are IMP-106; Decision nodes are MDSE notes with `precedes` links; a StateNode or Synchronization with no owner stays deferred; an Association between components stays a review row, with no generic fallthrough (REG-189).

Still open for the owner: Association between components (about 106 on the mini model); Generalization from an interface to a part (44, flagged exception); whether `tracesTo` stays provisional; owner-less control nodes (about 134 flows); ASILDecompose, ActionPin and ActivityPartition rules; a full-model Part and Port export to validate the nested-usage output.

Every deferred row now leaves a flag in the vault (IMP-123). The holding note needed a modelCheck subtype, so `Review` was added to the class in `element-types.yaml` (MOD-056 says blank, but the validator rejects a blank subtype and the other subtypes are EA types). On the mini model that is 370 flags for 14,688 connectors and 11,447 elements.

Rules: IMP-120, IMP-121, IMP-122, IMP-123.

## D-0040 — The BOM files, and what the product assembly is missing

2026-10-21 · Spencer · Accepted (code changes); open items are his

The four real BOMs in the private engineering data store (`BOMs/`) were run through the importer for the first time. Only the Field Station file was readable: the KTR 350 IP55, KTR 420 and LNR 820 sheets were refused (header below a preamble or on row 2, no header on the level columns, `Part Number`, `UOM`, `Unit` used as the quantity). All four now parse (about 2,575 lines, 3 layouts). BOM-015 and BOM-017 say what is accepted.

Checked on the Field Station import: the tree is complete: 495 distinct parent-child pairs read straight from the sheet against 490 in the vault, and the differences are struck-out or replaced part numbers and drawing lines. It is 8 levels deep (0 to 7). The Workbench rolled-up parts list was wrong: it counted every BOM child twice because the YAML `hasPart` and the SysML usage both became edges, so quantities were multiplied by 2 at every level (22,774 against 1,361). Fixed (WKB-020), and measured material is now listed with its unit (WKB-021).

The four BOMs share 85 assemblies. In 9 of them the same part number and revision has different quantities or pinned child revisions (e.g. 3754219 rev A02 uses 1.232 m of 82439-009-M in one BOM and 1.029 m in another). The first import wins; the later file now reports `EXISTING_DIFFERS`. Which is right is an engineering question.

What the assembly is missing: nothing joins the BOM to the EA product structure. The EA model has no part numbers on its physical elements (PN tag: 6 values in the mini model, one of them `59xxxxxx`; EA alias holds a part number on 11 elements, mostly BMID). Of 310 Field Station BOM part numbers none appears in an EA name, alias or PN. The Workbench Merge tab (WKB-017) can only offer name matches. The EA side has the products (Field Station OBJ-00375, Power Server LNR 820 OBJ-02558, KTR 420, KTR 350 CE IP55) but a different decomposition from the BOM (EA: electrical, enclosure, PCBA, kits; BOM: 3656063, 3704592, ...).

Open for the owner: the PN for each EA product and major assembly; whether BOM parts should become the leaf definitions under the EA blocks or stay a separate manufacturing structure that is only linked at the top; and whether the 3 remaining BOMs and the full all_boms_export history (172,454 lines, 16,472 part numbers, 95,773 lines archived) are in scope.

Rules: BOM-015, BOM-017, WKB-020, WKB-021.

## D-0041 — Workbench views, import checks, toolset version, usage naming

2026-10-21 · Spencer · Accepted (code changes); open items are his

Workbench: structure, design types, internal structure, function, states and requirements are separate views, so a state machine is not mixed into a parts tree and design subtypes are not mixed into composition (WKB-022). Sections and list groups fold (WKB-023). A measured quantity printed `NaN` for its unit because of a stray `+`; fixed.

Importer: a check that runs the whole translation in memory and lists the flags before anything is written (IMP-125); a version table of the vault's toolset against the importer's, with a tick box to update or not (IMP-126). The repo had no version, so every vault said `0.0.0-dev`; the release is now `0.9.0` and the Workbench `0.9.0`.

Naming, from reading the MDSE_v2_02git output: `+3.3VDC` and `3.3VDC` both became `_33VDC`, an unnamed `1` became `_1`, and the two ports called `a` on a wire became `a` and `a_2` with nothing to say which was the jacket and which the conductor (IMP-124). Quoted SysML names (`'+3.3VDC'`) would keep the name exactly but every Workbench reader and edit form matches plain identifiers, so they were not used.

Open for the owner: PDATA2 redefinitions (about 20 on the PT4 circuit alone) are still written as a second port beside the inherited one, because IMP-060 says redefinition is never inferred. The EA data is explicit, not inferred, so `port x :> parent.port` could be written where PDATA2 names the redefined port; that reverses IMP-060 and IMP-121 for this one case and is his decision.

Rules: IMP-124, IMP-125, IMP-126, WKB-022, WKB-023.

## D-0042 — Voltage names, unnamed parts, port naming still open

2026-10-21 · Spencer · Accepted (voltage, parts, objects); ports open

Voltages: V goes at the decimal point and the sign is a letter, `P` for plus and `N` for minus (option A): `+3.3VDC` is `P3V3DC`, `-3.3VDC` is `N3V3DC`. An unsigned voltage that starts a name also takes `P`. Unnamed parts: type plus index, `wire1`. Objects: the full title is kept.

Counts correction: the figures given on 2026-10-21 for untyped usages (1,178 ports, 2,929 parts) counted `part def` and `port def` lines as usages. The right figures from the MDSE_v2_02git output are 757 untyped of 2,928 ports (332 have no EA name, 420 are named) and 99 untyped of 2,384 parts.

Open: the port standard (flow and type in the name) and a bulk rename and retype sheet.

Rules: IMP-124, IMP-127.


## D-0043 — Workbench: draw a line on the canvas to add a relationship

2026-10-22 · Spencer · Accepted (owner request, chat)

1. **Gesture.** On the canvas preview, drag a line from one note card to another. After a moment the Workbench opens a dialog: a drop-down of the relationship kinds the two notes allow, the inputs that kind takes (name, quantity, direction), and the diff. Apply writes it; Cancel removes the line.
2. **Direction.** The line runs from the note that holds the relationship to the note it points at, as in the Edit lens: from a part to a requirement it satisfies. A line drawn backwards is not refused, because the generic kinds (allocated to, refines, traces to, depends on) work both ways; the dialog says which kinds would fit if it were drawn the other way.
3. **Same safety as the Edit lens.** The write is the Edit lens plan (WKB-009): previewed, applied on a click, refused if the file changed, undoable. The relationship goes into the source note's `## SysML v2` block (D-0003). A line is a picture and never becomes model meaning by itself.
4. **Refused lines.** A line that touches a card that is not a note in the vault (free text, a group card, a "not in vault" card), two ends on one note, or a pair with no kind that can be written now, is removed with the reason shown.
5. **Where it works.** The preview canvas only (the one scratch file). A saved canvas is an ordinary canvas.
6. **After Apply.** The line stays, labelled with the kind. It has no edit handle until the preview is opened again, because that is when the lines get their relationship references.
7. **Not yet verified.** Tested against the fake Obsidian API only. Removing or labelling a line is done by editing the canvas file while the canvas is open; real Obsidian may keep its own copy of the line and write it back.

Rules: WKB-024.


## D-0044 — Language catalog: corrections, standard-library concepts, modeling patterns, support levels

2026-10-23 · Spencer · Accepted (owner request, chat, from a language coverage review)

1. **Three groups.** Every catalog entry has a `category`: `language` (a construct of the SysML v2 textual language, 109), `library` (a concept from the SysML v2 standard library, written with those constructs, not a keyword, 12; each names its `library`) or `pattern` (a rule of use that decides which construct to pick, adds no syntax, 2; each lists the constructs it `recognizedAs`).
2. **New library concepts.** Conditional succession (a language construct, added to the language group), requirement derivation, causation, multicausation, trade study, verdict kinds, verification methods, quantities and units, rationale, issue, status and refinement metadata, shape items. Patterns: requirement decomposition, ownership versus reference.
3. **Corrections.** Succession: simple and guarded (`if`, `else`) are told apart. Use case: SysML v2 has no `extend`; MDSE writes an optional include (`[0..1]`) as a convention and the note says so. Individual definition and usage: `individual` is a prefix on an occurrence definition or usage, metaclass shown as `OccurrenceDefinition (isIndividual = true)`. The review's claim that `individual def` is not a construct was wrong: the grammar allows it.
4. **Four support levels.** Each note states, separately: documented, recognized by the Workbench scanner (tested), written by the importer (measured), accepted by a SysML v2 parser. The last is not established for any entry, because the pinned parser (IMP-068) has not been run on the examples. A listed construct is not a supported one.
5. **Model output.** Unchanged in this decision; derivation and refinement forms were settled in D-0045 (OD-09 closed).
6. **Confidence.** Examples were written from the specification grammar and library files as read through a summarizing fetch. Causation, multicausation, trade study subject, and verification method usage are the least certain forms. Treat them as unchecked until the parser has run.
7. **Not done.** Geometry beyond shape items, and the spec section number per entry, are not in the catalog. The live vault gets these notes when MDSE_v2_live next syncs from the base vault.

Rules: MOD-165, MOD-166.


## D-0045 — Native SysML v2 forms wherever they exist; the `live` rule tag

2026-10-23 · Spencer · Accepted (owner request, chat)

1. **Principle.** The language MDSE writes is as close to native SysML v2 as possible: a keyword, a standard-library element or standard metadata where one exists. A comment tag or MDSE convention is used only where SysML v2 has none. (MOD-168)
2. **OD-09 closed, option C.** Requirement derivation is written `#derivation connection derive_<original> { end #original ::> <original>; end #derive ::> <derived>; }` in the derived requirement's note. Refinement is written `#refinement dependency from <refining> to <refined>;`. (MOD-169, IMP-128, WKB-025)
3. **Old forms.** `dependency … // derivedFrom` and `// refines` are still read, so existing notes and vaults load. They are replaced by the native form when the relationship is edited in the Workbench; nothing rewrites them in bulk.
4. **Exceptions, each because SysML v2 has no native form.** `dependency … // trace`, `// dependsOn` and `// uses` (a trailing comment tag; the dependency itself is native). An optional use case written `use case x : Y[0..1]` where SysML v1 had `extend`. Provisional `tracesTo` links. These stay until a native form is found.
5. **Unverified.** The library names (`#derivation`, `#original`, `#derive`, `#refinement`) and the connection-with-two-ends layout come from the specification and library files as read through a summarizing fetch. The pinned parser (IMP-068) has not been run on them. If it rejects a form, the form changes here.
6. **`live` tag.** A rule line may carry `· live` after its Phase. It marks rules new or changed since the live vault's documentation was last updated, so the documentation updates can be found; the register CSV has a Live column. It does not change whether a rule binds. Applied to WKB-024, MOD-165, MOD-166 and the rules added here. The tag is removed once the live documentation is updated.

Rules: MOD-168, MOD-169, IMP-128, WKB-025.


## D-0046 — BOM import: findings from the real BOM set, two fixes made, data decisions opened

2026-10-23 · Spencer · Accepted (owner request, chat: "make sure this data can be brought in clean")

The importer's BOM path was run on the five workbooks in the the private engineering data store repository (four redlines and the 172,454-row flat export) in a scratch folder. Nothing from that data was added to this repository.

1. **Redlines.** All four import with no blocking error. Remaining findings: lines with no line number (about 5 per file), quantity 0 lines (6 to 43 per file), and one part number whose revision cannot be told. The same shared sub-assembly appears in two redlines with different quantities (for example wire lengths), so a second redline is left as it is with `EXISTING_DIFFERS`; that is correct, and the people who own the BOMs must reconcile the numbers.
2. **Flat export.** 12,076 parts and 30,699 usages import, but 2,513 parts are held back: 1,259 assemblies have more than one revision with lines (COMPETING_BOMS), 1,254 parts are pinned at different child revisions (REV_UNDETERMINED), and 748 lines are refused as duplicates (DUP_LINE). The export is an effectivity history, not a single BOM: 19,104 parent-revision-line keys repeat with different child revisions and From/To dates; for 77 % of them exactly one row has an open-ended To.
3. **Fixed now.** The export ends with a row of `x` in every column; it became a part note named `x`. It is now skipped (END_MARKER). `partNumber` was written unquoted for numeric part numbers and quoted otherwise; it is now always a string. Uid allocation was quadratic for BOM runs (every part shares one fallback stamp): the flat export took 189 s, now 64 s, with identical output.
4. **Not fixed, needs a decision (OD-10 to OD-13).** Scope of what comes in; how the current row and current revision are chosen; unit and state vocabularies; quantity differences between products.
5. **Data facts for those decisions.** Units differ by source: the flat export uses codes (ea, M, ML, ZST, Null, x), the redlines use words (Piece, Meter, Milliliters, "Piece (ZST)"). 39,033 flat rows carry a numeric child state (20, 30, 40, 50) instead of a name. Dates are text in mixed locales (for example `Mrz` for March) and `2/Jan/00` appears to be a default. The flat export holds older revisions of the four product roots than the redlines do, so the redlines are newer than the flat data for the same products.

Rules: IMP-129.


## D-0047 — BOM import: the owner's decisions on scope, revisions, units, dates, states and duplicates

2026-10-23 · Spencer · Accepted (owner, chat, after D-0046)

1. **Scope (OD-10).** Every part gets a note, for all products. (BOM-022)
2. **Latest revision (OD-11).** The latest revision is the active one; older revisions and old part numbers named in the BOM are identified in the part note, and the assembly note identifies the older revision it pins. The owner did not give an order for revisions; BOM-018 is an assumption (placeholders lowest, then letters, then the number) and every choice it makes is listed as `REV_BY_ORDER`. Lifecycle states are ignored (BOM-021).
3. **Replaced part numbers.** The new part number gets the note, with a `## Replaces` section naming the old one. The importer can only see this where a redline strikes out the old number; the flat export has no such marker. (BOM-023)
4. **Names and merging.** The file name is the part number. The part description is the `description` YAML property. The EA element is matched to its BOM part later and by hand: the two notes are joined with `aliasOf` and merged with the existing Workbench alias and merge operation (D-0034, MOD-167). Nothing new is built for that.
5. **Vocabularies (OD-12).** Units: BOM-019. Dates: BOM-020, text only. States: ignored.
6. **Different values (OD-13).** First imported is kept; the other is added as a `flagValue` callout for review (BOM-024, MOD-163). Within one file this is done in the assembly note. Across two files (the same assembly in two redlines) the first file's note stays untouched, so the difference is listed in the findings note as `EXISTING_DIFFERS`, not as a callout; writing a callout into an existing note is not done.
7. **Result on the real BOM set** (scratch run, nothing committed): the flat export now imports 14,539 parts and 50,200 usages with none held back (was 12,076 parts with 2,513 held back). 16,074 repeated lines are flagged for review. The four redlines import with the same findings as before plus the unit and date changes.
8. **Known weakness.** First-imported is not always the current row: in the flat export the first of a repeated line has no end date in only 18 % of cases (all revisions counted). The flag shows both so a person can choose, but a rule such as "prefer the row with no end date, else the first" would keep the right row far more often. Not adopted; the owner decides.

Closes OD-10, OD-11, OD-12, OD-13. Rules: BOM-009, BOM-016, BOM-017 (changed); BOM-018 to BOM-024 (new); MOD-163 (flagValue).


## D-0048 — BOM import: SysML relationships, manufacturer properties, import order and efficiency

2026-10-23 · Spencer · Accepted (owner, chat, after D-0047)

1. **Repeats.** Repeated lines in one assembly are treated as differing values: the first stays, the others are `flagValue` callouts for review (BOM-024, unchanged). The "prefer the row with no end date" change was not adopted.
2. **Order.** The newest BOMs go in first: the Field Station, KTR and LNR redlines, then `all_boms_export.xlsx`. Because the first note written wins, the redlines take precedence over the history export. (BOM-029)
3. **Efficiency.** A part number already in the vault is skipped without per-line findings; findings in the findings note are capped at 40 rows per code. (BOM-026, BOM-027)
4. **All relationships in SysML.** The `hasPart` and `references` YAML properties are no longer written on BOM notes, because the SysML usages say the same thing (the Workbench already counted each once). A drawing is a `ref item` usage typed by an `item def` in the drawing note, which now carries a small SysML block. A renumbered part is `dependency from new to old; // supersedes` (replaces the `## Replaces` section of D-0047). The Workbench reads a `ref` usage as a `references` edge (it was `hasFlow` for items) and `supersedes` as an edge kind. `supersedes` joins the comment-tag exceptions of D-0045, because SysML v2 has no replaces relationship. (BOM-025)
5. **Manufacturer data.** YAML properties `manufacturer1`, `mfgPn1`, `manufacturer2`, `mfgPn2`, and so on. (BOM-028)
6. **Unverified.** `ref item x : Type;` and the `item def` in a Document note have not been run through the pinned SysML parser. A renumbered part's `supersedes` dependency points at an unqualified `P_<old>` when the old part has no note yet; it is not rewritten when that note is imported later (the flat export), so a second pass or a Workbench fix is needed for those.

Rules: BOM-016, BOM-023 (changed); BOM-025 to BOM-029 (new).


## D-0049 — BOM import: stub notes for replaced part numbers, and the BOM sample is parser-gated

2026-10-23 · Spencer · Accepted (owner, chat, after D-0048)

1. **Stub notes.** A part number named as the previous number of another part, but listed in no BOM, still gets a note (no revision, head line says no BOM lists it). Otherwise the `supersedes` dependency of the new part would point at nothing. (BOM-030)
2. **Parser gate.** CI assembles a synthetic redline plus flat BOM through the real importer into one `.sysml` file and runs the pinned validator on it (`testing/fixtures/bom-sample`). This covers `part def`, usages with multiplicity and quantity, `ref item`, `item def` in Document notes, `#derivation`, `#refinement` and `supersedes`. Run 40040942222: accepted, all jobs successful. The parser job stays manual (`workflow_dispatch`, `parser=true`); run it again whenever the importer's SysML output changes.
3. **Still unconfirmed.** The revision order (BOM-018) against the PLM; cross-file differing values (findings only, no callouts); the 14.5k notes in one folder and the 1.2 GB Workbench index heap on the real set; the browser handling of the 48 MB file.

Rules: BOM-030 (new).


## D-0050 — BOM import: every note carries an import stamp, so later updates can be scanned without rewriting notes

2026-10-23 · Spencer · Accepted (owner, chat, after D-0049)

1. **Why.** The owner wants to re-run imports later to update parts and assemblies, with a scan, a list of changes, and approval by category or one at a time. For that the importer must know what it wrote last time; otherwise it cannot tell a changed BOM from a note edited by hand. The stamp has to exist when the notes are created, or about 16,000 notes would have to be rewritten later.
2. **The stamp.** Three YAML properties at the end of the frontmatter: `importSource` (the file name), `importedOn` (`YYYY-MM-dd`) and `importHash` (16 hex digits of the SHA-256 of the importer-owned content). (BOM-031)
3. **What the hash covers.** The `description`, `manufacturerN` and `mfgPnN` properties and the SysML block. Prose, callouts, `status`, `tags` and anything else a person edits are not covered. A later scan recomputes the hash from the note in the vault.
4. **How a scan will use it** (not built yet). Note hash equals stamp and the new BOM differs: proposed update. Note hash differs from stamp: a person changed it, so it is a conflict, never applied automatically. Categories, approval and apply are a separate piece of work and need no further format change.
5. **Limits.** The stamp says nothing about notes the importer did not write. Moving or renaming a note does not break it. Merging an EA note into a BOM note (D-0034) keeps the BOM properties and the SysML block, so the hash still matches unless the merge changed them. **Corrected in D-0052:** this was not true. The merge dropped the BOM properties and added the EA members to the same block.

Rules: BOM-031 (new).


## D-0051 — BOM import: update scan with approval by category or by item

2026-10-23 · Spencer · Accepted (owner, chat, after D-0050)

1. **What it does.** A later BOM file is read against the vault and the differences are listed without writing anything. The owner ticks a whole category or single items, and only those are written. It lives in the Importer, in a card of its own, next to the build step.
2. **Categories.** New part; new revision of an assembly; part description; manufacturer data; part source or drawing location; assembly line added; assembly line no longer listed; assembly line changed; drawing reference added or removed; new part number replaces an old one. Nothing is ticked by default. (BOM-032)
3. **Left alone, and listed.** A note whose owned content no longer matches its stamp (edited since the last import), a note with no stamp, and an assembly for which the file's latest revision is older than the vault's. These are never proposed. (BOM-033)
4. **Scope of removals.** A line is "no longer listed" only for an assembly that the file has lines for, at the revision the vault holds. A file that names a part only as a child removes nothing. Applying a removal deletes the line from the note's SysML block; the report note records it. A new revision of an assembly is one item that replaces the whole block, and the note keeps a line naming the replaced revision. (BOM-034)
5. **Apply.** An approved line that points at a new part brings that part's note with it. The stamp of a changed note is set to the hash of the merged content, so anything not ticked is offered again at the next scan. A report note `99_System/11_Import/BOM Update <date>` lists every applied change. There is no undo in the Importer; the report and the vault's own history (Obsidian Git) are the way back.
6. **Checked on the real BOM set** (scratch): the flat export imported as 16,472 notes; scanning the same file again proposed 0 changes and left 0 notes alone (16,472 unchanged). The scan takes about the same time as the import (one to two minutes on this machine).
7. **Not covered.** Values that differ within one file (the first-wins `flagValue` rule) are decided at import and not re-decided by the scan. Notes merged with an EA note are compared only on the BOM-owned content. Rename or move of a note is handled (the scan finds it by part number inside the note), but a note renamed to a different part number is a different part.

Rules: BOM-032, BOM-033, BOM-034 (new). BOM-029 (newest first, first wins) applies to the first load; the scan is how later files are brought in.


## D-0052 — BOM updates after the EA merge: the importer owns its own members, the model owns the rest

2026-10-23 · Spencer · Accepted (owner, chat, after D-0051)

1. **The scenario.** BOM and EA are imported, the EA note is merged into the BOM note, and later a new BOM arrives with new revisions or data. The update must not alter model data.
2. **What was wrong.** Tested on the synthetic vault: (a) the Workbench merge dropped the survivor's `description`, `manufacturerN`, `mfgPnN` and the import stamp; (b) the stamp covered the whole SysML block, which after a merge also holds the EA ports, `satisfy`, `connect`, `bind` and the specialization, so every merged part would have been "edited since the last import". Nothing was damaged (the scan held such notes back), but no merged part could be updated.
3. **Ownership by field, not by note.** The importer owns, inside a BOM part note: the properties `description`, `manufacturerN`, `mfgPnN` and the stamp; and in the SysML block the attributes `partNumber`, `revision`, `source` and `drawingLocation`, the part usages that carry `childRevision`, the `ref item` drawings and the `// supersedes` dependencies. Everything else (ports, satisfy, connect, bind, other dependencies, specializations, other attributes and usages, prose, callouts, `status`, `tags`) belongs to the model. (BOM-035)
4. **Stamp.** `importHash` now covers only the importer-owned properties and members, so it survives a merge. A person's change to an owned member or property is a conflict and is held back; a change to anything else is invisible to the update. (BOM-031, changed)
5. **Update.** A scan compares and an apply changes only owned members. A new revision replaces the owned members as a set, at the place of the first one, and leaves every other member where it is. A new usage cannot take a name the model already uses in that definition. A block the importer cannot read member by member (comments spanning lines, members not at the usual indent) is held back whole.
6. **Merge.** The surviving note keeps its plain properties; plain properties only the removed note has are carried over; the import stamp of the removed note never is. (WKB-026)
7. **Revisions are text.** `revision` and `childRevision` are always written as strings. A revision such as `-199` was written as a number before, losing its meaning; part number, source, reference designator, notes and dates are text too. Quantity and line stay numbers.
8. **Open.** OD-14: which composition is authoritative when the EA part and the BOM both describe an assembly's parts.

Rules: BOM-031 (changed), BOM-035, WKB-026 (new).


## D-0053 — Merge: the owner of each area is chosen at the merge, and recorded for later BOM updates

2026-10-23 · Spencer · Accepted (owner, chat, after D-0052). Closes OD-14.

1. **The owner's rule.** The BOM owns structure; the model owns how a part connects to other notes, its behavior and its requirements. At a merge that is the recommendation, and the owner can change it per area.
2. **Seven areas.** Part facts; Structure; Properties; Interfaces and connections; Behavior; Requirements; Other relationships. Part facts and Structure are the two a BOM can own. Each member of the SysML block belongs to one area by its keyword (`port`, `connect`, `bind`, `allocate` are interfaces; `state`, `action`, `transition` are behavior; `satisfy`, `verify`, `requirement`, `constraint`, `#derivation`, `#refinement` are requirements; `part` and `ref item` and `// supersedes` are structure; other dependencies and specializations are other relationships; the rest are properties). (BOM-035, changed)
3. **The chooser.** Choosing Merge on an alias pair shows the seven areas with the number of members each note has, and a selector per area: the surviving note, the removed note, or keep both. The recommendation is preselected: the BOM note for the two BOM areas, the EA note for the other five unless the BOM note already has members there (then keep both). With no BOM note in the pair, every area is "keep both", as before. "Merge all" uses the recommendations without asking. (WKB-027)
4. **What a choice does.** The owner's members and properties are kept. The other note's members of that area are not dropped: they are listed under `## Not carried over from <title>` in the merged note, as SysML text (and the properties as yaml), with the name of the owner. The EA note's own part usages therefore stay out of a BOM-owned structure and can be moved back by hand. Specializations of the removed note are added unless Other relationships is given to the surviving note.
5. **Recorded on the note.** If the BOM no longer owns Part facts or Structure, the merged note carries `bomOwns: [facts]`, `[structure]` or `[]`. No property means both. A BOM update compares and changes only the areas listed: with `[]` the note is listed as "the model owns every area" and left alone. (BOM-036)
6. **The stamp.** The merge recomputes `importHash` for what the BOM still owns, but only if the stamp matched before the merge; a note edited before the merge stays a conflict.
7. **Closes OD-14.** The composition question is answered by the owner's choice per merge; the default is that the BOM note owns structure.

Rules: BOM-035 (changed), BOM-036, WKB-027 (new).


## D-0054 — BOM updates: a hand edit marks the items instead of holding the note

2026-10-23 · Spencer · Accepted (owner, chat, after D-0053). Changes D-0051 item on edited notes and D-0053 item 6.

Reason (owner): people are not always right. A hand edit to BOM-owned content must not park the note, because a later BOM can be the correct value.

1. **What changes.** A note whose BOM-owned content no longer matches its `importHash` is no longer held with `CONFLICT`. It is scanned like any other note, against its current content.
2. **Marker.** Every item for such a note carries `edited: true` and the text `[edited since last import]` in its summary. Applying the item replaces the edit; for a new revision that is every BOM-owned member of the note. Nothing is ticked by default (BOM-032), so no edit is replaced without the owner's tick.
3. **The file's value is offered back.** An edited note is compared even when the file is unchanged since the import, so the BOM value is offered in place of the edit on every scan until it is applied or the note is brought in line. This is deliberate and will repeat for edits the owner wants to keep.
4. **Unchanged.** A note without a stamp (`NO_BASELINE`), an older revision in the file (`OLDER_IN_FILE`), `bomOwns: []` (`NOT_OWNED`) and a SysML block the importer cannot read (`CONFLICT`, now only for this case) are still left alone.
5. **D-0053 item 6.** A merge still recomputes `importHash` only if the stamp matched before the merge. A note edited before the merge is therefore scanned and marked, not a conflict.
6. **Not decided.** Whether an engineer can keep an edit without seeing it offered again (a re-stamp or an ownership change, the other options discussed) is left open.

Rules: BOM-031, BOM-033 (changed).

## D-0055 — BOM import: a part number named two ways is flagged, not silently resolved

2026-10-23 · Spencer · Accepted (owner, chat, after D-0054)

1. **Problem.** When one part number at one revision appeared with different names on several rows, the first row's name was used and the others were dropped without a word. The part note then showed one name with no sign that the file disagreed with itself.
2. **Decision.** The first name is still used (D-0047 is unchanged), and the importer raises one `NAME_CONFLICT` warning per part number, revision and side, naming the first name with its row and the other names with their row counts. The warning is for review; nothing in the note changes.
3. **What is not a conflict.** Names that differ only in case or spacing. A part's name as a parent is not compared with its name as a child, because the two columns follow different conventions.
4. **Part numbers already in the vault.** An import leaves such a part as it is (BOM-026) and raises nothing. An update scan reports it, because the scan compares the file with the vault.
5. **Not decided.** Whether the warning should offer a choice of name, and whether parent-side and child-side names should ever be compared. Both would need real BOM files to judge; none was used here.

Rules: BOM-037 (new).

## D-0056 — Data is added by default; a drop is decided at import, never silent

2026-10-23 · Spencer · Accepted (owner, chat, after D-0055)

Owner: "We are collecting data from multiple sources, we should not be dropping data unless decided during import. When importing new data or merging existing notes, the default should be to add data to the vault. Having the option to change the outcome for types of information and info on certain items will be important." The owner also asked for rules to be retired or rewritten as needed.

1. **Principle.** Data is added by default. An outcome that leaves data out or replaces it is a choice made at import, for a type of information or for a single item, and the importer counts every such choice. Where the importer leaves data out without a choice, it says so by name.
2. **Done in this decision.** The lines a file gives for an assembly at a revision older than its latest are kept in the part note body, not dropped (BOM-038). A `drop` option exists in the importer code and counts what it skips; it has no control in the page yet.
3. **Rules changed.** BOM-002 is retired: it said competing BOMs block interpretation, which D-0047 had already replaced. BOM-006 is rewritten, because "superseded revisions are not imported" dropped data. BOM-038 and BOM-039 are new.
4. **Still dropping or leaving out data, found by reading the importer** (not yet changed, each to be made a visible default-add or a choice):
   - A part number already in the vault is left as it is (BOM-026): new lines, other revisions' lines and manufacturer data in a later file are only listed as findings, not added.
   - The update scan ticks nothing by default (BOM-032); the principle asks for additions to be offered ticked and changes unticked.
   - Rows skipped as `ROW_NO_CHILD`, `ROW_NO_PARENT` and `ALT_NO_PRIMARY` keep only their row number in the finding; the row's content is not kept.
   - A redline row struck out with no replacement (`LINE_REMOVED`) is reported but its content is not kept.
   - Manufacturer data comes from the first line that uses a part; other lines' manufacturers and alternates are not read. **Confirmed with a probe and fixed the same day:** manufacturer data from every line that uses the part is now added, exact repeats once (BOM-028).
   - Lifecycle states are ignored by decision (BOM-021, D-0047); that is a decided drop and stays unless the owner changes it.
   - The `drop` option for earlier-revision lines, and the choice per type and per item generally, have no control in the page.
5. **Not decided.** The shape of the per-type and per-item choice in the page (a list of information types, each with add or leave out, and a per-item override in the scan).

Rules: BOM-002 (retired), BOM-006 (rewritten), BOM-038, BOM-039 (new).

## D-0057 — BOM update scan: additions are ticked by default

2026-10-23 · Spencer · Accepted (owner, chat, after D-0056). Changes D-0051 ("nothing ticked by default") and BOM-032.

1. **Each item has a kind.** An addition puts data in the note that it lacks (a new part, a new line, a new drawing reference, a replaced-part dependency, a part attribute the note did not have, a description the note did not have, manufacturer data that only gains pairs). A change replaces a value (a changed quantity, a new name over an old one, a new revision). A removal takes a line out.
2. **Defaults.** In the page, additions are ticked and changes and removals are not. A category whose items are all additions is ticked as a whole, so items beyond the 200 shown are included. In a category that mixes kinds, only the shown additions are ticked. Applying still needs the button and the confirmation, and nothing is written by the scan.
3. **Unchanged.** A hand-edited note still marks its items (D-0054); an addition to it is ticked, and the file's value offered back over the edit is a change and is not.
4. **Removals stay unticked** (working default set 2026-10-24 under D-0056, "the default is to add data": taking a line out is not an addition, and a redline strike is only one of the ways a line stops being listed). The owner can reverse this; it is one setting in `bom_update.ts`/the page. The per-type and per-item choice in D-0056 item 5 is not decided.

Rules: BOM-032 (changed).

## D-0058 — Earlier-revision lines reach existing notes through the update scan

2026-10-24 · Spencer · Accepted (owner, chat: "finish C2"). Extends D-0056 item 4 and BOM-038.

1. **New category `EARLIER_REVISIONS`.** The update scan compares the "Earlier revisions of this assembly" block the file would produce with the block in the vault note. Lines the note lacks are one addition per note, ticked by default (D-0057). Lines match on revision, line and child; the row number and wording after the child do not count.
2. **Replaced revision kept.** Applying `NEW_REVISION` writes the lines of the revision it replaces into the same block (as data, marked with the date and file), so they are not lost from the vault. A line already in the block is not repeated.
3. **Ownership.** The block is body text outside the import hash, so editing it never marks a note as edited. A note whose structure area is model-owned (`bomOwns` without `structure`) gets no such items.
4. **Unchanged.** Dropping earlier-revision lines remains an import-time choice (BOM-038). The EA tag, field and table drops stay as they are (owner, 2026-10-24).

Rules: BOM-032, BOM-038 (changed).

## D-0059 — Skipped BOM rows keep their content

2026-10-24 · Spencer · Accepted (owner, chat: "1", the first still-dropping case of D-0056 item 4). Applies D-0056.

1. **Kept, not counted.** Each row the BOM reader skips (`ROW_NO_PARENT`, `ROW_NO_CHILD`, `ROW_NO_LEVEL`, `ALT_NO_PRIMARY`, and a redline line removed with no replacement, `LINE_REMOVED`) is written with its cell text to a `Skipped rows` table in the BOM findings note, uncapped. A struck-out value is shown as struck. The findings table above it keeps its 40-row cap per code (BOM-027).
2. **Where.** The findings note under `99_System/11_Import`, not a part note, because a skipped row has no part to belong to. It is a report; a person can move the content into a note.
3. **Not covered.** END_MARKER rows (no data). Whether a skipped row should be offered back later by the update scan is not decided. Remaining D-0056 item 4 case: BOM-026 additions to parts already in the vault.

Rules: BOM-040 (new), BOM-027 (changed).

## D-0060 — BOM update apply keeps Source lines it did not write

2026-10-24 · Spencer · Accepted (owner, chat: "y", audit of BOM-026 data). Applies D-0056.

1. **Found.** Applying any item to a note replaced the whole `Source: EA` section with the generated one, so a line from an EA merge or one a person added there was lost. A note's body above the section was already kept.
2. **Rule.** Only the importer's own Source lines are refreshed (part number, name, BOM source, revision, source, revisions in the BOM, drawing location, alternates, previous part number, usage tags, replaced-revision lines). Any other line or paragraph in the section stays, after the importer's lines.
3. **Audit result, not changed.** Part and parent **lifecycle states** are read but written nowhere (BOM-021, D-0047), so a change in them is neither listed nor kept. Every other column tested (names, source, SSC, reference designator, notes, from, to, amount, unit, line, revision pin, manufacturer, alternates) produces an update item. Owner decision 2026-10-24 ("state can be dropped"): lifecycle states stay dropped; BOM-021 stands.

Rules: BOM-032 (changed).

## D-0061 — MDSE engineering model discipline

2026-10-24 · Spencer · Accepted (owner confirmation in MDSE_v2_live definition review)

The MDSE toolset is developed as an engineering model of itself rather than as a collection of notes. The six principles govern all current and future tool definitions: model before documentation; one semantic authority per reusable definition; only native SysML v2 relationships for SysML semantics; justified rather than artificial traceability; independent model/implementation/verification maturity; and MDSE's own model as a first-class user-validation case. A record may be Draft while the governing principles are Active. These principles add no new SysML relationship type and do not waive existing independent parser or acceptance gates.

Rules: +GOV-019 +GOV-020 +GOV-021 +GOV-022 +GOV-023 +GOV-024.

## D-0062 — Update scan page: tick by type

2026-10-24 · Spencer · Accepted (owner, chat: option "Per type, update scan only"). Settles D-0056 item 5 for the update scan; import-time and per-item choices before the first import are not built.

1. **Type boxes.** Above the categories the page shows Additions, Changes and Removals with their counts. A box ticks or unticks every item of that type, including items past the 200 shown. Additions start ticked, the others not (D-0057), unless the person's last choice says otherwise.
2. **Remembered.** The last choice of type boxes is kept in the browser (a convenience; the page works without it).
3. **Unchanged.** Category and per-item ticks still work and can override a type box; applying still needs the button and the confirmation (BOM-032).
4. **Not built.** An import-time choice per type (earlier-revision lines and skipped rows keep/drop on the page; `earlierRevisions: "drop"` is still an option of the reader only), and per-item choices before an import writes. Asking again if needed.

Rules: BOM-032 (changed).

## D-0063 — Review of BOM-001, 003, 004, 005; no assembly data in a child note

2026-10-24 · Spencer · Accepted (owner, chat review).

1. **BOM-001 approved, reworded.** A child part note holds no data about the assemblies above it. All usage data is in the parent. The importer no longer writes "Used at an older revision" into a child; the pin stays on the parent's usage (`childRevision`) and in the parent's `flagConflict` callout. BOM-011 is retired and the definition (MDSE_DEFINITION.md, BOM import, revision) is changed to match. Notes already written with that section keep it until a person removes it; the update scan does not touch it.
2. **BOM-003 approved.** Open point from the owner: an alternate was at one time recorded on its own line number (line 1xx beside line xx). The importer recognises an alternate only when its part number is blank and a manufacturer part number is given; a row with a part number is read as an ordinary line and would count its quantity. This is **not verified** against real data: no BOM with the pattern was available. Needs a sample file. **Settled by D-0064.**
3. **BOM-004 retired.** Order-independence is handled by defined rules and responses.
4. **BOM-005 retired.** Variants will be modelled with SysML v2 syntax; the proposal files are not in this repository.

5. **BOM-013 retired** (owner, 2026-10-24): it repeated BOM-003.

Rules: BOM-001, BOM-003 (now Active); BOM-004, BOM-005, BOM-011, BOM-013 (retired).

## D-0064 — Alternates on line 1xx beside line xx

2026-10-24 · Spencer · Accepted (owner, chat: "a common practice in our BOMs", option "Alternate of line xx"). Extends BOM-003; closes the open point in D-0063 item 2.

1. **Rule.** A row on line 101 to 199 whose line (number minus 100) exists under the same parent and revision is an alternate of that line, whether or not it has a part number. It is not a usage, adds no quantity and has no note of its own. Lines 1xx with no line xx stay ordinary lines.
2. **Kept.** The alternate is listed on the base line's `Alternates for line` entry in the Source section: part number, revision, name, manufacturer data, quantity and unit, its line and row.
3. **Reported.** Each case raises an `ALT_BY_LINE` warning, because a BOM that numbers genuinely past 100 would be misread. The shape of the habit was not verified against a real BOM (none was available).
4. **Existing vaults.** A note written earlier with such a row as a usage gets a "line no longer listed" item from the update scan (unticked, D-0057).

Rules: BOM-003 (changed); BOM-013 (retired, D-0063).

## D-0065 — File names, `name`, `aliases` and `partNumber`

2026-10-24 · Spencer · Accepted (owner, chat: `aliases` "as normally defined", `partNumber` kept, "Name is perfect"); folder depth Proposed. Reverses the V1 rule that ids never appear in file names.

1. **File name is the citation key.** A note is named by its `partNumber` when it has one, otherwise by its `id` (MOD-170). Reason: a BOM-first and an EA-first import write the same file, and manufacturing and requirement documents already cite these keys.
2. **`name`** is the current name; **`aliases`** keeps its normal meaning, other names only; **`partNumber`** is the query property for part numbers (MOD-171 to MOD-173). Tools show name, then description, then file name.
3. **BOM data is not renamed.** The BOM name column stays the `description` property (BOM-016); a BOM-only part has no `name` until a model element matches it.
4. **Folders.** The model's deep folder tree is reduced to a depth cap, with the full package path kept in the note (MOD-174, Proposed). The cap value is decided after the preflight histogram.
5. **Rules.** MOD-170 to MOD-174 added; MOD-036, MOD-031, MOD-107, IMP-015 rewritten; MOD-100 and MOD-109 retired. Unreviewed MOD-037 and MOD-040 (body `## Aliases` block) and MOD-108 (EA Alias) are to be aligned when the EA translator is changed.
6. **Not decided.** Whether the SysML `partNumber` attribute is dropped later (D-0003 says nothing is stored twice); the cap value.
7. **Build order.** Property dictionary and contract test (done: `schemas/properties.json`, `contract.test.ts`), BOM importer `partNumber` (done, with an update-scan addition for older notes), Workbench display (done, WKB-028), preflight depth report (done, in the page's check step), EA translator.

Rules: MOD-170 to MOD-174, WKB-028 (new); MOD-036, MOD-031, MOD-107, IMP-015 (changed); MOD-100, MOD-109 (retired).

## D-0066 — Step 03 reconcile obsolete Active governance statements

2026-10-24 · Spencer (Step 03 model-reconciliation instruction) · Accepted, limited to prior approved authority and removal of obsolete clauses

This reconciles five older source rules against D-0001 (MDSE_v2 tool authority), D-0003 (native SysML authority), D-0005 (direct main policy), D-0061 (self-model engineering discipline), current MDSE_v2_live scope, and the completed Step 02 independent SysML parsing baseline. It is a governance-document correction, **not** a new requirement approval, parser certification, or a decision on the proposed folder depth (MOD-174).

1. **Retire GOV-006.** The original Active wording authorized direct pushes to `Test_Vault_`; that repo is now historical. D-0005 explicitly continued the valid portion as GOV-001. The remaining single-topic review advice is historical process guidance, not a separate binding engineering requirement. Original REG-033/W-07 text is retained verbatim in the retired register and at the pinned live source reference.
2. **Retire GOV-018.** Its EA-package-folder mandate and historical empty-folder cleanup do not define the current SysML-v2 engineering vault. The managed `99_System` support requirement is carried by the clarified GOV-017. The exact model folder depth stays Proposed under MOD-174, not silently approved. The original REG-050/W-04 text remains in the retired register and pinned live reference.
3. **Rewrite DAT-002, preserving the security constraint.** Public source and the public MDSE self-model may exist, but protected customer/product source data and private real imported models may not. Replace the trailing claim that `Test_Vault_` is tooling authority with the already-accepted GOV-005/`MDSE_v2` boundary. The original REG-053/V2-25 wording is preserved in the historical live reference and in this decision's cited source snapshot.
4. **Clarify GOV-017.** Retain phase-one single-vault scope and deferral of cross-vault relationships; remove Test_Vault_ workspace status as a present-tense operating instruction. Preserve `99_System` managed support without turning the self-model into governance/tool-source authority.
5. **Clarify DAT-001.** Extend its public-repository restriction explicitly to current public repositories. Limit claims of independent parsing to syntax and reference-resolution acceptance, not complete engineering semantic or verification acceptance.

Historical authoritative source for all five preceding Active wordings: [RULESET.md at bcdb25a11efa](https://github.com/spencerskelly/MDSE_v2/blob/bcdb25a11efa3ea14ba343949b01f797553c044d/governance/RULESET.md). Live `70_Rule_References` and `71_Rule_Analysis` retain separate pinned snapshots. Existing `REQ-31011`, `REQ-31012`, `REQ-31028`, `REQ-31029`, `REQ-31030` and `REQ-31036` remain historical Draft candidates with no new positive verification targets; no SysML semantic relationships are manufactured. Historical original status does not indicate current binding authority.

Rules: −GOV-006, −GOV-018; ~DAT-002, ~GOV-017, ~DAT-001. No other rule changes are made. MOD-075/MOD-076 and other stale active V1 relationship wording remain separate scoped review items, not silently modified by this governance-only reconciliation.

## D-0067 — Model folder depth cap of 6

2026-10-24 · Spencer · Accepted (owner, chat: "Let's place the cap at 6 folders deep. After import, I might perform some manual changes"). Settles MOD-174 and the cap value left open in D-0065.

1. **Cap.** The EA translator writes model notes at most 6 folders deep (`folderCap`, default 6, 0 = no cap). A deeper note sits in its ancestor folder at depth 6.
2. **Nothing lost.** A note whose package path is cut gets a `- Package: A / B / C / …` line in `Source: EA`. An element with children keeps its own folder only while that stays within the cap; the parent link is in the SysML and links, not the folder.
3. **Re-import.** A note already in the vault keeps its path (existing path wins), so manual moves after the import are kept.
4. **Not covered.** The source ledger's `target_file` for Package rows still shows the uncapped folder. The report's depth table counts a cut note at its package depth; element nesting beyond the package is not counted. Not checked against the real model: the cap was chosen without the preflight histogram.

Rules: MOD-174 (Active).

## D-0068 — Superseded part numbers are aliases

2026-10-24 · Spencer · Accepted (owner, chat: "aliases will remain as a method of including alternate names for this note, it could also be used for superceded part numbers, allowing a historical number to be identified"). Confirms D-0065 and extends MOD-172.

1. **Aliases.** When a BOM shows a part number replacing an earlier one (struck-through number in a redline), the new part's `aliases` lists the old number. The old number's own stub note stays, as before (BOM-023).
2. **Update scan.** Approving a SUPERSEDES item also adds the old number to the note's `aliases`. Names already in `aliases` are kept; none are removed.
3. **Confirmed unchanged.** BOM note file name is the part number; a model note's file name is its id; `name` comes from the model element name and a BOM note has none; the Workbench shows `name`, else `description`, else the file name (MOD-170, MOD-171, WKB-028).
4. **Workbench (built).** Canvases and every view already take their text from the shown name (name, description, heading, file name). Search and the table filter now also match the file name, part number and aliases. New notes made in the Workbench are named by id, with the typed title stored as `name`.
5. **Not covered here.** A note imported before this decision gets the alias only when a SUPERSEDES item is approved again; that case and the update path are not covered by an end-to-end test (no redline fixture in the update tests).

6. **EA translator (built).** A translated note's file is its id. `name` is the exact EA name, `aliases` holds the EA alias when it differs from the name, `partNumber` comes from the EA tag `PN` or `Part Number`. `- Name:` and `- EA alias:` lines are no longer written; the PN tag line stays in Source for WKB-017. Links in Source lines and in properties are written `[[id|name]]`. The package rows of the source ledger now show the capped folder.
7. **Model notes keep the id even with a part number.** MOD-170 and MOD-173 are narrowed: only BOM parts are named by part number, so a model note and a BOM part for one part do not clash; the merge in WKB-017 joins them.
8. **Not covered.** Whether the tag is really called `PN` or `Part Number` in the real model (taken from WKB-017, not verified). The Boundaries and Unplaced Review Items notes are still named by title. A vault already imported keeps its old file names; re-import offers `name`/`aliases`/`partNumber` as changes, and that path was only exercised by the existing update tests. Rules MOD-037, MOD-040 and MOD-108 are reworded here but remain Unreviewed.

Rules: MOD-037, MOD-040, MOD-108, MOD-170, MOD-173, IMP-015, WKB-010, WKB-028, MOD-172.

## D-0069 — Step 03: scope relationship endpoint and inverse rules to the SysML v2 authority boundary

2026-10-24 · Spencer (continuation of the Step 03 governance-reconciliation instruction) · Accepted — clarification of already approved D-0003/D-0061; OD-01 classification remains open

1. **MOD-075 rewritten.** Its 2026-10-22 Active source wording made every relationship endpoint subject to the V1 `relationships.yaml` catalog. That cannot govern SysML v2 definitions, typings, owned usages or connections. Native SysML semantics and the accepted parser/model validation govern their endpoints. Only explicitly approved MDSE-only YAML relationship kinds may use YAML from/to restrictions. The existing `relationships.yaml` inventory contains V1 entries and remains under revision until OD-01 is decided. No individual legacy field is accepted merely because it appears in the file.
2. **MOD-076 rewritten.** SysML v2 relationships cannot have a second forward/inverse record in YAML; Workbench must derive reverse navigation from native model text/index projections. For non-SysML MDSE-only relationships, historical forward/source authority and optional derived inverse maintenance remain applicable **only after that relationship has been classified in OD-01**. No broad prohibition or approval of MDSE-only inverse storage is inferred. The old Nodian attribution is historical and not a current separate writer.
3. **History preserved.** The original MOD-075 (REG-021/W-272) and MOD-076 (REG-022/W-275) wordings are retained in `MDSE_v2_live/70_Rule_References` at the pinned `bcdb25a11efa` ruleset snapshot; analyses, Draft `REQ-31102`–`REQ-31104`, and `VER-31053`/`VER-31054` keep their identifiers and original clauses as history, not new authoritative requirements.
4. **Limits.** No new native SysML relationship form is introduced. `governance/schemas/relationships.yaml` is not pruned in this decision: OD-01 still requires a field-by-field owner disposition and importer/Workbench compatibility checks. `IMP-115` provisional `tracesTo` versus D-0010 `flagLink`, and MOD-028 relationship-field ordering versus D-0003, require follow-up. Do not silently rewrite these mappings under this decision. No engineering verification case is executed.

Rules: ~MOD-075, ~MOD-076. OD-01 remains open. (D-0003, D-0010, D-0061)

## D-0070 — Step 03: flagLink, not provisional tracesTo, for unresolved MDSE-note relationships

2026-10-24 · Spencer (continuation of the accepted Step 03 reconciliation plan) · Accepted — implements earlier D-0010 and clarifies the D-0045 exception

1. **Resolve the inconsistency.** D-0010 expressly retired the provisional `tracesTo` relationship field (REG-024) in favor of `flagLink` evidence. D-0038/D-0039 left the specific Issue/Change connector mapping open and IMP-115 later introduced an active importer fallback to `tracesTo`. D-0045 section 4 carried that provisional relation as a permitted MDSE exception. **That final `tracesTo` exception is superseded for new writes by this decision; the other D-0045 exceptions are unchanged.** Historical decisions are not edited.
2. **Importer behavior.** A connector from or to a non-SysML MDSE note emits `describes`, `affects`, `dependsOn` or non-SysML `hasChild` only when the approved current mapping determines its meaning. If it does not, the importer writes **no `tracesTo` YAML and no native SysML relationship**. Instead it creates a `flagLink` callout linked to the original EA connector GUID, endpoints and family, with a Source: EA review line, and one `deferred_review` ledger row with `PROVISIONAL_LINK`. Nothing is silently dropped or falsely marked native.
3. **Legacy data are not destroyed.** Older generated vaults may contain `tracesTo`. Existing values remain readable as historical evidence; no bulk deletion/conversion is authorized here. Their remediation must identify the original source and choose a correct native relation, a justified MDSE-only relation, or a retained unresolved `flagLink`. OD-01 still governs the complete field inventory, schema removal and round-trip migration.
4. **MOD-028 scoped.** Historical ordering of `relationships.yaml` fields is only applicable to explicitly approved MDSE-only YAML fields. It cannot govern SysML-native relationships or a legacy field that OD-01 has not classified. This is a clarification of D-0003/MOD-117 rather than a field-by-field OD-01 decision.
5. **Tests and acceptance boundary.** Importer synthetic tests must distinguish an approved descriptive YAML relation from an unresolved connector; check that no `tracesTo` is emitted, that its connector is a persistent `flagLink` and `deferred_review` record, and that existing accepted note links remain. This does not approve arbitrary Issue/Change endpoint relationships, execute verification cases or modify the 583 native SysML model definitions in `MDSE_v2_live`.

Rules: ~IMP-115, ~MOD-028. MOD-073 remains Active, REG-024 remains Retired. D-0045 is superseded only for its provisional `tracesTo` exception. OD-01 remains open.

## D-0071 — The importer page re-reads the vault and refuses to replace a different note

2026-10-24 · Spencer · Accepted (owner, chat: the folder was left on its first selection and the page still believed there was no vault). Fixes the cause of the duplicate ids found in the first real BOM import.

1. **Cause.** The page decided "vault or no vault" once, when the folder was picked. A folder that was empty then stayed "no vault" after the first write, so later runs built a new vault: ids restarted at 1, base files and `vault_uid` were rewritten, and notes for parts already present were replaced. In the first real import this gave 381 ids shared by 1,075 notes and 705 unresolved child references.
2. **Re-read.** The page reads the folder again before each check, import, update scan and update preview, and after each write (IMP-130).
3. **Refuse.** A write is refused as a whole when a note would replace a different note on the same path or reuse an id held by another note. Nothing is written in that case.
4. **Not covered.** The vault already imported is not repaired by this; it needs a clean re-import. A vault-wide duplicate-id check in the Workbench review queue is still to be done. Merging "Add to existing vault" and the BOM update scan into one flow is still a proposal.

Rules: IMP-130 (Active).

## D-0072 — BOM parts are sorted by description words, child lines and make or buy

2026-10-24 · Spencer · Accepted (owner, chat: "let's bring in categories to help organize"; sort order "description words, has children, make/buy"; property named `bomCategory`). Settles the layout of `BOM/Parts` after the first real import put 14,229 parts in one folder.

1. **Sort order.** `BOM/Parts/<category>/<Assemblies|Parts>/<buy|make|other>/<PN>.md`. Drawings stay in `BOM/Drawings`.
2. **Category.** An ordered table of 15 categories, each with description words, first match wins, whole words only; no match is `Uncategorized`. On the 14,229 parts of the first import the table placed 84% (measured before this build, on the draft table). The table lives in `tools/importer/src/bom_category.ts`; a vault-owned copy the owner can edit is a later step.
3. **Properties.** `bomCategory` and `bomRole` (final, sub, part, unused) are written on every BOM part note and listed in the property dictionary. Neither is in the ownership hash.
4. **Updates.** The update scan offers them as one CATEGORY item. `bomRole` is only ever added, never changed, because one BOM file cannot know every parent. An existing note keeps its path.
5. **Findings.** The Findings note gives the count per category and the count left in `Uncategorized`.
6. **Not covered.** What `ssc` (A, B, C) means, and whether number ranges like 35xxxxx mean a kind of part, are unknown and not used. The categories have not been checked by a person against the real parts. `bomRole` for a part used only in BOMs not yet read says `final` or `unused` until they are read. A finalASM folder was not made; `bomRole: final` is the way to list them.

Rules: BOM-016, BOM-041, BOM-042 (Active).

## D-0073 — Step 05: native ownership for behavioral sequencing and no provisional Workbench trace creation

2026-10-24 · Spencer (continued approved v2 relationship mapping) · Accepted — implementation correction under D-0003, D-0010, D-0069, D-0070; outstanding endpoint roles remain under OD-01

1. **IMP-116 native ownership.** For EA ControlFlow/StateFlow, a shared typed owning context permits the already-approved native `succession`/`transition` syntax with trigger, guard and effect. Without proven owner/compatible endpoints, a YAML `precedes` link would duplicate or invent SysML-native temporal meaning. Instead, the importer retains the original connector as `flagLink` and `deferred_review` (`FLOW_NO_COMMON_OWNER` when both definition notes exist, otherwise `FLOW_ENDPOINT_NOT_USAGE`), preserves the connector GUID and endpoints in its ledger/callout, and copies any trigger, guard and effect into Source: EA review evidence. This supersedes only the historical YAML fallback clause of IMP-116; do not delete old imported `precedes` values without an explicit migration review.
2. **Workbench provisional trace choice.** The choice previously labeled `traces to` was described as a relationship with no selected meaning. That is exactly the case D-0010/D-0070 require to remain a `flagLink`; new model-editing operations must not manufacture a `dependency … // trace` for unknown semantics. Mark this choice historical/read-only for new add/draw/edit operations and prevent direct API bypass; preserve scanning, display and deletion of existing explicit or historical trace statements. This does not prohibit an independently justified, explicit SysML dependency with real semantics.
3. **No wider OD-01 claim.** Existing native `dependsOn` modeled dependency, approved nonmodel `hasChild` and current use-case `participants` remain as inherited; those fields still require endpoint-specific classification, code tests and an owner decision where ambiguous. No arbitrary EA Association is converted to a port connector or native use-case subject. No Workbench simulation or full real QEAX round trip is claimed.
4. **Tests.** Importer fixture asserts that the cross-owner flow leaves `flagLink`, no new `precedes` YAML, `deferred_review` with GUID, and guard evidence. Workbench tests refuse new provisional trace and refuse retagging another dependency as provisional, while preserving legacy scanned statements.

Rules: ~IMP-116. Related: MOD-073, MOD-117, IMP-098, IMP-115. OD-01 remains open.

## D-0074 — A redline update does not clear dates or categories it has no data for

2026-10-24 · Spencer · Accepted (owner, chat: the first redline scan after a clean import proposed to remove the categories). Applies D-0056 (add data, do not drop it) to the redline layout.

1. **Cause.** The first redline scan proposed 1,153 changes. 441 turned a category into `Uncategorized` because the sheet gives no name for those parts and the category was worked out from nothing. 294 turned an `effectiveFrom` date into blank because the redline has no date columns.
2. **Category.** `bomCategory` is offered only when the file gives a description for the part (BOM-043).
3. **Dates.** In a redline update the dates the vault holds for a line are carried into the line the update writes, so they stay even when other changes to the line are applied.
4. **Not covered.** About 150 "new revision" items are in the same scan; at least three of them (`87411`, `89059`, `89059-52`) differ only by a leading dash (`-F01` against `F01`). What the dash means is not known to me, so revisions are still compared as written. The "Manufacturer data changed" group mixes additions and changes under one title; only the Tick by type boxes tell them apart. Whether the 249 manufacturer items are correct is not checked.

Rules: BOM-043 (Active).

## D-0075 — The category table has a second tier of abbreviations that only places parts the first tier did not

2026-10-24 · Spencer · Accepted (owner, chat: "let's make improvements to the toolset"; the words were proposed from the Uncategorized descriptions of the reviewed import). Extends D-0072.

1. **Second tier.** Seven rules are added after the 15 of D-0072: CAP RES UF (Electronic components), H07V (Wire), LFLEX (Cables and harnesses), LIST SPARES (Documents), RELIEF RING GUIDE RAIL (Enclosures and mechanical), J1772 (Connectors and terminals), CHARGE CONTROLLER SYSTEM GSE (Chargers and systems).
2. **Order.** They sit last, so a part a first-tier word already places keeps its category. Measured on the 14,199 reviewed descriptions (not stored here): Uncategorized falls from 2,182 to 1,636, and no other category loses a part.
3. **Not covered.** The reading of each word is a guess from the descriptions and has not been checked against the real parts by a person. QMM, DBU, HZ, VAC, KW and AC were not used (QMM and DBU are not understood; the others are ratings, not part kinds). A vault-owned rules file is still a later step.

Rules: BOM-041 (Active).


## D-0076 — The category list is a note in the vault that the owner edits

2026-10-24 · Spencer · Accepted (owner, chat: "let's make improvements to the toolset … start at the top"; the first item was the vault-owned rules file named in D-0072 item 2 and D-0075 item 3).

1. **File.** `99_System/06_Config/BOM Categories.md`, one rule per line written `- Category name: WORD WORD`. Order is priority; the first rule with a word in the description wins; the same category may repeat. It ships in the Base Vault with the built-in table, so a new vault has it. It is a seed file (D-0024): a vault update adds it when missing and never overwrites it.
2. **Use.** Each BOM run reads the file from the vault (or from the files the same run is about to write) and uses it in place of the built-in table. A vault without the file uses the built-in table. The BOM update scan inherits it, so its CATEGORY items follow the file.
3. **Bad file.** One unusable line (a category that cannot be a folder name, no words, a word under two characters or starting with a digit, a rule for `Uncategorized`) means none of the file is used. The built-in table applies and a `CATEGORY_RULES_BAD` warning names the lines. A partly read file could silently move parts.
4. **Not covered.** Editing the file does not move notes already in the vault; the update scan offers their new `bomCategory`. No Workbench screen edits the list; it is an ordinary note. The built-in table is still the default and still lives in `tools/importer/src/bom_category.ts`.

Rules: BOM-041, BOM-044 (Active).

## D-0077 — The write check reads ids and uids from the frontmatter only

2026-10-24 · Spencer · Accepted (owner, chat: pasted log of an EA import into the review vault that stopped with "id REQ-00042 already belongs to 99_System/02_AI/AI_INSTRUCTIONS.md").

1. **Cause.** The clash check added in D-0071 (IMP-130) took the first `id:` line anywhere in a vault file. `AI_INSTRUCTIONS.md` shows an example `id: REQ-00042` in a code block, so the real note REQ-00042 looked like a duplicate and the whole write was refused. Nothing was written.
2. **Fix.** An `id` or `uid` counts only inside the frontmatter block at the top of a file. A file without frontmatter holds none.
3. **Not covered.** Other places that read `id:` with a line pattern (the BOM reader looks only at notes that carry a BOM part number) were not changed. Only this check was seen to fail.

Rules: IMP-130 (Active).

## D-0078 — The Workbench can search for notes and place the ticked ones on a canvas

2026-10-24 · Spencer · Accepted (owner, chat: "a workbench function to add elements from a search … search a word or phrase and all elements with that in the name or description would list. I could then select some or all to place on a canvas").

1. **Lens.** A "Pick notes" lens in the panel, and a "Pick for canvas" tab in the standalone Workbench. It takes a word or phrase and an optional type. A note is listed when every word is found in its name, description, id, part number or aliases (not case sensitive). Up to 500 are listed; the count of all matches is shown.
2. **Choosing.** Each row has a tick box; "Tick all listed", "Untick listed" and "Clear all" act on the list. Ticks survive a new search, so a canvas can gather notes from several searches.
3. **Canvas.** "Place on canvas" writes the ticked notes to the same single scratch preview as every other canvas (the preview and Save canvas… behave as for the other canvases). Cards are in a grid, at most 6 across and 200 in all; a requirement shows its wording as on other canvases (IMP-097). Relationships that run between two ticked notes are drawn unless the person unticks "draw relationships". Nothing is added to the model; the canvas is disposable (D-0003).
4. **Not covered.** No fuzzy matching or ranking by closeness. No "also add the neighbours of the ticked notes". The scratch canvas holds one view at a time, so a second Place on canvas replaces the first until it is saved.

Rules: WKB-029 (Active).

## D-0079 — Cards on a canvas are spaced three card sizes apart

2026-10-24 · Spencer · Accepted (owner, chat: "spacing between elements should default to triple the width or height of the notes on the canvas").

1. **Spacing.** On every canvas the Workbench writes (a view from a note, and a canvas from Pick notes), the space between neighbouring cards is three card widths across and three card heights down. A card is 280 by 90; the gaps are 840 across and 270 down. Before this the gaps were 120 and 40.
2. **Taller cards.** A requirement or group card is taller than 90. The gap stays 270 below it; it is based on the standard card, not on that card, so the spacing is the same everywhere.
3. **Default.** It is a default, kept as one constant (`SPACING` in `canvas.ts`). There is no setting for it yet; a canvas the person rearranges keeps their layout.
4. **Not covered.** A setting in the panel to change the multiple. Canvases already saved keep their old spacing.

Rules: WKB-030 (Active).

## D-0080 — Notes picked for a canvas are boxed by type

2026-10-24 · Spencer · Accepted (owner, chat: "when notes are added to the canvas, can they be grouped according to their supertype? They show up in a giant line and it's difficult to navigate").

1. **Reading of "supertype".** The note's `type` (Object, Requirement, Behavior …), of which `subtype` is the finer kind. The specialization hierarchy (a note that `specializes` another) was not used. If that is what was meant, say so.
2. **Layout.** Canvas from Pick notes: one labelled group box per type, labelled `<type> (<count>)` and coloured like the type's cards. Boxes are in type order and stacked top to bottom, so the canvas grows down, not across. Inside a box the cards are a grid at most 4 across, in subtype then name order, spaced as in D-0079. At most 200 cards in all, as before.
3. **Switch.** "group by type" is ticked by default; unticked gives the single grid of D-0078 (at most 6 across).
4. **Not covered.** Other canvases (a view from a note) are laid out by distance from that note and are not boxed. No grouping by subtype, folder or specialization. Dragging a card out of its box does not change the note.

Rules: WKB-029 (Active).

## D-0081 — A canvas card is named by the name or description, with the part number or id small beneath

2026-10-24 · Spencer · Accepted (owner, chat: "the elements [should] be named by the name or description field, in that priority order. the part numbers are not so useful for users (part number or ID in smaller font under the name, in that priority order)").

1. **Card text.** Every note card on a canvas the Workbench writes shows the note's name, else its description (the shown title of WKB-028, cut at 90 characters), in bold, and under it in small type its `partNumber`, else its `id`. A line is left off when it would repeat the name. A requirement card keeps its subtype and wording (IMP-097) under the same two lines.
2. **Text cards, not file cards.** To show a name that is not the file name, a note card is a text card whose first line is a link to the note (`**[[path|name]]**`). The link opens the note; the Workbench reads which note a card stands for from that link (as it already did for requirements), so a line drawn between two cards still becomes a relationship. A person can still add Obsidian file cards by hand; they are read as before.
3. **Height.** A card grows to fit a long name; spacing between cards stays based on the standard card (D-0079).
4. **Not covered.** I could not look at the canvas in Obsidian from here. The small type is written as `<small>` in the card text; whether Obsidian shows it smaller than the name in a canvas card is not verified. A file card showed a live preview of the note's text; a text card does not.

Rules: WKB-031 (Active).

## D-0082 — Choosing a note card on a canvas selects it; related notes can be added to the canvas

2026-10-24 · Spencer · Accepted (owner, chat: "when i select a note in the canvas, workbench should switch to viewing that note. when a note is selected, I'd like the ability to add related notes to the canvas").

1. **Selection follows the canvas.** After a click or key press in a canvas, if exactly one card is chosen and it stands for a note in the index (a text card whose first line links the note, or a file card), that note becomes the Workbench's selected note and the panel shows it. Obsidian has no event for canvas selection, so the plugin looks a moment after each click or key press; it reads the canvas's own `selection`, an internal that Obsidian does not document. Not verified in Obsidian from here; the test uses a stand-in with the same shape that the existing line-editing already reads.
2. **Related notes.** The Note lens has a section "Add related notes to the canvas" listing every note joined to the selected one by a resolved relationship in either direction, with the kinds that join them. A "+" adds one; "Add all N related to canvas" adds them all.
3. **Placement.** New cards go in columns to the right of the selected note's card, with a gap of three card widths (D-0079), at most 8 to a column, and move right until they overlap no card. A note already on the canvas is not added again. When the selected note's card is not on the canvas the cards go below everything. Lines are drawn between each new card and every note on the canvas it relates to, and are marked as the Workbench's own so they are not mistaken for lines the person drew.
4. **No preview open.** The selected note and the chosen ones make a new preview canvas.
5. **Not covered.** Only the temporary preview canvas is changed; a canvas the person saved or made by hand is not. Relatives of relatives (more than one step) are added by selecting a new card and adding again. A card removed from the canvas is not removed from the model.

Rules: WKB-032 (Active).

## D-0083 — Adding notes to a canvas leaves the cards that are there and puts related notes together

2026-10-24 · Spencer · Accepted (owner, chat: "when notes are added to a canvas, the existing notes remain where they are. when notes are added that have relationships, they should be placed near each other").

1. **Nothing moves.** Adding notes never moves, resizes or removes a card already on the canvas. Pick notes' "Place on canvas" now adds to the open preview instead of replacing it; a new button "New canvas" replaces it (boxed by type as in D-0080 when that is ticked). The boxes by type apply to a new canvas only. With no preview open, "Place on canvas" makes one.
2. **Placement by relationship.** Each new note is placed beside a note it relates to, one step (a card plus the gap of D-0079) away, to the right first, then below, above and left, and outward when those are taken. It goes beside that note's card when the note is on the canvas, else beside the new note it relates to, so a chain or tree of new notes spreads outward from where it joins the old cards. A note related to several placed notes takes the free place nearest to all of them. A new note related to nothing placed goes in free space below the existing cards, one cluster of related notes after another, six places across. Nothing overlaps.
3. **Lines.** Replaces the column placement of D-0082 item 3; lines are as there, and are left off when "draw relationships" is unticked.
4. **Not covered.** A note with very many relations fills the places around it, so some of its relations are a few steps away (the test allows five). Placement is by relationship only, not by type or name. The first note placed decides where a cluster goes; the layout is not optimised as a whole.

Rules: WKB-032 (Active).

## D-0084 — Three menus in the panel; the cards chosen on a canvas drive it; common related notes

2026-10-24 · Spencer · Accepted (owner, chat: "When I select a note in the canvas, the workbench pane still remains on a single element. I need to be able to select a note and perform functions from it. I also want to be able to select two or more elements and show a list of common related elements. I'd like different ways to view the note details under one drop-down, and ways to view model details under another drop-down. methods of editing the canvas should be under another drop-down").

1. **Three menus** replace the row of lens buttons: **Note** (Note, Structure, Design types, Internal structure, Function, States, Requirements, Edit), **Model** (Dashboard, Tables, Review) and **Canvas** (Pick notes, Common related). The menu holding the current view shows its name and is highlighted.
2. **Reading the canvas.** D-0082 looked for the chosen cards only after a click or key press, which in your Obsidian did not switch the panel (the cause is not known; I could not run Obsidian). The plugin now also looks every 300 ms at the last canvas that was in front, so choosing a card works even when the click is missed and when the panel itself has been clicked since. It reads the canvas's `selection`, an undocumented Obsidian internal. If it still does not follow, the internal differs in your version and I need to see what it exposes.
3. **One card** chosen: that note is selected and the panel shows it in the Note or other Note-menu view you were in, with all its functions, including Add related notes to the canvas. **Two or more**: the panel opens the Common related lens, listing the chosen notes, the notes related to all of them, and (with three or more chosen) those related to at least two, each with the kinds that join it to each chosen note. "+" and "Add all" put them on the canvas, between the chosen cards (D-0083). A new single choice leaves the Common related lens for the Note lens.
4. **Not done.** The pop-up over a chosen card that was offered "if it helps in separation". The menus and the Common related lens cover the separation; a pop-up needs Obsidian's canvas internals for its position and I cannot test it here. Say if you still want it.
5. **Not covered.** Choosing edges or groups. The standalone Workbench page keeps its own tabs. The Edit lens edits the model, so it sits under Note, not Canvas.

Rules: WKB-033 (Active).

## D-0085 — Direct parts or full tree; add shown notes to the canvas; placement by what the notes are

2026-10-24 · Spencer · Accepted (owner, chat: "two options to show structure of an element, one with a full tree, one with only direct parts. When structure, behavior, requirements, states tab is open, there should be the option to add some or all elements shown to the canvas. When adding elements to a canvas: parts should be placed under the assembly; specialized elements should be under the general element; requirements should be under use cases; functions should be under requirements; objects should be under functions; test cases should be under requirements").

1. **Structure.** A menu on the Structure view: "Full tree" (the default, as before) or "Direct parts only" (the parts the note owns itself, one level). The rolled-up parts list and where-used tables are not changed by it.
2. **Add to canvas.** On the Structure, Function, States, Requirements, Design types and Internal structure views each table row that stands for a note has a tick box. "Add ticked to canvas" puts the ticked notes on the canvas preview; "Add all N shown to canvas" puts every note the tables list there (the selected note included, so it is the top of what is added). The notes shown in other columns of a row (what satisfies it, who performs it) are not added unless they have a row of their own. At most 200 at a time. Ticks clear when the view or the selected note changes.
3. **Placement by direction.** Added to D-0083's rule that a new note goes beside a note it relates to, and nothing already there moves: where the pair is joined decides which side.
   - A part goes under its assembly; an element a note owns (a child, action, state, owned requirement) goes under its owner (`hasPart`, `hasChild`, `hasAction`, `hasState`, `hasRequirement`).
   - A specialized element goes under the general one (`specializes`).
   - Otherwise by kind of note, top first: Use Case, then Requirement, then Behavior (function) and Verification (test case), then Object. A requirement goes under a use case, a function and a test case under a requirement, an object under a function. Two notes of the same tier, or of a kind not in the list, sit side by side.
   - Siblings fan out in a row beneath (or above) their parent, nearest the parent first, then the next row. A note that relates to several placed notes takes the place nearest all of them, kept on the right side of each where it can be. When a canvas is started from nothing, the note with nothing above it is placed first, so the hierarchy hangs from the top.
4. **No preview open.** Adding from these views starts a new preview with the same placement.
5. **Not covered.** Ports, flows, allocations and other kinds do not set a direction. A note that must be under two others at different heights is placed under the lower. Existing canvases are not re-arranged. The rule is by kind of note, so an Actor, Document or Issue has no tier and sits beside what it relates to.

Rules: WKB-032, WKB-034 (Active).

## D-0086 — Merge has its own entry points; a BOM part is the note that stays

2026-10-24 · Spencer · Accepted (owner, chat: "It seems we lost a merge button. I'd like to test what happens when I merge a BOM element and a model element")

The Merge tab was not removed; D-0084's menus put it under Note > Edit > Merge, two steps from the note. Added direct routes:

1. Note menu: "Merge notes" (opens Edit on the Merge tab).
2. Note view of an Object note: "Merge with another note…".
3. Common related, with exactly two Object notes chosen: "Merge these two…", with the other note already picked.
4. Which note stays: when exactly one of the pair carries `eaType: BOM`, that note is the survivor by default (as the "Find matches" suggestions already did). The owners table can still be changed before Preview.

Nothing changes in how a merge is previewed, applied or undone.

Rules: WKB-033, WKB-035 (Active).

## D-0087 — A merge keeps everything from both notes in the surviving note

2026-10-25 · Spencer · Accepted (owner, chat: "when elements are merged, all relationships should be added to the kept note. the remaining note should have all yaml, body text, v2 definition of both merged elements. ... The key is that parts, generalizations, ports, etc should be moved into the one element.")

Replaces the recommendation in D-0053/WKB-027 (BOM note owns part facts and structure, the other note owns the rest; the other note's members go under "Not carried over").

1. Every area defaults to Keep both. Parts, ports, generalizations, requirements, behavior and relationship links of the removed note are inserted into the surviving note's SysML v2 block; plain properties, body text and source lines are carried over.
2. A member or property both notes have with different values: the surviving note's value is kept in place and the removed note's is written out under `## Not carried over from <title>` (members as `sysml`, properties as `yaml`). This now includes `status`, `eaType`, `subtype` and `sourceRole`, which were previously dropped without a trace.
3. The owners table stays as an optional prompt: choosing one note for an area still leaves the other's members out of the block, under "Not carried over".
4. Unchanged: which note survives (BOM part by default), link and symbol rewriting in other notes, `## Former ids`, preview, undo.
5. A BOM update after a keep-both merge changes only the description and revision and leaves the model's parts in the block (tested in `merge.test.ts`).

Rules: WKB-027, WKB-036 (Active).

## D-0088 — A canvas for each view; structure canvases in two sizes; parent-to-child lines bottom to top

2026-10-25 · Spencer · Accepted (owner, chat: "For each note view, I'd like the ability to create a canvas focused on that view. For structure, ... direct parts and complete bom ... the note selected with the parent assemblies it is in directly above it and a row of child elements below it, with the links connected to the bottom of the assembly and the tops of the parts. The default view of structure should show the relationships in this way")

1. Structure view: "Canvas: direct parts" and "Canvas: complete BOM", each a new canvas replacing the preview. Direct parts: the note, the assemblies that directly own it in a row above, its direct parts in a row below. Complete BOM: every layer of parts under it, one row per layer.
2. Line sides (every canvas the Workbench draws, including notes added by D-0083/D-0085): a line between cards at least one card-height apart vertically leaves the bottom of the upper card and enters the top of the lower; otherwise side to side. Before, the horizontal offset decided first.
3. Other views (Function, States, Requirements, Design types, Internal structure): "Canvas of this view", the note plus the notes the view lists, placed by D-0085. Note view: "Canvas of this note and its related notes".
4. Layout: the parts of an assembly sit in a row in name order; an assembly is centred over its first and last part; spacing is three card widths (D-0079). A part in several assemblies is placed under the first that reaches it, with a line from each. Up to 200 cards.

Not done: Internal structure has no ports-and-connections diagram; the standalone Workbench page has none of these buttons.

Rules: WKB-037 (Active).

## D-0089 — Add to the open canvas; a separate Auto-layout action

2026-10-25 · Spencer · Accepted (owner, chat: "when selecting any add to canvas option, the notes should be added to the canvas open and selected in the main window. Any addition to a canvas should not perform a new canvas layout, only add the elements. A separate auto-layout button should be added to allow the user to apply the layout rules assigned, including the parent on top of child, use case to the left of a requirement, test below a requirement, etc.")

1. Target: the canvas file of the last canvas leaf that was in front (the same leaf the selection polling follows), else the preview if it is open, else a new preview. Before, additions went only to the preview file. The canvas view is asked to save first, so a card just moved by hand is not overwritten; the file is then changed in place.
2. An addition only places the new cards (D-0083, D-0085 placement near related notes); existing cards are never moved. The "Canvas of this view" and structure buttons (D-0088) remain explicit new canvases.
3. Auto-layout (Canvas menu > Auto-layout, and a button beside the add buttons) moves the note cards of the open canvas by the rules in WKB-038. Cards that are not notes and groups stay. Use case left of requirement is new in this rule; D-0085's placement of a new requirement under a use case is unchanged for additions.
4. Not verified in Obsidian: that an open canvas view reloads when its file is changed this way. If it does not, close and reopen the canvas.
5. Not done: the added cards are not selected on the canvas; groups made by "Pick notes" are not resized by Auto-layout.

Rules: WKB-038 (Active).

## D-0090 — Direct parts means direct parts everywhere; children go in a row below the parent

2026-10-25 · Spencer · Accepted (owner, chat: "direct children is still showing children of children. I need it to be direct children only. I'd like to be able to add some or all children to the canvas. when added, they should be placed in a row below the parent")

1. Cause of the complaint: D-0085's Direct parts option limited only the Structure tree. The rolled-up parts list (all layers) and Where used (all layers upward) stayed full, and "Add all shown" took them to the canvas. With Direct parts only, the parts list is depth 1 and Where used lists direct assemblies only.
2. "Add all N children to canvas" on Structure; "Add ticked" and "Add all shown" send the note's direct parts through the same row placement.
3. Row placement (`addChildren`): below the parent by one row gap, centred under it, name order, spacing three card widths; skips slots other cards hold; never moves a card; lines bottom to top. This is for adding to a canvas that has the parent on it; nothing re-lays out (D-0089).
4. Not changed: Full tree keeps every layer; other views keep D-0085 placement.

Rules: WKB-039 (Active).

## D-0091 — Merge in one step, keep the BOM note, retire the model note; Refresh canvas

2026-10-25 · Spencer · Accepted (owner, chat: "When I merge notes, it only adds an alias relationship. ... select two notes that define the same part and merge the notes into one. This will need to be done many times, with the BOM note being kept (future BOM updates need to be imported cleanly, updating those parts). The BOM note should inherit all structure, behavior, and requirements from the modeled note, and the modeled note should be retired. Retired notes, if placed on a canvas, should appear red and only have a yaml link to the merged note. A canvas refresh button should update the canvas view so any changes made to the vault appear correctly on the canvas.")

1. Cause of "only an alias": Preview alias / Mark ticked as aliases wrote `aliasOf` only; the merge itself was a second step (Merge… on the alias list) that was easy to miss. Now Merge now… (one pair) and Merge ticked now (many, from Find matches) do the merge directly, through the owners table and Preview merge; marking an alias alone stays available as "Mark ticked as aliases only" / "Preview alias".
2. Survivor: the BOM part when exactly one of the pair is a BOM part (as D-0086); otherwise the one chosen. Content moved into it: D-0087 (everything, conflicts written out, not dropped).
3. Retire, do not delete: the standing rule is that a note is never deleted (AI_INSTRUCTIONS: set `status` to Retired, the id stays reserved). The merged-away note becomes a stub of identity fields, `status: Retired`, `tags: [retired]` and `mergedInto`. This replaces the earlier behaviour where the file was deleted (D-0034). Property order is the validated one (`status`, then `tags`, then other keys).
4. Retired notes: excluded from Pick notes, Find matches, merge pickers and related lists; the canvas card is red with "retired → <kept note>". Links and symbols in other notes already point at the kept note, so the stub is referenced only by old canvases.
5. Refresh canvas: see WKB-041. It also re-reads the vault first, so a canvas edited against an out-of-date index is brought up to date.
6. Not verified: a later EA import. The kept note carries the removed note's `EA GUID` source lines, and the importer finds notes by those lines, so the EA element should map to the kept note; what the importer then writes into a BOM note was not tested. The retired stub has no GUID line, so it is not matched. Test this on a copy before relying on it. Also not verified in Obsidian: that an open canvas reloads after Refresh (close and reopen if not).

Rules: WKB-040, WKB-041 (Active).

## D-0092 — Compare two notes

2026-10-25 · Spencer · Accepted (owner, chat: "I'd like a compare function that shows two objects and lists the differences. The structure should display down to the parts that differ.")

1. A read-only lens, Compare notes, in the Note menu. The second note is chosen from a search list on the lens, or comes from the Note view button or from two cards chosen on a canvas.
2. Output: a one-line count, then tables for properties, structure, other SysML members and relationships (WKB-042). Only differences are listed; a part is shown when it is only on one side, its quantity or its facts differ, or something below it differs.
3. Why matching by part number then name: the duplicated structures that BOM work and modeling produce are different notes for the same part, so matching by note alone would call every part different.
4. Limits: depth 12; quantities are compared as the rolled quantity of one usage list (several usages of the same note are added); relationship fields written as YAML links are compared as relationships, other YAML fields as properties; two parts matched by name only (no part number) may be wrong matches when names repeat. Not verified on the real model.

Rules: WKB-042 (Active).

## D-0093 — The importer page acknowledges button presses

2026-10-25 · Spencer · Accepted (owner, chat: "I'd like the importer to indicate when a button has been pressed. simple indication is fine, but right now a user can't tell if the button press was effective")

1. One delegated click listener on the importer page: the pressed button gets a short "dipped" look, and a small status note at the bottom names it ("▶ Scan for BOM changes") for about 1.6 seconds. It also covers the file-choose buttons.
2. It confirms receipt only. It does not know whether the work finished or succeeded; that stays in each card's status text. Long operations (translation, vault write) have no progress bar added here.
3. Disabled buttons give no note; the lack of a note is itself the signal that the button was not active. Not added: a reason for why a button is disabled.

Rules: IMP-131 (Active).

## D-0094 — Collapse and expand note cards on a canvas

2026-10-25 · Spencer · Accepted (owner, chat: "I want to be able to expand and collapse notes on the canvas"; chose hide/show related notes over a card-detail toggle)

1. Collapse removes the cards of a card's parts, their parts and so on (found through `hasPart`) from the canvas, with their lines, and marks the card with a last line "▸ +N hidden" (N = direct parts not on the canvas). Expand puts the direct parts back as one row below the card (as in D-0090) and removes the marker; a part that has parts of its own returns collapsed, so a tree opens one layer at a time.
2. The collapsed state is the marker on the card and nothing else: no sidecar file, nothing in the vault. Refresh canvas keeps a collapsed card collapsed.
3. A part card is kept, with everything below it, when anything outside the collapsing branch is joined to it: another shown assembly that holds it, or a line the person drew. Collapse never deletes a card something else still depends on.
4. Surfaces: the panel button "Collapse / expand" and the command "Collapse or expand the selected canvas cards". Each chosen card toggles; a card with no parts is left alone.
5. Limits: a collapsed card forgets where its parts were, so expanding places them by the D-0090 row rules, not where you had moved them. There is no menu entry on a card's own right-click, because Obsidian's canvas has no stable API for it. Not run in real Obsidian: the selection is read from an undocumented canvas internal, as in D-0082, and an open canvas may need closing and reopening to show the change.

Rules: WKB-043 (Active).

## D-0095 — Collapse and expand by one layer or by all layers

2026-10-25 · Spencer · Accepted (owner, chat: "Expand/Collapse one layer with Expand/Collapse all layers would be great")

1. Four actions on each chosen canvas card, in the panel and as commands: Collapse layer, Expand layer, Collapse all, Expand all. Collapse all is the D-0094 collapse. The one-click toggle of D-0094 stays as a command only.
2. Collapse layer removes the deepest layer of cards shown under the card, with their lines, and marks each card that lost parts "▸ +N hidden". The D-0094 keep rule applies: a card that something outside the branch is joined to stays. Repeated, it peels the branch back one layer at a time to the card itself.
3. Expand layer gives every card in the card's visible branch that has parts missing from the canvas its direct parts, so each branch grows by one layer. Expand all repeats that until every part below the card is shown, and stops once the canvas holds 200 cards (the Pick notes limit), saying so; Expand layer continues from there.
4. Expand adds all of a card's direct parts, including any the person had deleted by hand from a card that was not marked collapsed.
5. Limits: as D-0094 (placement by the row rules, not the old positions; the selection read from an undocumented canvas internal; not run in real Obsidian). The 200-card stop counts every card on the canvas, not only the branch.

Rules: WKB-044 (Active).

## D-0096 — Spacing between cards depends on whether their notes are related

2026-10-25 · Spencer · Accepted (owner, chat: "When there is a relationship between them, keep the 3x height or width rule. When there is no relationship between them, keep 1x height or width. So, space between a note linked to another note should be 3x the space between two notes that do not have a relationship to each other")

1. **Rule.** Two cards whose notes are joined by a resolved relationship, in either direction and of any kind, are three card widths across or three card heights down apart (840 or 270, as in D-0079). Two cards whose notes are not joined are one card width or height apart (280 or 90). It changes the gap D-0079 set for every pair; it replaces WKB-030.
2. **What follows.** The parts of one assembly are not related to each other, so a row of parts is one width apart, while the row is three heights below the assembly. Cousins in a tree, and a note with no relationship to any card already on the canvas, are one width or height from their neighbours. A card is never closer than its pair's gap to any card on the canvas, so a related pair is never closer than three, and an unrelated pair never closer than one.
3. **Where it applies.** Every canvas the Workbench writes or changes: a view from a note (the columns stay three widths apart; cards stacked in a column are one height apart unless related), Pick notes (grid and group boxes), the Structure canvases, Add to canvas, Add children, and Auto-layout.
4. **Placement.** New cards are placed on a grid of one-width and one-height steps. A card that goes under or over a note it relates to is still a whole related gap under or over it, never beside it and a little lower.
5. **Limits.** Only notes count. Cards that are not notes (free text, groups, "not in vault") are kept one width or height from everything. A canvas already saved keeps its layout until Auto-layout is run on it. "Related" counts only relationships in the vault, not lines the person drew on the canvas. The constants are `SPACING` (3) and `SPACING_UNRELATED` (1) in `canvas.ts`; there is still no setting in the panel.

Rules: WKB-030 (changed).

## D-0097 — Internal structure canvas: parts inside the note, ports on its edge, one saved view per object

2026-10-25 · Spencer · Accepted (owner, chat: "For any object, we should have at least one port. A port should appear on the edge of a note in the canvas. A part should appear inside the note in the canvas. Internal views will need to be modified after autoplacement, so each one might be saved, default to the same folder as the object"; at-least-one-port answered "Draw a placeholder port")

1. **Picture.** The Internal structure lens has a canvas. The selected note is one large card (its link, "internal structure · N parts"); each part is a card inside it, typed parts linking their type's note. Each port is a card (260×56) centred on the left or right edge of the card that owns it, so it is half in and half out. Ports of the note itself sit on the large card's edge. Wires (connect, bind: no arrowhead; flow: arrowhead) run between port cards. A wire whose end does not resolve is counted and not drawn.
2. **At least one port.** An object (the note, or a part's type) with no port gets a placeholder port card, "_no port_", with no colour. Nothing is written to the vault; the placeholder is a picture. The Dashboard shows "objects without a port" and Review lists one low-severity line with the count; it is not an error. A port definition is an Object, so it counts too.
3. **Layout.** Parts joined by a wire are three card widths apart; other parts one (D-0096). Rows follow the same rule. At most 60 parts are drawn and the canvas says when it is capped.
4. **Editing and saving.** The result is meant to be rearranged by the person after autoplacement. Refresh canvas, Auto-layout and Collapse/Expand leave its cards (ids `ic*`, `ip*`, `iw*`) alone, and Add to canvas does not treat them as notes. Save canvas offers the object's own folder first, then the usual default and last folders; each save is a separate file `Internal - <name>.canvas` and never overwrites (a counter is added).
5. **Limits.** Not yet run in real Obsidian; how the straddling port cards look over card text is unverified. Ports of a part come from its type's definition; a part usage with no type shows the placeholder. Moving a card does not write anything back to the model.

Rules: WKB-045, WKB-046 (new).

## D-0098 — BOM import: drop repeats, drop dates, always show the latest revision

2026-10-25 · Spencer · Accepted (owner, chat, after the test-vault flag count: 15,228 "two sets of values" and 5,864 "pins at an older revision" flags of 24,453)

1. **Identical repeats.** A repeated line that matches the first in child, child revision, quantity, unit and reference designator is dropped and counted in the findings (`DUP_LINE_IDENTICAL`). (BOM-024)
2. **No dates.** Effectivity dates are not imported for now; they are not written and not compared. If they are wanted later, an update run brings them back (option `dates`). An update keeps the dates a note already has. (new rule BOM-045)
3. **Latest revision.** The YAML/property revision of a used part is always its latest revision (CURRENT if one is marked, else the order of BOM-018). The same child at another revision on a repeated line is revision history, not a conflict. The assembly's body lists the older revisions in use ("Older revision usages"). No `flagConflict` is raised for a pin at an older revision. (BOM-012)
4. **Still flagged.** A repeated line that differs in child, quantity, unit or reference designator; a part with two CURRENT marks.
5. **Measured on the test vault (MDSE_v2_1024, scratch, nothing re-imported).** Of the 15,228 "two sets of values" flags, 14,333 differ only in revision and dates and go away; 895 differ in something that the callout does not show (the reference designator or unit by the comparison rules) and remain. The 5,864 older-revision flags go. Expected flags from the BOM: about 895, from 21,092. Unverified until the BOM is imported again.
6. **Limits.** The existing test vault keeps its flags until it is re-imported or cleaned. Reference designators on repeated lines are not merged.

Rules: BOM-012 (changed), BOM-024 (changed), BOM-045 (new).

## D-0099 — EA import: one flag per kind per note, listing the items

2026-10-25 · Spencer · Accepted (owner, chat: "Let's tackle them the best way we can now", on the 3,000 EA flags in the test vault)

1. **Cause.** Of the 3,000 `flagLink` flags in the test vault, 1,819 were one callout per item on a few notes: 861 untyped usages on 242 notes, 396 ports added from an assembly on 90 notes, 562 unmapped elements on 83 notes (up to 64 on one note). The review unit is the note, not the item.
2. **Rule.** On a note, those three kinds become one callout each, listing every item with its reason. The ledger and the deferred-elements file are unchanged. (IMP-132)
3. **Effect.** Expected 1,819 → 415 flags on the test vault (measured by counting notes per kind). The number of items to look at is the same; they are easier to work through. Resolving a callout resolves its whole list.
4. **Left as they are.** The 1,181 unresolved connector links (one per EA connector, 716 notes) and the causes behind the lists: 327 Parts, 96 Ports and 81 Actions inside something that is not a definition note (a Part inside a Part, an ActivityPartition); 137 port connections with no common assembly; 28 + 14 bindings between ports of different types. Writing a Part nested in a Part into its block is a modeling choice (it would make a usage-specific part part of the shared block) and is not made here.
5. **Limits.** Not run on the real EA export; the counts come from the notes of the 15.24 import. `Unplaced Review Items` is unchanged.

Rules: IMP-132 (new).

## D-0100 — EA import: parts and ports inside a Part usage are pushed up to the shared note

2026-10-25 · Spencer · Accepted (owner, chat: "parts and ports within a part should be pushed up the the shared note. no ports or parts should be held only by a usage. duplicate ports due to this is fine, we can trim later")

1. **Rule.** A Part or Port nested in an EA Part usage is written as a usage on the block that Part points at (PDATA1). It is no longer deferred as `USAGE_WITHOUT_NOTE_OWNER`. (IMP-133)
2. **Ports on a Part** were already merged onto the block (IMP-106, flagged when added). That stays, grouped by D-0099.
3. **Duplicates.** A part or port may appear twice on a block; names are kept unique on the block. Trimming is later work.
4. **Still deferred.** A nested element whose Part has no block in PDATA1 (54 Ports and some Parts in the test vault), and elements inside an ActivityPartition, a Port or nothing: no shared note exists to hold them.
5. **Expected effect on the test vault (not re-imported).** Of the 327 Parts, 96 Ports and 81 Actions with `USAGE_WITHOUT_NOTE_OWNER`, 283 Parts with a Part parent are candidates, and the port connections that had no common assembly can resolve once their parts exist. The real number is known after the next import.
6. **Limits.** A nested Part's multiplicity and tags are kept as for any usage; a Part nested twice (Part in Part in Part) is pushed to the block of its immediate parent Part only.

Rules: IMP-133 (new).

## D-0101 — Inherited ports and parts, by specialization and by assembly, in both directions

2026-10-25 · Spencer · Accepted (owner, chat: "I'd like the ability for notes to inherit ports and parts from parents and children"; asked which, answered "specialization and assembly (shown separately), both ways (identify from parent or child or general or specific)")

1. **Four directions.** General and specific (specialization); parent and child (assembly). Each is a switch on the Internal structure lens, off by default, so a note is not crowded unless asked. (rule WKB-047)
2. **Separate and identified.** Specialization and assembly are separate tables. Every member says its direction (from general, from specific, from parent assembly, from child part) and the note that declares it. A child's members carry the route through the parts (`controller.can`). (rule WKB-047)
3. **Canvas.** Inherited ports sit on the edge of the note's card and inherited parts inside it, purple, with an origin line (rule WKB-048). They are not wired.
4. **Not written.** Inheritance is a view. The vault, the SysML blocks and the importer's output are unchanged; a part's own ports through its type's specialization chain were already shown (first parent) and still are.
5. **Limits.** Assembly "parent" and "child" go by the parts the SysML blocks declare, so they follow D-0100's pushed-up parts. Layers stop at 12 (specialization, parent) and 8 (child); at most 400 members. Not run in real Obsidian.

Rules: WKB-047, WKB-048 (new).

## D-0102 — Automatic note placement: fixed rows by kind of note

2026-10-25 · Spencer · Accepted (owner, chat: proposed order, answered "Agreed.")

1. **Rows, top to bottom.** Actor; Use Case; Requirement; functions (Behavior, Functional Flow, Condition/states, Verification, Procedure, Result, Setup) with their states, flows and tests beside them; Interface objects; other Objects. (rule WKB-049)
2. **Side column.** Issue, Info, Document, Artifact, Diagram, Item Flow, Failure Mode and other kinds with no row sit in a column to the right of the cards, level with the note they relate to or below it. (rule WKB-049)
3. **Applies to** Auto-layout, Add to canvas and the generated view canvases (a view's canvas is a subset of the rows). Where a relationship disagrees with the rows (assembly, specialization) ownership and specialization still win inside a row group.
4. **Replaces** the D-0089 wording "use case to the left of its requirement in the same row" (WKB-038 updated).
5. **Not run in real Obsidian.**

Rules: WKB-049 (new); WKB-038 (changed).

## D-0103 — Standard colors for kinds of note

2026-10-25 · Spencer · Accepted (owner, chat: "agreed" to the palette proposal)

1. **One table.** Each kind of note has one hex color, shared by canvases, the graph and the offline page. No two kinds share a color. Function kinds are shades of green; an interface object is a darker blue than other objects. (rule WKB-050)
2. **Hex only.** Presets (1, 5, 6) are no longer used, so a card looks the same in every Obsidian theme.
3. **Reserved colors.** Port cards teal, retired notes red, a link to a note not in the vault rose. No kind uses them.
4. **Inherited cards** (D-0101) are a lighter mix of their own color with the "↑ from" line, no longer purple.
5. **Existing canvases.** Refresh recolors cards to the table; cards drawn earlier with presets keep them until refreshed (internal canvases: until re-created).
6. **Not done.** A vault-level override file and a legend card; ask if wanted.

Rules: WKB-050 (new).

## D-0104 — Unique parts of two assemblies

2026-10-25 · Spencer · Accepted (owner, chat: "a function to take two assemblies and show unique parts and assemblies underneath … the path down to the lowest unique part")

1. **Where.** Compare notes: a table section, and a button "Canvas of unique parts". (rule WKB-051)
2. **Unique.** A part or assembly under one assembly is unique when the other assembly has nothing like it at any depth. Same part = same note, else same part number, else (no part number) same name.
3. **Shape.** Under each selected note, only the path down to each unique part: a shared assembly stays when something unique is below it ("shared · path"); a shared part with nothing unique below is left out. The canvas has the two assemblies side by side, one row per level, lines parent to child.
4. **Not compared.** Quantities and revisions (Compare notes' structure section shows those). Depth stops at 12.
5. **Canvas cards** use the internal ids, so Refresh and Auto-layout leave the picture as drawn.

Rules: WKB-051 (new).

## D-0105 — EA logins take the full code of the person

2026-10-25 · Spencer · Accepted (owner, chat: "those authors should be identified already and always include the maximum number of letters")

1. **Finding.** The test vault holds one person under several codes: `skellyspencer` 16,847 notes, `spencerskelly` 9,435, `skellys------` 5,551; `legaspic-----` 8,672 and `chescalegaspi` 976; `koerfefl-----` 496 and `koerferfloria` 346; `hermanmontano` 219 and `montanoh-----` 8.
2. **Rule.** A short EA login is matched to the one person it fits (a known code that starts with it, or a full EA name spelled by last name then first name letters). The code keeps the most letters. Two fits or none leave it unchanged. An explicit mapping always wins. (rule IMP-135)
3. **Limits.** `spencerskelly` (first name last) does not start with `skellys` and cannot be matched by a rule; it needs an entry in the people note (`eaNames`). Existing notes keep their uids; this applies to the next import. Not run on the real EA file.

Rules: IMP-135 (new).

## D-0106 — Parts and ports are named and never flagged

2026-10-25 · Spencer · Accepted (owner, chat: items 5, 6 and 7 of the vault review)

1. **Names.** A part or port takes its EA name, else its type, else the first flow under it, else `part` or `port`. It is found later. (rule IMP-134)
2. **No flags.** Untyped usages, ports added from an assembly, flow items without a signal and elements that could not be placed are one line each in the "Source: EA" section, directly above the SysML block. Elements with no note to hold them are lines in `Unplaced Review Items`. This also covers actions, states and other elements, not only parts and ports. (rule IMP-134)
3. **Port types.** Where a port has no type but a port definition of the same name exists, the name is used: already done for ports on a block (IMP-106); not yet for other ports. Not changed here.
4. **Retires** IMP-132 (D-0099): the grouped callouts. Their items are now lines.
5. **Expected effect (not re-imported).** The 1,819 flags of the 15.24 import that D-0099 grouped become zero flags for parts and ports; connector link flags (1,181 deferred) stay.

Rules: IMP-134 (new); IMP-132 (retired).

## D-0107 — BOM: the latest revision only

2026-10-25 · Spencer · Accepted (owner, chat: "for now on, we use the latest revision. Parts in an assembly that use an older revision receive one line identifying the rev of the called part")

1. **Default.** Earlier revisions of an assembly are no longer written (D-0056 kept them by default). The option `earlierRevisions: "keep"` remains. A BOM update that replaces a revision no longer keeps the replaced lines. (rule BOM-046)
2. **Older revision usages.** One line per part an assembly calls at an older revision: the part, the revision(s) called, the line number, and the revision used. The lines no longer give source rows.
3. **Effect.** In the 15.24 import the biggest note, 3321176, is 349 KB, mostly earlier-revision lines; it becomes a normal note.

Rules: BOM-046 (new); BOM-038 (changed).

## D-0108 — Readable relationships and requirement text; merge list

2026-10-25 · Spencer · Accepted (owner, chat: items 2, 3 and 10 of the vault review)

1. **Relationships as YAML.** Every relationship the SysML block says is also a YAML property of links on the owning note, named as the Workbench names it, so Obsidian shows backlinks and the graph and any reader sees names instead of symbols. The SysML block stays the authority; the Workbench counts YAML and block as one relationship. (rule IMP-136)
2. **Tension with D-0069.** D-0069 stopped persisting SysML-defined inverse YAML because a second copy can drift. This is forward only, written at import, and the Workbench does not yet rewrite it when the block is edited, so the YAML is stale after a Workbench edit until the next import or a regeneration (open work). To keep the stale copy from acting, the Workbench ignores these YAML fields on a note that has a SysML block (found by a test: removing a specialization left the YAML edge in place).
3. **Requirement text** is the first lines of the body, under the title, as well as the `doc`. The same drift limit applies. (rule IMP-097 changed)
4. **Possible merges.** Notes with the same requirement text, or the same type, name, text and SysML, are rows in `Review - Possible Merges.csv`. Nothing is merged or flagged. (rule IMP-137)
5. **Heading subtype for requirements** is left for later (owner).

Rules: IMP-136, IMP-137 (new); IMP-097 (changed).

## D-0109 — BOM: every CL1 revision is a note, CL2 is listed, ECOs are notes

2026-10-29 · Spencer · Accepted in principle (owner, chat 2026-10-28: "we will create a note for every CL1 change", answers 1 to 5, and "I approve the listed recommendations"). The rule wording below is Proposed until the owner reviews it. Until then BOM-006, BOM-007, BOM-008, BOM-012, BOM-017, BOM-034, BOM-038 and BOM-046 stay in force. Changes D-0107 in part.

1. **Rule (owner).** A BOM import creates a note for every CL1 revision of a part. A CL2 revision is a documentation change or has no fit, form or function impact; it is identified and described but has no note of its own. Each CL1 revision note is linked to the one before it and the one after it. Every CL1 revision is connected to the ECO that drove it, as the record of the driving change.
2. **Source (owner).** CL1 and CL2 are BOM columns: parent and child columns in the flat layout (`all_boms_export`), CL1 and CL2 in the redlines. Historical revisions may be brought in later; for now the scope is the revisions in the files being imported. One part may sit in several ECOs as part of an assembly, so the ECO note lists the revisions it drove and the link is in the ECO note, not in the part. Change approval is done in Jira and stays there. A CL2 change is described in the revision note. A revision is a defined part with its own properties, and one revision may not be compatible in the context of another.
3. **Design.** The part number's note stays the part-number definition. Each CL1 revision note specializes it (`:>`); this is an exception to IMP-060 because the identity is the same part number, not an inferred similarity. The chain reuses the `dependency … // supersedes` of BOM-023; the next revision is the backlink, so the older note holds no data about its successor, as D-0063 does for assemblies. The ECO link is `drives`, already in `relationships.yaml`, written on the ECO note. No change to `relationships.yaml`.
4. **Schema on acceptance.** ECO notes need a class: `Engineering Change`, prefix `ECO`, no subtypes, in `element-types.yaml`, with `tools/core/src/classes.json` regenerated. Not made now, because the schema binds the tools. The EA `modelCheck` subtype `Change` is an unmapped EA element and is not this class.
5. **Rules and documents that change on acceptance.** BOM-046 and D-0107 (latest revision only): the active structure stays the latest revision, but earlier CL1 revisions become notes. BOM-006, BOM-007 (a revision note's properties come from that revision), BOM-008, BOM-012 (OD-20), BOM-017, BOM-034 (a new CL1 is a new note, not a replaced block) and BOM-038. In MDSE_DEFINITION.md: Merge rule 2, the Definition of "Part definition", and Inputs (a third input, the ECO list). In ROADMAP.md: the Phase 2 gate. Nothing is edited now.
6. **Third input.** ECO notes come from a Jira export, a new input beside the EA model and the BOMs. The importer is offline and does not query Jira. The export fields are **not verified**: it is not known whether a Jira ECO issue carries the affected part number and CL1, or whether a BOM carries an ECO number (OD-21).
7. **Not done.** No importer code, no schema edit, no MDSE_DEFINITION or ROADMAP edit. BOM-047 to BOM-055 are not implemented. AI-CR-01 needs no edit: its Engineering class already names "revision".
8. **Not verified.** That an exported CL1 value changes only for a fit, form or function change and CL2 only otherwise. The importer joins CL1 and CL2 into one revision string (`bom.ts`) and BOM-018 orders letters before the trailing number, which suggests CL1 is the letter part. That was not checked against a real BOM (OD-18).

Rules: BOM-047 to BOM-055 (new, Proposed). Open: OD-18 to OD-22. Items 4 and 6 and the CL2 handling are amended by D-0110.

## D-0110 — Engineering vaults change only on ECO branches

2026-10-29 · Spencer · Accepted in principle (owner, chat 2026-10-29). The rule wording is Proposed until the owner reviews it. Amends D-0109 items 4 and 6 and its CL2 handling.

1. **Rule (owner).** In an engineering vault, new work is defined on a branch of the vault's repository and reaches `main` by merge, to track changes as ISO 9001 requires. All changes after the golden import use an ECO branch. One ECO covers both EA and BOM content, because a BOM change often leads to a definition change and the reverse. (GOV-025)
2. **CL2 is not exempt (owner).** CL1 and CL2 changes follow the same process, because even a documentation update must be traceable. This replaces D-0109's "CL2 needs no ECO". (BOM-049, BOM-052)
3. **New element (owner).** A new kind of note, "something like Information or Concept", with subtypes such as Change, Decision, Goal and Task, to cover topics not yet defined. The Change or ECO subtype carries the Jira ticket and the branch that brings it in. (GOV-026, OD-23)
4. **Scope.** Engineering vaults only. MDSE_v2 holds the toolset and schema and never holds real data (DAT-002, GOV-017); its own rule stays GOV-001 (push to `main`).
5. **Jira.** The ECO is approved in Jira and the approval stays there (GOV-027). The change note is written on the branch and holds the Jira key, Jira link and branch name, so the Jira export that D-0109 item 6 proposed as a third importer input is optional. (OD-21)
6. **Imports.** An EA or BOM import is run on the ECO branch. The importer is offline and does not create, switch or merge branches; the engineer does. The changelog of the run stays with the branch (IMP-075). This follows from items 1 and 2 and was not stated by the owner. (GOV-028)
7. **Replaces D-0109 item 4.** The `Engineering Change` class with prefix `ECO` is not proposed; the element and its home are OD-23. Not made now, because the schema binds the tools.
8. **Not decided.** The element's name and class (OD-23). Whether an ECO branch merges to `main` on completion or into a release branch first: the owner said both "once the ECO is complete, that branch would be merged" and "merging releases into the main" (OD-24). Branch naming, who may merge, and how two ECOs that touch the same note are reconciled (OD-24). When "after the golden import" starts: the golden definition is still open (REG-264).
9. **Not verified.** That the vault repository exists with a protected `main`, required reviews or branch rules. Whether a merge to `main` is accepted by an auditor as the vault's release record; it is the owner's reading of ISO 9001 and the clause references are from memory.
10. **On acceptance.** MDSE_DEFINITION.md: Principles (change control), Definitions (change note, ECO branch), Inputs (Jira export optional). ROADMAP.md: the Phase 2 gate. GOV-015, which still names Test_Vault_ and SharePoint. Nothing is edited now.

Rules: GOV-025 to GOV-029 (new, Proposed); BOM-049, BOM-051, BOM-052 (changed). Open: OD-23, OD-24; OD-21 and OD-22 changed. OD-23 is settled by D-0111, which also amends items 3, 7 and 8.

## D-0111 — Info subtypes for change records; approvers merge; one ECO per note; golden import after Phase 2

2026-10-29 · Spencer · Accepted (owner, chat 2026-10-29: "let's add the subtypes to Info", approvers merge into main, a note in only one ECO at a time, "Golden Import will be after Phase 2"). Settles OD-23 and part of OD-24. The wording of GOV-030 to GOV-032 is Proposed until the owner reviews it (GOV-003).

1. **Info subtypes (owner).** `Info` gets the subtypes `change`, `decision`, `goal` and `task`. No new class. A `change` note takes the id prefix `ECO` (`prefix_by_subtype`, as Requirement does for STD and STK). EA InformationItems keep a blank subtype: the format check rejects a blank subtype on a class whose list does not contain it, so the `Info` list ends with an empty entry (found when the tests failed on the first version of this change; the importer output is unchanged). The base-vault templates skip the empty entry. Whether that stays or EA items get a real subtype is OD-27. A further subtype is added by a decision. The EA holding subtypes `modelCheck/Change` and `modelCheck/Decision` stay unmapped EA elements and are not these subtypes. `element-types.yaml` is 1.19; `tools/core/src/classes.json` and the Workbench and importer builds are regenerated. Replaces D-0109 item 4 and D-0110 item 7 (the `Engineering Change` class). (MOD-175)
2. **Change-note properties.** `jiraKey`, `jiraUrl` and `branch` are added to `properties.json` (owner: person). These names were proposed in OD-23 and accepted with the option; renaming is an edit to `properties.json` and the rules. The contract test checks that a written property is listed, not that it appears only on a `change` note, so that limit is in the `appliesTo` text only. (GOV-026)
3. **Approvers (owner).** Only an approver merges an ECO branch into `main`. Who is an approver, where the list is kept and how it is enforced are not decided (OD-25). (GOV-030)
4. **One ECO per note (owner).** A note is changed by one open ECO at a time, for notes an import adds to or changes as well. No tool or test enforces this yet, which GOV-014 requires to be listed as a gap (OD-25). (GOV-031)
5. **Golden import (owner).** It follows Phase 2. ECO branches start from it, and before it no branch is required. The golden definition is still open (REG-264). MDSE_DEFINITION.md and ROADMAP.md are updated. (GOV-029)
6. **Controlled store (owner, 2026-10-28).** The vault's git repository is the controlled store; SharePoint is distribution only. GOV-015, Unreviewed, still says "SharePoint first" and is not changed here. (GOV-032)
7. **Raised, not decided.** GOV-031 stops two ECOs changing one note. It does not stop two ECO branches each adding a different note with the same next id, or both changing a file every run writes (OD-26).
8. **Not done.** Importer code for revision notes (BOM-047 to BOM-055): blocked by OD-18, OD-19 and OD-20, which are unanswered. The D-0109 edits to MDSE_DEFINITION.md (Merge rules 2 and 10, "Part definition") wait for those rules. No tool lets a person fill the three change-note properties beyond ordinary note creation. The Jira export stays optional (OD-21) and is not added to Inputs. AI-CR-01 is unchanged.
9. **Not verified.** That the vault repository can restrict who merges, or that a merge record is accepted as approval evidence under ISO 9001 (the clause references in this repository are from memory).

Rules: MOD-175 (new, Active); GOV-030 to GOV-032 (new, Proposed); GOV-025, GOV-026, GOV-027, GOV-029, MOD-067, BOM-051 (changed). Open: OD-24 (narrowed), OD-25, OD-26, OD-27. Settled: OD-23.

## D-0112 — Revisions finalized: CL1 notes, CL2 in the CL1 note, ECO note links every part changed

2026-10-29 · Spencer · Accepted (owner, chat 2026-10-29: "Revisions need to be finalized. All CL1 parts become notes. CL2 changes are documented in the CL1 affected. New changes are identified by an ECO note that links to all parts changed.")

1. **Finalized (owner).** BOM-048 (every CL1 revision is a note specializing the part number's note), BOM-049 (CL2 listed in the CL1 note, described by an engineer) and BOM-054 (compatibility never inferred) become Active. BOM-051 becomes Active with one change: the ECO note `drives` every note it added or changed, including a CL1 note that gained a CL2 value, so one ECO note links all the parts changed.
2. **Rules that now conflict.** BOM-006, BOM-007, BOM-017, BOM-034, BOM-038 and BOM-046 are set to Check, each with a note of what changed. They still describe what the importer does today; the importer has not been changed. BOM-008 and BOM-012 stay Active as written until OD-20 is answered.
3. **Left Proposed.** BOM-047 and BOM-050 depend on OD-18 (what CL1 and CL2 mean and how CL1 values are ordered), which is not verified against a real BOM. BOM-052, BOM-053 and BOM-055 are importer behavior that the owner has not reviewed. D-0109 item 6 stays: the Jira export is optional (OD-21).
4. **Definition.** MDSE_DEFINITION.md Merge rules 2 and 10 and the definition of "Part definition" are updated, with CL1 and CL2 revision added. Rule 10 still said `flagConflict`; BOM-012 had already removed that flag.
5. **Not done, listed as OD-28.** Importer code, migration of existing notes, historical revisions, tests, records matrix. Also unchanged: AI-CR-01, GOV-015, the three claude.ai Project copies of the documents (stale against this repository).
6. **Not verified.** CL1/CL2 behavior in real BOMs, the Jira export fields, that the vault repository can restrict who merges, and every ISO 9001 clause reference in this repository (from memory).

Rules: BOM-048, BOM-049, BOM-051, BOM-054 (Active); BOM-006, BOM-007, BOM-017, BOM-034, BOM-038, BOM-046 (Check). Open: OD-18 to OD-22, OD-24 to OD-28.

## D-0113 — Vertical function toolbar; Find similar

2026-10-29 · Spencer · Accepted (owner, chat: a toolbar that scrolls, sorted into groups, vertically on the right side of the pane; every individual function in the toolbar; a view's sub-functions at the top of its pane; a Find similar button listing notes with a matching relationship, such as a shared part or parent for BOM elements, or the same function or requirement for modeled elements)

1. **Toolbar.** In the Obsidian panel the three menus of D-0084 are replaced by one vertical strip on the right edge of the panel. It scrolls by itself and has one icon button per view, in task groups: Navigate (Dashboard, Note, Tables), Find (Find similar, Pick notes, Common related, Compare notes), Trace (Structure, Design types, Internal structure, Function, States, Requirements), Create and edit (Edit, Merge notes), Review, Canvas (Auto-layout and refresh). Each button has a name and tooltip. The button for the current view is pressed. Edit and Merge notes show disabled, with a tooltip, in a window that cannot edit. Options that belong to one view (tree depth, inherit boxes, table choice) stay at the top of that view's pane. The standalone page is unchanged.
2. **Find similar.** A new view for the selected note. For each resolved relationship the note has, it lists the other notes joined to the same note by the same kind: "out" (this note and the peers all point at the same note: assemblies that use the same part, functions that satisfy the same requirement) and "in" (the same note points at this note and the peers: the other parts of the same parent). Results are grouped by kind, direction and shared note, can be filtered by kind, and can be added to the canvas. Relationships come from the index (the `## SysML v2` block plus the YAML links it does not state, WKB-020); nothing is inferred and retired notes are not listed. It reads no frontmatter mirror, so open decision C-19/REG-266 does not affect it.
3. **Not covered.** Matching by property (same part number, same type) is not part of this version. The look of the toolbar has not been checked in real Obsidian.

Rules: WKB-033 (amended), WKB-052 (Active). Other rules and guide text that say "Note menu" mean the same buttons in the toolbar.

## D-0114 — The parser job runs on every push to main

2026-10-29 · Spencer · Accepted (owner, chat: "run it", after being offered running the parser job automatically)

1. **Change.** The independent SysML v2 parser job in `ci.yml` runs on every push to `main`, and still on demand. It stays off for pull requests. This replaces "the parser job stays manual" in item 2 of D-0049 (BOM sample parser gate).
2. **Cost.** About 2.5 minutes more per push to `main`. A red parser job is a red `main` (GOV-001).
3. **Not changed.** The parser pin is not final: `parser-pin.json` still has no binary digest. A pass is evidence that the synthetic models parse and resolve, not that the real model does.

## D-0115 — Revisions: CL1 and CL2 columns, revision note names, structure typed by the pinned revision

2026-11-03 · Spencer · Accepted (owner, chat 2026-11-01 to 2026-11-03, answers to OD-18, OD-19, OD-20 and the revision questions: "BOMs must be accurate, so we call the revision in the assembly")

1. **OD-18, columns (owner).** CL1 and CL2 are two separate columns in the BOM export. The importer reads each directly. BOM-047 becomes Active. Still not verified on a real BOM: that the exported CL1 changes only for a fit, form or function change, and that the BOM-018 order is right for CL1 alone. BOM-050 stays Proposed for that reason (OD-18).
2. **OD-19, file name (owner).** A CL1 revision note is named `<PN> <CL1>`, in the part number's folder. The part number's own note stays `<PN>`. Which properties sit on which note is still open (OD-19).
3. **OD-20 (owner).** An assembly's usage of a child is typed by the pinned CL1 revision's note, and `childRevision` shows the pinned revision (CL1 and CL2 as exported), not the child's latest. BOM-056 states it. BOM-008, BOM-012 and BOM-046 become Check. OD-20 is closed.
4. **No automatic cascade (owner).** When a child gets a new CL1 revision, engineering decides each time whether a parent needs a new CL1. The importer never infers a parent revision (BOM-057). Option considered and not chosen: a rule that stops the cascade at the first parent whose fit, form and function are unchanged.
5. **CL2 structure (owner).** The CL1 note keeps the structure lines of the latest CL2 value. The other CL2 values are listed in the body with their lines, as data (BOM-049). Trade-off stated to the owner: a parent that calls an older CL2 of a child rolls up using the child's latest CL2 structure.
6. **Superseded revisions are retained.** This is the claude.ai register's REG-316 deprecation. BOM-006, BOM-007, BOM-017, BOM-034 and BOM-038 stay Check until the importer is changed.

Rules: BOM-047 (Active); BOM-048, BOM-049 (amended); BOM-056, BOM-057 (new, Active); BOM-008, BOM-012, BOM-046 (Check); MOD-170 (amended). Closed: OD-20. Changed: OD-18, OD-19.

## D-0116 — Part class, part numbers, part types, document file names

2026-11-03 · Spencer · Accepted (owner, chat 2026-11-01 to 2026-11-03)

1. **Part is a class (owner).** A `Part` class with id prefix `PRT` holds a physical part. MDSE elements stay `Object` notes. Parts and elements are never merged (MOD-176). Not in the schema yet.
2. **Part numbers (owner).** All part numbers go through one system, PDM, which assigns the number of each new part; MDSE records it. BOM objects and controlled documents both have part numbers. A drawing takes the number of the part it draws; any other document, including a table drawing, gets a new number (MOD-177).
3. **Ownership (owner).** PDM owns only the part number. MDSE owns descriptions and revisions. A released document's revision is checked against its source CAD revision (PLM-001).
4. **Part type fields (owner).** Three fields: `subtype` is the technology (sheet metal, polymer, formed mechanical, passive, active, electromechanical, PCB, PCBA, cable), `sourcing` (designed, standard hardware, OTS) and `level` (part or assembly). Sourcing and level are filled from the BOM's `source` column and `bomRole` where those exist, and stay editable. What the `source` column holds is not verified (OD-31). Fabrication method is not tracked; some parts have several methods and it is not required (MOD-178).
5. **File names (owner).** A document note is named `<number> <type code>`, for example `12345 DWG`, so a drawing and its part do not share a file name (MOD-111). Codes: DWG drawing, SCH schematic, WI work instruction, SPEC specification, TDWG table drawing, EXT external standard or regulatory document (MOD-179).
6. **Firmware (owner).** Firmware is handled outside the system. A firmware part number that appears in a BOM is imported as an ordinary part and needs an element to implement (BOM-058).

Rules: MOD-176 to MOD-179, BOM-058, PLM-001 (new, Active); BOM-016 (Check). Open: OD-29, OD-31.

## D-0117 — Documents: subtypes, storage, applicable documents, table drawings, BOM lines

2026-11-03 · Spencer · Accepted (owner, chat 2026-11-01 to 2026-11-03)

1. **Subtypes (owner).** `Document` has subtypes: drawing, schematic, work instruction, specification, table drawing, external standard. A further subtype is added by a decision. This reverses the no-subtype rule for Document (MOD-180).
2. **Revision and storage (owner).** A controlled document has its own revision history, separate from the parts it documents. The current revision's file is in the vault, next to its note, with its hash. Earlier revisions are moved to SharePoint and the note keeps a reference (MOD-181).
3. **Applicable documents (owner).** A schema file maps part technology and sourcing to required and optional document types. A missing required document is a Review finding; a waiver is written in the part note. The table starts with the three or four most-used part types (MOD-182).
4. **Table drawings (owner).** A table drawing takes a new document number. Variant values (such as length) are properties on each variant Part note, with governed names. The drawing is referenced and its table is not transcribed; a place is reserved in the table drawing's note for a later cross-check (MOD-183).
5. **Documents in the BOM (owner).** The part-to-document link is authoritative. An exported BOM lists drawings and documents as lines with quantity zero, generated from the link. An imported zero-quantity document line creates or confirms the link, matched by document number (MOD-184, BOM-014).
6. **Zero-quantity lines (owner).** BOM lines with quantity zero are kept as exported. The first import reports them by kind; whether anything more is needed is decided after that (BOM-059).

Rules: MOD-180 to MOD-184, BOM-059 (new, Active). Open: OD-29.

## D-0118 — ECOs: approver and date copied, one ECO per note, issued date

2026-11-03 · Spencer · Accepted (owner, chat 2026-11-03: "There may be a case where we find a way to run the whole ECO within the tool, so I'd like to start with the approvers already in")

1. **Approver and date are copied (owner).** The change note carries the approver's author code (`approver`), the approval date (`approvedOn`, YYYY-MM-dd) and the ECO issued date (`issuedDate`), as well as the Jira key, Jira link and branch. This reverses "approver, date and status stay in Jira and are not copied" in GOV-027 and BOM-051. The status stays in Jira. A person types the approver and date at first; a Workbench command that writes the registered author code and the date is the target (GOV-027, MOD-175).
2. **One ECO per note (owner).** No two ECOs alter the same part. A second ECO may reference a part, but only to adjust its quantity or application in a parent assembly, which changes the parent's note. Each note is changed by one open ECO at a time (GOV-031). This replaces "one revision may be driven by several ECOs" in BOM-051.
3. **Enforcement (owner).** Process only: the approver checks before approving. No tool. Stated risk: overlaps are found late, as merge conflicts, or missed when the edits are on different lines of the same note (GOV-031, OD-25).
4. **Effectivity (owner).** An issued date. Serial numbers are tracked in another system.

Rules: GOV-026, GOV-027, GOV-031 (amended, still Proposed), MOD-175, BOM-051 (amended). Changed: OD-22, OD-25.

## D-0119 — The `implements` link, stored inverses, element coverage, candidate matches

2026-11-03 · Spencer · Accepted (owner, chat 2026-11-01 to 2026-11-03)

1. **The link (owner).** A Part `implements` the MDSE element it realizes. It is a YAML list of links on the Part note, many to many, definition level now and usage level later. The inverse `implementedBy` is stored on the element note. It is an explicit exception to D-0003 and D-0069: the SysML block does not state this relationship (MOD-185). The name pair is new; `realizes` is already the generated inverse of `realizedBy` for Use Cases.
2. **Inverses after merge (owner).** An ECO branch writes only the forward field. The inverse fields are written on `main` after a merge, by one Workbench command run by an engineer, in one commit, in sorted one-per-line order. A check on `main` reports stale inverses (MOD-186, WKB-056).
3. **Coverage (owner).** A Part with no `implements` link is a Review finding. An element with no part is not a finding for now; counts are information only. Later, only non-abstract physical Objects will need a part (MOD-187).
4. **Candidates (owner).** The importer writes a report of candidate matches between BOM parts and EA elements, as it does today. The Workbench turns candidates into one-click links and offers a bulk link (BOM-060, WKB-053). A formal Match step with a saved record may come later.
5. **Combined view and change report (owner).** A read-only view shows BOM elements and MDSE elements together (WKB-054). A report lists parts whose element changed since the part's last revision, and the reverse; nothing is written to the notes (WKB-055).
6. **Merge withdrawn for parts (owner).** Merging a BOM part with an EA note is withdrawn. WKB-017 and WKB-035 become Check.

Rules: MOD-185 to MOD-187, BOM-060, WKB-053 to WKB-057 (new, Active); WKB-017, WKB-035 (Check). Open: OD-29, OD-30.

## D-0120 — Two new tools: document intake and package exporter

2026-11-03 · Spencer · Accepted (owner, chat 2026-11-03)

1. **Document intake tool (owner).** A separate offline single-file HTML tool, built like the importer, brings any PDF into the vault. It always writes the PDF and a note (number, type, revision, hash, link to the source CAD file and revision). Text extraction is a separate step on an existing note; the text goes into the note's user zone once, is never touched by a tool again, and a second extraction on the same note is refused (PLM-002).
2. **Regulatory documents (owner).** The tool adds one anchor per clause from a clause list the engineer supplies. The available text of a third-party standard is kept as a single note per edition with a YAML link to the official document. The owner states the vault is not shared. The licenses were not checked; the vault stays private and the text never goes into a public repository (PLM-003, DAT-002, OD-32).
3. **Package exporter (owner).** A separate offline single-file HTML tool builds packages for third parties: a BOM in Excel and the documents at their current revisions, with Gerber and STEP files exported from Altium and SolidWorks added to the package folder, and a manifest. Packages are stored outside the vault, and where each is sent is tracked separately (PLM-004).
4. **Deferred (owner).** A check of the vault's part numbers against PDM's full list.
5. **Rovo.** The owner tested that Rovo reads Markdown. OD-02 is not closed: it also asks how relationships written only in SysML text are queried.
6. **New rule section.** `PLM` holds rules for the tools and process of this decision. The tool folders are not created yet.

Rules: PLM-001 to PLM-004 (new, Active). Open: OD-29, OD-32.

## D-0121 — The latest owner decision wins; conflicts are raised when found

2026-11-03 · Spencer · Accepted (owner, chat: "The latest decisions win. If something I approve is against the existing rules sets, it needs to be brought up when the conflict is identified.")

1. **Precedence (owner).** The owner's latest decision wins over an earlier rule. The earlier rule is then changed by the decision and named in it (GOV-013).
2. **Raising conflicts (owner).** When something the owner is asked to approve conflicts with an existing rule, the conflict is raised at the time it is found, naming both rules, before the rule is changed. This applies to people and to AI agents working in this repository (AGENTS.md).
3. **Applied to D-0115 to D-0120.** A review of those decisions found conflicts that were not raised when they were written. They are listed in the pull request description and in OD-33.

Rules: GOV-033 (new, Active). Open: OD-33.

## D-0122 — Part folders by level and category; makeBuy, businessLine, describes

2026-11-04 · Spencer · Accepted (owner, chat)

1. **Document link.** A drawing or document is linked to its part with `describes` (YAML, on the document); the part holds `describedBy`. The BOM line is still a SysML `ref item`. This settles conflict (1) and the first part of (2) in OD-33.
2. **Element link.** `implements` stays the rule for now; the owner is still deciding (OD-35). `tracesTo` was considered and is provisional (every link a Review finding), so it was not adopted.
3. **Folders.** `BOM/Parts/<Product|Assembly|Part>/<category>/`. `level` is a field. Product is a top-level assembly. Make/buy is no longer a folder.
4. **Fields.** `makeBuy` (make, buy, other) on every BOM part note, separate from `sourcing`. `businessLine`: one value of IPC, GSE, MHE, BMID, PD, RV, PT; IPC when several lines.
5. **Categories.** Optional `category` column in a BOM file for the first imports. Keywords SCH, ENCL, PNL, BRKT added. SW, FW leave Documents. ASSY and ASM are not category words. Few categories; manual placement is expected.
6. **Also recorded.** Parts stay separate notes (so the merge rules in WKB are to be rewritten). A firmware part number is an ordinary BOM part with the version in the SW repo. `partNumber` is the property name.
7. **Existing notes.** Not moved. There is no golden import yet.

Rules: BOM-041 (changed), BOM-061 to BOM-063, MOD-188 (new, Active); MOD-178, MOD-184, MOD-185 (changed). Open: OD-34, OD-35.

## D-0123 — Revision scheme, prototypes, PDM ownership, ECO scope, archive

2026-11-05 · Spencer · Accepted (owner, chat)

1. **Revision scheme.** A released revision is a letter and a two-digit number (`A01`, `B02`, `B03`, `C04`). CL1 is the letter, CL2 is the number. The number is one running sequence and does not reset. No rollover: past `Z` or `99` the part needs a new part number. Finding `REV_SCHEME` for a revision that breaks the scheme. Changes BOM-018, BOM-047, BOM-050.
2. **Ownership.** PDM sets the part number and the revision. The engineer enters them into MDSE until a tool does it. The earlier wording that MDSE owns revisions is withdrawn (PLM-001).
3. **Prototypes.** `<base>#NN` is a prototype revision, not CL1 or CL2, outside the ECO process. One note per base number, `<base> PROTO`, with the `#NN` rows inside; `partNumber` is the base number. Not linked to released parts; found by search. `#` cannot be in a link (BOM-064, MOD-170).
4. **ECO scope.** The ECO process starts when a part is released at `A01` (GOV-025).
5. **ECO note.** Each entry in the list of changed items names the person responsible, by author code (BOM-051).
6. **Branch.** The engineer creates the ECO branch (GOV-028). The rest of the flow stays OD-24.
7. **Archive.** Earlier revisions of documents go to a git archive, not SharePoint. Revision notes and original notes stay in the vault (MOD-181).

Rules: BOM-064 (new, Active); BOM-018 (rewritten); BOM-047, BOM-050, BOM-051, GOV-025, GOV-028, MOD-170, MOD-181, PLM-001 (changed). Open: OD-36; OD-18 still not verified on a real BOM; OD-22, OD-24, OD-25, OD-26 unchanged apart from the notes.

## D-0124 — Schema entries for the PLM properties and the implements pair

2026-11-05 · Spencer · Accepted (owner, chat)

1. **Properties.** `properties.json` (1.1) gains `level`, `sourcing`, `makeBuy` and `businessLine`, each with its governed values and owner. A new owner value, `bom+person`, means the BOM fills it at import and a person may change it. A row may carry `values`, a governed list.
2. **Category.** `category` is a column of a BOM file (BOM-062), not a note property. The note property stays `bomCategory`; its row now says it takes the column value first.
3. **Relationship.** `relationships.yaml` (1.37) gains `implements` / `implementedBy`, from Object to any, flagged `yamlOnly`. This is the explicit exception of MOD-185 to D-0003 and D-0069. `implements` stays under review (OD-35); a rename would be a one-line change.
4. **Not done.** No tool reads or writes these yet. `subtype` as technology is not settled (OD-36 item 7).

Rules: MOD-185, MOD-188 (notes changed). Open: OD-29, OD-34, OD-36.

## D-0125 — Importer: level folders, category column, makeBuy, keyword table

2026-11-05 · Spencer · Accepted (owner, chat)

1. **Built.** The BOM importer writes new part notes to `BOM/Parts/<Product|Assembly|Part>/<category>/<PN>.md` and adds `level` and `makeBuy` (BOM-041, BOM-042, BOM-061). The optional `category` column outranks the word table (BOM-062). The keyword table follows BOM-063.
2. **Names.** `ENCL` and `PNL` go to the existing category Enclosures and mechanical. `BRKT` goes to a new category, Brackets, as BOM-063 says, while `BRACKET` stays in Enclosures and mechanical (OD-34).
3. **Findings.** `CATEGORY_UNKNOWN` for a category column value not in the list; `MAKEBUY_OTHER` lists the source values read that were not make or buy.
4. **Not done.** An update scan does not add `level` or `makeBuy` to existing notes; existing notes are not moved (no golden import yet). A redline has no source column, so its parts get `makeBuy: other`.

Rules: BOM-041, BOM-061, BOM-062, BOM-063 (notes changed). Open: OD-34.

## D-0126 — Importer: REV_SCHEME finding

2026-11-05 · Spencer · Accepted (owner, chat: build the toolset for PLM and interface testing)

1. **Built.** `REV_SCHEME` (warn, one per part) when the revisions of a part do not follow BOM-018: not a letter and two digits, a number that does not rise, or past Z or 99 (new part number). Placeholders are not checked.
2. **Order.** Unchanged: letters first and number second already gives the scheme's order.

Rules: BOM-018 (note changed).

## D-0127 — Revision notes: what each note holds

2026-11-05 · Spencer · Accepted (owner, chat)

1. **Revision note** (`<PN> <CL1>`, BOM-048) holds `description`, `manufacturerN`, `mfgPnN`, `revision`, the structure lines and the list of CL2 values. Its SysML name is `P_<PN>_<CL1>`, specializing `P_<PN>`.
2. **Part number note** (`<PN>`) holds `partNumber`, `level`, `makeBuy`, `sourcing`, `bomCategory`, `businessLine`, `implements`, `describes` and the model content.
3. **Assumed, not stated:** `bomRole` stays on the part number's note.
4. **Not built.** The importer still writes one note per part number with the latest revision's data. Rewriting it, the update scan and the five Check rules (BOM-006, 007, 017, 038, 046) is the next importer work.

Rules: BOM-048 (changed). Open: OD-19 remainder.

## D-0128 — Workbench: Part and links tab, Part section in the Note lens

2026-11-05 · Spencer · Accepted (owner, chat: bring in the Workbench first to test the interface)

1. **Built.** The Edit lens has a tab, Part and links. For a part note it sets `level`, `makeBuy`, `sourcing` and `businessLine` from the lists in `properties.json` (a test keeps the two in step), and edits `implements`. For an Info note it edits `describes`. Every change shows a preview and can be undone.
2. **Refused.** `level`, `makeBuy` and `sourcing` on anything but a part; `implements` from a note that is not a part, to a part, to itself, or to a link that matches no note (MOD-185).
3. **Inverse not written.** `implementedBy` is shown, read only, and is not counted as a second relationship (MOD-186). Writing it is the inverse sync command (WKB-056), not built.
4. **Note lens.** Part, Implements and Implemented by sections show before the properties.
5. **Not built.** Revision chain and PROTO views, bulk link, candidates from the importer, ECO lens.

Rules: WKB-053, WKB-054 (notes changed). Open: OD-29.

## D-0129 — Every revision a BOM defines is a note; changes between revisions are written down

2026-11-05 · Spencer · Accepted (owner, chat)

1. **Latest is only the default.** The latest revision is the one shown as current and the one a new import is compared with. It no longer decides what is stored (BOM-006, BOM-007, BOM-017).
2. **Old revisions are notes.** A BOM that calls an old revision gets that revision's note with its structure. The `earlierRevisions` keep/drop option, the three `EARLIER_REV_*` findings and the "Older revision usages" line are removed (BOM-038, BOM-046).
3. **No invented revisions.** A revision no BOM defines gets no note. With `A01` and `C04` and no `B`, `C` is compared with `A`; a pin to an undefined revision is a `flagConflict` (BOM-017, BOM-048).
4. **Changes between revisions** are a "Changes from <previous>" section in the text of each revision note after the first, written by the importer from the two notes (BOM-048). New Check BOM-065 flags a stale one.
5. **Not built.** The importer still builds one note per part number from the latest revision. Its rewrite, the update scan and the Check rules are the next importer work (OD-19, OD-28).

Rules: BOM-006, BOM-007, BOM-017, BOM-038, BOM-046, BOM-048 (changed); BOM-065 (new).

## D-0130 — Workbench: revision chain in the Note lens

2026-11-05 · Spencer · Accepted (owner, chat: workbench next)

1. **Built.** A Revisions section in the Note lens for a note with a part number and more than one revision: the notes in BOM-018 order, with what changed from the one before (WKB-058). Computed from the notes; nothing is written.
2. **No gaps filled.** A revision no note defines is not shown.
3. **Z99** ranks as a placeholder (lowest) until OD-36 item 3 is answered.
4. **Not built.** The PROTO view, the ECO lens, the check of the stored "Changes from" text (BOM-065).

Rules: WKB-058 (new).

## D-0131 — ECO note fields and the ECO tag

2026-11-05 · Spencer · Accepted (owner, chat), tag name and placement proposed

1. **Fields.** Reason, Description, Owner, Parts, Jira Link, ECR Date; more to be added later. Written as `reason`, `owner` (author code), `ecrDate`, `jiraUrl` (with `jiraKey`), the note text for the description, and `drives` for the parts (MOD-175, GOV-026).
2. **Parts are generated.** The tool writes `drives` from the items chosen and the impact found (BOM-051).
3. **Tag.** A note an open ECO changes carries a tag that is removed at release (GOV-034, Proposed). Name and placement are open (OD-37).
4. **Schema.** `properties.json` 1.2 adds `reason`, `owner`, `ecrDate`. `issuedDate`, `approver` and `approvedOn` stay unlisted (OD-29).
5. **Not built.** The ECO lens, the tag handling.

Rules: GOV-026, MOD-175, BOM-051 (changed); GOV-034 (new). Open: OD-37.

## D-0132 — No ECO tag

2026-11-05 · Spencer · Accepted (owner, chat: "forget the tag, we'll continue as defined")

1. **Withdrawn.** The ECO tag of D-0131 item 3 is not used. GOV-034 and OD-37 are removed; nothing was built on them.
2. **What marks a note in change** is the ECO note's `drives` list (BOM-051) and the claim check of GOV-031. Part and revision notes carry no ECO mark.

Rules: none changed (GOV-034, never in force, removed).

## D-0133 — Workbench: ECO tab, slice one

2026-11-05 · Spencer · Accepted (owner, chat: continue)

1. **Built.** An ECO tab in the Edit lens (WKB-059): the D-0131 fields, changed parts with action, revision after and responsible person, where-used impact, checks, and the ECO note written with a preview and Undo.
2. **Where.** A tab of the Edit lens, not a new lens, so it reuses the diff, Apply and Undo; the toolbar group "Change" (W12) is not built.
3. **Checks.** GOV-031 is checked only against ECO notes in the same vault with no `approvedOn`. Other branches are invisible to it (OD-26).
4. **Not built.** Adding a new part, branch handling (the engineer creates it), a parent-revision proposal (BOM-057), the impact record for ISO evidence (OD-22).
5. **Untested in Obsidian.** The planning code is tested; the tab's appearance and behavior are not.

Rules: WKB-059 (new).

## D-0134 — Importer: revision inventory (step one of the revision-note rewrite)

2026-11-05 · Spencer · Accepted (owner, chat: start on the importer)

1. **Built.** The BOM readers keep the CL1 and CL2 columns of every parent and child as exported (BOM-047, D-0115), next to the joined revision label. `bomRevisionInventory` lists, for each part number, the CL1 values any row names (as a parent's revision or a child's pin), with the CL2 values under each, in BOM-018 order. A revision no row names is not listed (D-0129).
2. **No output change.** Notes, findings and the update scan are unchanged. Real BOM labels such as CL1 `-B` with CL2 `99` are read from the columns, not split from the joined text.
3. **Next steps**, each its own commit: (a) write a note per CL1 revision with the D-0127 contents and move the structure into it; (b) remove `earlierRevisions` and the `EARLIER_REV_*` findings; (c) the "Changes from" section; (d) the five Check rules and BOM-065; (e) the update scan.

Rules: none changed.

## D-0135 — Every part number and every CL1 is a note; a section for each CL2

2026-11-05 · Spencer · Accepted (owner, chat)

1. **Every part number** named in a BOM has a note. **Every CL1** of it that a BOM names, as a parent's revision or as a child's pin, has a revision note, even when no row lists parts under it (a bought part, or a revision only pinned by a parent). The importer writes what the BOM gives: the revision and the name from the pinning row (BOM-048).
2. **CL2.** A CL1 with more than one CL2 value has a section for each CL2 value in its revision note; a CL1 with one lists it in the body (BOM-049).
3. **Assumed, not stated:** a CL2 section holds the value, the BOM and import date, the lines the BOM gives at that value, and the change from the previous CL2 value. CL2 does not change structure (owner, 2026-11-05 08:35), so a CL2 whose lines differ from the CL1's is a finding, `CL2_STRUCTURE_DIFF` (I8).

Rules: BOM-048, BOM-049 (changed).

## D-0136 — Importer: revision notes written on a first import

2026-11-05 · Spencer · Accepted (owner, chat: build)

1. **Built.** A first BOM import writes the part number's note without structure, and one note `<PN> <CL1>` per CL1 the BOM names (BOM-048, D-0135). The revision note holds `description`, `manufacturerN`, `mfgPnN`, `revision` (new property, `properties.json` 1.3), the structure lines of the latest CL2 value, and a `### CL2 <value>` section for each CL2 value when there are several (BOM-049). It specializes the part number's note. Each usage is typed by the pinned revision's note (BOM-056); `childRevision` shows the revision as exported.
2. **Pins define revisions.** A revision a parent pins has a note even with no rows under it. This supersedes the `flagConflict` sentence of D-0129 item 3 (later decision wins, GOV-033); BOM-017 is reworded.
3. **Gone in this mode:** the `earlierRevisions` choice, the `EARLIER_REV_*` findings, the "Older revision usages" line and the Old Revision Usage index.
4. **Transitional.** The option `revisionNotes` is on in the importer page and off by default in the library. It is ignored in an update scan, which still reads and writes the old one-note shape, and a part number already in the vault is left as it is (BOM-026). Until the update scan moves (next step), a vault should be built fresh with this mode, not updated.
5. **Not built.** The "Changes from" section (BOM-048), `CL2_STRUCTURE_DIFF`, `Check` BOM-065, the update scan, and dropping the old path.
6. **PN note has no `description`** (D-0127 puts it on the revision note); the Workbench shows a revision note by its description.

Rules: BOM-017 (changed), BOM-048 (note).

## D-0137 — Many BOMs, each adding data and removing none

2026-11-06 · Spencer · Accepted (owner, chat)

1. **Rule.** Many BOMs will be added to the vault. Each adds every piece of data it can place and removes none. Existing parts are added to (BOM-022, BOM-026, BOM-039).
2. **CL2.** A CL2 value for a CL1 that already has a note is added to that note (BOM-066).
3. **Differences.** A value that differs from the vault is listed as a change and not ticked; the vault value stays until the owner approves it. A line the file no longer lists is a removal, not ticked (BOM-032, BOM-033, unchanged).
4. **Order of work before the first real import:** the update scan reading revision notes (this decision's rules), the "Changes from" section, `CL2_STRUCTURE_DIFF`, then dropping the old one-note path. The owner reviews between imports, from a private repository to be attached when it exists.
5. **Not verified:** how the real BOMs differ from the sample (OD-18).

Rules: BOM-022, BOM-026 (changed); BOM-066 (new).

## D-0138 — The line 1xx alternate rule is withdrawn

2026-11-06 · Spencer · Accepted (owner, chat: "disregard the 1xx rule for now, let's remove it to avoid issues")

1. **Rule.** A row on line 101 to 199 is an ordinary line. The line number never makes a row an alternate. This withdraws D-0064 and the 1xx clause of BOM-003; `ALT_BY_LINE` is no longer raised.
2. **Why.** On the first real BOM (KTR 420, 18 cases) every row the rule folded was a different part with its own full quantity; folding removed real parts from the structure. D-0064 item 3 had warned that the habit was not verified against a real BOM.
3. **Alternates stay.** A row with a blank part number and manufacturer data is an alternate source of the part above it, and every manufacturer is kept (BOM-003, unchanged).
4. **Existing vaults.** A vault imported before this change holds those rows as alternates in the Source section; a new import of the same BOM lists them as added lines through the update scan.
5. **Revisit.** The owner may bring the rule back with a stricter test after reviewing more BOMs.

Rules: BOM-003 (changed).

## D-0139 — The Workbench shows the description first

2026-11-06 · Spencer · Accepted (owner, chat)

1. **Rule.** The note's name is the part number (unchanged). The Workbench shows a note by its description, with the part number in smaller type beneath, in links, lists and headings (WKB-060).
2. **Other interface changes.** The owner finds the interface not convenient but named no specific change yet; none is made on this decision.

Rules: WKB-060 (new).

## D-0140 — Each canvas view is a new canvas; lines named by relationship and coloured by kind

2026-11-07 · Spencer · Accepted (owner, chat)

1. **New canvas by default.** Each canvas view opens a new preview canvas and leaves the earlier ones open; the owner often draws several views before choosing the next step. Add to canvas adds to the open one (WKB-061; WKB-038 changed).
2. **Line labels.** A line shows the relationship only: "has part", not "hasPart Screw" (WKB-062).
3. **Colours.** Cards keep their fixed kind colours (D-0103). Lines get a fixed colour per relationship kind (WKB-063). Line style beyond colour is not offered by Obsidian's canvas; not verified against the installed version.
4. **Still to do from the same request (not built):** panels open with a function dropdown in place of a row of buttons; a "select all" in each list of ticked items.
5. **Not verified:** none of this was run in Obsidian; the build and unit tests pass only.

Rules: WKB-061, WKB-062, WKB-063 (new); WKB-038 (changed).

## D-0141 — The BOM's own categories are used; parts can be viewed by category

2026-11-07 · Spencer · Accepted (owner, chat)

1. **Categories.** A category the BOM names is used as written, even when the category table does not have it (BOM-062 changed). Words common in each new category are listed in the Findings note so keywords for placing parts with no category can be chosen later (BOM-063).
2. **View.** A way to look at all parts of one category under an assembly: all cable assemblies in the KTR, all panels in the LNR, all PCBAs in the field station. Built as the Structure view's Parts by category section (WKB-064).
3. **Not decided:** document-like categories (Schematic, Gerber, Drawing, Manual, Firmware, EE BOM, Requirements, Document) are still imported as parts (PLM-02 open). The category table in the vault is not yet extended with the new names.
4. **Not verified:** the new section was not opened in Obsidian; the view lists the parts of one assembly's tree, not a whole vault.

Rules: BOM-062 (changed); WKB-064 (new).

## D-0142 — The update scan reads and writes revision notes

2026-11-07 · Spencer · Accepted (owner, chat: "run the update to the scan")

1. **Built.** With the revision-note shape (D-0135) the update scan (D-0137) generates the notes a first import would write against the vault, keeps the id, path and stamp of every note the vault has (found by part number, and by part number plus CL1 for a revision note) and compares each with its vault note.
2. **Offered, ticked (additions):** a new part number note; a new CL1 note for a part number the vault has; a CL2 value added to a CL1 note (NEW_CL2); structure lines, manufacturer pairs, a description, alternate source lines, a category (where the vault has none or `Uncategorized`), `level` and `makeBuy` that the vault lacks. Applying an addition also adds any note it points to.
3. **Offered, not ticked:** a description or category that differs, a line whose values differ, a line the file no longer lists.
4. **CL2 value added:** only missing structure lines are offered; other differences are the finding `CL2_STRUCTURE_DIFF`. The `revision` property becomes the highest label.
5. **After applying,** the stamp describes the merged note, so the same file offers nothing more.
6. **Rehearsed** on the real files: the KTR 420 BOM, then the Field Station BOM on top, 1,019 notes, no id repeated, no description or manufacturer line lost. Not yet done: the "Changes from <previous revision>" section (BOM-048) and its Check (BOM-065); the old one-note scan is still used when the page does not ask for revision notes.
7. **Not verified:** the Field Station categories differ from the words the KTR import used for 231 shared parts; they are offered as unticked changes, not applied.

Rules: BOM-066 (built); BOM-026, BOM-022 (unchanged).

## D-0143 — The panel chooses a view from a drop-down

2026-11-07 · Spencer · Accepted (owner, chat: "simplify the panels … a dropdown to select a function … select all option for each dropdown")

1. **Built.** The vertical column of icon buttons is replaced by one grouped drop-down of the views (WKB-033 changed); the Edit view's eight task buttons are one drop-down.
2. **All and None** are on every list of ticked choices in a pane (WKB-065).
3. **Interpretation.** "A dozen functions as buttons" was read as both the toolbar and the Edit tasks; the owner can narrow it.

## D-0144 — The category table uses the owner's categories

2026-11-07 · Spencer · Accepted (owner, chat: "Panel, Lid, Door can merge into ME Part")

1. **Categories.** The built-in table (BOM-063) and the seed `99_System/06_Config/BOM Categories.md` use the categories of the Field Station BOM, with keywords chosen from how the owner placed those parts. The earlier word categories (Cables and harnesses, Fasteners, Connectors and terminals and others) are gone.
2. **Merged.** Panel, Lid and Door are ME Part. A table line `- ME Part also: Panel, Lid, Door` records other names for a category; a BOM that names one of them is filed under the main name.
3. **Placement.** The word nearest the start of the description decides (SCREW … CONE WASHER is a screw); the table's order breaks a tie. The two tiers are gone.
4. **Not merged yet.** PCB and PCBA, Cable and Cable ASM, Product, Product ASM and Product Shipped, and the document-like categories remain as the owner wrote them. The assembly categories can only come from a category column.
5. **Existing vaults.** The vault's own table is never overwritten (BOM-044): replace its content to use the new words. Notes already imported keep their folders.

## D-0145 — A first BOM import writes the category list when the vault has none

2026-11-07 · Spencer · Accepted (owner, chat: "I deleted the categories file and the new one was not written in")

1. **Cause.** Only a vault update seeded `99_System/06_Config/BOM Categories.md`; a BOM import used the built-in list without writing it.
2. **Built.** A first BOM import into an existing vault writes the file when the vault lacks it (a new vault gets it from the Base Vault) and reports `CATEGORY_RULES_WRITTEN`. A file the vault has is read and never rewritten. The update scan does not write it.

## D-0146 — Keyword review in the Workbench

2026-11-08 · Spencer · Accepted (owner, chat: "id like to work in obsidian")

1. **Built.** A Keywords view in the Review group of the Workbench panel (WKB-066, WKB-067) for sorting Uncategorized BOM parts by description word, with a preview of each word's effect and an undoable Apply.
2. **Why a preview.** On the 14,563-part vault of 2026-11-07, adding CABLE to Cable ASM places 991 parts and moves 314 placed parts, and RESISTOR places 358 and moves 2; the first needs a look before it is applied.
3. **Not built.** Moving notes into the new category folder, a findings table and an import diff (proposed, awaiting the owner).
4. **Size.** Indexing the 35,194 files took about 4 seconds in Node and grouping 0.3 seconds. Obsidian's own load time has not been measured.

## D-0147 — The NetSuite sales ledger is a source for the BOM importer

2026-11-08 · Spencer · Accepted (owner, chat: "Let's make the updates we've discussed")

1. **Source.** The importer reads a NetSuite sales-actuals export alongside a BOM (BOM-067). It may be imported again; the sales properties are refreshed, nothing else changes.
2. **Values.** `avgSalePrice` and `annualVolume` come from the whole file: net units, net USD revenue over net USD units, and units per year over the file's months. No range is stored.
3. **No customer data.** The customer columns are never read; the vault holds none (DAT-002).
4. **`salesRole`.** `product` = a sold top-level part in a product family; `spare` = any other sold part, including a sold part number found in no BOM (a spare note is made for it until more element kinds are identified); `PIA` = not sold and used in an assembly; no value = not sold and top-level. Intercompany sales are listed in the findings and not counted.
5. **Category follows family** for a sold top-level part: `Charger` (MaxCore, GSE and the other charger families), `BMID` (Safewatch, and a kit whose name says BMID), `Kit` (pedestals and other non-core kits, and any kit not used as a child). This is an exception to the word-nearest-start placement of BOM-041/D-0144 and to the BOM `category` column of BOM-062, for these parts only (GOV-033).
6. **Open.** `PKG PGRM SYS CTRL MAXCORE 30KW` is a Charger by the family rule until the owner looks at the part. The join of a ledger item name to a part number (the item name is the part number plus CL1) is inferred and unverified.
7. **Update scan.** The scan adds a missing sales property to a note already in the vault and offers a different value as a change (unticked, D-0057).

## D-0148 — The Product BOM report

2026-11-08 · Spencer · Accepted (owner, chat: answers to the release-scope questions; "CSV opened in Excel")

1. **What.** The Structure lens of the Workbench has an "Export Product BOM report" button. It writes an indented BOM of the selected note as one CSV file (WKB-068).
2. **Source.** The notes in the open vault, not the source BOM file, so ECO-approved changes and edits are included.
3. **Columns.** Level, Part Number, Description, Qty (per parent), Unit, Revision, Category, Make/Buy, Manufacturer, Manufacturer Part Number, Note. No rolled-up quantity and no sales columns (owner's choice).
4. **Format.** CSV for Excel, not .xlsx (owner's choice over a hand-written xlsx writer or a library). The file has a UTF-8 byte-order mark and quoted fields. A part number Excel would change (88159, 5-10) is written as `="88159"` so Excel keeps it as text; any other program reading the file sees that form.
5. **Drawings.** A line the importer files as a drawing is not a part and is not a row.
6. **Scope of a run.** One product (or any note with parts) per run.
7. **Acceptance.** One real product BOM (the Field Station, checked outside the repository): 497 lines match the parsed source line for line in level, part number, quantity, revision and make/buy. Category matches the source column except the Panel, Lid and Door merge (D-0144) and 5 lines where one part number has different categories on different lines (D-0149).
8. **Different categories on one part.** See D-0149.

## D-0149 — A part with different categories on different BOM lines is reported

2026-11-08 · Spencer · Accepted (owner, chat: "Yes, add a finding")

1. **Found.** On a real product BOM (the Field Station, checked outside the repository) two part numbers carry different categories on different lines: one is Cable ASM on 4 lines and Cable Mgmt on 19, the other Stud on 1 and Cable Mgmt on 1. The importer files each part under the latest line's category and said nothing.
2. **Built.** The finding `CATEGORY_CONFLICT` (warn) lists each such part, the category it is filed under and the lines per category (first 15, then a count). The filing is unchanged. Categories that differ only in case are one category.

## D-0150 — The indented BOM folds by assembly

2026-11-09 · Spencer · Accepted (owner, chat: "expand and collapse the BOM table for each assembly … expand all or collapse all … keep the total BOM quantities view")

1. **What.** In the Workbench Structure lens, the "Structure of …" table (the indented BOM) gets a fold control on every row that has parts under it. Three buttons sit above it: **Expand all parts**, **Collapse all parts** and **Show to level…** (a drop-down, Level 1 to the deepest level). WKB-069.
2. **Start state.** Everything open, as before.
3. **Collapse all parts** shows the selected note and its direct parts. The selected note's own control can still fold it by hand.
4. **State.** Kept for the session for each selected note and table, by the row's path of parts and not by row number, so it survives a refresh and other rows moving. Nothing is written to the vault.
5. **The rolled-up Parts list stays** as it is (total quantity of each part under the note), beside the indented table (owner: keep it).
6. **Parts left out are now said.** The table showed at most 40 parts under one assembly and 6 levels and ended there without a sign (the count was computed and never drawn). A row now says how many are not shown and why. The limits were raised the same day (D-0151). The direct-parts view stops at one level on purpose and says nothing. The Product BOM report (D-0148) has its own limit and is unchanged.
7. **CSV.** Export is the whole table whatever is folded.
8. **Where.** The Obsidian panel and the main-window table. The offline page's Parts tree already folds each node and is unchanged.
9. **Open.** "Adjust the view as needed" for the indented BOM is not yet specified (which choices: depth, limits, columns, sort, filters). Asked of the owner.

## D-0151 — The Structure view walks 10 levels and 200 parts under one assembly

2026-11-09 · Spencer · Accepted (owner, chat: "increase the limits to 10 levels and 200 parts per level … mainly for PCBAs within a system, but apply it everywhere")

1. **What.** The Structure view lists parts down to 10 levels below the selected note (was 6) and up to 200 parts under one assembly (was 40). WKB-070.
2. **Reading of "200 parts per level".** The existing limit counts the parts listed under one assembly, so the new one does too: a board with 200 parts lists all 200, and every other assembly has its own 200. It is not a total per level of the whole tree. If a total per level was meant, say so.
3. **Everywhere.** One function (`structure()`) and two constants serve the Structure table and the offline page's Parts tree, so both change together. Not changed because they are different limits: the canvases (200 cards on a canvas, a readability limit), the rolled-up Parts list (12 levels), where used (8), design types (8), the Product BOM report (20 levels, 50,000 rows).
4. **Cut-off notice.** When a tree still reaches a limit, the table says how many parts it left out (D-0150).
5. **Rows drawn.** A system now exceeds the old 1,000-row limit of the main-window table, and the table said "open the table in the main window" while already in it. The main-window table now draws up to 5,000 rows and, past that, says how many it did not draw and how to reach them (fold, Show to level, or the CSV, which has every row). The side panel still draws 25 rows.
6. **Measured.** On 3,016 synthetic rows in headless Chromium the main-window table draws in 0.6 s and Collapse all parts takes 0.02 s. Not measured in Obsidian.


## D-0152 — The Publisher: five stakeholder outputs, scope and content rules

2026-10-28 · Spencer · Accepted (owner, chats 2026-10-28 and 2026-10-29; recorded 2026-11-10 after a review of past chats found it not in the repository)

1. **Outputs.** Five documents, each for the part being defined: BOM (part number, revision, description, indented hierarchy, quantity, manufacturer part number, manufacturer); Requirements Document (all requirements linked to the part); Test Procedure (all steps and equipment, with information per test); Block Diagram (structure and internal structure); Assembly Document (a manufacturing document with steps and equipment, and the requirements linked to the design). PLM-005.
2. **Own tool, own phase.** Publishing stops being the import and manipulation of data and becomes the export of it, so it is a separate tool in its own phase, after editing. Data is added to a page template with defined formatting. The owner's earlier document-export tools "have not been ideal" and he is not convinced PDF-exporter functions alone give the output wanted. While the rest is built, decisions that make publishing more effective or reliable are a goal. PLM-005.
3. **Formats.** BOM as Excel and as PDF (the PDF text must copy easily into a spreadsheet); the other four as PDF. Nothing is edited after publishing. PLM-005.
4. **Who runs it.** One maintainer at first; access can be restricted if it comes to that. PLM-005.
5. **Links.** In EA a requirement was "satisfied" by functions and designs, and the owner used realisation to link a part to a requirement. To keep those links the model uses a native SysML v2 relationship. The rule that only Function and Design satisfy a requirement was how EA was modelled (REG-026, retired); SysML v2 syntax is the whole definition from now on. **Which construct** is not decided (IMP-117 writes `allocate`; `satisfy` was proposed and not verified against the pinned parser, which the owner will run "when we get to it"). OD-37. PLM-007.
6. **YAML.** Relationship properties in YAML stay as a derived mirror of the SysML block (IMP-136). PLM-007.
7. **Requirement text** sits under a `## Requirement Text` body heading. PLM-007.
8. **Flags.** A visible marker in the published document is the rule, on each unresolved addition. PLM-007.
9. **Status.** Status does not decide what is exported; every element is added. PLM-006.
10. **Scope.** A document for a product includes the requirements linked to the product and those applied to the elements exposed in the document. Requirements that define internal components not exposed at the product's interfaces are left out of a system document. A component document has only the requirements linked to that component. A full roll-up document with all requirements down to component level can also be built. PLM-006.
11. **Alternates.** Brand/manufacturer-part-number pairs numbered 1, 2, 3 and on (the owner assumed up to 5 and accepted a "brand, partNumber" list if it works better); quantity does not depend on the brand; Brand means manufacturer. The storage form is OD-37. PLM-008.
12. **Flows and steps.** Every flow of any type has a note, from a standard template that is still to be designed. Functional Flow and Procedure notes carry the defined steps. PLM-007.
13. **Block diagrams.** Built from the structure and internal-structure canvases. Structure can be generated; internal structure comes from saved diagrams and is never generated. A note's YAML may link a saved canvas of each type (Structure, Function, internalStructure); the property names are OD-37. EA diagrams stay out of scope (MOD-145); canvases made in the vault are a different thing. PLM-008.
14. **Reproducible output.** "We'll need to work on this"; identical output across tool versions is not required. PLM-008.
15. **Conflicts (GOV-033).** MOD-082 (Unreviewed) says only Function or Design satisfies a requirement; item 5 replaces it. IMP-117 (`allocate`) is consistent with item 5 only if the owner picks `allocate`.
16. **Not verified.** Native `satisfy` or `allocate` inside a part definition (not only a usage); whether the Workbench can export SVG for block diagrams; whether Rovo reads PDF and Excel from SharePoint; PDF renderer behaviour.

## D-0153 — Legacy test plans, drawings and the aim of the import

2026-11-09 · Spencer · Accepted (owner, chat 2026-11-09; recorded 2026-11-10 after a review of past chats found it not in the repository)

1. **Collecting formats.** The owner keeps adding file types to `the private engineering data store` so the importer can handle existing data and formats. Nothing is built from this decision.
2. **Drawings.** About a thousand PDF drawings that align with part numbers already in the vault will go into a drawings folder. A part note must show its drawing in the body, or as an easy link, without links being updated by hand. How (a query on file names, or a Document note per PDF, D-0117) is OD-38.
3. **Validation test plans (PLM-009).** Design validation test (DVT) documents come in. A plan that was already run is kept in the vault as close to as-is as possible; several legacy plans will come in for reference. Each test procedure (TP) is also broken into the portions that test one requirement; each of those test cases verifies a requirement. A future plan is assembled from the requirements an engineering change impacts: load their test cases, organize them into setup legs, and add the procedure steps that bring the system to the opening state of each test case, so it covers only what is needed.
4. **Aim of the import.** Not everything is expected to be done during import. The import must bring in the data we have stable and with integrity, so the team has information to build from. Combining PLM and MBSE into one complete MDSE system is a lot of work for the team afterwards.
5. **Not decided (OD-38).** The intake proposal in the project document `MDSE_Legacy_Source_Intake.md` is a proposal and is not adopted here: the two-layer split (as-run record and result-free test cases), whether recorded results stay in the as-run copy, who assigns steps to requirements, drawing-name matching and the redline subtype, whether DFMEA and the compliance matrix come in the next release, and the policy for part lines that have only a manufacturer part number.
6. **Measured, not decided.** Profile figures in that document (for example 75 TP sections in the DVT, 11 TP ids used twice for different tests, 57% of 2,325 drawing file names matching a BOM part number after normalizing) come from a sampleset and the owner's uploads; they were not checked beyond that.

## D-0154 — Workbench: single-function icons in the right sidebar; approvers are in Jira

2026-11-10 · Spencer · Accepted (owner, chat 2026-11-10: "I'd prefer the icons on the far right to be single functions we often use. View Canvas, View Table, View Note, and some others we define"; answers to the questions asked)

1. **Icons.** The drop-down of D-0143 solved the original problem of the panel's many views. On top of it, the Workbench gets one icon for each function used often, on the Obsidian right sidebar's icon tabs: View Canvas, View Table, View Note, Find similar, Structure (the indented BOM) and Edit (Part and links, ECO). The owner may add others later ("some others we define"). WKB-071.
2. **Beside the drop-down.** The icons are shortcuts; the drop-down still lists every view (WKB-033).
3. **Not built.** Which view each icon opens, and whether each is its own sidebar view or one panel set to a view, are not decided; the first is an implementation choice to settle when it is built.
4. **Approvers.** Approvers are kept in Jira now, and the owner performs the final merges. The owner checks that the ECO shows approved in Jira before merging an ECO branch into `main`. This settles who an approver is and where the list is kept (GOV-030, OD-25); nothing in the vault repository records the approver list.
5. **Still open (OD-25).** Whether a merger may merge an ECO he wrote, how a merge is recorded as approval, and how one ECO per note is enforced.
6. **The other items of the 2026-11-10 review.** Dropped by the owner: the unpushed repository audit of 2026-10-22, the EA export tool `qeax_export.html`, and the stale plan file in `the private engineering data store` (no action). The three branches are merged into `main` and the owner will delete them.

## D-0155 — The Product category is positional; PLM maps of content are wanted

2026-11-08 · Spencer · Accepted (owner, chats 2026-11-05 and 2026-11-08: "This category should be the top of the assembly hierarchy. The only time a product category should have a parent is when it's a level down from the shippable BOM, which includes the packaging"; recorded 2026-11-10 after a review of past chats found it not in the repository)

1. **Product is positional.** `Product` is not a keyword category. It is the top of the assembly hierarchy. A Product has a parent only when it sits one level below the shippable BOM, and the shippable BOM includes the packaging. So a Product does not include packaging materials, which answers OD-34 item (1). BOM-041.
2. **Keywords.** The owner wants an improved importer keyword indicator built from the category selections in the Field Station BOM (built as the table of D-0144 and the review of D-0146), and will go through the other BOMs applying categories to see whether it improves.
3. **Not built.** BOM-041 sets the level from `bomRole` (has parts, has a parent); the importer does not look for a shippable level above a Product. The detector and its questions are OD-39.
4. **Maps of content.** The owner (2026-11-05) wants maps of content (MOCs) added for PLM to help searching, and expects Rovo use to take practice. Not built (item N3 of the next-release change list).

## D-0156 — Product identity: kits, the shippable level and unreleased products

2026-11-10 · Spencer · Accepted (owner, chat 2026-11-10: "I'd like the product identity in the final folder structure or have a clear way to pull up a filtered list of chargers, BMIDs, and Kits")

1. **Goal.** Chargers, BMIDs and Kits can be told apart in the final folder structure, or listed by a clear filter. Today a sold top-level part is filed under its family (BOM-067, D-0147) at `BOM/Parts/Product/<Charger|BMID|Kit>/`, but the Product level holds every BOM root that has parts, not only delivered goods (`bomRoleOf`, `bomLevelOf`), and a family is given only when the ledger shows a sale. Whether the Product level stays and the family sits under it, or Charger, BMID and Kit replace it, is OD-39.
2. **Kits.** A kit sold separately is a Kit.
3. **Shippable level.** It may be optional, but the aim is to have one for every delivered good.
4. **No marker for a new product.** A product not yet released is carried as a prototype-level part (BOM-064) when needed, not as a Product marker.
5. **Conflict (GOV-033).** The importer gives level Product to the root of a BOM; D-0155 puts the Product one level below the shippable BOM. Both cannot hold where a BOM has a shippable root. OD-39.

## D-0157 — Product is every sold product below the packaging; each view opens in a new main window

2026-11-10 · Spencer · Accepted (owner, chat 2026-11-10: "Taking all sold products at the level without packaging"; "Any time we select a new view, we should add the view in a new main window")

1. **Product.** The owner takes all sold products at the level without packaging, that is the level below the shippable BOM (D-0155), as the Products. He expects this to also resolve module variants and connector variants, and says each cable assembly could be viewed as a salable kit. Answers OD-39 (a) to (c) in part; the importer is not changed. BOM-041 stays as written until it is built.
2. **Not checked.** That this settles module and connector variants (the owner says "I think"); how a Product is known without a sales ledger (an import with no ledger would find none); how a sold cable assembly relates to the Kit category of D-0147. OD-39.
3. **Views.** Selecting a view in the Workbench adds that view in a new main window (the editor area, as the existing "Table in main window" and "Canvas in main window" buttons), so a note can be reviewed and the table or canvas it came from is one step back. WKB-072.
4. **Conflict (GOV-033).** WKB-033 says the panel reads the chosen view's information below the drop-down, and D-0140 opens a canvas view as a new preview canvas. Item 3 changes the first. The details (every view or only some; a new tab each time or reuse; a tab or a pop-out window; the icons of D-0154) are OD-40.

## D-0158 — Every note, canvas and table opens in a new tab; the sales ledger defines the top products

2026-11-11 · Spencer · Accepted (owner, chat 2026-11-11: "Any time we open a note, canvas, or table, I want it in a new tab"; "The sales ledger should define our top products. These will get more attention than legacy equipment"; "Please add the 'open' in new tab to our toolset")

1. **New tab.** Opening a note, a canvas or a table from the Workbench always makes a new tab in the main editor area, so a view being worked on stays one tab back. This answers OD-40 (a tab, not a pop-out window; a new tab each time, not reuse). Table and canvas buttons already did this; "Open note" and note links did not, and now do (built, `tools/workbench/src/plugin.ts`, WKB-073). WKB-072 is narrowed to what is still not built.
2. **Top products.** The sales ledger defines which products are the top products. They get more attention than legacy equipment. This answers OD-39 (how a Product is known): from the sales ledger. Not decided: how much more attention, what the ledger's format and location are, and what happens with no ledger. OD-39.
3. **Not checked.** Not run in Obsidian by me; the change is built and unit tests pass, but the tab behaviour is unverified in the app.

## D-0159 — Product keeps Charger/BMID/Kit as categories; V1 behaviours replaced with SysML except discussion posts and text tags; old notes are re-imported

2026-11-11 · Spencer · Accepted (owner, chat 2026-11-11, answers to four questions)

1. **Product level.** Product stays as a level. Charger, BMID and Kit are its categories, so a filtered list of chargers, BMIDs and Kits comes from the category in the folder path. The sales ledger (D-0158) marks which products are sold. Answers the first question of OD-39. Not built.
2. **V1 behaviours not yet ported.** State entry/do/exit actions and `t_xref` links are replaced by SysML. Discussion posts and `text` tags are kept as note content. Connector name/notes lines stay in the Source section as today. Not built (IMP-138). The owner picked "port discussion posts and text tags too"; the exact shape of the kept content is OD-43.
3. **Old Source: EA lines.** Notes written before the short form (D-0027) are cleaned by re-importing into a new vault, not by a trim step. No tool is added.
4. **Pele.** The Mermaid renderer Obsidian Pele is a Later candidate for third-party documentation output, not adopted in P1 (OD-42). The reasons are those in the 2026-10-21 review chat: it does not read SysML, it cannot advance a P1 gate, and Obsidian already renders Mermaid. Not verified here; the review is from that chat.
5. **Not checked.** Whether connector name/notes should also be dropped, as I proposed in the 2026-10-21 chat; the owner's answer covered the group as a whole. OD-43.

## D-0160 — Posts in a body section, tags as a property, connector notes stay; variants are not in the Product list; every selected view opens in a new tab

2026-11-12 · Spencer · Accepted (owner, chat 2026-11-12, answers to OD-43, OD-39 and OD-40)

1. **Discussion posts and `text` tags (OD-43).** Posts are kept in a body section of the note; `text` tags are kept as a property. Connector name and notes lines stay in the Source section as they are today. Answers the first two questions of OD-43. How entry/do/exit and `t_xref` links are written in SysML is still open. IMP-138, not built.
2. **Variants (OD-39).** A Product does not show its variants. Module variants and connector variants are shown separately, so the product list is not clogged. This answers whether variants are settled: they are not Products. How they are shown separately (their own category, folder or query) is not stated; OD-44.
3. **Views (OD-40).** When a new view is selected it opens in a new tab, every view and not only the heavier ones, so the person does not lose sight of what they were working on. The owner wrote "window"; D-0158 already settled that a note, canvas or table opens as a tab in the main editor area, and this is read the same way. WKB-072 and WKB-073 (not built for views other than notes, canvases and tables).
4. **Not checked.** Whether "new window" in the owner's words should instead mean a pop-out window. D-0158 chose a tab; flagged, not re-asked. What the side panel shows once views open elsewhere is still open in OD-40.


## D-0161 — Testing limits removed; large-canvas warning; ECO folder; latest change on revision notes; revision review lives in the ECO note

2026-11-14 · Spencer · Accepted (owner, chat 2026-11-14: "remove the limit for the depth, i want to remove all of the limits like this from the tool as they were only meant for the initial testing"; "Remove the folder depth limit and when a canvas is being built with more than 50 elements, a warning should appear to tell the user to select a limit of elements up to 212"; "Let's have a folder at the root level for ECO notes. The ECO note can show all the information needed to go to the parts involved."; "Each part should have the latest ECO description in a property ... we will be adding a field to all revision notes. The text is shown in the part note and can be viewed in the ECO note.")

1. **No testing limits.** Every size and depth limit that was set for early testing is removed (GOV-034): where-used and the ECO tab (depth 8), Structure (10 levels, 200 parts per assembly), BOM walks (depth 12), design types (depth 8, 400 notes), inherited members (400, depth 8), Compare and the lens walk (depth 12), canvas cards (200, 60 internal parts, 24 unresolved cards, the "max notes" field and its per-view defaults), Pick and search (500, 50), the part and link candidate list (50), table slices of 1,000 and 5,000 rows, the 8-hop clamp on "connections away", and the first 40 rows per code in the BOM findings note. Rules changed: WKB-029, WKB-034, WKB-059, WKB-068, WKB-069, WKB-070, BOM-027. New: GOV-034.
2. **Kept.** Cycle guards (they stop loops, not size), the 150-character part limit of file names (IMP-102), the file-size guard of the vault reader, the 25-row side panel (the main-window table holds every row), and the header scans of the BOM reader (they find the header row, not a limit). Not asked; my reading of "limits like this". Flagged below.
3. **Folder depth.** The cap of 6 (MOD-174, D-0067) is removed. `folderCap` stays as an opt-in number only, default none. Conflict (GOV-033): the owner set the cap on 2026-10-24 (D-0067); the later decision wins.
4. **Large canvas warning (WKB-074).** More than 50 elements asks for a limit of 1 to 212. Read as: this is the only canvas limit and 212 is its ceiling, so a canvas never holds more than 212 elements. If the owner meant the warning only and no ceiling, WKB-074 changes.
5. **ECO folder (MOD-189).** ECO notes live in a folder at the vault root. The name `ECO` is my choice.
6. **Latest change (BOM-068).** Every revision note carries `latestChange` and `latestEco`. The ECO note is the source; the Workbench writes the property with the ECO note. Property names and whether the text is the ECO reason or a per-part description are not decided.
7. **Revision review (WKB-075).** The review is shown from the ECO note: each changed part with its description and link, and for each affected product the parents all the way up with the decision on each. This replaces the idea of a separate review lens. How a reviewer's verdict is recorded is OD-45.
8. **Built and tested.** Items 1 to 4 are built in the Workbench (plugin and offline page) and the importer; `npm test` passes. Not run in Obsidian by me. Not tested: a canvas or table of tens of thousands of rows on the 60,000-note synthetic vault; with no cap a very large view could be slow or stop the app. Items 5 to 7 are rules only; no code.

## D-0162 — Approvers are documented in the ECO note

2026-11-14 · Spencer · Accepted (owner, chat 2026-11-14: "We can document the approvers in the ECO note")

1. **Approvers in the ECO note.** The ECO note documents who approved the change. This is already the rule for one approver: `approver` (an author code) and `approvedOn` are properties of the change note, copied from Jira, and the approval itself stays in Jira (GOV-026, GOV-027, MOD-175, BOM-051; D-0118). Nothing in those rules changes. WKB-075 now says the ECO note documents the approvers, so the revision review and the approvers are read from one note.
2. **Not decided, so not changed.** (a) Whether there can be several approvers: `approver` holds one author code today, and a second approver would need a list or a table in the note body. (b) Whether a reviewer's verdict on each part and parent is also kept in the ECO note. The statement is read as approvers only, so OD-45 stays open with an update. (c) GOV-026 and GOV-027 are still Proposed, so they do not bind; this decision does not approve them.
3. **Not checked.** What the owner wants the approver entry to hold beyond author code and date (for example a role or the Jira approval reference).

## D-0163 — The ECO note has one approver property for each role

2026-11-14 · Spencer · Accepted (owner, chat 2026-11-14: "We can have property for Director, Manager, Lead, Mechanical, Electrical, Design, Project, Product, Purchasing, Quality, Regulatory, Manufacturing")

1. **Twelve approver properties.** The ECO note (an `Info` note of subtype `change`) has one property for each approver role: `director`, `manager`, `lead`, `mechanical`, `electrical`, `design`, `project`, `product`, `purchasing`, `quality`, `regulatory`, `manufacturing`. Each holds the author code of the person who approves for that role, copied from Jira; the approval stays in Jira (GOV-027). This answers the first part of D-0162 item 2: an ECO can have several approvers, one for each role. Rules changed: MOD-175, GOV-026, GOV-027, BOM-051, WKB-075. Added to `governance/schemas/properties.json` (1.5).
2. **Replaces `approver`.** The single `approver` property of D-0118 is replaced by these. It was never in the schema or written by a tool, so no note changes. `approvedOn` stays.
3. **My reading, not stated.** The property name is the role in lower case. Each holds one author code. A blank means that role does not approve this ECO. These names sit beside the other properties of a note, and `design`, `project` and `product` are also everyday words in the model; no clash was found in `properties.json` (checked), but a person may read `product` as a note type. Alternative names with an `Approver` suffix are possible.
4. **Not decided.** Which roles must approve which ECO (all twelve, or by the kind of change); whether a role can have more than one person; the approval date for each role (only `approvedOn` exists); whether the Workbench ECO tab writes these (not built, OD-29); where a reviewer's verdict on each part goes (OD-45). GOV-026 and GOV-027 are still Proposed.

## D-0164 — Approver properties named `<role>Approver`, a signing date for each, only identify approvers, an ECO template

2026-11-14 · Spencer · Accepted (owner, chat 2026-11-14: "we'll skip required roles right now and only identify approvers"; "we should have a date for signing approval"; "the property names should add Approver as you pointed out to avoid the common name conflict"; "I'd like an ECO template the team can use")

1. **Names.** The twelve role properties of D-0163 are renamed `directorApprover`, `managerApprover`, `leadApprover`, `mechanicalApprover`, `electricalApprover`, `designApprover`, `projectApprover`, `productApprover`, `purchasingApprover`, `qualityApprover`, `regulatoryApprover` and `manufacturingApprover`. Supersedes the names in D-0163 item 1.
2. **Signing date.** Each approver has a date they signed: `<role>ApprovedOn` (for example `qualityApprovedOn`), YYYY-MM-dd, blank until signed. `approvedOn` stays as the date of the whole approval, because the ECO tab uses it to tell an ECO that is still open (WKB-059, GOV-031). Read as: one date for each approver. If the owner meant only the single `approvedOn`, the twelve `...ApprovedOn` properties are dropped.
3. **Required roles skipped.** Which roles must approve is not decided and no tool checks it; only the approvers are identified. This defers the first point of D-0163 item 4.
4. **ECO template (MOD-190).** `Template - ECO` in the base vault, listed above. Added to `tools/base-vault/src/base_vault.ts` and tested. The ECO tab does not write the same note yet: its Items table has five columns and it has no Affected products section. Items and Affected products carry the change description and decisions of WKB-075 and BOM-068; the template shows where they go, and the tools that fill them are not built.
5. **Changed.** `properties.json` 1.6, which now also lists `issuedDate` and `approvedOn` (decided in D-0118, missing from the schema until now: part of OD-29); MOD-175, WKB-075; new MOD-190.
6. **Not checked.** The template in Obsidian with Templater (the id and uid are left empty as in the other class templates; the Workbench fills them when it makes a note, not Templater); a real ECO written by the team.

## D-0165 — The base vault ships the ECO folder with one example ECO note

2026-11-14 · Spencer · Accepted (owner, chat 2026-11-14: "Yes, include the folder with a single ECO note that includes fictional data")

1. **Folder and example.** The base vault has the `ECO` folder (MOD-189) with one note, `ECO/ECO-00001.md`, made from `Template - ECO` (MOD-190) with fictional data (MOD-191). It shows a finished ECO: two changed parts (one CL1, one CL2) with change descriptions, the parents up to one product with a decision on each, three approvers with signing dates, and the overall approval date. Added to `tools/base-vault/src/base_vault.ts`, tested in `tools/importer/test/eco_template.test.ts`.
2. **Made up.** Part numbers `EX-nnnn`, people (author codes for Jane Doe, Sam Roe and Alex Poe), dates and the Jira link (`example.com`) are fictional (DAT-002). The items are plain text, not links, and the note has no `drives` line, so it adds no unresolved reference to Review (the property check allows a relationship field only with links in it).
3. **Consequences.** The example takes id `ECO-00001`, so the first real ECO is `ECO-00002` (MOD-007). It is a model note in a new vault: dashboard and Review counts include it until it is retired. The fictional author codes have no person notes.
4. **Not checked.** How the Workbench and the importer's update scan treat it in a real vault; the tests only check the base-vault output and the importer fixtures. Whether the example should have a status other than Draft, and whether "retire" is the right way to remove it (REG-006 says notes are retired, not deleted; that rule is Unreviewed).

## D-0166 — Shared parts between their parents; unique parts toward their own parent

2026-11-24 · Spencer · Accepted (owner, chat 2026-11-24: "when parents are on the left, children are on the left, when parents are on the right, children are on the right ... This would show shared elements in the middle and elements unique to each parent closer to the arrangement of the parents"; "if they are stacked without bias to one side or the other, unique [children] to the top element always go to the left"; "Let's keep the single action to re-layout")

1. **Blocks.** In a row, cards whose notes have the same parents on the canvas (owner by `hasPart`, `hasChild`, `hasAction`, `hasState`, `hasRequirement`, or the general element of `specializes`) are one block and are never mixed with another block by name. Inside a block, name order as before.
2. **Order of blocks.** Blocks go left to right by the average x of their parents. With two assemblies side by side, the parts of only the left assembly are at the left, the shared parts between, the parts of only the right assembly at the right.
3. **Stacked parents.** Where the averages are equal (a subassembly directly under its assembly, both owning some of the same parts), the higher parent counts as the left one: the assembly's own parts go left, shared parts next, the subassembly's own parts right. In the subassembly's row, a subassembly that shares parts with its own parent goes right of that parent's other children, so the parent's own parts stay left.
4. **Where it applies.** Auto-layout (WKB-038) and the row of children (Add all N children, Expand, ticked direct parts; WKB-039). The row of children orders only the new cards: a card already on the canvas is never moved, and Auto-layout stays the only action that rearranges (owner, 2026-11-24: no automatic re-layout after each change). Supersedes the name order of D-0090 item 3.
5. **Not changed.** Placement of single added notes (D-0085), generated Structure canvases (spanning tree, D-0090), internal-structure canvases (WKB-046).
6. **Known limit.** With three or more parents in a row whose shared parts are not between neighbours (A and C share, B is between them), the shared parts still land under B: the order of the parent row comes from names and is not changed to suit the children. Reordering parent rows to reduce crossing lines is a later step (not built).
7. **Checked.** `tools/workbench/test/layout_shared_parts.test.ts` with synthetic notes. Not checked in Obsidian on a real canvas.

## D-0167 — Inkling ships in the base vault for drawing redlines

2026-11-24 · Spencer · Accepted (owner, chat 2026-11-23 20:34 after a trial: Inkling chosen for redlining drawings; chat 2026-11-24: "make sure inkling is included in the bootstrap")

1. **Plugin.** Inkling 1.0.1 (`inkling`, MIT, William DeStefano, https://github.com/Bluewolf135/Inkling/releases/tag/1.0.1) is added to the base vault unmodified: `tools/base-vault/vendor/inkling/` holds the release's `main.js`, `manifest.json` and `styles.css`; `GOVERNED` lists it with no governed settings; `plugin-lock.yaml` pins the version, source, licence and SHA-256 of each file, so Bootstrap checks it like the others. Rules changed: BAS-012, BOO-001 (essential).
2. **Use.** A redline is a copy of the released drawing PDF marked up in Inkling; the markup is written into that PDF copy as PDF annotations, so the copy opens in any PDF reader and needs no export. The released drawing is never opened for markup. The Redline command, the ECO Redlines table and where the copy is stored are not built and not yet ruled (owner's working note: `ECO/<ECO id>/<PN> DWG <rev> RL<n>.pdf`).
3. **Checked.** Files downloaded from the 1.0.1 release on 2026-11-24 (SHA-256: main.js `20927ac9…747f7b`, manifest.json `88e69a25…a1167`, styles.css `b14b10c7…b776`); licence MIT (repository `LICENSE` at tag 1.0.1); `minAppVersion` 1.13.0, the same as Templater and Advanced Canvas; no hard-coded web address in `main.js` other than XML namespaces and the pdf-lib project link.
4. **Not checked.** The release's GitHub build attestations (the verifier could not run here); behaviour in Obsidian on Windows with a mouse; markup shown in Acrobat and Edge; the size added to the Importer page (`main.js` is 2.4 MiB, mostly the PDF libraries it bundles). The plugin id `inkling` belonged earlier to an unrelated plugin (now `inkling-markup`); the vendored files and their hashes are the 1.0.1 release named above.

## D-0168 — d3-dag orders canvas cards in the Workbench; ELK kept for exported views

2026-11-24 · Spencer · Accepted (owner, chat 2026-11-24: "to keep things light, we'll use d3-dag ... In the future, we may look at ELK to run exported views using another tool in our set"; earlier the same evening: auto-layout stays one button, the layout stays inside the Workbench)

1. **Library.** d3-dag 2.0.0 (MIT) is vendored unmodified inside `tools/workbench/src/dag_lib.ts` (its single-file build, 144 KiB, with the libraries it bundles: d3-array ISC, javascript-lp-solver Unlicense, quadprog MIT, stringify-object BSD-2-Clause; licences in `tools/workbench/vendor/d3-dag/`). A test checks the SHA-256 of the embedded file. Loading it leaves no global behind. Chosen over ELK (elkjs 0.12.1, 1.6 MiB) for size: the Workbench is embedded in the Importer page.
2. **What it decides.** Only what the placement rules leave open: the order of cards with no parent on the canvas (usually the top row). Rows, D-0166 blocks (with name order inside a block), the stacked-parent rule, side notes and spacing are unchanged. Auto-layout lays a connected group out with the d3-dag order and with name order, counts crossing lines (straight lines between card centres) and keeps the d3-dag order only when it has fewer; so it never gives more crossings than D-0166 alone. Rules changed: WKB-038.
3. **Measured** (synthetic graphs, crossing lines counted straight): three assemblies where A and C share, 9 → 5; BOM-shaped 51 cards 54 → 33; 95 cards 517 → 517; 169 cards 2335 → 1908. Pure d3-dag (1484) and ELK (1253) go lower at 169 cards by splitting shared parts, which D-0166 does not allow. Auto-layout of 169 cards took 50 to 140 ms. Not measured on real data or in Obsidian.
4. **ELK later.** ELK is the candidate for views exported by another tool in the set (Publisher block diagrams), where lines can be routed and size matters less. Not built; no rule.
5. **Line drawing.** Advanced Canvas (already in the base vault, BAS-012) is on trial for routed lines on canvases (`styleAttributes.pathfindingMethod`: `square`, `a-star`); no decision yet.

## D-0169 — PLM flows in the Workbench: a Flow drop-down beside the work areas

2026-11-26 · Spencer · Accepted (owner, chat 2026-11-26: "I'd like to build our flows into the tool. Let's have a dropdown next to the existing main panels to let the user choose the flow they want to use"; the flow rules come from the owner's PLM decisions of 2026-11-25 and 2026-11-26, recorded in the claude.ai PLM project document `plm-decisions-and-design.md`)

1. **Where.** A Flow drop-down sits in the work-area row, beside Document, Define, Structure and Verify. It starts one of the eleven flows (Change, New part, Redline, Issue, Review and approve, Options and alternates; Specify, Firmware, Document; Test plan, Test report) on the note selected in the Workbench, or reopens a saved flow. The flow opens inside the same Workbench panel or pop-out, never in an editor tab (WKB-072 and the four-workflow navigation contract still hold).
2. **What a flow is.** The forms of the PLM flow prototype (claude.ai canvas, prototype v2), carried over section for section: Driving reason first, Files and evidence last, a Submitted box at the end of every other section. A section with an empty required field cannot be submitted; editing a submitted section marks it "edited since submitted" until it is submitted again. Fields named in the flow definition are filled from the selected note and show the starting value when changed. The prototype's sample values and sample rows were removed (DAT-002); computed tables (where used, BOM children, linked requirements, open issues, verifications) are filled from the vault.
3. **Saving.** Submitting a section saves the whole flow, unsubmitted edits included (owner, 2026-11-26). Every flow has a flow ID (`PREFIX-yymm-nnnn`, numbered from the records in the working tree) and a GUID in the 30-character time-and-author UID format, so it can be found again (owner, 2026-11-26).
4. **The record (proposed, WKB-077).** One Markdown note per flow in `_ops/Flows/<flow ID>.md`, written through the Workbench's compare-before-write path with an Undo. It has no `type` or `uid`, so it is not a model note: the index skips it and no SysML is written. The YAML header names the flow; the body is the evidence of work (submitted sections only, plus a "Not yet submitted" list); a fenced `mdse-flow` block holds the state the Workbench reads back. The `_ops/` folder follows the recommendation in the PLM decision record; the owner has not confirmed the folder or the format.
5. **Not in this step.** Flows write only their own record: the part, ECO, ECN, deviation-list and test files listed in each flow's Files table are made with the Edit lens or by hand. Approvals in the Review and approve and Change flows are fields, not enforced rules (OD-24, OD-25 stay open). No database, no automatic push or pull, no needs-rebase, no cancel or delete. Two people starting the same flow type in the same month on different branches can take the same flow ID; their GUIDs differ and the file names collide at merge, where the person merging renumbers one.

Rules: +WKB-076 +WKB-077.

## D-0170 — Two tools now (Workbench and Testbench), a local database per tool, evidence kept as files

2026-11-26 · Spencer · Accepted (owner, chat 2026-11-26: "we build workbench and testbench. The rest might be built later"; "workbench db holds most of the data tracking we've discussed"; "I'd like to be able to add photos from a phone easily"; "let's try the best solution, considering the needs". The database rules follow the PLM decision record of 2026-11-26: start with SQLite as one file, no server, nothing that could not move to a server later; each user's database can be merged into a team register as a separate event.)

1. **Tools.** The Workbench (building and defining) and a new Testbench (validation) are built now. Benchtop (operations, purchasing, sales, quality) and a publishing tool are ideas for later, not decided. Each tool is its own Obsidian plugin over shared modules (index, flows, database layer); the vault is where the tools meet, and each kind of record has one tool that writes it.
2. **Local database.** SQLite compiled to WebAssembly (sql.js 1.17.0, MIT, vendored unmodified in `tools/core/vendor/sqljs`), one file per tool per user: `.mdse/workbench.db` and `.mdse/testbench.db`. The folder is in the vault's `.gitignore`; a database is never committed or shared. Every table is rebuilt from vault records except local drafts (unsaved edits between saves), so the vault stays the record (D-0003) and a lost database loses only drafts. Portable SQL only, so the same tables can move to a server. The Workbench database tracks flows: sections, events and the dates derived from them, approvers, the element each open flow works on, and drafts.
3. **Testbench.** Plan mode lists the verification cases with their last result, hosts the Test plan flow (D-0169), lists runs in progress and searches evidence. Run mode records one run of one case on one unit: unit and setup, equipment with calibration dates, each step (from the case's numbered list) with measured value and Pass/Fail/N/A, evidence per step, and a conclusion. Submit is refused until the unit, every step result and a consistent overall result are recorded.
4. **Evidence is files, not database rows.** Photos, scope screenshots and exports, DAQ files and logs are stored in the run's folder (`<report folder>/<run ID>/`, default `Test Reports`), named for their step, with a SHA-256 in the report. The report note embeds images in place and summarises CSV data in a table; it has no `type` or `uid`, so it is a record, not a model note, and it links the test case so the case's backlinks list every run. Photos are shrunk to 2000 px JPEG unless the engineer keeps originals.
5. **Capture.** Three ways, all on the step being worked: **Phone**: the bench PC serves a one-page capture site on the local network while a session is open (random token in the link, QR code, time limit, size and type limits, stops when closed); **Inbox**: a folder the scope or DAQ saves to, in or outside the vault, whose new files are offered for the step; **File**: drop, paste or pick. Phone capture needs the phone on the same network as the PC and the PC to accept the connection; this is not verified on the company network.
6. **Not decided.** Git LFS for evidence files (photos make the vault repository grow); shipping Testbench in the base vault and the plugin lock (it is a separate plugin for now); the team register merge; how far Testbench should write governed Result notes in the model.

Rules: +WKB-078 +TBN-001 +TBN-002 +TBN-003 +TBN-004 +TBN-005 +TST-010.

## D-0171 — A guide for every flow, opened from a ? button on the open flow

2026-11-26 · Spencer · Accepted (owner, chat 2026-11-26: "an instructions file that describes what the user does to proceed through each flow ... accessed via a question mark icon at the top right of the panel when a flow is open ... a markdown file that walks through the fields, questions, and goals of each section of each flow ... a new user [can] open a flow and know how to get to completion")

1. **One guide note per flow** in `99_System/07_Guides/Flows/<flow name> flow guide.md`: what the flow is for, which note to start it on, when it is finished, how every flow works (sections, required fields, Submitted, saving, drafts), a table of sections with who does each and what must be filled before it can be submitted, then each section in order with its goal, the questions to answer, every field (required or not, what to enter, options, whether it is filled from the note), every table (filled from the model or by hand, columns) and when it is done.
2. **Generated, so it matches the form.** Goals and questions are written in `tools/workbench/src/flow_guide.ts`; fields, required marks, options and tables are read from the flow definitions. A test fails when a section has no guide or a guide names a section the form does not have.
3. **Opening.** A ? button at the top right of an open flow (Workbench and Testbench) writes the guide if it is missing or is an out-of-date generated copy, and opens it in its own tab at the first section not yet submitted. A guide whose `generatedBy` line was removed is the team's own copy and is never overwritten. New vaults receive all guides from the Base Vault.

Rules: +WKB-079.

## D-0172 — BOM import data handling: effectivity, documents, struck cells, standard values, make/buy, revision marks, ECO, prototypes, -0, Z99

2026-11-26 · Spencer · Accepted (owner, chat 2026-11-26, answering a review of the owner's BOM exports made outside the repository: "All revisions should be recorded with the latest connected to an assembly being active. Let's also change a rule and bring in the dates during import"; "let's add the suffix check"; "struck should not be considered current"; "disregard commas in numeric values, if there are any other mismatches like this, let's find a way to standardize values"; "make/buy should follow the origin part unless changed"; "New Rev / Update Drawing can be marked as a review"; "ECO should be recorded per part where available"; "No elements in a production system should be prototypes, if there is no later revision for that part, it may be poorly documented"; "Z99 was selected as migrated parts from an old system, Z01 and Z02 should be checked for errors"; "-0 should not be a revision")

1. **Found.** The flat all-BOMs export is date-effective: a line is repeated once per child revision, each row with its own From and To, and the row with a From and no To is the one in effect. The importer kept the first row of each repeated line, which is the oldest, so in revision-note mode most assembly lines were typed by an archived child revision. Documents other than drawings (schematics, procedures, manuals, source, Gerbers, specifications, wire lists, EE BOM documents) were written as parts with `QTY_ZERO`. In the redline layout the category, manufacturer, manufacturer part number and drawing location columns were read with struck text as current. Line numbers were written `1,000` in some exports and `1000` in others. Redlines have no source column, so every part from a redline was `makeBuy: other`, which then blocked the value from the flat export. The redlines carry a revision mark per changed line (`New Rev` or `Update Drawing`, "REV D05") and an ECO number in the `Drawing Location` column. Prototypes are a CL1 value `#` (CL2 is the prototype number); no part number carries `#`. CL1 `-0` is on about half of the redline lines and almost never shares a part number with another CL1. `Z99` is on purchased parts only; a few legacy 6-digit purchased parts carry `Z01` to `Z07`, some with blank-CL2 rows beside them.
2. **Effectivity (1).** Dates are imported by default (BOM-045 changed; D-0098 reversed for dates). In a flat export the row in effect is the line's active pin and is written in the structure; the other rows of the line are its revision history, written in the note body with their dates, so every revision stays recorded. A line with several rows in effect takes the highest revision among them (`PIN_SEVERAL_OPEN`); a line with none in effect takes the highest revision (`PIN_NONE_OPEN`). A child revision that is higher than the pin but has no dates is not yet in effect: it keeps its revision note and is counted as `REV_PENDING`. A repeated line that differs only in child revision and dates is revision history, not `DUP_LINE` (BOM-024 changed). Redlines have no dates and keep their explicit pins.
3. **Documents (2).** A line is a document when the first words of its name are a document word, or its part number ends in a document suffix and it has quantity zero or the unit `ZST`. Each document gets a type code; MOD-179 gains the codes MAN, SRC, GBR, PRJ, BOM, WL and DOC (unclassified). Software and firmware lines stay parts (BOM-058). A part number with a document suffix whose line is not a document by that test stays a part and is reported (`DOC_SUFFIX_CHECK`). The word and suffix tables are the importer's built-in tables (`tools/importer/src/bom_docs.ts`); the codes MAN to DOC and the table contents are my choice from the exports, not the owner's. The owner's own category list places schematic, Gerber, EE BOM and manual lines as part categories (BOM-063); those lines are now documents, so the categories apply only to lines that are not.
4. **Struck cells (3).** Struck text is never current in any column (BOM-015 changed). An alternate-source row whose manufacturer data is struck is a removed alternate and is listed in Skipped rows (`ALT_REMOVED`). A row holding only a level number is an empty row (`EMPTY_ROW`), not an alternate with no primary.
5. **Standard values (4).** Numbers written with thousands separators (line, quantity) are read without them. Manufacturer names that differ only in case, spaces or punctuation are written in the spelling used most in the file (`MFR_SPELLING` lists the others). Runs of spaces inside a name become one space. A manufacturer part number ending in "OR EQUIVALENT" (also "OR EQUIV", "OR EQUAL") is written without the phrase, and the note's Source section says an equivalent is accepted. Revision labels are still stored as exported (BOM-010); two labels of one part that differ only by a leading `-` (`-F01`, `F01`) are reported as `REV_LABEL_VARIANT`. A CL2 written as underscores ranks below every numbered CL2 of the same CL1. These are the mismatches found in the exports; others are added the same way (BOM-070).
6. **Make or buy (5).** `makeBuy` follows the source that first gave it a value: a file with no source column, or a blank or `null` value, writes no `makeBuy`; `make` and `buy` are written as read; any other value is `other`. The update scan adds a missing value (ticked) and offers a different value as a change (not ticked), so an engineer's value stays unless the change is applied (BOM-061 changed).
7. **Revision marks.** A value in the `New Rev` or `Update Drawing` column marks the line for review: the line is listed in `99_System/11_Import/BOM Revision Marks.md` with the mark, the revision read and whether they agree, and the revision note of that line's part links the list as `noteReview` (BOM-071). The unlabelled change notes some exports carry in column A are not imported.
8. **ECO per part.** An ECO number in a BOM cell (`ECO-` and digits; in the exports, the `Drawing Location` column) is written on the revision note of that row's part as `bomEco`, a list of text, and that cell is no longer written as `drawingLocation` (BOM-072). It is a text reference, not a link: the ECO note's `drives` list (BOM-051) and `latestEco` (BOM-068) are unchanged.
9. **Prototypes.** CL1 `#` is a prototype revision (BOM-064 changed: it was `<base>#NN` in the part number). Prototype revisions are recorded in one revision note per part number, `<PN> PROTO`, with a section per prototype number. A prototype ranks below every released revision. A production line (the active pin of an assembly's latest revision, or any line of a redline) that pins a prototype revision is reported as `PROTO_IN_PRODUCTION`; a part with no revision other than prototypes is reported as `PROTO_ONLY`, as possibly poorly documented. Answers OD-36 item 1.
10. **-0 and Z.** CL1 `-0` is not a revision: it makes no revision note, the usage pins the part number only, and `REV_DASH0` counts the parts at `-0` and lists those that also have another revision (BOM-073; changes BOM-048 for this value). `Z99` marks a part migrated from the previous system: a placeholder that ranks below every real revision. Any other `Z` revision is reported as `REV_Z_CHECK` for review, with the part's other revisions (BOM-018 changed). Answers OD-36 item 3. The other legacy CL1 values (`_`, `-01`, `-02`, `-A`, `-F`) are unchanged.
11. **Not decided.** Lifecycle states (BOM-021 unchanged): the owner wants lifecycle to cover current and non-current elements and asked whether the exported states help; the evidence is in OD-46. EBOMs (the Altium report layout) wait until their components have part numbers (OD-47). The product applicability columns and the column-A change notes are not imported ("some data was not helpful").

Rules: BOM-015, BOM-016, BOM-018, BOM-024, BOM-045, BOM-048, BOM-051, BOM-056, BOM-061, BOM-063, BOM-064, MOD-179 (changed); BOM-069, BOM-070, BOM-071, BOM-072, BOM-073 (new). Open: OD-46, OD-47; OD-21, OD-31, OD-36 updated.

## D-0173 — External files stay where their system keeps them; drawings and datasheets in separate folders; added from the Change flow or a search on any note

2026-11-29 · Spencer · Accepted (owner, chat 2026-11-29, answering the toolset review: "PDM, non-markdown files will be planned to be stored outside the vault, if files are created by the vault, they can be stored internally unless having more than one external file storage location is better (PDM will remain where Solidworks creates it, existing PDFs that we import will have an external link, but mostly brought in as md for use, redlines and other exports will likely have a single location)"; "Drawings and datasheets should probably be stored in separate folders"; "Also a stand-alone embed search". Earlier, 2026-11-27: drawings in PDM are PDFs, the source path is set per computer, the tool lists files matching the part number and the user picks one, pulled at the end of an engineering change before approval, shown below the note's user zone, viewed in the note rather than copied in.)

1. **External files stay outside the vault.** Non-Markdown files that another system owns stay where that system keeps them: drawings and models where SolidWorks PDM creates them, datasheets in their folders. A note refers to such a file; the file is not copied in. MOD-181 is amended.
2. **Imported PDFs.** An existing PDF that is imported keeps a reference to its external file; its content is mostly brought into the vault as Markdown for use.
3. **Files the vault creates** (redlines, exports, test evidence) may be kept inside the vault, unless more than one external storage location turns out better. Redlines and other exports will likely have a single location; which one is not decided (OD-36 item 4 is narrowed to these).
4. **Separate folders.** Drawings and datasheets are kept in separate folders. Each computer sets its folders by name (`drawings`, `datasheets`, and any others added, such as a PDM datasheet folder); a note uses the name, so the same folder keeps the same name on every computer.
5. **The reference.** An `mdse-file` block: kind (drawing or datasheet), folder name, path below the folder, revision read from the file name, SHA-256, size and modified time when added, date, author code and the flow ID when added from a flow. Written at the end of the note's user zone under `## Drawing` or `## Datasheets`, so the importer and the EA merge leave it alone. A note has one drawing (a new one replaces it) and any number of datasheets. The block format, the section names and the placement in the user zone are my choice, not the owner's.
6. **Adding.** From the Change flow's new section **Pull the drawing** (before Release and close the loop), or from the commands **Find and add a drawing to this note…** and **Find and add a datasheet to this note…** on any note. Both search the folders of that kind for files whose name is the part number or starts with it followed by a separator, or by words typed in the search; the change's revision is listed first and another revision is marked. The note is changed through preview, Apply and Undo.
7. **Viewing.** The Workbench draws the block in the note: the file's pages (PDF, first three, then all) or the image, with Open in default app and Remove from note. It says so when the folder is not set on this computer, the file cannot be reached, or the file changed since it was added (size and date first, then the hash). Desktop only; on a phone the block still shows what it refers to.
8. **Not decided.** Whether the repository keeps real part numbers (see the review of 2026-11-29: the owner states the part numbers are real; DAT-002 keeps real data out of this repository, and the repository is public). Where redlines and exports are kept. Datasheet references inside the part properties block (the part-properties proposal) use the same reference when that work is built.

Rules: MOD-181 (changed); +WKB-080. Replaces the unpushed D-0173 draft of 2026-11-27, which was never merged.

## D-0174 — The public repository uses made-up company data; company names a tool must match live in each vault

2026-11-29 · Spencer · Accepted (owner, chat 2026-11-29: "The public repo should use fake company data, please search for references and alter values so they cannot be traced back")

1. **Found.** The repository held real company data: the company's and its former parent's names, product and model names, part numbers in the company's formats (in tests, docs, decision text and a code comment), two ECO numbers, the name of a real BOM export, and one real EA model note with its EA GUIDs (a Workbench test fixture). Some of these were not mentions but names the tools match: the EA profile and stereotype of the company's model in `ea-tag-dispositions.json` and `ea-family-mapping.json`, and the product family words in `sales_role.ts`.
2. **Replaced.** Company and product names are replaced with made-up ones; part numbers with made-up numbers of the same shape, in the same sort order, with revision suffixes kept; the EA fixture's GUIDs with random ones; the ECO numbers and the export's file name with made-up ones. Decision and rule text is changed only in those names; its meaning is unchanged. The mapping from real to made-up values is not kept anywhere.
3. **Company terms.** Names a tool must match in the company's own sources are not in the repository. Each vault keeps them in `99_System/06_Config/Company Terms.md`: the EA profile names for the governed `Company Profile`, the EA stereotype names for governed ones such as `Company Requirement`, and the product family words (Charger words and prefixes, BMID words). The schemas name the governed profile and stereotypes. The repository ships made-up defaults; the importer writes the note with them when a vault has none (`COMPANY_TERMS_WRITTEN`) and reports an EA profile whose tags match the company profile's but is not listed. The importer matches through the terms and writes the source's own names into the notes unchanged (IMP-139).
4. **Not changed.** Git history and GitHub's pull request records still hold the earlier text; only a private repository or a rewritten history removes them (not done: rewriting history is the owner's call). The `businessLine` codes (MOD-188) and BOM category names stay, as governed lists the vault needs. The owner's name stays as the repository's author.

Rules: DAT-002 (note); +IMP-139.

## D-0175 — Every import is checked: each record of the source is looked for in the vault afterwards

2026-11-29 · Spencer · Accepted (owner, chat 2026-11-29: "every import, whether BOM or not should run through a check to see if data was not imported (identical values already imported can be considered as a successful import)")

1. **After every write.** A full import (EA model, BOM or both) and a BOM update Apply read the vault again when the write is done and check every record of the source against it. The result is written to `99_System/11_Import/Import Check <time>.md` and shown on the page.
2. **What counts as imported.** A record is imported when the vault holds it: written by this run, or already in the vault with the same value. Everything else is listed with its reason: not in the vault, different in the vault, left alone (the vault's value was kept), or not imported by a rule (a skipped row, a deferred EA family, an empty package). Lines the vault has and the source does not are listed for information.
3. **EA model.** One result per package, element and connector of the run's ledger: its note must be in the vault and hold what the run wrote into it, a note's own element must carry its EA GUID, a package must have its folder; a field the merge kept from the vault is left alone.
4. **BOM.** The same file is scanned against the vault as it is after the write (the BOM update scan); what the scan would still add is not in the vault, what it would change is different, what it holds back is left alone; rows the reader skipped are listed with their reason. Empty rows and end markers are not records.
5. **Without writing.** **Check import** runs the same check on the chosen files against the vault as it is and offers the report as a file; nothing is written.
6. **Verdict.** *Complete* when nothing is missing, different or left alone; records left out by a rule are listed but do not make an import incomplete.

Rules: +IMP-140.

## D-0176 — PLM flows: how a flow is saved and dated, one shared branch per change set, who merges and who approves

2026-11-26 · Spencer · Accepted (owner, PLM project chats 2026-11-25 and 2026-11-26, recorded here on 2026-11-29 at the owner's request to write every decision to `main`)

1. **Saving.** A flow is saved as soon as a section is submitted; edits made since are saved with it, so an unsubmitted section can be returned to. Flows persist: a flow started in one branch can be reopened in another. A flow can be deleted if its change is cancelled. (Built: save on submit, drafts, reopen; not built: delete.)
2. **Dates.** A flow starts at its first saved submit and ends when all its sections are submitted. An approval starts when the change flow is completed and ends when the branch is merged.
3. **One shared branch.** Everyone works in the same branch at any time. After a merge, a new branch is created for the next change set. Changes are pushed and pulled automatically every few minutes so the team sees them. (Not built: the automatic push and pull, and creating the next branch.)
4. **Merging.** A merge happens whenever a new change is approved. Unfinished changes are merged as flow records only: their element files are not changed, and the flows carry into the next branch to be released in a later merge. Element files change only when their change is approved.
5. **Released** means handed off to operations: the merge is done when the output file is handed off, not necessarily when it is loaded into the ERP.
6. **Who merges and approves.** Only limited members can merge. The author is included in the approvals but cannot be the only approver. Approvers are identified before the flow is completed; the list may change for now. The approvers on a change are added to the Review and approve flow. (Not built: the author-not-sole-approver check and carrying the approvers across.)
7. **Data.** All real engineering data is in the Markdown files. Operational data, data easier to search in a database, and detailed change tracking may live in the local database (D-0170). Several people writing at once is required; nothing is built that could not move to a server later. Each person's local records can be merged into a team register as a separate step. Timing comes from the GUID of each action, which holds the time and the author. (Not built: the team register.)
8. **Form and grouping.** Each flow is one scrollable view of the fields to fill in, BOM fields first; when an existing part is changed its fields come filled in and editable, with the starting value shown, and the information critical to the part first, in good-practice order. Every section of a new-part or change flow ends with a Submitted box. One ECO can include several flows, and a standard ECN explains the change to stakeholders. (Built in the Workbench flows, D-0169, except the ECN, which is written by hand.)
9. **Conflicts (GOV-033).** Point 3 replaces "one ECO is one branch" (GOV-025) and the engineer creating an ECO branch (GOV-028) with one shared change-set branch. Point 6 changes who merges (GOV-030: "only an approver", "the owner performs the final merges") to limited members, and adds the author rule; approvers are still kept in Jira under D-0154, and whether the Review and approve flow or Jira is the approval of record is still open (OD-25). GOV-031 (one open ECO per note) is unchanged; on a shared branch it is checked through the flows open on each element (WKB-078) and at merge.

Rules: GOV-025, GOV-028, GOV-030 (changed); +WKB-081. Open: OD-24 (answered in part), OD-25 (updated).

## D-0177 — Part properties: Altium linked, SolidWorks properties as metadata, a datasheet per purchased part without its own note, manufacturer lookups allowed

2026-11-29 · Spencer · Accepted (owner, PLM project chat 2026-11-29, answering the part-properties proposal; recorded at the owner's request to write every decision to `main`)

1. **Altium.** Some Altium component parameters are up to date; they are linked between MDSE and Altium rather than typed again.
2. **SolidWorks.** SolidWorks custom properties may come in as metadata (material, finish, color, mass, description). CAD geometry stays out (scope of the PLM project: no CAD data, no financial data).
3. **Datasheets.** Each purchased part has its own datasheet, but not its own note, so the vault does not grow by one note per manufacturer part. Datasheets for EE components on PCBAs are kept in a shared folder; those for mechanical and non-PCB EE parts in the PDM folder. They are referenced, not copied (D-0173), from separate datasheet folders.
4. **Lookups.** Manufacturer data may be looked up by manufacturer part number.
5. **Not decided.** How the Altium library is stored and which parameters are kept up to date; whether MDSE may write the internal part number back into Altium; the lookup service and plan; the property keys and part types (the proposal is recorded outside this repository). Next step: the mapping of parts. Nothing is built.

Rules: none yet.


## D-0178 — Compact CL2 history, revision-specific sources and effectivity

2026-11-30 · Owner · Accepted (PLM project chat)

Each identified CL2 is a line in the CL1 note body. Do not duplicate the undated BOM data for each CL2. Preserve dates when supplied and retain their actual usage context. Alternative manufacturers can be revision-specific: retain observed revision scope and do not infer wider qualification. Existing engineering text and history are not deleted. The owner confirmed the workbook loads and a scan identifies many changes without writing, and the sampled assembly seems correct. A complete source-row reconciliation and additive first-import behavior remain separate open implementation work; do not equate a successful scan with row-level coverage.

Rules: ~BOM-049 ~BOM-066; clarifies BOM-028 and BOM-045.

## D-0179 — Explicit BOM reconciliation decisions

2026-12-05 · Owner · Accepted (Define Import Rules conversation; implementation 2026-12-06)

No data removal is automatic. A new BOM may identify missing data; replacement and removal require Approve or Deny, and each change type supports bulk approval or denial. Implementation choice: keep Pending distinct from Deny, record both in the update report, preserve additive defaults for unedited additions only, and block the entire Apply if an approved change depends on an explicitly denied new note. A denied proposal can be reconsidered on a later scan. This does not authorize removing notes, changing part identity, or revising the storage architecture.

Rules: ~BOM-032. First increment only; full first-import reconciliation and source-row accounting remain open.

## D-0180 — Part classification and control method foundation

2026-12-05 · Owner · Accepted (Define Import Rules; implementation 2026-12-06)

Use Object with Product/Assembly/Part, one hierarchical partCategory, broad folders, Product Charger/BMID/Kit, shared Assembly/Part categories Electronics, Electrical, Interconnects, Mechanical, Hardware, Thermal, Materials, Identification; magnetics are Electrical; no General catch-all, use temporary Review. controlMethod on master only: specification, revision, review. Specification uses master and historical CL1/CL2 in body; revision uses CL1 notes. Change method without rewriting past identities, links or history; incompatible OTS replacement or controlled specification change gets a new PN, never retroactive renumbering. Unknown historical CL1 must remain unresolved rather than assume latest.

Increment 2A implements metadata and conservative mapping only: retains existing type (not yet renamed elementType), level, bomCategory, folders and revision generation; seeds review rather than inferring control from make/buy. Workbench edits the broad classification on masters; control method is read-only until transitions are implemented. Mapping of legacy categories is an implementation choice to validate against representative private data. No automatic migration or deletion.

Rules: +BOM-074; existing MOD-178 and BOM-041/048 remain compatibility behavior until the next increment.

## D-0181 — Forward control-method changes and specification import guard

2026-12-05/06 · Owner · Accepted (Define Import Rules and alignment conversations; implementation 2026-12-06)

Retain historical revision notes and apply the new control method going forward. For specification → revision, create a new revision note without replacing original history; this slice creates it from the next explicit BOM CL1, not an invented revision. Unknown historical revision links to master and remains flagged unresolved. Incompatible OTS replacements receive new PN. Implementation choice: explicit master-only Workbench preview with reason; specification reconciliation records source revision observations but holds changed facts for review rather than silently qualifying them. Existing historical pins stay exact. CL1-only YAML/SysML migration, structured manufacturer qualification, redline history, and ECO/new-PN enforcement remain separate work.

Rules: +BOM-075.

## D-0182 — CL1-only definition metadata and CL2 history

2026-12-06 · Owner direction from 2026-12-01 and 2026-12-05 · Accepted implementation slice

Store CL1 only in a revision note's YAML and definition revision attribute. Keep CL2 values, complete source labels, manufacturer observations and applicable effectivity context in the note body. A legacy joined value is an explicit migration proposal only when recorded CL1 and labels establish the identity; preserve UID, paths, history, and usage pins. Usage childRevision is an exact source pin, not the definition's revision; BOM-056 remains unchanged to avoid altering released configurations. CL2 additions do not update definition revision or silently normalize older notes. A BOM report may select a revision for an explicitly selected master but must not substitute another for a pinned revision or specification master. No inference of effectivity from revision order. Drawing selection, redline association and automated incompatible-source enforcement remain separate work.

Rules: ~BOM-049 ~BOM-066 +BOM-076.

## D-0183 — Revision-aware drawing links and reviewed redline baseline

2026-12-06 · Implementation of owner direction · Accepted scope

Retain external drawing references and hashes. Match normalized CL1 to its own CL2 labels, legacy joined labels exactly; include manufacturer PNs. Current drawing designation is explicit, per note, not release approval. A previous current reference becomes historical. Redline candidates are excluded from bulk linking; the engineer opens the preceding revision note and explicitly links a redline whose filename revision matches that baseline. Preserve flow reference when available. Do not replace a changed drawing hash at the same location. No file moves or archive storage decision; MOD-181 open archive question remains open. Filename matching is candidate evidence, not PDM authority.

Rules: ~WKB-080 +WKB-082 ~WKB-068 (align with BOM-076).

## D-0184 — Source row accountability

2026-12-06 · Implementation of approved import integrity direction

One primary disposition for every physical row in the selected grid, independent of counts of generated notes. Generation is not a write receipt. Keep non-generated row evidence and identify duplicate/alternate primary and target where known. Unknown existing data is existing-review, not assumed unchanged. Reports include ledger; full source-to-applied proposal mapping and multi-sheet reconciliation follow. No removal or inferred lifecycle.

Rules: +BOM-077.

## D-0185 — Progressive BOM reconciliation and row-level verification

2026-12-06 · Implementation slice

Use the existing revision update scan against empty or populated vaults. For generated rows retain the actual generated member name and required parent/child identities; compare actual SysML relationship to generated declaration and check required notes, marking missing, differs or held. Related-note proposal identifiers are explanatory, not exact field-to-row mappings. Keep prior generation ledger and include pre-write snapshot in update report. Post-write check rescan reports unresolved rows as incomplete. Historical/alternate/root records remain conservatively held pending field-level verification. First-import UI routing and exact per-proposal receipts remain follow-up work.

Rules: +BOM-078.

## D-0186 — Shared guarded transaction and conflict-preserving recovery

2026-12-06 · SVC-04/05 implementation slice

Share transaction orchestration between Workbench planned note edits and importer guarded writes. Before source mutation, verify baseline and durable prepared intent; Workbench retains exact text images, importer retains existing verified byte backups and SHA-256 pre/postimage references. Per-operation checks and readback, rollback only known exact state, terminal receipt. Undo is a new transaction, including number register voiding. Unknown bytes are preserved; missing completion receipt after verified source is a recovery issue. No multi-file atomicity or authenticated approval proof; browser and deletion operations have non-atomic compare gaps. Journal review/restart UI, retention, testbench/other mutation adapters and strong identity integration remain pending. No public engineering data.

Rules: +GOV-035.

## D-0187 — Per-owner and per-data-type shared operational databases

2026-12-06 · Implementation slice

Separate explicit operational publication from local drafts. First type review-observation, keyed by record ID and target UID. Use `_ops/Databases/<data-type>/<owner>.db` in private vaults; personal owner code not authenticated. Discover compatible shards; preserve duplicate records, report incompatible and unreadable shards, no automatic reset/migration. Append-only guarded binary persistence through the shared transaction service; Workbench exposes explicit publication for a selected UID and a combined searchable read view. No automatic publication of drafts, push, synchronization or authentication. Markdown/SysML retains definition authority. Public repo exclusion is a backstop, not permission to store engineering data.

Rules: +GOV-036 ~TST-010.

## D-0188 — Common property validation and progressive review gates

2026-12-06 · SVC-03 implementation slice

Centralize approved PLM list validation and ECO field validation in Core; contract tests compare governed lists. Preserve raw legacy values and absent state; reject invalid new values and unknown fields. Existing PLM context, control method reason, numbering, Jira and source authority constraints remain. Planned edits still preview and use guarded transactions. Progressive flow Review deferrals are a separate marker, not a typed field value; the implementation retains section submission evidence without inferring completion. Outstanding review fields appear in the flow and evidence; resolving one changes the section hash and requires resubmission. No global dictionary migration or approval authority.

Rules: +GOV-037 ~WKB-076.

## D-0189 — Unified contextual Workbench interaction

2026-12-06 · Implementation of owner navigation clarification

Workflow/functions remain in the panel/pop-out, artifacts in separate editor tabs. Search artifact open pins existing context; explicit related-workflow handoff pins destination. Canvas projection receives initiating selected path; no reliance on active editor selection. Flow keeps selected item pinned. Review combines scoped model findings, saved flow deferrals and on-demand shared observations with publication to selected UID; model review changes now use common transaction plan and Undo. Local unsaved draft reviews are not in the saved queue. No generic tab/session history, broad search engine rewrite, or new approval semantics. Desktop acceptance outstanding.

Rules: +WKB-083 ~WKB-072 ~WKB-073.

## D-0190 — Progressive model-guided verification reuse

2026-12-06 · Implementation slice

Candidate selection follows explicit verifies edges for direct affected requirements and ECO drives targets, no inferred transitive coverage or applicability. Retain case UID/path and named body sections Test setup, Initial state, Final state, Equipment and Applicable configurations; flag missing metadata. Candidate inclusion defaults to No; group by setup and initial state, no inferred execution order. New Testbench runs retain case source hash, UID, recorded revision and context. Block overwrite of submitted reports or unrelated files. Legacy document registration, exact configuration binding, linked procedure snapshots, campaign/leg planning, correction workflow and state-transition scheduling remain pending. Existing reports are not converted.

Rules: +TBN-006.

## D-0191 — Retain BOM discrepancies for cross-import review

2026-12-08 · Owner requirement

When importing BOMs, retain differences against existing parts even when the engineer elects not to change the vault during ingestion. Later review must be able to compare differences across all recorded imports, including conflicting descriptions and their sources. The authoritative value remains unchanged until an explicitly approved engineering change. Import-time Pending and Denied decisions do not discard the observation or resolve the discrepancy. Preserve prior evidence and provenance. The read-only preview remains read-only; observation recording is a separate explicit governed operation. This extends D-0179 and D-0184/0185, without changing the existing authority model or authorizing automatic replacement/deletion. Proposed implementation reuses D-0187's review-observation mechanism; detailed schema, transaction integration, visibility and retention require implementation review. See [BOM observation register design](../docs/BOM_OBSERVATION_REGISTER.md). Implementation pending during broader BOM pilot; not claimed shipped.

Rules: +BOM-079.


## D-0192 — Separate commercial product classification from BOM position

2026-12-08 · Owner direction (classification discussion and approved stabilization increment) · Accepted direction; candidate implementation pending qualification.

Product is a sold system or kit; Assembly is a subsystem, module or assembly with a physical BOM; Part is an individual component. Preserve `bomRole` as source position, not authoritative type. Initial conservative inference uses existing positive sales plus top-level family evidence and physical BOM rows (or an explicit KIT-leading description); a top-level BOM alone becomes Assembly. Document references do not establish physical structure. No BOM/sales evidence does not prove a leaf or disprove a product; flag uncertain roots for review. Existing master/revision identities, values and paths are preserved; conflicting missing classification is held for explicit review. This does not implement an authoritative explicit object-type source column, packaging hierarchy resolution, or bulk migration. Rules MOD-178, BOM-041/042/063/074.

## D-0193 — Imports update edited notes; conflicts are recorded and reviewed in the Workbench

2026-12-09 · Spencer · Accepted (owner, MDSE project chat 2026-12-09)

1. **Imports update.** An import updates every importer-owned value (EA-owned keys and sections, BOM-owned areas, the importer's own SysML declarations) whether or not the note was edited. An update is never skipped because a file was edited. The original intent of the approval rules was only that a user entry is not overwritten without notice; that intent is now met by recording and review, not by holding the note.
2. **Never changed by an import** (unchanged): `id`, `uid`, `status`, `tags`, engineer body text outside the importer's sections, attachments.
3. **Record.** Every replaced value is recorded with the previous value and its source and the new value and its source, under one import id per run. The records across imports are each field's value history. Form and location: OD-48.
4. **Conflict.** A replaced value whose previous value was edited in the vault since the import that last wrote it, or whose source is unknown, is a conflict: applied, recorded, and flagged on the note with one `flagConflict` naming the import. A value that only replaces an earlier import's value is recorded, not flagged.
5. **Review in the vault.** Conflicts are reviewed in the Workbench after the import, with the note in view, not during the import. The engineer filters to a change set (for example one BOM import), goes down the list, and each selected item opens its note and states the issue in the panel with a resolution selector: Keep imported, Restore previous, Enter value. Reviews are a regular task, so the interface is to be improved for that use.
6. **Kept as holds (not user edits):** a BOM older than the vault's latest revision of a part is not written (no roll-back); a note handed to the model with `bomOwns: []` is not written. Both are recorded as observations.
7. **Import-time decisions.** Every proposal defaults to apply; Deny stays available for a wrong source file. Field pre-approval in the Start step is removed.
8. **Conflicts (GOV-033).** Replaces IMP-081, IMP-083, IMP-084, IMP-086, BOM-032, BOM-033 and BOM-079 as written; retires IMP-082; supersedes D-0179 (replacement needs Approve or Deny) and D-0191 ("authoritative value unchanged until an approved engineering change") for imports; rewrites MDSE_DEFINITION items 7, 8, 9 and 13. Not reconciled yet: D-0176 item 4 and the 2026-11-05 "no change without an ECO" (OD-49). The 2026-12-08 change-history decision (local databases hold indexes and drafts only; not yet recorded here) needs an exception for import records.

Context: the vault may be kept in a synced SharePoint folder (candidate 0.20.70–0.20.71) as well as in Git; the storage mode per vault, staged imports and the path-length budget are proposals not decided here.

Rules: ~IMP-081 ~IMP-083 ~IMP-084 ~IMP-086 ~BOM-032 ~BOM-033 ~BOM-079 −IMP-082 +IMP-141 +WKB-084. Open: +OD-48 +OD-49.

## D-0194 — Change resolution offers a note-by-note view and a change-type view, each filtered by import

2026-12-09 · Spencer · Accepted (owner, MDSE project chat 2026-12-09)

1. **Two views.** Change resolution (the import review of D-0193 item 5) offers a note-by-note view, to move from note to note and review in depth, and a change-type view, to move from one kind of change to the next and review a group of changes together.
2. **Filter by import.** Each view can be filtered to one import, to see how one dataset comes in.
3. **Same items, same resolution.** Both views show the same items with previous and imported values, their sources and the resolution selector (D-0193 item 5); a resolution made in one view shows in the other.
4. **Change type** is proposed as the kind of change together with the field (for example value replaced, conflict, structure line added or changed, SysML block replaced, not written and recorded).

Rules: ~WKB-084. Open: +OD-50 (bulk resolution within a change-type group).

## D-0195 — Bulk resolution only for values that replaced an earlier import's value

2026-12-09 · Spencer · Accepted (owner, MDSE project chat 2026-12-09, approving the OD-50 proposal)

In the change-type view a group may be resolved in bulk with Keep imported only when every item in it replaced an earlier import's value. A conflict (a value edited in the vault, or of unknown source, IMP-083) is always resolved item by item, so a large BOM refresh cannot pass review without its conflicts being looked at.

Rules: ~WKB-084. Open: −OD-50.

## D-0196 — Each vault runs on SharePoint or Git; SharePoint is the opening option

2026-12-09 · Spencer · Accepted (owner, MDSE project chat 2026-12-09)

1. **Two modes.** A vault runs either in Git or in a synchronized SharePoint library, chosen when it is created and stated in `.vault.yaml`. Teams may decide differently.
2. **SharePoint** is the opening option, for teams that do not need strict change control. Change control there rests on ECO notes, Jira approval, import records (IMP-141) and SharePoint version history. A second, secure reference for SharePoint vaults may come later (OD-53).
3. **Git** keeps the controlled-store rules (GOV-025 to GOV-031), which now apply to Git vaults only.
4. **Imports must work in both modes** without skipping updates (D-0193). The owner accepts slower imports where that protects integrity, and a further database where it helps integrity and recovery (import records, IMP-141, OD-48).
5. **Conflicts (GOV-033).** Changes GOV-032 (Git the only controlled store; SharePoint distribution only, D-0111) and scopes GOV-025 / D-0176 item 3 (one shared branch) to Git vaults. `docs/CROSS_PLATFORM_IMPORT_ACCEPTANCE.md` and the importer's Windows note, which say not to write to a OneDrive-synced folder, conflict until staged import is decided and built (OD-51). The SharePoint personal-identity candidate (0.20.70–0.20.71, branch `implementation/sharepoint-personal-identity`) is not merged and is not accepted by this decision.

Proposals logged, not decided: staged import (OD-51), import into a Git vault (OD-52), path-length budget per PC (C-12), importer blocked by Workbench edit logs in a vault without Git (OD-54, defect).

Rules: ~GOV-032 ~GOV-025. Open: +OD-51 +OD-52 +OD-53 +OD-54, C-12 updated.

## D-0197 — Change history: one copy of each kind of change information

2026-12-08 · Spencer · Accepted (owner, MDSE project chat 2026-12-08, "I agree"; `latestEco` kept; recorded 2026-12-09)

1. **One copy, one place.** Part master note: `## Change history`, one line per released CL1 or CL2 change (revision, date, ECO link, one-line reason), written by the tool at merge or release. CL1 revision note: its own CL2 lines (BOM-049, unchanged). ECO note: the full change package (field-level changes per part, reason, impact, approvals), frozen at approval. Flow records: work in progress. Git (Git vault): exact changes. Local database: derived indexes and unsaved drafts only, with the D-0193 exception that import records (IMP-141) are records.
2. **Released changes only** in the note history; it is a view, not the evidence. Evidence is Git (Git vault) or import records and SharePoint version history (SharePoint vault, D-0196), plus the approved ECO note.
3. **`latestEco` is kept** (D-0161, BOM-068), written in the same write as the history line, and must equal the ECO on the newest line; a mismatch is a Review finding.
4. **Importer** seeds the history from the revisions and dates a BOM supplies, with the BOM's ECO where it gives one; no invented dates.
5. **Conflicts.** Rewords D-0176 item 7 ("detailed change tracking may live in the local database") to the local database holding only derived indexes and unsaved drafts, except import records.

Not verified: that Rovo reads only current file contents and not Git history.

Rules: +MOD-192 ~TST-010.

## D-0198 — The import record is an extended JSON import receipt; no new database

2026-12-09 · Spencer · Accepted (owner, MDSE project chat 2026-12-09, choosing option A of four: JSON receipt, SQLite file per import, one shared register database, history inside each note)

1. **Form and place.** Each import writes one JSON receipt (schema 3) at `_ops/ImportReceipts/<import id>.json`, created once and never edited, written last so its presence means the run finished. Its SHA-256 is in the run's changelog note. One readable import id per run replaces fingerprint-named receipts and step ids as the name people see.
2. **Content, minimal.** A created note gets one line; a replaced, conflicting or not-written value gets a field entry with previous and imported values and their sources; the earlier import that last wrote a field is referenced, not copied; unchanged fields are not stored.
3. **One home per kind of information.** Import changes: receipt. Resolutions: each reviewer's review-observation file (D-0187). Review lists: local Workbench index built from receipts, each receipt indexed once. Human and Rovo summary: changelog note (links, counts, receipt link; no values). Crash-recovery full-file copies: outside the vault on the importing PC, deleted after the import check passes; Git history or SharePoint version history is the further safety net.
4. **Retired by this decision:** the separate BOM observation register design (D-0191 implementation proposal, `docs/BOM_OBSERVATION_REGISTER.md`), the 0.20.68 standalone description-observation export once receipts carry observations, full-file `Replaced/` copies of imports inside the vault, and values repeated in the changelog note. The D-0197 local-database exception for import records is withdrawn.
5. **Git vaults commit receipts.** This reverses the base vault's `.gitignore` entry for `_ops/ImportReceipts/` ("private transaction recovery evidence; never publish"); `_ops/Transactions/` stays ignored. Toolset-update backups (`99_System/11_Import/Update …/Replaced`) are not affected.
6. **Existing vaults.** Nothing is migrated. Schema-2 receipts and older `99_System/11_Import` records stay and stay readable; fields last written before this change show their previous source as unknown.

Not verified: whether Rovo can be set to skip `_ops/` (receipts in search answers would be noise); the SharePoint library's version-history settings.

Rules: ~IMP-141 ~IMP-075 ~TST-010 ~BOM-079 ~WKB-084. Open: −OD-48. Not built: Core receipt schema 3, browser importer receipt writing and local recovery copies, Workbench receipt index and resolution storage, base vault `.gitignore`.

## D-0199 — Imports are controlled sources: differing values become review items, never overwritten; no ECO for imports

2026-12-09 · Spencer · Accepted (owner, MDSE project chat 2026-12-09, answering OD-49 "partially")

1. **No overwrite.** When a different value already exists, a new import lists the difference as a point to review; it does not overwrite. This applies to every existing value, including one written by an earlier import. Imports still create notes, fill empty values and add content and structure lines that are not there yet, in every note, so no note is skipped because it was edited.
2. **Purpose.** Existing data is imported so that all of it can be reviewed in the ways defined (D-0193 item 5, D-0194). Further filters to make review faster or more rigorous may be added.
3. **Resolution.** Keep existing, Accept imported, or Enter value. Bulk Accept imported only for a group whose existing values all came unchanged from an earlier import; items whose existing value was edited in the vault or is of unknown source are resolved one at a time.
4. **Controlled sources, no ECO.** Imports are controlled sources. An import, and the resolution of its review items, documents changes that already exist in part histories and improves that data; it is not a new change and needs no ECO. ECOs govern new changes made in the vault (D-0176 item 4 does not apply to imports).
5. **Conflicts (GOV-033).** Supersedes D-0193 items 1, 4 and 5's resolution list (imports wrote the new value; Keep imported / Restore previous) and D-0195's bulk criterion. Changes IMP-081, IMP-083, IMP-084, IMP-086, IMP-141, BOM-032, BOM-033, BOM-079, WKB-084 and MDSE_DEFINITION items 7, 8, 9, 13 again. Unchanged: the import record (D-0198), the two review views (D-0194), the holds for older BOM revisions and `bomOwns: []`.

Rules: ~IMP-081 ~IMP-083 ~IMP-084 ~IMP-086 ~IMP-141 ~BOM-032 ~BOM-033 ~BOM-079 ~WKB-084. Open: −OD-49.

## D-0200 — One import pipeline with Direct and Staged modes; slower imports accepted for integrity

2026-12-09 · Spencer · Accepted (owner, MDSE project chat 2026-12-09, answering OD-51; "I'll accept slower over potential data loss or import failure")

1. **Direct mode (default, single import).** Build and check the whole import in memory before writing; write children before parents; re-plan any note changed since the scan instead of holding it; read back each file and keep its state in a local progress file for Resume; crash-recovery copies outside the vault; import check again after the write; receipt and changelog last.
2. **Staged mode.** Same steps with the build on disk in a short local staging folder, for a batch of several imports (checked together, promoted once, each with its own receipt; same-day promote to limit re-planning) and for building a new vault locally and moving it into SharePoint once.
3. **SharePoint vaults.** Sync paused on the importing PC for the write, files kept on the device, other users close Obsidian; shown by the importer as checklist steps. Pausing alone was considered and rejected as sufficient: it does not cover a crash mid-write, other users' edits (OneDrive conflict copies), the automatic resume after 2, 8 or 24 hours, or checking before the write.
4. **Git vaults.** Either mode may be used; neither is required.
5. **Interim.** Until this is built, `docs/CROSS_PLATFORM_IMPORT_ACCEPTANCE.md` keeps its interim procedure. OD-54 (importer blocked by Workbench edit logs) and C-12 (path budget) remain open and affect the write step.

Not verified: that online-only OneDrive files cannot be opened while sync is paused.

Rules: +IMP-142. Open: −OD-51.

## D-0201 — In synced vaults, crash-recovery logs stay on each PC; finished logs and receipts never block an import

2026-12-09 · Spencer · Accepted (owner, MDSE project chat 2026-12-09, answering OD-54: "standardize on D when a synced folder is used")

1. **Synced folder (SharePoint vault).** Workbench and Testbench crash-recovery logs (D-0186 transaction evidence) are written to each PC's local app data, not the vault. They never sync, so another PC's log can never block an import, and the vault carries no log bloat. Recovery happens only on the PC that wrote the log, the only PC that can recover it. Finished logs there may be deleted after a retention period (proposed 30 days).
2. **Git vault.** Unchanged: `_ops/Transactions/` stays ignored and never committed.
3. **Import guard, all vaults.** The importer uses the shared Core check of finished and unfinished operations, which the desktop Workbench already uses. Import receipts (D-0198) and finished logs never block. This is required regardless of mode: otherwise the importer would block on its own receipts after the first import.
4. **Logs already in pilot vaults.** An unfinished log in the vault holds only the notes it names and their parents; the rest imports and the held notes are listed for Resume.
5. **Accepted limitation.** No PC sees another PC's unfinished edit; synced logs never showed this reliably (late, out of order). Notes are protected by the fingerprint check before each write and the re-plan of changed notes (D-0200). Obsidian on the importing PC is closed during the write (D-0200).
6. **Options considered:** browser uses the shared check only (A, kept as item 3); note-level holds as the general mechanism (B, kept for old logs only); deleting finished logs in the vault (C, unnecessary); logs local in synced vaults (D, chosen).

Rules: ~GOV-035 +IMP-143. Open: −OD-54.

## D-0202 — Import check counts review items as accounted for; crash-recovery copies kept until the check is complete

2026-12-10 · Spencer · Accepted (owner, MDSE project chat 2026-12-10: "take steps to improve further before my next test", importer review item 13; derived from D-0198 and D-0199)

1. **Conflict named (GOV-033).** IMP-140 (D-0175) lists every value that differs in the vault as making the import check "not complete". D-0199 never writes a differing value at import; it lists it on the note as a review item. Together, every BOM refresh with a difference would report "not complete" for good, and D-0198's rule "copies deleted after the import check passes" would never delete them.
2. **Resolution.** A difference listed on the note as a review item (its bullet in a `flagConflict` callout, or a review hold code) is accounted for: the check reports it as "Flagged on the note for review" and it does not make the check incomplete. A difference not listed on the note still does. A source row that differs on a note whose differences are all listed counts the same way.
3. **Crash-recovery copies.** A finished run's copies in the local work folder are removed only when the import check after its write is complete. Otherwise (check not complete, or no check ran, as after Resume or Promote without the source loaded) they stay, listed as finished with the reason, until the engineer discards them. A finished run is never resumed, promoted or used for planning.

Rules: ~IMP-140 ~IMP-141.

## D-0203 — SharePoint vaults: registered people, and each person's identity, drafts and settings kept on their own PC

2026-12-10 · Spencer · Accepted (owner, MDSE project chat 2026-12-10, approving the draft when bringing the Dec 9 SharePoint pilot branch into main)

1. **Registered people.** In a vault with `collaboration: sharepoint` (GOV-032), every engineer is registered once as a person note in `99_System/04_People` with an author code. The Importer, Workbench and Testbench accept only a registered person; an unknown name or a code that collides is refused and sent to the vault administrator.
2. **Local identity and personal state.** Each PC keeps the chosen identity, and that person's Workbench and Testbench drafts, settings and databases, outside the synced folder, under the PC's local app data per vault uid and author (on Windows `%LOCALAPPDATA%/MDSE/<vault uid>/`). Users never share or overwrite each other's drafts through sync. Existing shared `.mdse` databases and settings are left untouched and are not migrated automatically.
3. **Attribution only.** The author code is attribution, not authentication, a lock or an approval (approval stays in Jira, GOV-027).
4. **Accepted limitation.** Drafts live on one PC: SharePoint does not back them up and another machine cannot pick them up. One active editing PC per author.
5. **Git vaults.** Unchanged.
6. **Port note.** The pilot's separate "Enable SharePoint profile" step is not kept: the vault already records `collaboration: sharepoint` when it is created or from the Import runs box (D-0196). Its Users panel is kept for registration only.

Rules: +GOV-038. Related: REG-263 (author registration in Bootstrap) stays open for Git vaults.

## D-0204 — A BOM file's Subtype column is its category column; Type is kept as `bomType`

2026-12-10 · Spencer · Accepted (owner, MDSE project chat 2026-12-10: "make sure the keywords identified when building the All_BOMs_IPC_import file is used for categorization"; chose "Subtype is the category")

1. **Problem.** The all-BOMs import file classifies every child part in two columns, `Type` (for example Electronic Component) and `Subtype` (for example Resistor), built from description keywords. The importer read only a column named `Category` or `Child Category` (BOM-062), so it ignored them and fell back to the word table: in a private real-data run 47% of part notes were `Uncategorized`, and description words misplaced parts (a housing filed under Connector).
2. **Decision.** A `Subtype` (or `Child Subtype`) column is read as the BOM-062 category column, in a flat BOM and a redline. A `Category` column still wins where both exist. The folder is `BOM/Parts/<Level>/<Subtype>/`; a subtype the category table knows keeps the table's spelling; any other is used as written, made safe for a folder name (`Enclosure / Housing` becomes `Enclosure Housing`).
3. **Type.** A `Type` (or `Child Type`) column is not a folder. Its value is written to new part notes as `bomType`, a query property. The same subtype under two types (Connector under Electrical and Electronic Component) is one folder.
4. **Unchanged.** Parts without a subtype (for example top assemblies the file lists only as parents) use the word table as before. Existing notes never move (BOM-041): a vault imported before this change keeps its folders; a fresh import is needed to see the new placement.
5. **Windows.** A category folder name never ends with a dot or space, also after the 60-character cut.
6. **One folder per kind.** Where the file's subtype is the same kind as a category of the table, the table's folder is used (BOM-062 "spelled as the table spells it"), through `also` names that match a subtype in its folder form: Cable ASM also Cable Assembly; Bracket also Bracket Mount; Spacer also Standoff Spacer; Inductor also Inductor Ferrite Choke; PCB also Bare PCB; Adhesive also Adhesive Sealant Potting; Tubing also Heat-Shrink Tubing Sleeving; Power Supply also Power Supply Converter; Cable Mgmt also Cable Tie Tie Mount. Without this, a cable assembly with a subtype went to `Cable Assembly` and one without to `Cable ASM`. A vault's own `BOM Categories.md` decides as before.
7. **Update scan.** A category guessed from the description words (the file gives none for the part) is never offered against a category the note already has; a category the file gives still is (amends D-0072's "bomCategory follows the description"). This stops a product BOM without a subtype column from proposing hundreds of category changes against a vault built from the all-BOMs file.

Rules: ~BOM-062 ~BOM-063. Schema: +bomType.

## D-0205 — Import check: source rows kept as history in a note are accounted for; the check lists every record

2026-12-10 · Spencer (requested) · Accepted for review (found in the owner's 2026-12-10 toolset review, "make sure ... data is stable"; the owner may reverse it)

1. **Problem.** A private real-data run of the all-BOMs file into an empty vault wrote 19,877 files without error, but its import check said "Not complete" with 29,802 rows "Left alone". Those rows are earlier revisions, alternate pins and historical structure that the import deliberately keeps in the parent note's body (for example "- BOM effectivity: assembly revision ..."). Counted as problems, they made every import of that file incomplete, so D-0202 kept the crash-recovery copies in the work folder for good.
2. **Decision.** A source row whose disposition is revision history, historical structure, a manufacturer alternate or a redline root is accounted for when its note exists: the check lists it under "Not imported by a rule", grouped by reason. If the note is missing, the row is "Not in the vault". Real holds (a specification-controlled assembly, an existing note to review, an unrecognised row) still make the check incomplete.
3. **No cap (GOV-034).** The check note listed at most 500 records per result and then "… N more". It now lists every record.

4. **Redline dates in revision notes.** D-0074 (a redline has no effectivity columns, so the dates a line has stay) was applied to part number notes only. In the revision-note shape the importer uses, a redline update proposed clearing every line's dates; in a private real-data run 26 of 43 late line changes were only that. Revision note lines now keep the vault's dates the same way.
5. **Conflict named (GOV-033): D-0142 items 4 and 5.** With a new CL2 value the scan offered only missing lines and reported other differences as `CL2_STRUCTURE_DIFF`; after the CL2 value was applied, the same file then offered those differences, against D-0142 item 5 ("the same file offers nothing more"), and the import check reported them as different. Since D-0199 a differing line is only ever a review item, so it is now offered (flagged on the note) in the first scan, with or without a new CL2 value. `CL2_STRUCTURE_DIFF` is no longer reported.

Rules: ~IMP-140 (applies GOV-034). Amends D-0142 items 4–5.

## D-0206 — Products are the product lines; a top assembly that is no product sits in Assembly; reference designators split over rows are one line

2026-12-10 · Spencer · Accepted (owner, MDSE project chat 2026-12-10: "The only things that should be in product are procore, dvs, mvs, bmid, svs, posiguard, elt, rvx, pt3, pt4, and maybe other keywords ... if an assembly has no parent and is not a major product, it can go into assembly parent folder"; "Duplicate line numbers in the same BOM are the only time it's an issue")

1. **Product lines.** An assembly is a Product only when its description starts with a product line (after `SYS`, `SYST` or `SYSTEM`); a model number may follow the line's name (`DVS150`, `SVS100N`; `MVS-800` reads as MVS). The default lines are ProCore, DVS, MVS, BMID, SVS, PosiGuard, ELT, RVX, PT3 and PT4. The vault's `99_System/06_Config/BOM Categories.md` holds the list on the line `- Product lines: …`, so more can be added; a bad list is refused like a bad rule. A Product is filed under `BOM/Parts/Product/<line>/` and its `bomCategory` is the line. A product one level down (for example `SYSTEM DVS100` under its `DVS100 … ADK` kit) is a Product too.
2. **Why leading, not anywhere.** In the all-BOMs file 352 top assemblies contain a product-line word anywhere, mostly cables, spares kits and boards made for a line ("CABLE ASSY OUTPUT … ELT", "KIT SPARES SVS300"); 69 start with one, and they are the products (DVS, ProCore, MVS-800, BMID III), plus 23 products one level down.
3. **Top assemblies.** A top assembly (has lines, no parent in the BOMs read) that is no product goes in `BOM/Parts/Assembly/` itself, with no category folder and no `bomCategory`; a description-word guess ("11kW HOUSING CPL" → Connector) no longer files it.
4. **Sales.** Sales evidence no longer sets the level or the folder (supersedes D-0192's product evidence and BOM-067's family category for a sold top-level part); `salesRole`, `avgSalePrice` and `annualVolume` are written as before.
5. **Reference designators over several rows.** One line listed on several rows of the same BOM that differ only in reference designator (C2 on one row, C3 on the next) is one line; the designators are merged (`C2, C3`) and counted (`DUP_LINE_REFDES`). With the child's revision also differing it is revision history (BOM-024). In the all-BOMs file this was all 1,144 rows reported as conflicting duplicates. A conflict is left only when the same line of the same BOM (parent, CL1, CL2) names a different part or quantity.
6. **Not verified.** The keyword list is the owner's; whether ELT, RVX, PT3 and PT4 name products in other BOMs is not checked (none starts a top assembly in the all-BOMs file). The Power Station BOM calls its top levels "Product Shipped" and "Product"; "PWR STN" is not a product line unless added.

Rules: ~BOM-024 ~BOM-041 ~BOM-067 ~BOM-074. Supersedes D-0192 (level from sales evidence).

## D-0207 — The latest BOM import is the truth for a revision's structure

2026-12-10 · Spencer · Accepted (owner, MDSE project chat 2026-12-10: "We'll take the latest version of the BOM as truth ... All_BOMs is the oldest version and is always overwritten for a given revision ... Don't let line number be an issue, it's always resolved by the latest BOM import for any revision"; chose "All structure lines")

1. **Decision.** When a BOM import gives the structure of a revision the vault has (a CL1 note), its lines replace the vault's for that revision: line number, child, child revision, quantity, unit, reference designators and dates. A changed line and a line the file no longer lists are applied like additions (ticked, `latest` on the item), not review items. A part at a new line number simply moves there.
2. **History.** Each replaced or removed line is written to the note body as `- Structure replaced by the latest BOM import (<file>, <date>): …`, so the old line stays readable; the import record keeps both values as before.
3. **Unchanged.** Part data (description, category, manufacturers, attributes) still follows D-0199: a differing value is a review item. A redline's missing dates still never clear a line's dates (D-0074, D-0205).
4. **Order.** "Latest" is import order. Importing the all-BOMs file again after a product BOM would put its older lines back (recorded the same way); import it first.
5. **Conflict named (GOV-033): IMP-086 and IMP-083** ("an import never overwrites an engineer's value"). For the structure lines of a revision the file gives, the latest BOM wins even over a hand edit; the replaced line is kept in the note's history.

Rules: ~IMP-083 ~IMP-086 ~BOM-032. Amends D-0199 for structure lines.

## D-0208 — Parts and assemblies share type folders; the keyword table is the all-BOMs taxonomy; Powerstation is a product line

2026-12-10 · Spencer · Accepted (owner, MDSE project chat 2026-12-10: "Parts and Assemblies should have almost the same sub-folders. These would be categories like mechanical, electrical, cable"; chose "Level / Type"; "I assume each subtype would have certain keywords and identifiers related"; "Power Station is a product, so we can call it Powerstation")

1. **Folders.** A part or assembly is filed `BOM/Parts/<Part|Assembly>/<Type>/`, where Type is one of the 16 types of the owner's all-BOMs classification (Electronic Component, Electrical Component, Mechanical, Wire & Cable, Standard Hardware, Label & Packaging, Material Consumable, PCBA, PCB (bare), Kit, Software Firmware, Document, Process Service, Assembly, Engineering Data, Placeholder; a `/` in a name becomes a space). The subtype stays `bomCategory` and the type is written as `bomType`. Products (`Product/<line>`) and top assemblies (`Assembly/`) are as in D-0206.
2. **Where the type comes from.** The BOM file's `Type` column; else the type of its subtype or category column; else the description words. A subtype the table does not know keeps its name as `bomCategory`; with no type its folder is `Uncategorized`.
3. **Keyword table.** The built-in table (BOM-063) is generated from the all-BOMs classification: 150 subtypes, each with its type, words derived from the descriptions (a word appearing at least three times as the first word and pointing to one subtype at least 70% of the time; a word anywhere at least five times and 90%), and the owner's earlier table words; plus type-only lines for a part no subtype word places. Only part-type words that start descriptions are used, so no customer or product names are in the table (DAT-002). A word written `^WORD` counts as the first word; the first word decides first, then the nearest plain word, then a first-word word later in the text. On a five-fold cross-check the derived rules placed the type for 85% of parts at 94% accuracy; the shipped table, with the older words added, places a type for 95% of the file's parts (87% match the file). It applies only where a BOM gives no Type, Subtype or category.
4. **Old names.** The earlier category names (Cable ASM, Crimp, Lug, ME Part, Panel, Bracket, …), which the Power Station BOM's own Category column uses, are `also` names of the matching subtype, chosen from the Power Station BOM's hand-filled column first, then from the all-BOMs file; a few were set by hand (Gasket → Gasket Seal, Stud → Stud Threaded Insert, Requirements → Specification). This supersedes D-0204 item 6, which mapped the other way.
5. **Vault file.** `99_System/06_Config/BOM Categories.md` carries the table as `- Subtype [Type]: WORD ^WORD`, `- [Type]: WORD`, `- Subtype also: Name` and `- Product lines: …`. A vault file without types still works, and its subtypes stay the folders. The Workbench keyword editor finds `Subtype [Type]` lines.
6. **Powerstation.** Powerstation is a product line, spelled `PWR STN` or `POWER STATION` in descriptions (`- Product lines: …, Powerstation (PWR STN, POWER STATION)`). A product line may follow ASSY or ASSEMBLY as well as SYS or SYSTEM, so `ASSY PWR STN CEC NT CE` is a Product; in the all-BOMs file this also makes six `ASSY BMID …` units Products. Shipping boxes and pallets named for it are parts, not products.
7. **Not verified.** Placement on a real Windows PC; whether the 30 subtypes the table gives no words fit later BOMs.

Rules: ~BOM-041 ~BOM-062 ~BOM-063. Supersedes D-0204 item 6.

## D-0209 — Vault data contract, exchange package and bring-in

2026-12-10 · Spencer · Accepted (owner, MDSE project chat 2026-12-10: "This will become the first vault that stays in use, so we need to make sure we have the functionality to update architecture or ensure the data can be dropped into a next generation vault (even if a new converter tool would be needed)"; on the proposed data contract and export first: "I think that's a good idea. I would like to make sure other teams can easily migrate into, and out of, this tool.")

1. **Contract.** `docs/VAULT_DATA_CONTRACT.md` is the data contract: identity, properties, SysML authority, person text, provenance, receipts. Folder placement is excluded, so placement can change (D-0208 and later) without breaking a converter.
2. **Schema version.** `schema: mdse-vault/<major>.<minor>` in `.vault.yaml`, with a minor/major bump policy and a migration registry (`tools/core/src/vault_migrations.ts`). `0.1` is the schema as of 0.20.95; it has no steps yet.
3. **Exchange package.** One `.mdse.zip` (`mdse-exchange` 1): manifest, notes as JSON lines, relationships and notes as CSV, the contract, and the byte-exact shared files. Relationships come from the Workbench index (bundled into the Importer in its own scope), so the export shows the relationships the Workbench shows.
4. **Bring-in.** The same package, or a notes-only package from another team, comes into a vault through the Importer's Maintenance card under the legacy intake rules: no overwrite, one outcome per entry, reconciled counts, a receipt, no change on a repeat. Part notes that clash by part number and revision with notes already imported (for example from BOMs) are conflicts, which keeps old-vault notes from interfering with the new imports; references to them from the notes that do come in are pointed at the vault's own part. Two vaults number ids independently, so a taken id is renumbered rather than refused, and references inside the package follow.
5. **Reading taken (not asked).** "Migrate into and out of" is read as one documented package that MDSE exports and imports and that other tools can write or read. Direct connectors to other teams' tools are not built.
6. **Deferred.** The in-place "Upgrade vault" action (running the registry on a vault and re-filing notes when placement changes); BOM-041 still keeps paths.
7. **Not verified.** Behaviour on a Windows PC; export size limits of a browser with a vault holding thousands of PDFs.

Rules: +MOD-193 +MOD-194 +MOD-195 +MOD-196 +MOD-197 +MOD-198 +MOD-199.

## D-0210 — External files: one link form, cache, full view, search, standalone redlines

2026-12-11 · Spencer · Accepted (owner, MDSE project chat 2026-12-10/11: "My goal is to keep as many non .md files outside of the vault as possible"; "we should select the best method of linking to and embedding files"; "Many redlines go around the ECO process"; "if the drives are not synced all the time, does the drawing have to be pulled each time? I'm also thinking we may need to improve the search"; on the proposed design and build order: "agreed")

1. **One link form.** The `mdse-file` block (folder name, path below it, revision, SHA-256) is the only way a note links and shows a file outside the vault. Absolute `file:///` links break between computers; copies go against keeping files out of the vault.
2. **Files stay out.** Managed copies of externally owned documents (`Documents/Managed/`) are retired; the document intake tool (PLM-002) writes a note that refers to the PDF where it is kept, reversing the PLM-05 answer that put the PDF in the vault. Redlines are in the vault only as working copies (WKB-087).
3. **Cache (WKB-086).** Each computer caches external files outside the vault by SHA-256, so a file is pulled once, checked by size and date after that, and shown as an offline copy when its folder cannot be reached.
4. **Search (WKB-085).** Separator- and case-insensitive matching, close matches, paging with totals, all folders, and a folder listing kept per computer and refreshed by changed folders only.
5. **Full view and links (WKB-088).** A full-view tab for PDFs; links to comments and sections are links to Markdown lines and headings in the note, which carry their page.
6. **Redlines (WKB-087).** Standalone flow, ECO optional; any linked PDF; Export moves the marked-up PDF to the named redline folder with a hash check and writes the comments into the note.
7. **Reading taken.** "Displayed in the original revision" is read as: the new drawing is the current drawing on the new revision note, and the previous revision note points to it.
8. **Not verified.** Whether reading a file's size and date downloads an online-only OneDrive file; whether Inkling's annotations carry appearance streams that pdf.js draws; behaviour of a SolidWorks PDM local view for files not in its cache.
9. **Build order.** (1) search and cache, (2) full view and links, (3) redline flow.

Rules: ~MOD-181 ~PLM-002 ~WKB-080 +WKB-085 +WKB-086 +WKB-088 +WKB-087.

## D-0211 — Engineering intake foundation and independent enhancement

2026-12-13 · Spencer · Accepted direction (owner project chat: "let's make this official"). Candidate implementation, not deployed. See docs/ENGINEERING_INTAKE_FOUNDATION.md and docs/ENGINEERING_DATA_INTAKE_AND_MPN_MONITORING.md. Activate with governed schema and qualified implementation; until then the existing release remains operative.

1. Base vault starts with the reviewed first two QEAX package layers and an object-only abstract definition library. Folder placement is not model semantics. Functions, designs and interface definitions outside Abstracts. Generic library and schemas are versioned; company-specific folder names and real data are private. Preserve identities. SysML v2 governs semantic relationships and modeled properties, with searchable YAML projections synchronized through shared Core.
2. One workspace root contains the vault and adjacent document, drawing, datasheet, design, validation, regulation, source archive, intake and sourcing folders. D-0210 external link and cache mechanism remains. Archive exact source bytes, allow verified reference copies outside vault, never supersede PDM masters. Extend provenance to include unchanged-value source associations without duplicating full-note histories.
3. Independent enhancement and BOM imports use shared company namespace, exact PN, kind, revision scope and UID resolution. Engineering-first creation requires approved classification, folder and abstract definition; no fake BOM evidence or invented release state. Later BOM import reuses master UID/path and adds released facts and structure for actual configuration; retain engineering data, review differences per D-0199. D-0207 full same-revision structure replacement remains; require a reviewed complete scope before destructive replacement. Approved engineering classification takes precedence over non-authoritative BOM classification hints for placement; no automatic moves. Until implemented, existing D-0208/BOM-062 behavior remains.
4. Enhancement contract uses governed typed fact rows with explicit identity, units, evidence, reviews and approval. All identified PNs receive review disposition. Unknown fields, missing required identity, ambiguous layouts, conflicts and unapproved facts are retained for review, not applied. A column mapping adapter handles supported BOM variations with source row accounting; arbitrary data cannot bypass dictionary or parser gates.
5. Manufacturer mapping and supplier-specific observations are external structured registers, not new SysML supplier objects merely for stock tracking. Weekly AI research checks exact MPN once across internal mappings, records timestamps, evidence and unknown/stale states; no automatic approval, substitution or ordering.
6. Qualification before release: independent input orders, UID stability, path placement, native syntax, property synchronization, source integrity, complete/partial BOM scope, document copy/recovery, variation review, Windows/SharePoint and representative private BOM acceptance. No production deployment authorized by this decision alone.

Rules (candidate activation): +BAS-013 +BAS-014 +IMP-144 +IMP-145 +BOM-080 +MOD-200 +WKB-089. Reconcile BOM-062/D-0208 and IMP-083/D-0207 scope before runtime activation.

## D-0212 — Hybrid physical and design architecture, business-fit qualification

2026-12-13 · Spencer · Accepted direction (owner project chat: "I approve the hybrid approach. We have configurations that include module variations, resulting in actual different BOMs"). Candidate implementation; not deployed.

1. Adopt the owner-directed Concepts/Structures/Use Cases/Requirements/Functions/Designs/Validation hierarchy in place of the historic QEAX folder skeleton and separate BOM/Parts path for the next qualified release. Concepts contain abstract Objects only. Physical/configuration-controlled modules, assemblies, components, materials, products and released firmware reside in Structures; logical modules, circuits and system architecture in Designs. A separately controlled power-conversion module is a physical module even when sold as a spare. Do not classify identity by saleability alone. Concrete folder names and remaining child-folder refinements in profile 0.2 are candidates until reviewed; preserve existing note UIDs and references in a separately approved migration.
2. Distinguish reusable concept, controlled part/configuration identity, physical usage, and contextual design membership. A logical grouping may reference actual occurrences spanning BOM owners; membership does not create manufactured parts or quantities. A configuration may choose different controlled module variants; each released BOM is independent authority for its actual composition, not a generated superset. Variant choices, constraints and shared vs variant-specific requirements/verification need native SysML semantics and parser qualification; no inferred compatibility, equivalence or approved substitutions.
3. Provide separate traversals for physical where-used, logical membership and interface connections, all configuration-scoped. Support internal block views and component-to-system traversal; BOM co-occurrence does not establish connectivity. Distinguish shipped/packaged composition from installed/operational architecture; retain all released BOM lines. Packaging and shipping materials are Shipped_Part, materials/consumables have their own category.
4. Context belongs in Use Cases / Where; engineering source files normally link from defining notes under D-0210. Create independent document elements only when separate identity, lifecycle or traceability warrants them; manuals are marking/documentation. Review existing document rule compatibility and preserve historical identities.
5. Owner uses Design as a feature definition. Treat Design/Feature as an engineering vocabulary and view classification, not an invented SysML language construct. Proposed mapping: structural solutions to native part definitions/usages, behavior to actions/states, ports/connections/interfaces to native constructs, measurable characteristics to attributes/constraints, requirements and verification to native requirement/verification constructs. Exact semantics, membership mechanism and extension metadata remain review items. SysML v2 uses feature in a broader technical sense; do not equate that term with commercial or engineering feature.
6. Qualification is business-driven, not just folder validation: variant selection and BOM differences, physical power modules, packaged vs installed configurations, reuse across assemblies, PCBA/circuit architecture and interfaces, feature change impact, requirement/verification applicability, legacy imports and independent enrichment order. Use representative private records in Engineering_Data; only synthetic fixtures and generic requirements in public repository. Before coding, validate actual BOMs and source design evidence; imported snapshot is not independent release/design proof.

Rules (candidate activation): ~BAS-013 +MOD-201 +BOM-081 +WKB-090. Supersedes D-0211 item 1 historic QEAX skeleton and clarifies D-0211 item 3. Remaining document and routing migration changes to be reconciled with D-0208, D-0210, MOD-181 and BOM-062 during qualification.

## D-0213 — Internal Git for vault collaboration, identity and approval; SharePoint for external files only

2026-12-16 · Owner direction in MDSE project chat · Accepted direction; implementation and deployment design pending review.

1. Internal Git is the sole controlled vault collaboration path. Retire the SharePoint vault mode, user registration and personal identity selection as forward workflows. SharePoint remains for synchronized supporting file folders; never synchronize a vault or .git directory there.
2. Bind author codes to authenticated Git accounts, not a shared vault author line, local name/email alone or self-selected SharePoint identity. Preserve existing UIDs, historic author codes, person notes, receipts and approval evidence. Internal Git host review/approval and protected-branch merge become approval and release authority; Jira can remain a work tracking reference.
3. Supersede D-0196 and D-0203 for forward collaboration; supersede the SharePoint-specific deployment/log-routing portions of D-0200 and D-0201 and the Jira-as-approval-authority portions of D-0110/D-0118/D-0154. Preserve guarded writes, recovery, receipt history, per-user isolation, external file links, redline export, and controlled review. No blanket revert of the SharePoint-era commits. Do not change historical attribution or delete recoverable state.
4. Implementation choices not yet approved: internal host/provider, authenticated principal-to-code mapping storage and enrollment, exact branch topology, reviewer count/roles, sign-off and release automation, offline authoring behavior, and migration of legacy drafts. No server access or production deployment is implied.
5. The current candidate still has the legacy runtime; do not treat this decision or a changed marker as a safe migration. See docs/GIT_ONLY_COLLABORATION_REVIEW.md for removal inventory, dependencies and acceptance gates.

Rules: ~GOV-027 ~GOV-030 ~GOV-032 ~GOV-035 ~GOV-038 ~MOD-181 ~IMP-141 ~IMP-142 ~BOM-051 ~BOO-008. OD-24/25/52 and REG-263 need Git-specific review; OD-53 is obsolete for the forward path, retain historical record.

### D-0213 implementation selection — GitLab

2026-12-16 (local owner chat) · GitLab selected as internal Git provider. Adopt GitLab account ID, project identity, protected branches and merge-request reviews as integration targets. The precise host, edition, version, policy configuration, branch topology and offline rules still require verification/owner selection. Standalone read-only GitLab workspace helper is a candidate; no deployed runtime or server configuration implied. See docs/GITLAB_WORKSPACE_SETUP.md.
