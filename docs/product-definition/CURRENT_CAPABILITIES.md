# Current product capabilities and boundaries

**2026-12-08 — review-branch source candidate:** Toolset/Importer 0.20.65; Workbench 0.17.53; Testbench 0.2.26; Bootstrap 0.1.5. Draft PR #59 is not merged; candidate is not qualified. See [development checkpoint](../DEVELOPMENT_CHECKPOINT_2026-12-08.md), [changelog](../../CHANGELOG.md) and [acceptance register](../../testing/acceptance/register.json). The previous 0.13.4 baseline remains in Git history.

| Area | Candidate source behavior | Remaining boundary |
| --- | --- | --- |
| Workbench | Document/Define/Structure/Verify; one persistent contextual panel, search, tables/where-used, canvas, governed edit/Undo, recent contexts | Real Obsidian and representative performance acceptance open |
| Flows | Local drafts/checkpoints, submitted sections, deferred Review, My work, related claims, handoff manifest | Approval fields not authenticated, advisory claims only, no automated release |
| Testbench | Model-guided explicit verification candidates, case snapshot, plan/run, resumable local runs, retained evidence, immutable submitted reports | Legacy report registration, exact configuration applicability, network/desktop acceptance open |
| Core | Shared validation, guarded writes, exact-state journals, cooperative workspace coordination and review, per-user per-type operational shards | Native Windows directory flush fails with EPERM in CI; managed writes held. See [Windows durability review](../WINDOWS_DURABILITY_REVIEW.md). External writers, integration and recovery authority not qualified |
| Importer | QEAX/BOM/BOM+sales source evidence, decision review and row reconciliation, vault-first session UI and ZIP; offline maintenance for eligible legacy vaults | 0.20.63 withdrawn; corrected artifact qualification pending; complete representative source/field reconciliation open |
| BOM observation register | Approved D-0191/BOM-079 persistent cross-import differences | Pending implementation, not available in 0.20.65 |
| Workspace/collaboration | Local Git inspection, shared-branch observation, conflict review, explicit handoff scope; administrative enrollment and deployment | No automatic production Git mutation, approval-of-record integration, release authorization or branch rollover |
| Documents | Revision-aware external links, redline review, managed-file import and inventory | Archive policy and representative reconciliation open; searchable structured reference-content storage deferred |
| Configuration registry | Exact revision/BOM pins and release/authority transfer remain direction | Production registry not qualified; existing PDM/QMS authority remains |
| Information Explorer | Intended intuitive read-only access and export | Deferred, not a separate authority |

For actual operator workflows see [workspace management](../WORKSPACE_MANAGEMENT.md), [engineering imports](../ENGINEERING_IMPORTS.md), [pilot runbook](../ENGINEERING_PILOT_RUNBOOK.md) and [deployment](../TOOLSET_DEPLOYMENT.md). All 26 qualification gates remain pending; recorded synthetic results are not pilot or release acceptance.

## Workflow index

- [01 - Find and Investigate Engineering Information](01_Engineering_Workflows/01%20-%20Find%20and%20Investigate%20Engineering%20Information.md)
- [02 - Ingest and Qualify Existing Engineering Data](01_Engineering_Workflows/02%20-%20Ingest%20and%20Qualify%20Existing%20Engineering%20Data.md)
- [03 - Define Need, Requirements and Acceptance](01_Engineering_Workflows/03%20-%20Define%20Need%2C%20Requirements%20and%20Acceptance.md)
- [04 - Develop Architecture and Detailed Design](01_Engineering_Workflows/04%20-%20Develop%20Architecture%20and%20Detailed%20Design.md)
- [05 - Verify and Validate the Design](01_Engineering_Workflows/05%20-%20Verify%20and%20Validate%20the%20Design.md)
- [06 - Manage Change, Redlines and Impact](01_Engineering_Workflows/06%20-%20Manage%20Change%2C%20Redlines%20and%20Impact.md)
- [07 - Release Design to Production](01_Engineering_Workflows/07%20-%20Release%20Design%20to%20Production.md)
- [08 - Sustain, Correct and Improve](01_Engineering_Workflows/08%20-%20Sustain%2C%20Correct%20and%20Improve.md)
- [09 - Roles, Gates and Workbench Interaction](01_Engineering_Workflows/09%20-%20Roles%2C%20Gates%20and%20Workbench%20Interaction.md)
- [10 - Create and Change a Controlled Assembly](01_Engineering_Workflows/10%20-%20Create%20and%20Change%20a%20Controlled%20Assembly.md)

## Tool specification index

- [01 - MDSE Core](00_Tool_Definitions/01%20-%20MDSE%20Core.md)
- [02 - MDSE Importer](00_Tool_Definitions/02%20-%20MDSE%20Importer.md)
- [03 - MDSE Workbench](00_Tool_Definitions/03%20-%20MDSE%20Workbench.md)
- [04 - MDSE Base Vault](00_Tool_Definitions/04%20-%20MDSE%20Base%20Vault.md)
- [05 - MDSE Bootstrap](00_Tool_Definitions/05%20-%20MDSE%20Bootstrap.md)
- [06 - Tool Interfaces and Workflows](00_Tool_Definitions/06%20-%20Tool%20Interfaces%20and%20Workflows.md)
- [07 - Consolidation Review](00_Tool_Definitions/07%20-%20Consolidation%20Review.md)
- [08 - Configuration Registry and Release Service](00_Tool_Definitions/08%20-%20Configuration%20Registry%20and%20Release%20Service.md)
