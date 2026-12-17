# Git-only collaboration review — D-0213

Status: source review and governance direction, not implementation completion or a release. Baseline main efd4cc3a5e3b2e11b0ba159cb6de2fd72b58924b (0.20.103). No live engineering vault or internal Git server inspected. Keep existing builds and history until replacement is qualified.

## Target

Private internal Git host; each engineer has a local clone outside OneDrive. Server authentication, immutable principal ID, mapped 13-character MDSE code, branch rules, exact-head reviews and merge evidence. SharePoint sync stores external originals/exports by logical root + relative path + revision + hash (MOD-181, D-0210); local root mapping is private. Retain existing redline workflow: working copy in vault, export to external named redline folder, traceable revision/hash. No SharePoint identity or vault sync. The public MDSE_v2 toolchain must not receive proprietary engineering data.

## Removal and reuse inventory

| Area | Current source | Forward change |
|---|---|---|
| Profile | tools/core/src/personal_identity.ts; tools/bootstrap/src/main.js | Retire SharePoint registration and selection commands; reuse registry validation only if compatible with authenticated principal binding. Preserve old reader/migration evidence until recovery complete. |
| Browser importer | tools/importer/src/importer.template.html, run.ts | Remove SharePoint creation option, Users panel, one-click mode switching and sync checklist. Default new vault to Git; hold legacy mode for migration. Offline preview/export is allowed; don't trust a typed name as authenticated identity. Preserve browserWorkspaceWritable prohibition on direct managed/Git writes. Use reviewed package handoff to desktop. |
| Workbench / Testbench | tools/workbench/src/plugin.ts; tools/testbench/src/plugin.ts | Both load Git author from shared marker today (edAuthor). Replace with common Git-bound identity, validate on each governed mutation and submission; no fallback to shared marker. Remove SharePoint buttons and routing after legacy state recovery. |
| Recovery | tools/core/src/local_logs.ts, browser_journal_holds.ts, workspace_journal_holds.ts | Retire SharePoint-specific routing from normal operations, keep legacy recovery reader. Preserve local ignored journals, fingerprint checks, exact-state recovery, retries, receipts and safe staging. |
| Git | tools/core/src/git_read_adapter.ts, controlled_commit.ts, git_sync_operations.ts, publication_scope.ts; docs/WORKSPACE_ENROLLMENT.md | Reuse controlled operations and workspace enrollment. Existing commit author/committer checks compare selected name/email; these are not authentication. controlled_commit currently disables signing; revisit if server requires signed commits. Desktop staging/approval is not fully built. |
| Review | docs/ENGINEERING_HANDOFF.md; GOV-027/030, BOM-051 | Replace Jira approval-of-record with Git host review and exact-head merge evidence. Keep Jira reference if desired; no hand-entered approval authority. Reject stale reviews, self-only review and bypasses. |
| Shared operational shards | GOV-036, Workbench review | Preserve per-owner provenance; evaluate mergeable append-only text records vs binary shard conflicts; no local private drafts in Git. |
| Base vault / packaging | tools/base-vault/src/base_vault.ts, scripts/prepare-integrated-candidate.mjs, tools/importer/version.json, docs/TOOLSET_UPDATE.md | Git-only initial marker, private settings/ignore rules, local clone instructions; update setup package, generated artifacts and paired versions once code changes. |
| Tests | tools/core/test/personal_identity.test.mjs, local_logs.test.mjs, tools/importer/test/collaboration.test.ts, testing/oracles/test_importer_browser.py, scripts/smoke-importer-browser.mjs | Replace forward SharePoint scenarios with Git identity, legacy hold/migration and external-storage tests. Keep historical receipt and recovery fixtures; do not weaken safety assertions. |

## Recommended implementation order

