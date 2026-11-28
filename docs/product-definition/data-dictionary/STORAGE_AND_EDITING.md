# Storage and editing policy candidates

Status: proposed for owner review, not normative. Existing governance and external authority remain binding.

| Information | Durable authority | Working storage | Editing behavior |
|---|---|---|---|
| Model definition and semantic relationships | Vault native SysML / governed YAML | Local transaction draft | Bound edit via common service; controlled releases require proposal |
| Released part/BOM revision | Applicable controlled vault/PDM record per existing authority | Change proposal | Never silently update released revision |
| Issue description and disposition | Issue record | Shared checkpoint or personal draft | Bound edit; flow owns investigation progress |
| Flow activity and events | Submitted/checkpointed flow record | Local draft DB | Flow-owned; shared work must be durable |
| Test results and evidence | Test report and retained files | Run draft DB | Testbench and Report flow address same record; retain execution snapshot |
| Approval | Existing Jira authority (GOV-026/027); future authenticated approval record requires decision | Pending review draft | Reference existing evidence; no local checkbox confers authorization |
| Organization | Governed person/unit/role records (proposed) | Draft | Stable person ID; role and authorization distinct |
| Sales and external market observations | Retained source snapshots or durable observation store | Acquisition staging | Append observations with source and time; no duplicate component definitions |
| Derived indexes and analysis | Rebuildable DB projections | DB | No independent canonical editing; record input versions and freshness |

## Field access contract

Use stable record reference and field identity, explicit mode (reference, bound edit, proposal, snapshot, derived, observation, temporary), expected source version, validated value, actor and change reason. Commit checks authorization and stale version; multi-record edits require recovery. Local drafts are not shared; shared checkpoints must persist. Information Explorer remains view/export only. Exact schema, migration and authorization policy are open. Lifecycle nomenclature and defaults must be reviewed at F10.

## Acceptance candidates

- Test report and Testbench edits reach one authoritative record; stale writes rejected.
- Proposed manufacturer or BOM revision never mutates released baseline.
- Jira approval projection cannot be mistaken for independently authorized local approval.
- Evidence file dedup preserves distinct associations, hashes and capture metadata.
- Derived indexes rebuild without deleting personal drafts or durable observations.
- GUID resolution survives file move/rename; incomplete references remain visible.
