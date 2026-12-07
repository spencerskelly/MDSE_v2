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


## Recovery contract increment (2026-12-07)

The original native probe passed all four forced process termination boundaries on Windows and macOS in run 47908713913. Candidate build synchronization passed in run 47908699903 and published 0.20.31 artifacts at 1b35c928. Nine positive file-backed Windows durability tests remain failing. The existing 0.20.30 qualification pin is historical.

The experimental read-only contract in `scripts/experimental/recovery-ledger.mjs` requires ordered, vault-bound intents, exact receipt binding, complete terminal target witnesses, path identity continuity and current byte hashes for the latest witnessed target versions. Later valid journaled updates supersede earlier witnesses. Missing receipts always block, even if every target matches the desired state. Current read errors never count as absence. A completed receipt does not bypass current target reconciliation. Tests cover legitimate supersession, create/delete, malformed records, unexpected content and interrupted multi-target operations. The native probe also checks the new contract and injects synthetic divergence after a receipt.

This is a contract prototype, not the production database schema or host adapter. The caller must establish the complete journal snapshot, verified actual file hashes, vault identity, storage capability and a stable observation boundary; an empty ledger is not proof of successful provisioning. No authorization, replay, external-edit adoption, compaction or mutation is implemented. Hash witnesses do not replace retained full pre/postimages. A consistent result means only that the supplied witnessed targets match; it is not approval to enable writing. The native probe maps its synthetic DB records into the contract for testing; it does not yet persist the contract's intent identity and sequence directly.

Run locally: `node --test scripts/experimental/recovery-ledger.test.mjs`, followed by `node --experimental-sqlite scripts/durable-journal-probe.mjs`. Both remain separate from shipped application artifacts.


## Persistent native journal prototype (2026-12-07)

Recovery contract and extended process-crash probe passed on Windows and macOS in run 47914891224. Standard CI, integration and version checks also passed at c89eef0; existing file-backed Windows durability remains blocked.

The prototype `scripts/experimental/native-journal.mjs` uses a separately provisioned synthetic temp fixture, an enrolled vault identity, rollback journal DELETE mode with synchronous=EXTRA, immutable intent/target-image/receipt tables, sequence numbers, SHA-256 content witnesses and a random original-writer grant (only its hash is retained). Preparation holds a SQLite IMMEDIATE transaction while validating earlier history and current preimages; a pending intent blocks all new preparations. Completion requires the exact grant and independent current postimage comparison; partial or unknown states remain blocked. No engineering data is written by the journal. Existing database absence, schema changes and enrollment mismatch fail closed. No automatic replay, cleanup, reset or recovery receipt generation is implemented.

The tests exercise independent connections, lock contention, full binary pre/postimages (including absence versus zero length), reopen, stale or partial states, post-receipt divergence, wrong grant and schema changes. Run `node --experimental-sqlite --test scripts/experimental/native-journal.test.mjs`. A grant is a local experimental capability, not user authentication. This prototype is intentionally restricted to synthetic OS temporary directories and is not included in the shipped bundles.

Limits: SQLite serialization excludes cooperating journal writers, not independent filesystem editors; the observation callback is not yet a trusted filesystem adapter. No stable external filesystem snapshot, authenticated owner, journal lineage anchor, power-loss validation, storage qualification or production migration exists. The prior process-kill probe still uses its original synthetic database, not these new tables. Direct crash testing of this exact backend and a validated read/write host are next. SQL triggers are application safeguards, not protection against a malicious administrator. No release gate promotion or Windows managed write authorization.


## Actual synthetic filesystem transaction increment (2026-12-07)

The persistent native journal's eight regression tests passed on both Windows and macOS in run 47925396168. Standard CI, integration and version checks passed at 5e6c27f; the original Windows file-backed durability path remains blocked.

The exact persistent prototype is now exercised by a synthetic filesystem host using three real files (create, replace, delete), the enrolled SQLite database and original writer grant. The child process is forcibly terminated before preparation, after intent commit, after each target change, during a deliberately torn replacement, before receipt and after receipt. Parent tests reopen the database, verify full retained images and record counts, read actual target bytes and require blocked status for all unresolved intents. Independent edits after interruption or a completed receipt and hardlink aliases are checked without repair. Normal completion is also tested.

Run `node --experimental-sqlite --test scripts/experimental/filesystem-transaction.test.mjs`. The host is limited to known synthetic filenames in enrolled OS-temporary fixtures. No deployed bundle or production vault is changed. The deliberately interruptible in-place replacement exists to test torn-write detection, not as a production write strategy. File flushing does not guarantee directory-entry persistence for create/delete on Windows; this process-kill suite does not model power loss. Filesystem identity and guarded reads do not exclude arbitrary concurrent edits or establish atomic compare-and-write/delete. The journal excludes cooperating writers, not all filesystem writers. No automated replay, repair or authorization. Next: qualify an atomic replacement design, independent observation boundary, durable external-edit policy and journal enrollment/lineage before integration.


## Staged file replacement increment (2026-12-07)

All 11 actual synthetic filesystem transaction tests passed on Windows and macOS in run 47934968510. Standard CI, integration and version enforcement passed at 1f9841d. Existing Windows file-backed durability tests remain blocked.

A separate staged replacement strategy creates an exclusive same-directory temporary file, writes and flushes the complete postimage, verifies its bytes and identity, checks the original identity and preimage again and publishes using rename. It never falls back to in-place overwrite or destination deletion. Retained stages are held for review; no automatic cleanup or replay. The earlier deliberate torn-write strategy remains for negative regression testing. Eight new tests cover interruption during stage writing, before rename and after rename, normal completion, external edits, same-byte identity substitution, tampered stage and preexisting stage.

