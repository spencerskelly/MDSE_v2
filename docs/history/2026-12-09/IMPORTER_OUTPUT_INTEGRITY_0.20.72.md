# Importer output integrity — 0.20.72 source candidate

Baseline: implementation/sharepoint-personal-identity (0.20.71); main is older. Preserve personal author registration and existing workspace guards. No private BOM, vault or source file is committed.

## Changes
- ZIP32 writes explicit DOS directory and archive attributes, rejects path collisions, unsafe paths and unrepresentable count/size, then verifies local and central records, CRC, inventory and original bytes before download. Stored method retained; compression optimization is not yet implemented. Browser download request is not proof of disk save/extraction.
- Failed BOM generation cannot produce an apparently successful base-only ZIP or folder import.
- Folder write shows target inspection, backup and journal preparation; hashes batched in groups of 64; file/directory clashes fail before mutation. Existing guarded compare/write/readback and durable before-images retained. Writable stream abort attempted on failure; new-vault recovery ZIP offered only from complete generated content, to a DIFFERENT empty folder. No automatic application of recovery ZIP over existing vaults.
- Initial BOM Findings Markdown is a compact summary; BOM Evidence JSONL preserves every physical row disposition and optional field, finding and skipped-row record. Generation evidence is not a write receipt. Existing BOM update report and cross-import review database are not redesigned in this candidate.
- Importer and toolset source versions increment to 0.20.72; built artifact is not current until rebuilt and checked. Failure log identifies build hash, importer version and base release separately.

## Verification completed in isolated JS execution
- 19,802 synthetic files, 79,208,000 payload bytes, exact byte inventory; malformed paths, CRC/header corruption and ZIP32 overflow rejected.
- 100,000 synthetic audit rows, all 15 fields checked; findings and skipped evidence round-trip.
- Independent Python ZIP extraction of representative Unicode/text/binary files and DOS attributes passed.
- Template JavaScript parses with build placeholders replaced. Full build and browser test are required.

## Build / acceptance gate
Run from a clean checkout of this candidate:
```sh
npm ci
npm run build
npm run test:core
npm run test:importer
npm run check:importer
npm test
```
Rebuild distribution, verify generated HTML and record SHA-256 before any pilot. Do not deploy stale checked-in dist. Verify Windows Explorer extraction of a synthetic large archive, then the private 99,478-line BOM locally; compare all generated and extracted paths/bytes, all source rows and relationship outcomes. Verify direct-write success, cancellation, injected write failure, readback failure, no partial-success claim, recovery ZIP in separate folder, and no unintended change to pre-existing files. Repeat on a disposable local synced SharePoint folder with one writer; sync convergence and permissions separately verified. A shared/managed workspace remains subject to existing coordination rules; do not bypass guards.

Outstanding: actual root cause of original Explorer failure and direct-write stoppage, real BOM semantic reconciliation, direct SharePoint acceptance, compression, compact update reports and persistent cross-import review DB. Lifecycle/classification/legacy-source metadata not changed by this output-hardening candidate.
