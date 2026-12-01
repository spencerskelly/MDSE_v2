# Workbench tables and controlled numbering — staging acceptance

Status: Internal candidate toolset 0.19.0 / Workbench 0.16.0 (2026-11-30). Generated synchronized plugin/Importer artifacts committed at `405f941009d29b9f4ce1f4d178c9e45f6bc82e4f`; not approved for production.

## How to install the test candidate

1. Fetch the current `main` after the candidate artifact-build workflow finishes.
2. In a **copy** of a vault, install the packaged `tools/workbench/dist/plugin` folder as `.obsidian/plugins/mdse-workbench/`, or use the matching generated Importer preview/update after checking installed toolset version and hashes.
3. Reload Obsidian and verify the Workbench plugin manifest reads 0.16.0.
4. Open **MDSE Workbench** with a selected part/assembly note.

## Test table

1. Click **Create table** in the Workbench toolbar. It must stay in the same panel/work area.
2. In the **Table** selector, choose **Parts / BOM**. Verify a parent assembly shows every resolved child with quantity.
3. Select **Where used (parents)** on a child. Verify direct and higher-level parent assemblies, including relationship and quantity.
4. Select **Relationships** and **Usages**. Verify expected incoming/outgoing relationships and native SysML member usages.
5. Click a referenced note to navigate while leaving the Workbench open. Open **Structure** and compare its BOM and where-used tables; the underlying data should match.
6. Use **Edit → ECO** with that child and confirm impact analysis includes the same parent assemblies without changing any parts.

## Test ECO numbers

1. Open **Structure → + New → New numbered ECO**. On November 30, 2026, the first should preview `ECO-261130.md` with `ecoNumber: "ECO-261130"` and `openedOn: "2026-11-30"`.
2. Create a second ECO on the same local date; it should preview `ECO-261130-02.md`. These examples assume no pre-existing ECOs that day.
3. Verify the **Edit → ECO** creation form also uses the date-code naming, retains its Jira linkage, drives list, and impact table.
4. Confirm a duplicate identifier is blocked at Apply and that Undo works. The date follows the local opening date; it is not a release or effectivity date.

## Test part numbers

1. Open **Structure → + New → New numbered part / assembly**. With no prior assigned 42-series numbers, the first should preview `42000000.md` with `partNumber: "42000000"`.
2. Create that record and preview another; it should allocate `42000001`.
3. Import or create an existing higher numbered part, then preview creation: the allocator should advance above the highest number, never fill an earlier hole.
4. Verify **Edit → Add element → Object / part** uses the same allocator.
5. Verify **Replace selected part** prefills the next available number while preserving the predecessor and its BOM relationships.
6. Verify a part revision may use an existing master part number without being blocked as a duplicate master.
7. Verify model `id` / `uid` and native SysML semantics are preserved separately from the business part number.

## Boundaries

- This is a single-vault allocation against visible local records, **not a cross-branch or multi-user central reservation service**. Concurrent edits and merged vaults still require collision review.
- Numbers are allocated on Preview and checked again on Apply against the local note inventory. A preview is not a reservation.
- Multiple ECOs on one date use `-02`, `-03`, etc. The date stays the opening date.
- No release-state inference, automated ECO approval, or BOM rewrite occurs during record creation.
- The Workbench table is contextual and read-only; do not treat it as an authoritative exported BOM.

Acceptance: TypeScript/build check, Workbench unit tests, generated output checks, and these staging actions pass in a disposable vault. Until then, status remains candidate.