1. Define provider-neutral identity contract: authenticated server principal, stable code with existing UID suffix format, immutable historical aliases, read-only binding from protected configuration. Never use mutable display name as the identity key. No credential in vault; OS credential manager/SSO. Decide how verified sessions and offline proposals work before code.
2. Design a migration preview: freeze writes, capture file hashes and vault UID, preserve all old UIDs/IDs, recover unresolved transactions on original PCs, export private drafts/settings with owner mapping, create reviewed Git baseline, verify exact source content and receipts; clone outside sync. No automatic deletion or rewriting of receipts. Preserve a read-only rollback snapshot.
3. Route Bootstrap, Importer, Workbench and Testbench through the shared identity service. Browser remains offline; output a proposal and verify actor on managed desktop import, not direct writes into Git. Remove forward SharePoint UI only after fail-closed migration handling exists.
4. Integrate server-side protected main and reviews. Recommended one change/ECO branch per independently releasable change, one or two independent approvers according to scope, invalidation on new commits, server checks for duplicate UID/PN and overlapping ECOs. Branch topology is a recommendation, not a change to GOV-025 without owner selection. Non-ECO import policy D-0199 remains; import branches still need governed publication.
5. Use existing external document root mapping and hash checks; verify SharePoint availability, path portability and changed bytes. External file version/hash evidence must match the approved manifest; do not silently replace released files. Preserve independent redlines.
6. Rebuild and run npm run rules:write, npm run build, npm test, version/packaging checks, then qualify the actual Windows desktop and internal host. Update historical/current documentation boundaries and open-decision cross-references. Never bypass journal holds or label a source-only change a release.

## Acceptance

Two separate test accounts and two local clones: distinct stable codes, same-account rename does not change code, unknown/mismatched identity cannot publish, no direct main push, self-only review rejected, subsequent commit invalidates prior approval, exact-head merge and audit evidence retained, duplicate UID/PN and overlapping changes detected, local settings/drafts ignored, browser managed write refused, staged import recoverable, old SharePoint journals/drafts recoverable, external SharePoint file offline/changed hash produces explicit status, redline export remains functional. Verify clean install and upgrade preserve all existing note identities and relationships. No proprietary test data in this repository.

## Owner choices remaining

Internal Git host and authentication capabilities; branch topology (current shared change-set proposal vs per-ECO/change branch); reviewer thresholds and roles; authoritative code provisioning and alias migration; offline proposal policy; external document immutable version retention. Preserve previous Jira history; Jira task linkage is optional in the proposed future design, not a schema change here.

## Blockers

No local repository clone/build environment available in this session; repository connector permits source inspection and changes but not running npm on the checked-out repository. Runtime removal, regenerated distributions, component version bumps, native Windows acceptance, actual internal-host policy setup and final merge remain outstanding. This review intentionally makes no runtime or generated distribution changes.

## GitLab implementation selection

GitLab selected by owner on 2026-12-16/17. See [GitLab workstation and project setup](GITLAB_WORKSPACE_SETUP.md) for the initial standalone identity, policy-observation and MR-link helper. GitLab Premium/Ultimate native mandatory approvals are recommended; test actual policy, not only API settings. This increment does not change bundled runtime or replace the existing publication guard.

## Additional P0 integration findings

- Workbench and Testbench have separate author and personal database-owner state and Workbench's index refresh can reread the shared marker. Replace all governed mutation/transaction/flow actor sources together, not just startup UI; ensure read-only and offline state cannot silently publish. The new helper is a verified observation, not a credential or publication authorization.
- Core publication_scope.ts currently excludes _ops/ImportReceipts/ despite D-0198 requiring committed immutable receipts. Do not just remove the denylist entry: add an explicit receipt-only publication scope with append-only/schema validation and a server check against base. Preserve transaction/recovery exclusions.
- The number register allocates from the local vault. Concurrent branches may choose the same number; a server validation job on the actual proposed merged tree and a governed allocation strategy are needed before independent ECO branches can release. Reuse auditNumbers but do not reject all historical unregistered imports automatically.
- Shared per-owner operational shards already have three-way record comparison; do not blindly merge SQLite binaries. Review append-only text or a guarded publish route.
- Configure trusted GitLab pipeline enforcement so an MR author cannot weaken its own CI checks. Test effective group/wildcard protection and stale reviews with real accounts. No internal host, tier or credentials were provided for this qualification.

Verified build and test evidence is in [TOOLSET_UPDATE.md](TOOLSET_UPDATE.md). Runtime integration remains candidate work, not complete.
