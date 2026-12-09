# Importer reliability review — 0.20.74 candidate

## Scope
Review of browser importer file selection, scanned snapshot, path preflight, creation/replacement, journal/backup, compensation, readback, output, packaging and post-write reconciliation. No proprietary inputs or diagnostics committed.

## Changes
- 0.20.73 bounded guarded retries for existing files retained. New-file creation now tracks the returned handle, checks fresh entry identity and exact bytes, and retries only the same empty intermediate file or recognizes exact proposed bytes. An absent-path create that throws before returning its handle does not authorize adoption of a resulting file. Unexpected bytes or identity change stop and preserve evidence. File System Access does not provide exclusive create or atomic compare-and-swap; use only a single-writer isolated local folder.
- Guarded creation used for new notes, before-image backups and transaction receipt/prepared files. Original-byte reads in preparation and vault scan use bounded retries. UTF-8 decoding fails closed; BOM bytes are treated consistently.
- Existing targets are opened without create and rechecked immediately before writing. Planned file/directory and directory-case aliases and ambiguous actual directory entries held before writes.
- Source fingerprint is rechecked immediately before Apply; prior journal hold checked before confirmation. Postcommit source reconciliation error is distinguished from write failure.
- New creation regressions cover empty placeholder, no returned handle, changed identity, nonempty concurrent edit, failed-close committed state, retry exhaustion. Earlier ZIP/output and guarded replacement tests retained.

## Recovery policy
Do not mutate or replay legacy historical browser journals automatically. A failed create can leave an unexpected empty placeholder (absence != empty file). Diagnostic inspection classifies every planned target and validates backups. Keep the original vault and its journal intact. If all other targets are verified original, the only conflict is a previously absent empty file, and the owner approves its removal, prepare an isolated copy, verify it again, archive the full journal and placeholder outside the copy, then rescan and make fresh decisions. This is a manually reviewed pilot copy, not a recovered shared-vault transaction or a way around a managed-workspace hold. Never clear or rewrite original receipts.

## Release gates and remaining risks
- Rebuild and run core/importer tests and generated HTML check. Confirm artifact SHA-256 and ZIP integrity before offering download. Keep a GitHub artifact link as alternative.
- Actual Windows file handle semantics, browser process interruption, sync convergence, native sharing/locking and failure under concurrent writers need physical acceptance testing. Same-entry checks do not provide atomic exclusion or proof of exclusive creation.
- The browser folder mutation architecture is not a transactional shared-storage system. Managed/Git-backed workspace guards stay in place; use Workbench review package for coordinated application.
- Source reconciliation findings and semantic mapping still need private real BOM verification. No automatic lifecycle/identity/classification changes included.
- Remaining review: native durable write path, report storage/index growth, all browser maintenance and personal-registration failure cases, full platform/integration suite. Candidate is not team-production release.
