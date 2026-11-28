# Current product capabilities and boundaries

Baseline: toolset 0.13.4 / Workbench 0.12.4 / Testbench 0.1.4, documented 2026-11-26. Development candidate, not qualified for production. See [changelog](../../CHANGELOG.md).

| Area | Source behavior | Boundary |
|---|---|---|
| Workbench | Document, Define, Structure, Verify; search, graph/BOM, comparisons, preview edits; eleven PLM flows | Real Obsidian acceptance open; no automatic release |
| Flows | Section-based forms, submission records in _ops/Flows, event history, local draft recovery | Writes own record only; approval fields not authenticated authorization; selected elements path-based |
| Testbench | Plan/run, step results, equipment, phone/inbox/file evidence, hashes, report files | Desktop candidate; company-network, real Obsidian, controlled base-vault integration open |
| Core SQLite | Rebuildable indexes and retained local drafts; separate per-tool databases | No cross-tool write contract or shared server; local databases not committed |
| Importer | QEAX/BOM, draft NetSuite sales reader, source findings, controlled vault updates | Real import/revision acceptance and complete approvals open |
| Configuration registry | Proposed exact revision/BOM pins, release and authority transfer | Not implemented or qualified; existing PDM/QMS authority remains |
| Information Explorer | Intended intuitive general access, viewing and export | Not implemented; no editing or independent authority |

Source links: [Workbench](../../tools/workbench/README.md), [Testbench](../../tools/testbench/README.md), [Core](../../tools/core/README.md), [Importer](../../tools/importer/README.md), [acceptance](../../testing/WORKBENCH_IMPORTER_ACCEPTANCE.md).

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
