# Historical SharePoint vault setup — retired forward direction

> D-0213 (2026-12-16): do not use these instructions for a new vault or new user. Retained only to identify and recover existing pilot state during a reviewed Git migration. The currently shipped candidate still includes this runtime. Do not delete identity files, drafts or journals, or merely change the collaboration marker. See [Git-only collaboration review](GIT_ONLY_COLLABORATION_REVIEW.md).

Applies only to a vault whose `.vault.yaml` says `collaboration: sharepoint` (GOV-032). Git vaults are unchanged. Candidate behaviour, not a qualified production release: actual three-PC acceptance is still required.

## What changes in a SharePoint vault

- **Registered people.** Every engineer has one person note in `99_System/04_People` with an author code. The Importer, Workbench and Testbench accept only a registered person; an unknown name or a colliding code is refused and sent to the vault administrator.
- **Personal state on each PC.** The chosen identity and that person's Workbench and Testbench drafts, settings and databases are kept outside the synced folder, under the PC's local app data per vault uid and author (Windows: `%LOCALAPPDATA%/MDSE/<vault uid>/`; the crash-recovery logs of D-0201 sit beside them). Users never share or overwrite each other's drafts through sync.
- **Attribution only.** The author code says who did something. It is not authentication, a lock or an approval (approval stays in Jira, GOV-027).

## Setting it up

1. **Record the vault as SharePoint.** A new vault: choose SharePoint beside the vault name in the Importer. An existing vault without the line: use the one-click choice in the Importer's Import runs box (D-0196). There is no separate activation step.
2. **Register people, one at a time.** Importer → Users (SharePoint vaults): enter the full name, click *Review registration / selection*, check the code, tick the confirmation and click *Confirm reviewed operation*. Tick *Register only* to register someone else without switching the browser's author. Wait for SharePoint to finish syncing before the next registration. In Obsidian the same is available from Ctrl+P → *MDSE Bootstrap: Manage SharePoint users*.
3. **Each person selects their own name on each PC.** In Obsidian: Ctrl+P → *Select my registered SharePoint author*, then restart Obsidian. In the Importer: Users → pick your name. Never select someone else's identity. The browser selection does not set Obsidian's identity and vice versa.

## Limits to know

- Drafts live on one PC: SharePoint does not back them up and another machine cannot pick them up. Keep one active editing PC per author; back up each PC's local state separately.
- Existing shared `.mdse` databases, settings and checkpoints in the vault are left untouched and are **not** migrated. If someone has drafts there, export or submit them before relying on the personal store.
- Local settings start from defaults; set drawing paths on each PC.
- Sync has no global lock: no simultaneous imports, registrations, bulk drawing applies or number allocations; one coordinator allocates business numbers. Shared Obsidian and third-party plugin settings still sync and need coordinating.
- Manual edits outside the tools are not attributed.

## Acceptance (still to be done on real PCs)

Three registered users on three PCs open the same synced vault; each confirms their author in Workbench and Testbench, creates distinct notes, saves and reopens drafts; check the UID suffixes, local settings and that shared files are unchanged. The Importer refuses an unknown or colliding identity. A toolset update keeps the registry and local state. Synthetic tests do not certify SharePoint propagation.
