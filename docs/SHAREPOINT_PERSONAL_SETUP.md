# SharePoint personal author and data isolation (0.20.70 candidate)

Owner direction: the pilot vault is persistent and shared through locally synchronized SharePoint; at least three read/write users. No Git or managed marker removal, no production approval. Do not adopt this candidate before the full build and actual three-PC acceptance pass.

## Administrator (one writer, everybody else closes Obsidian)

1. Confirm SharePoint version history, all files local (Always keep on this device), no sync errors, full private backup including .obsidian and .mdse and source files. Existing author, UID and historical records remain unchanged.
2. Update all installations using the approved 0.20.70 package and existing reviewed update process. No old client may write after activation.
3. From trusted MDSE_v2 checkout with Node 22+, run preview: node scripts/sharepoint-setup.mjs "C:/path/to/vault" "First Last" "Second Last" "Third Last". Review all names/codes, existing person notes, collisions and exact vault. Add --apply only once, with other users closed. Registers people individually in 99_System/04_People and adds collaboration: sharepoint to .vault.yaml; retains backup marker; no legacy author change. Existing Git/managed workspaces rejected. Do not run at multiple PCs.
4. Wait for SharePoint to report complete synchronization. Do not remove the profile or edit the shared author to select a person.
5. On each PC open Obsidian, Ctrl+P → MDSE Bootstrap: Select my registered SharePoint author. Enter the registered full name. Restart Obsidian. Workbench and Testbench use same validated author and owner. Missing/ambiguous identity is held. Existing local identity cannot silently switch. Importer: enter same registered full name using Change; it checks registry when selecting/scanning existing vault and before reviewed BOM package/apply. Historical EA source authors remain separate provenance.

## Personal state

On Windows %LOCALAPPDATA%/MDSE/<vault UID>/identity.json; per-author subfolder contains settings, .mdse/workbench.db, .mdse/testbench.db and their checkpoints. No synchronized app data fallback in SharePoint profile. Workbench owner is derived from author code; legacy shared .mdse databases, settings and checkpoints remain untouched, not automatically migrated. Prior drafts require explicit selective recovery/migration before activation; if any exist, retain complete old snapshot, export/submit permitted drafts with their original owner or plan reviewed recovery, not copy one shared DB to all users. Personal database recovery uses local storage; old shared database review must be performed separately. Local settings start with defaults; configure drawing paths per PC. Back up each person's local state separately. Keep same author code across computers but one active editing PC per author. Author code is attribution, not authentication. Manual edits outside tools are not signed. Core Obsidian and third-party plugins still write shared configuration (workspace layouts, third-party settings); coordinate those separately.

## Team safeguards

Asynchronous sync has no global lock: no simultaneous imports, bulk drawing apply, numbering/flow allocations or edits to same note; verify sync before handoff. One designated coordinator for business numbers and any workflow record ID allocation, even for different notes. Shared import journals and records can arrive out of order; stop on holds, never delete evidence to continue. Per-user database/identity is not full multi-user transaction qualification. Shared review shard publishing may still require managed capability. Verify redline and draft behavior on real PCs; managed Windows gate unchanged. Keep original evidence outside the public tool repo. No automatic schema migration, production release or Git synchronization.

## Acceptance

Three registered users open same synchronized dataset on three machines, each author confirmed in Workbench and Testbench, create distinct notes and save/reopen drafts; verify correct UID suffixes and local settings, prior shared files unchanged. Importer selects same name and rejects unknown/colliding identity. Toolset upgrade preserves shared marker/registry and local state. Test conflict detection and backup recovery; actual SharePoint propagation and external editing are not certified by synthetic tests.
