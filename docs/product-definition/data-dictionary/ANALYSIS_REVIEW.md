# Calculated information — draft review

Analysis is derived from authoritative vault records, controlled operational records and external observations. Cache/index rebuild must not erase retained decision evidence. Method versions, input versions, scope, parameters, diagnostics, completeness and freshness are explicit. No analysis authorizes release or modification.

## Existing implementation audit

- tools/workbench/src/bom_report.ts: indented per-parent report, not rolled-up consumption; holder may select highest revision with children, qtyOf fallback can misrepresent unknown/optional multiplicities, quantity zero treated as document line, capped depth/rows and cycles. Do not reuse these defaults for exact demand/cost.
- tools/workbench/src/compare.ts: matches by path then PN then normalized title; aggregates children by path+unit and limits recursion. Useful investigation heuristic, not canonical equivalence or exact configuration comparison.
- Existing views.ts interface inventory retained as runtime projection shapes; no unnecessary duplicate canonical field for every display property. Detailed adapter validation remains pending.

## Review decisions
- ANA-D01: shared analysis DB logical boundaries, retention and access; no physical DB choice finalized.
- ANA-D02: immutable method versions, parameter/output schemas and exact dependency fingerprints.
- ANA-D03: completeness, stale/unknown/invalid distinction and partial results.
- ANA-D04: refresh triggers, schedule, host and source-specific maximum age; no scheduler implemented.
- ANA-D05: exact configuration traversal, cycles, unresolved pins, optional/reference usage and compatible units.
- ANA-D06: demand actual production vs sales proxy vs forecast; avoid double counting spares and assemblies.
- ANA-D07: commonality identity level and deduplication.
- ANA-D08: BOM cost basis, missing cost, make/buy boundary, labor/overhead, FX and quantity breaks.
- ANA-D09: revenue exposure is associated revenue, not predicted loss; deduplicate products and align period/currency.
- ANA-D10: supply risk uses qualified sources and fresh observations, not offers as qualification; avoid double counting shared stock.
- ANA-D11: verification links vs executed vs accepted applicable per-requirement verdict; denominator explicit.
- ANA-D12: readiness checks separate from authorization and release.
- ANA-D13: preserve evidence snapshots used for decisions; source licensing and retention reviewed.
- ANA-D14: query/export permission and performance on representative 100k-note vault; no runtime benchmark claimed.

## Acceptance candidates
1. Same method/version and exact inputs reproduce result within defined numeric policy.
2. Input or method change invalidates current result without erasing historical snapshot.
3. Failed or partial calculation cannot appear complete; unknown is not zero.
4. Exact revision pins required for demand; cycles and unresolved branches visible.
5. Repeated occurrences multiply along paths and sum only compatible units; no implicit qty=1.
6. Commonality deduplicates configurations at declared identity level.
7. Cost subtotal remains labeled partial when inputs missing; no double count purchased assembly and its children.
8. Revenue exposure deduplicates affected products and never presents predicted loss without model.
9. Supplier observations preserve timestamp, scope and qualification distinction.
10. Coverage denominator and applicable evidence explicit; no pass inferred from report alone.
11. Readiness cannot grant release authorization.
12. Shared query access honors permissions; read/export does not imply edit.
13. Derived DB rebuild preserves local drafts, source observations and retained decision evidence.
14. Scheduled/on-demand refresh records actual execution, failure and freshness.

All fields are draft, no live calculations or scheduler added. Source coverage is a disposition of existing view inventory, not exhaustive runtime or semantic mappings. Consolidated audit must reconcile overlapping field definitions and missing source mappings before owner review.
