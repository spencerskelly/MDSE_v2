# Managed Windows integrity resolution (engineering investigation)

## Required invariant

No engineering note, document, Git index, or shared record may be changed before independently verifiable intent has been committed to durable local storage. A successful readback or a file flush alone is not proof that a newly created directory entry will survive power loss. No automatic rollback, replay, retry, fallback to unmanaged writes, or release gate promotion is permitted on uncertain state.

## Short-term containment (0.20.31)

Native directory identity fixes the spelling-only Git root check. Mandatory directory flush checks fail before journal/target creation on unsupported filesystems. Preserve reads and diagnostic review, and keep the Windows managed write capability unqualified. Do not interpret a capability refusal as a failed data-integrity invariant or bypass it to pass a positive functional test. Full positive native write tests remain required.

## Candidate long-term backend

Investigate a pre-provisioned, **local native SQLite evidence journal** using the host's native VFS, exclusive transactions and synchronous=EXTRA (rollback journal DELETE mode). Unlike sql.js in-memory snapshots exported to a binary file, a native SQLite VFS implements database transaction recovery. This does not make an Obsidian multi-file operation atomic; the evidence database is not an engineering data authority or an ERP database. It must not be published to Git. Store complete immutable pre/postimages, transaction UID, source context, operation sequence, expected target identities, timestamps and outcome, with a verified committed intent before any target mutation. Block if the database is absent, corrupt, inaccessible, unsupported, or otherwise cannot prove commit. Never create it on demand inside a production mutation, never automatically reset it, and never silently substitute the legacy file journal.

After a crash, compare all target bytes and retained evidence. Report prior/desired/mixed/unexpected state without automatic rewriting. Even completed receipts need reconciliation at the applicable recovery boundary: readback does not guarantee power-loss persistence of the target. Define safe handling for subsequent legitimate changes using operation order and last-known-target identities. If any target diverges, hold additional managed writes until explicit reviewed disposition. Extend the common adapter to Workbench, Importer, Testbench, shared data and isolated Git preparation; no two independent journal implementations should compete for authority.

## Synthetic test

Run `node --experimental-sqlite scripts/durable-journal-probe.mjs` with Node 22. It creates and deletes only new OS-temporary synthetic fixtures. The child is forcibly terminated at four boundaries: before journal commit, after intent commit, after flushed target write, and after receipt commit. On reopen the parent checks native database integrity, exact retained records, target bytes, immutable records and recovery classification. No actual vault or network connection is used.

This is an experiment, not a migration, application integration or power-cut test. Test Node/Electron packaging and actual supported Windows storage. Test native VFS behavior with crash and power interruption, including OS cache and storage hardware assumptions, before enabling any managed Windows write. Independently evaluate durability of existing POSIX target writes as well. Require source-bound verification, owner-approved capability policy and a disposable desktop trial. Retain the original journals until a reviewed migration exists.

## Decisions deliberately not made

No native dependency or storage backend is approved for production; no assumption that the Obsidian runtime exposes node:sqlite. If it does not, evaluate a small separately provisioned desktop helper with an authenticated local boundary, or another independently validated native journal. Network shares, cloud-sync folders, removable media and unsupported filesystems remain unqualified. No power-loss guarantee is inferred from the process-kill probe.
