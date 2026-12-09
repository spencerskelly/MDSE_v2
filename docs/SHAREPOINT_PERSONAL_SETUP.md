# SharePoint personal author and data isolation (0.20.71 candidate)

Owner direction: the pilot vault is persistent and shared through locally synchronized SharePoint; at least three read/write users. No Git or managed marker removal, no production approval. Do not adopt this candidate before the full build and actual three-PC acceptance pass.

## Administrator (one writer, everybody else closes Obsidian)

1. Confirm SharePoint version history, all files local (Always keep on this device), no sync errors, full private backup including .obsidian and .mdse and source files. Existing author, UID and historical records remain unchanged.
2. Update all installations using the approved 0.20.71 package and existing reviewed update process. No old client may write after activation.
3. In offline/mdse_importer.html, select the initialized vault with read/write access. Open Users / SharePoint setup. Click Enable SharePoint profile, review, confirm the backup/closed-clients checkbox and click Confirm reviewed operation. If already enabled, skip activation. Register each engineer by entering the name, clicking Review registration / selection, verifying the code, confirming coordination and clicking Confirm reviewed operation. Wait for sync after each registration. No command line or Node.js required. The helper script remains a separate administrator fallback.
4. Wait for SharePoint to report complete synchronization. Do not remove the profile or edit the shared author to select a person.
5. On each PC open Obsidian, Ctrl+P → MDSE Bootstrap: Manage SharePoint users (or Workbench → Workspace → Users). Select your own registered name, review and confirm personal identity. You may register your own missing identity after coordinating with the administrator. Restart Obsidian. Use the same name/code in Importer → Users. Never select someone else's identity. Browser selection does not set Obsidian's local identity.

## Personal state

On Windows %LOCALAPPDATA%/MDSE/<vault UID>/identity.json; per-author subfolder contains settings, .mdse/workbench.db, .mdse/testbench.db and their checkpoints. No synchronized app data fallback in SharePoint profile. Workbench owner is derived from author code; legacy shared .mdse databases, settings and checkpoints remain untouched, not automatically migrated. Prior drafts require explicit selective recovery/migration before activation; if any exist, retain complete old snapshot, export/submit permitted drafts with their original owner or plan reviewed recovery, not copy one shared DB to all users. Personal database recovery uses local storage; old shared database review must be performed separately. Local settings start with defaults; configure drawing paths per PC. Back up each person's local state separately. Keep same author code across computers but one active editing PC per author. Author code is attribution, not authentication. Manual edits outside tools are not signed. Core Obsidian and third-party plugins still write shared configuration (workspace layouts, third-party settings); coordinate those separately.

## Team safeguards

Asynchronous sync has no global lock: no simultaneous imports, bulk drawing apply, numbering/flow allocations or edits to same note; verify sync before handoff. One designated coordinator for business numbers and any workflow record ID allocation, even for different notes. Shared import journals and records can arrive out of order; stop on holds, never delete evidence to continue. Per-user database/identity is not full multi-user transaction qualification. Shared review shard publishing may still require managed capability. Verify redline and draft behavior on real PCs; managed Windows gate unchanged. Keep original evidence outside the public tool repo. No automatic schema migration, production release or Git synchronization.

## Acceptance

Three registered users open same synchronized dataset on three machines, each author confirmed in Workbench and Testbench, create distinct notes and save/reopen drafts; verify correct UID suffixes and local settings, prior shared files unchanged. Importer selects same name and rejects unknown/colliding identity. Toolset upgrade preserves shared marker/registry and local state. Test conflict detection and backup recovery; actual SharePoint propagation and external editing are not certified by synthetic tests.

## 0.20.71 registration safeguards

Registration is a reviewed local create operation, with readback, current/previous-code checks and stale registry preview rejection. Browser writes are not exclusive; registration and activation must be serialized by people. A managed/Git marker or unresolved journal holds mutation; Obsidian registration requires matching Workbench journal inspection. Profile activation is intentionally Importer-only because all Obsidian instances must be closed. Existing name selection uses the registered code, even if the derived code differs. No editing or deleting prior people records, code reassignment, role authorization or authentication. If the browser cannot directly write due to existing journal evidence, do not bypass the hold; ask administrator to review. No automatic migration of drafts or settings.
