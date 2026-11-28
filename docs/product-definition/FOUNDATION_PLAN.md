# Foundation development plan — 2026-11-28

Owner direction: consolidate active definition in MDSE_v2, pause MDSE_v2_live, prioritize foundation before business intelligence and dictionary-driven implementation. This is a planning baseline, not an approved schema or authorization to change production systems.

## Confirmed direction

- Permanent GUID references across tools and databases; existing model UID is preserved as canonical identity. Flow storage identity uses GUID; display labels and paths are not authority.
- Shared field access: one authoritative field, editable through relevant views/flows; no independently editable duplicate. Working edits may live in a database, with durable checkpoints and commit to owning records. Historical snapshots explicitly distinct from live references.
- Any tool may access relevant information from any database through common contracts, subject to permissions. The general information interface is view/export only, intuitive without initial training.
- BOM-pinned revision is applicable; multiple earlier active revisions must remain identifiable. Test report PN should resolve candidate configurations and record actual tested configuration.
- Organizational component (people, units, roles, assignments, reporting) and stronger user identification for approval. Identity is not authorization.
- Track direct work and area of effect (AOE) without promoting component issues to product-level ownership. Candidate propagation is not confirmed impact.
- Analysis may use a dedicated database and periodic jobs; external component stock/pricing valuable, acquisition architecture still to be selected.

## Work packages

| ID | Work | Dependencies | Exit |
|---|---|---|---|
| F01 | Nomenclature | — | Record definitions and vocabulary reviewed |
| F02 | Ownership and field inventory | F01 | Master dictionary candidate and one authority per field |
| F03 | Identity | F01–02 | GUID/UID resolution, migration, collision tests |
| F04 | Common read access | F02–03 | Shared query/reference contracts |
| F05 | Common editing | F02–04 | Validation, stale-write checks, multi-record recovery |
| F06 | Drafts/checkpoints | F03–05 | Personal vs shared work, resume and conflict tests |
| F07 | Field binding | F04–06 | Reference, bound edit, flow-owned, calculated, snapshot, temporary |
| F08 | Organization | F01–04 | People, role, unit, assignment and generated org chart |
| F09 | Authorization | F05–08 | Authenticated identity and approval bound to reviewed content |
| F10 | Configuration/lifecycle | F01–04 | BOM-pinned applicability, actual test configuration; revisit lifecycle nomenclature with owner |
| F11 | Active work/AOE | F04, F06–08, F10 | Subject, work scope, candidate impact, reviewed disposition and alignment |
| F12 | Information DB | F02–04, F10 | Shared projections, analysis/source metadata and freshness |
| F13 | Independent processing | F12 | Repeatable on-demand and scheduled calculations |
| F14 | External acquisition | F03–04, F12–13 | Supplier observations, provenance, pricing/stock, rate limits and retention |

F01/F02 first; then F03/F04. Parallel implementation only after relevant contracts are approved. Full release/authentication must not block a read-only prototype, but any output must disclose missing authority or coverage.

## Proposed storage classes for review

Vault: persistent engineering knowledge and durable submitted operational history. DB: local drafts, derived indexes, analysis, external timestamped observations. Shared work requires durable checkpoints because local .mdse databases are ignored by Git. Irreplaceable observations and approval evidence must be backed up and retained; derived data carries input versions, algorithm, scope, time and stale state. Exact allocation belongs in the dictionary, not this plan.

## Acceptance

Rename/move without broken references; independent branch GUID uniqueness; deterministic derived rebuild; migration preserves drafts; bound fields edit the same record across views; stale writes rejected; interrupted commits recover; shared work resumes across workstations; component-level AOE traces all known parents and explicit unknowns; multiple active BOM revisions resolve exactly; test evidence pins actual configuration; organizational roles resolve; approval binds identity and content; cross-tool queries work; stale calculations flagged; repeated supplier observations never create duplicate parts; decision evidence retained; representative 100k-note performance.

## Open decisions (do not silently settle)

Lifecycle vocabulary/defaults (F10 reminder); approval identity provider and authorization; AOE propagation and review rules; draft commit policy and concurrent writes; physical database topology and access policy; scheduling host; supplier APIs, terms, credentials and retention; exact reference schema and migration. No real engineering data in public tool repository (DAT-002).

## Next deliverable

Master Data Dictionary: inventory governed YAML, native SysML, Workbench index, eleven flow definitions, both DB schemas, test records, importer transforms, people and configuration proposals. Each field: stable ID, label, meaning, owner, type, durable/working storage, writable/readable contexts, cardinality, validation, indexing, source and classification. Record collisions and missing fields; do not implement speculative schema changes before owner review.
