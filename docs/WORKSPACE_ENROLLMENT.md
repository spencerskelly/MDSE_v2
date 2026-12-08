# Workspace enrollment — candidate contract

A vault with a Git marker or an explicit shared enrollment policy must not silently become a legacy writable workspace when its local coordination marker disappears.

## Records

Shared administrative configuration, at the vault root: `.mdse-workspace.json`:

```json
{"schema":1,"mode":"managed","vaultUid":"20261207000000000aaaaaaaaaaaaa","enrollmentId":"enrollment-000001"}
```

The local per-worktree marker is `.mdse/workspace-coordination.json`:

```json
{"schema":2,"mode":"managed","vaultUid":"20261207000000000aaaaaaaaaaaaa","enrollmentId":"enrollment-000001"}
```

Both examples are synthetic. The actual UID must match the single canonical `vault_uid:` in `.vault.yaml`. Use an independently assigned enrollment ID; all clones of the same approved shared policy use that ID. Local marker and leases stay ignored and untracked. The shared policy must be distributed through a separately reviewed administrative baseline, not ordinary engineering publication scope. Do not place credentials in either record.

## Migration

Existing schema-1 markers remain accepted when the shared policy is absent. Non-Git unmarked vaults retain legacy compatibility during transition. A Git-backed vault without its marker is held, including a linked worktree. A schema-2 marker without its policy is held, as is a policy without the matching local marker. Do not remove the marker, fabricate a replacement, or change the UID to bypass a hold. Browser direct Apply/deployment and Bootstrap repair do not provide enrollment or upgrade authority.

The candidate contains no enrollment provisioning writer or automated migration. Provisioning/migration needs an independently reviewed administrative process under writer exclusion, exact existing identity, private record placement, durable creation and recovery, verification of every participating client/build, and explicit approval. Use disposable test workspaces only until the acceptance gates are closed.

Local database checkpoint operations use the separate draft route, not a governed transaction exemption. They honor the common lease when managed evidence or Git metadata is present. Existing local DB snapshot checks and platform restrictions remain. Read-only history and integrity inspection do not authorize writes.

## Limits

This is an on-disk consistency contract, not authenticated enrollment or independent host attestation. Simultaneous removal of all policy, marker and Git evidence can still hide prior enrollment; noncooperating editors, older clients and external Git processes are not excluded. Root identity is canonical path, not a hardware-bound identity. Enrollment changes detected after a write are reported as held, not rolled back. New managed deployment/Bootstrap activation and Windows durability still need qualification.
