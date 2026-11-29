# Pass 27 — implementation readiness and backlog

Status: proposed; no runtime changes authorized. Baseline main a99c155c4141c621b69752300cfcbe6df9175fcb. Retain Pass 26 A–H package identifiers. All 12 REV dispositions pending. This is a traceability overlay, not a new requirements authority or issue tracker. See [implementation-backlog.json](implementation-backlog.json).

## Work packages

| Task | Objective | Dependencies | Exit |
|---|---|---|---|
| A-01 | Reproduce stale editor overwrite | Owner scope | Synthetic A/B editor with refresh between commits; capture original baseline and exact bytes; reproduce or disprove. |
| A-02 | Reproduce BOM apply failure and collision | Owner scope | Inject changed target, destination collision and second-write failure. |
| A-03 | Reproduce rollback interference | Owner scope | Inject intervening write and interruption; record current pre/postimages. |
| A-04 | Reproduce failed DB save acknowledgment | Owner scope | Fail host write after export and retry; test overlapping saves. |
| A-05 | Protect original editing baseline | A-01 | Minimal compatible patch; reject stale original version and retain draft. |
| A-06 | Protect BOM write path | A-02 | Reuse verified import path with original scan expectations; do not weaken normal import. |
| A-07 | Guard rollback against interference | A-03 | Protect third-party bytes; report incomplete recovery; durable crash recovery belongs D. |
| A-08 | Acknowledge only persisted DB generation | A-04 | Retry failed saves, serialize overlapping exports and acknowledge exact generation. |
| B-01 | Specify identity and locator contract | Owner scope | Approve typed identity namespace, ambiguity and exact pin behavior; occurrence encoding remains open. |
| B-02 | Build UID/GUID lookup and collision diagnostics | B-01 | Synthetic rename, duplicate and namespaced ID fixtures; no reallocation. |
| B-03 | Resolve historical identity and exact revision | B-02 | Explicit redirect with historical identity intact; no latest fallback. |
| B-04 | Inventory adapter capabilities and limits | B-01 | Declare actual host guarantees and tests; unsupported controlled writes fail closed. |
| C-01 | Define read-only authorization boundary | B-01 | Scope synthetic/local pilot explicitly; no inferred permissions or controlled writes. |
| C-02 | Build immutable record read contract | B-03, B-04, C-01 | Return source/version/provenance/completeness; exact unresolved pin stays unresolved. |
| C-03 | Review and bind read-only Issue fields | C-02 | Select exact existing master IDs and source mappings with owner; no schema change. |
| C-04 | Build shared read/query and retryable projections | C-02, C-03 | Retry failed generation; distinguish stale, denied and missing. |
| C-05 | Expose contextual Information Explorer | C-04 | One panel; read/export only; show candidate AOE and unresolved scope; no confirmed-impact mutation. |
| D-01 | Specify durable journal and recovery adapter | B-04 | Select approved journal placement and guarantees before implementation; preserve third-party state. |
| D-02 | Implement guarded transaction orchestration | D-01, A-05, A-06, A-07, C-01 | Unify eligible paths; exact compare, verified readback, per-step journal; no unsupported atomicity claim. |
| D-03 | Implement draft recovery and corruption quarantine | A-08, B-04 | Preserve unreadable bytes and kept rows; shared host contract without wholesale DB sync. |
| D-04 | Specify and pilot explicit shared checkpoint | D-03, C-01, D-01 | Requires selected shared topology and access policy; cross-host resume retains original baseline. |
| D-05 | Implement idempotent event receipt | D-01 | Separate source commit from event receipt; no signature claim. |
| D-06 | Integrate guarded field write adapter | C-03, D-02, D-05, G-01 | Only reviewed fields; enforce actual authority; native syntax separate parser gate. |
| E-01 | Adjudicate Issue pilot field definitions | C-03 | Review ISS-D01–10; exact master IDs, legacy bindings, scoped values and defaults. |
| E-02 | Implement Issue investigation in context | E-01, D-03, D-06, C-05 | One panel; local draft, shared canonical fields, no automatic closure. |
| E-03 | Test Issue end-to-end and migration preview | E-02 | Synthetic legacy raw values retained, stale conflict, undo and read/export; no broad migration. |
| F-01 | Review exact verification/configuration identity | B-03, E-01 | Reconcile Flow/Testbench identity; actual vs planned configuration and step snapshot. |
| F-02 | Implement evidence association and recovery pilot | D-01, D-05, F-01 | Approve retention/original policy first; distinct associations, hashes and recoverable orphan. |
| F-03 | Implement controlled correction and snapshot pilot | F-01, D-06, G-02 | Original submitted record preserved; authorized correction with rationale; no implied release. |
| F-04 | Verify cross-tool report and configuration workflow | F-02, F-03, D-04, E-03 | Actual tested revision and executed criteria, legacy history and cross-host resume. |
| G-01 | Establish scoped pilot write authorization | C-01 | Explicit owner-approved scope and evidence; no controlled approval if authentication unavailable. |
| G-02 | Review organization and authenticated authority policy | G-01 | ORG/AUTH/REL decisions and provider approval; retain Jira/PDM authority. |
| G-03 | Implement and test authority enforcement | G-02, D-05 | Verify identity, scope, version and revocation; no unapproved external writes. |
| H-01 | Validate exact configuration AOE traversal | C-05, F-01 | Candidate paths, exclusions and confirmed impacts separate; recomputation flags staleness. |
| H-02 | Benchmark representative synthetic scale | C-04 | Measure 100k-note fixture memory, timing and cancellation; thresholds require review. |
| H-03 | Specify reproducible analysis and processing | H-01, H-02 | Method/version, input fingerprints, completeness and freshness; scheduler not selected. |
| H-04 | Define external acquisition pilot | H-03, G-02 | Provider permissions, credentials outside vault, observation history and retention; no connector until approved. |

