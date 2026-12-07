# Candidate acceptance protocol

Baseline: toolset 0.20.27, Workbench 0.17.21, Testbench 0.2.4. Source and measured evidence are recorded in [register.json](register.json). This register is an implementation review, not a release approval. It covers the alignment decisions D-0174 through D-0190, not the complete historical ruleset. No private engineering data belongs in this repository.

## Gates and execution

- **Pilot gates** (17): required before admitting a limited managed-vault pilot. First execute against disposable vaults on supported desktops with synthetic data. A controlled, sanitized representative dataset can be used privately for qualification; no live production vault.
- **Production gates** (9): additional prerequisites for operational use; includes authority and approval integration, automated shared-branch lifecycle, complete source coverage, independent parser/model checks, and configuration-specific verification.
- **Implementation status** is separate from **acceptance status**. A partial implementation or green CI run does not establish acceptance. A known gap blocks its gate until the requirement is implemented and tested or explicitly changed by the owner.

The review branch workflow `acceptance-candidate.yml` runs the existing full repository test suite, version checks, file type policy, browser/oracle and fixture checks, 50k synthetic index benchmark and the existing independent parser fixture job. It is read-only, and publishes only synthetic test evidence as CI artifacts. The parser job is a fixture gate, not private model certification. The earlier candidate synchronization workflow is a smaller gate and publishes generated code on the review branch only.

Run from a clean checkout with the pinned Node version, Python test dependencies and Chromium installed:
```sh
node scripts/check-acceptance.mjs
npm test
npm run benchmark:index -- 50000
node scripts/check-acceptance.mjs --require-pilot
node scripts/check-acceptance.mjs --require-production
```
The last two commands are intentionally nonzero until their gates pass. Register validation checks evidence metadata and trace references; it does not authenticate the reviewer or verify a private evidence artifact.

## Private desktop procedure

1. Record candidate source and artifact hashes, desktop OS, Obsidian version, test operator and UTC start time in a private acceptance record. Install only compatible candidate versions in an empty disposable vault. Keep a known-good copy and verify Git excludes local journals, DBs and receipts.
2. Run the register procedures in order appropriate to the fixture. Use two distinct owner identities, two clones, a disposable remote, synthetic BOM/QEAX/attachment records, and interrupted-operation fixtures. Test the managed marker with all other writers stopped; exercise unsupported paths and fail-closed behavior. Do not claim external edits are excluded.
3. Collect before/after note hashes, source row and ledger counts, transaction IDs, unresolved findings, screenshots, and baseline/candidate memory and elapsed times privately. Independently rescan source records; a write receipt alone is insufficient.
4. Record each gate's result, reviewed source SHA, reviewer, date, private evidence reference and failure details. Do not put actual filenames, part numbers, product names, private source hashes or screenshots in the public register. Use an opaque evidence reference only. Reassess all impacted gates after source changes.
5. Review blocking defects, exclusions and open decisions with the owner. No automatic merge, automatic branch creation, enrollment, publication or rollout. A passing register is a prerequisite, not authorization.

## Current priorities and constraints

- Close P0 integrity gaps before activating collaboration mutation: independently controlled workspace, durable recovery, no external writer assumption, source-bound identity and approval checks.
- Confirm package export and application in the actual browser/desktop workflow; test platform-specific fsync and error handling.
- Reconcile full BOM and EA source coverage, not merely generated note content. Verify revision effectivity, alternative manufacturer qualification and connector/package semantics.
- Verify privacy policy D-0174. The existing tracked-file extension gate does not detect identifiers inside code, fixtures, documentation or Git history. Some candidate examples may have reused discussion identifiers; review and sanitize them before release and assess prior history exposure separately. No history rewrite without explicit owner authorization.
- Measure representative private datasets and target hardware; 10k/50k synthetic benchmarks do not establish actual UI performance.
- Resolve D-0176 approval authority and actor authentication, shared branch rollover and merge scope, and D-0190 legacy reports and exact configuration-specific verification before production.

No new production functionality or tool version increment is introduced by this acceptance-only increment.


### Qualification correction follow-up (0.20.28)

Create the disposable fixture from the built candidate: `node scripts/create-desktop-acceptance-fixture.mjs`. It creates a new OS temporary directory, two synthetic vault clones, local bare remote, baseline/update TSVs and installed plugin artifacts with hashes in fixture.json. Check configured owner codes and publication scope manually. The local file remote is deliberately unsuitable for production synchronization; network tests require a separately approved disposable remote. No user vault is modified. The local private-identifier audit requires an explicit private denylist outside the repository and only prints aggregate findings; it is not a history or binary scan. The 0.20.27 baseline remains historical, not an acceptance pass for 0.20.28. Browser/desktop and 50k benchmark outcomes must be recorded against the new source; keep all gates open until actual evidence is reviewed.
