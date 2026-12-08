# Windows transaction durability review — 2026-12-08

Status: P0 pilot blocker; investigation only, no production implementation or acceptance change. Reviewed candidate 7c10700b0633f75ea2817930ca435df967edbe17. Evidence: [native Windows job](https://github.com/spencerskelly/MDSE_v2/actions/runs/48143359991/job/147750669469).

## Problem

tools/core/src/workspace_coordination.ts opens a directory with Node fs.openSync and calls fsyncSync. On the Windows runner the capability check reports EPERM. transaction_evidence.ts requires directory durability before journal creation and syncs parents after creating directories and records. It refuses rather than falsely acknowledging a write. 19 final core tests fail; importer, Workbench and Bootstrap tests pass but do not qualify managed writes. The earlier five terminal cases were only a subset. Do not convert expected positive-path failures to a production pass by bypassing the gate.

## Options and recommended experiment

1. **Native Win32 capability adapter**: test ordinary-user local NTFS directories using CreateFileW with directory-capable flags, appropriate access and sharing; test FlushFileBuffers and metadata durability separately. Use exact path identity, reject reparse/alias paths and enforce exclusive creation and readback. Microsoft documents file flushing and write-through metadata semantics, but this does not prove that the specific directory operation succeeds or persists across power loss. Do not require administrator privileges or flush a whole volume as a normal workflow. No silent fallback, no directory fsync no-op. References: [CreateFile](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-createfilea), [FlushFileBuffers](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-flushfilebuffers), [MoveFileEx](https://learn.microsoft.com/en-us/windows/win32/api/winbase/nf-winbase-movefileexa). Start with bounded synthetic probe; only integrate if positive capability and failure semantics are demonstrated.
2. **Existing experimental native SQLite journal and integrity host**: native-journal.mjs uses SQLite DELETE and synchronous EXTRA, with retained full images and transaction state; filesystem transaction and staged replacement tests pass on Windows in the inspected run. Reuse these experiments rather than invent a second service. Evaluate an already-provisioned journal, native VFS and exact artifact pin, durable enrollment/lineage, replay after interruption, source-target verification and separate publication. SQLite settings do not prove external Markdown writes or directory entry durability; see [SQLite atomic commit](https://www.sqlite.org/atomiccommit.html) and [synchronous](https://www.sqlite.org/pragma.html#pragma_synchronous). Do not switch authority to a DB or change deployment architecture without scoped approval.
3. **Read-only refusal** remains current behavior on unsupported hosts; not an engineering rollout solution.

## Minimum verification matrix

- Ordinary Windows user, local NTFS, no elevation; record Windows/Node/Electron/filesystem and adapter versions. Explicitly refuse unsupported remote/synced filesystem or uncertain identity until qualified.
- Test directory creation, exclusive journal creation, file flush, metadata persistence, replacement, existing-target conflict, lease contention and cleanup. Verify exact source bytes and retained intent/receipt on success and failure.
- Kill a child process before/after preparation, target mutation, readback and terminal record; restart and reconcile. Process termination tests are not power-loss evidence. Controlled VM abrupt power interruption and restart with journal and target checks are separately required before claiming power-loss durability.
- If directory capability cannot be demonstrated, evaluate the existing integrity-service/native-journal experiment with same tests and prove fail-closed behavior for missing/reverted journal/witness. Retain historical journal compatibility and no-write inspection. No production bypass.
- Integrate one shared adapter across Workbench, Testbench, enrollment, deployment and supported recovery routes; update transaction route inventory and run full acceptance AC-001/002. Preserve independent authority and external writer limitations.

No new native helper has been compiled or run in this increment. Windows qualification and all relevant acceptance gates remain pending.