## Readiness and parallel execution

Before starting a task, record owner scope approval, applicable governing rules/D-nnnn, exact approved field IDs (where applicable), input/output and authority, adapter guarantee, source baseline, test fixture, compatibility/migration policy, and assigned owner. A planning reference is not approval. Do not use real engineering data in public repo. Reproduction tasks A-01–04 are independent and may be assigned concurrently after scope approval; no fixes until evidence and reviewed patch scope. B-01 may proceed independently after relevant principle approval; B-04 and B-02 can run in parallel after B-01. C-01 is read-only access gate. G-01 is a narrow authorized pilot write gate; G-03 is required before any controlled approval. D-01/D-04/F-02/G-02/H-04 depend on unresolved physical policy decisions; no implicit selections. D-02/D-06 cannot advertise global atomicity or authority that host cannot enforce. No schema-wide migration.

Branch strategy: one task or tightly coupled package per reviewed branch, common baseline, designated contract owner, synthetic fixtures and explicit dependency version. Rebase/integrate only after dependency accepted; do not independently redefine field IDs, service contract or lifecycle values. Existing runtime version/build/governance checks apply. PR merge does not imply pilot acceptance.

## Definition of done

Demonstrate intended outcome, exact bytes and no silent loss, cross-tool integration, applicable governance, predictable fault recovery, updated product definition and reproducible evidence. Link actual tests and results to existing SVC-T and ADP IDs; do not duplicate tests as independent canonical definitions. G0–G5 remain owner-review gates. No test was executed in this planning pass.

## Coverage

37 tasks, 8 packages, 17/17 source findings, 25/25 service acceptance candidates, 10/10 services, 12/12 owner groups. References checked against service and decision registers and dependency DAG checked for cycles. Exact requirement/field mappings and governed decisions must be verified per task before execution. No claim of full implementation readiness.

Next: adjudicate owner review and pilot scope; avoid adding further architecture until that gate is met.