Run `node --experimental-sqlite --test scripts/experimental/staged-replacement.test.mjs`. This remains synthetic only. Same-directory rename is not a cross-process atomic compare-and-swap: arbitrary external writers can race final validation and rename, including parent directory changes. No claim of universal atomicity or power-loss persistence. Original ACLs/attributes, alternate streams, sharing violations, file watchers and supported storage behavior require qualification. Create and delete paths remain guarded but not namespace-atomic as a group; create is not staged in this increment. A retained stage is detected by the experimental host, not by a production-wide policy. Next: define a safe external-editor boundary, immutable lineage and actual platform capability criteria; integrate only after qualification. No application versions or release gates changed.


## Independent lineage witness increment (2026-12-07)

All eight staged replacement regressions passed on Windows and macOS in run 47936981001. Native journal, filesystem crash and recovery contract steps also passed. Existing Windows file-backed durability remains blocked.

The native synthetic journal enrollment now includes a random journal lineage ID. A separate synthetic witness database is provisioned outside the journal directory and bound to the canonical workspace directory identity, vault ID and journal lineage. Its append-only checkpoints commit an ordered hash chain of intent and receipt events, including metadata and validated full-image digests. Every anchored preparation and completion checks exact agreement and serializes cooperating writers through the witness transaction. No writer grant is returned before both commits and readback. Any discrepancy blocks; there is no automatic witness advancement on open. The two databases are not an atomic distributed transaction, so an interruption between commits intentionally leaves a blocked state.

Nine regression tests cover normal progression, stale journal or witness backup, empty replacement journal, cross-workspace copying, missing witness, failures between both commit boundaries and concurrent cooperating writers. Run `node --experimental-sqlite --test scripts/experimental/lineage-witness.test.mjs`. Both databases remain synthetic fixtures in separate OS-temporary directories; neither is a deployed service. Other experimental direct journal entrypoints are not yet routed through this wrapper. Simulated intercommit errors are not process-kill tests. A coordinated rollback or replacement of BOTH stores can evade the local witness: independent retention/authority, enrollment, storage qualification, backup and reviewed reconciliation policy are unresolved. No trusted external editor boundary, authentication, production migration, application change or power-loss guarantee is introduced.


## External edit classification increment (2026-12-07)

All nine independent lineage regressions passed on Windows and macOS in run 47937893204; standard CI, integration and version checks passed at d2ce071. Existing Windows file-based durability remains blocked.

Direct Obsidian edits remain a supported engineering workflow in principle. They do not automatically become an approved baseline or acquire a verified actor merely because a filesystem event was received. Git synchronization, approved imports, managed operations and direct edits use the same exact before/after content witness comparison. Source claims are candidates until a trusted adapter independently verifies them. Unexplained changes remain visible for engineering review; uncertain observations, path aliases, protected control/evidence changes, ambiguous source claims and unresolved transaction history block. Explicit local-only scope remains outside engineering adoption and publication; protected paths take precedence. Existing publication scope rules are reused.

The experimental read-only classifier in `scripts/experimental/external-change-review.mjs` takes complete bound baseline/current inventories, including explicit absence, and produces deterministic review rows. A review proposal binds the exact classification, lineage, actor, reason, decisions and validation evidence fingerprint. It cannot authorize writes or adopt a baseline. All governed changes require an explicit proposal decision. Protected fields/UIDs, lifecycle, numbering, BOM and model semantics still require their respective validation and governance workflow; source evidence and validation hashes alone do not establish those checks. No automatic acceptance, rollback, deletion or publication.

Eleven new regression tests are included in native CI. Run `node --no-warnings --test scripts/experimental/external-change-review.test.mjs`. The host must still establish trusted complete inventory, source verification, stable observation and independently retained full images. The classifier is not connected to the journal, Git or application UI; no adoption receipt, authorized reconciliation or production write capability has been implemented. Next: design the explicit reconciliation record and trusted source adapters; integrate with the existing Workbench review workflow rather than adding separate duplicate approval paths. No deployment or release gate promotion.


## Persistent reconciliation increment (2026-12-07)

All eleven external classification regressions passed on Windows and macOS in run 47939756904; standard CI, integration and version checks passed at 549d496. The original Windows file-based durability path remains blocked.

A synthetic reconciliation operation now commits the full pre/postimages, classification and proposal, bound synthetic attestation and explicit reconciliation receipt in one native journal transaction; the independent witness appends the two event checkpoints before success is returned. It never writes target files and cannot release engineering data or authorize production writes. Existing journal targets must establish the prior baseline; all journal-witnessed paths must be represented in the supplied baseline. An unresolved intent, stale lineage, held decision, changed current observation, fabricated prior image or missing evidence blocks. Initial enrollment of unwitnessed paths is deliberately excluded. The classification fingerprint now includes unchanged inventory observations and all source claims.

Seven tests cover successful adoption and subsequent managed modification, stale/unreviewed content, incorrect head/images/attestation, hold, fabricated baseline, intercommit failure and full inventory fingerprint. Run `node --experimental-sqlite --test scripts/experimental/reconciliation.test.mjs`. Synthetic attestation is not authentication or verification of real source evidence; observation completeness and external writer exclusion remain host responsibilities. No real authority, initial enrollment, application integration, production schema migration, recovery disposition or release approval is implemented. Independent witness and journal are still separate commits; discrepancy holds. Reconciliation is distinct from engineering approval and release. Existing workflow evidence should be linked, not duplicated.
