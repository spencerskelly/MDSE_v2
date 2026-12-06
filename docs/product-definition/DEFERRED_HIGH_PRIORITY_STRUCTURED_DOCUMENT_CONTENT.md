# Structured document content — deferred high-priority task

- Decision date: 2026-12-06
- Review decision: 27 (conversation review numbering)
- Priority: High (P1 future capability)
- Status: Deferred by engineering owner; do not implement yet.

## Approved direction

Reduce working-vault size by separating actively edited engineering information from reference-only information. Editable engineering definitions, SysML, living documents and redlines remain in the vault. Original drawings, reports and other source documents remain in external storage. Investigate storing reference-only extracted text and structured content in a searchable SQL-backed representation instead of generating Markdown notes for every document.

This is a future investigation, not approval of a specific extraction schema or persistent storage mechanism. Existing external document discovery, register and embedded-view direction remains applicable.

## Investigation scope

- Preserve original document and exact version/fingerprint.
- Extract meaningful sections, paragraphs, tables and figures; retain source page and location anchors.
- Evaluate stable content identifiers and version-specific references that survive local index rebuilds.
- Evaluate full-text search, structured queries, Workbench viewing at the original passage, and AOE integration.
- Compare document versions and identify impacted references without automatically changing accepted engineering definitions.
- Assess extraction fidelity, tables/scans, licensing/access, performance, storage volume and migration.
- Preserve Markdown conversion for documents that benefit from active editing, publishing or native note linking.
- Maintain Git-backed authoritative reference records and rebuildable local indexes unless a later architecture decision explicitly changes that contract. Evaluate where extracted immutable content should persist; avoid synchronizing mutable SQLite files by default.

## Future acceptance criteria

A representative pilot demonstrates source-faithful extraction, searchable content, durable version-specific passage links, original-page retrieval, index rebuild without losing references, and measurable reduction in working-vault file count/size relative to Markdown conversion. Engineers can distinguish evidence from accepted engineering definitions. No production rollout or mass conversion before review.

## Dependencies

External document register and storage resolution, common schemas, GUID identity, local indexing, transaction integrity and access controls.

