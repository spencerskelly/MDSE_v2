# Commercial information — draft review

Existing sales importer is draft NS-01. Source audit: tools/importer/src/sales.ts, sales_role.ts and governed properties. Sales ledger reads six headers only; customer columns are never read. Preserve this privacy boundary. Existing computed note properties are projections, not independent editable cost or sales facts.

## Current calculation basis
- Count accounts 40100/40200; exclude 40101/40201 intercompany. Part heuristic requires digit and no whitespace.
- Returns/credits signed; all currencies count toward net units; only USD amounts and matching USD units enter price. No FX conversion.
- Average selling price = net USD amount / positive net USD units, rounded to cents. Separately excluded discounts/charges not allocated.
- Annualized volume = net units * 12 / inclusive first-to-last readable posting month span, rounded to one decimal; not forecast.
- Window uses all nonblank rows with readable periods before sales filtering. Missing months remain inside span; invalid-period rows can still count. Blank numeric cells parse as zero; invalid numerics skipped. Target should distinguish missing/invalid from zero; no silent change now.
- Sales role: sold top-level with recognized family = product; other sold = spare; unsold used in assembly = PIA; otherwise absent. Family heuristic Charger/BMID/Kit. Source scope and sold predicate require integration audit.

## Review topics
- COMR-D01 source authority, retention and no customer data.
- COMR-D02 source item/CL1 resolution, collisions and aggregation basis.
- COMR-D03 sales filters, missing numeric/period handling, window and rounding.
- COMR-D04 commercial metric provenance, currency and calculation method.
- COMR-D05 sales role/family vs engineering classification.
- COMR-D06 supplier/manufacturer/MPN/SKU identity and packaging.
- COMR-D07 provider acquisition permissions, API licensing, credentials outside vault.
- COMR-D08 observation freshness, validity and historical retention; unknown vs zero.
- COMR-D09 quantity breaks, MOQ, multiples, currency, units, price basis and terms.
- COMR-D10 reported vs actual lead time; internal vs supplier inventory.
- COMR-D11 cost type and source authority; no conflation with selling price.
- COMR-D12 manufacturer lifecycle evidence and dates; F10 vocabulary deferred.
- COMR-D13 access/confidentiality, no assumed commercial access for all users.
- COMR-D14 acquisition schedule and provider selection remain open; no live connector implemented.

## Acceptance candidates
1. Reproduce existing sales metrics on fixture with returns, multiple currencies and intercompany.
2. Preserve window semantics and distinguish invalid or incomplete input in target output.
3. Ambiguous item/revision mapping flagged; no automatic suffix stripping into identity.
4. Never ingest customer columns into shared outputs.
5. Keep sales price, quoted procurement price, standard cost and calculated BOM cost separate.
6. Repeated supplier observations retain timestamps and source evidence; no overwrite history.
7. Unknown stock not zero; expired quote not current stock guarantee.
8. Price breaks compared only with currency, packaging, unit, basis and threshold aligned.
9. Manufacturer association does not imply supplier offer or approved alternate.
10. Reported lead time retains basis and unit.
11. Internal inventory remains external authority; no local writeback.
12. Lifecycle status retained raw with source dates; no default active.
13. No credential storage in vault; permission-aware read/export.
14. Derived metrics rebuild from allowed source evidence and versioned method.

Scope: all inventoried sales support members, six sales header entries, three sales note properties and two BOM sales option fields. Supplier/cost/inventory records are proposed new contracts, not current live observations. No procurement provider selected, no external API calls or production data added. Physical storage, retention, access and acquisition details require review.
