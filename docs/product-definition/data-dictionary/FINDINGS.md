# Initial ownership findings — proposals for review

| ID | Observed overlap or gap | Proposed direction (not binding) |
|---|---|---|
| DD-01 | Note uid, EA source guid, flow guid, run guid, paths and display IDs have different semantics | Preserve model uid as canonical record identity; distinguish external source GUID; resolve paths from identity; GUID storage for operational records |
| DD-02 | ISS d.title/d.desc/d.sev and c.status versus Issue note; flow issue table reads Issue notes, not Issue flows | Bind problem fields to Issue; flow owns investigation and process progress; do not infer issue closure from section completion |
| DD-03 | CHG p.desc/p.mfr/p.mpn/p.mb seeded from part note; NEW similar fields | Distinguish reference, proposed revision values and bound edits; do not overwrite released revision during drafting |
| DD-04 | CHG/REV approvals and ECO YAML discipline-specific approver/date fields | One durable authorization record per decision, with authenticated actor and content version; derived role views |
| DD-05 | TRP Flow and Testbench RunRecord overlap in unit serial/HW/FW, test date/tester, result/deviations/issue/reviewer and tables | Run/report owns measured facts and evidence; workflow references report and handles process, preserve historical snapshot |
| DD-06 | Flow claims currently index selected path, no complete AOE | GUID subject and scope; calculate candidate affected configurations and retain reviewed dispositions |
| DD-07 | avgSalePrice/annualVolume stored on BOM notes with sales owner | Preserve as-built values until observation schema/retention approved; require source period, currency and import provenance for analysis |
| DD-08 | @life maps default/current to Released in flow helper | Revisit lifecycle vocabulary and defaults at F10; do not infer authorization |
| DD-09 | Local draft JSON retained; submitted flow/report snapshots and derived DB columns | Distinguish durable checkpoint, local draft, index, observation, and analysis; no independent editable duplicate |
| DD-10 | Person fields are free text in several flows/DBs | Use stable person references and separate identity, role assignment, authorization and evidence |

Sources: inventory paths and [foundation plan](../FOUNDATION_PLAN.md). These are candidate decisions, not edits to normative governance. Existing rules remain binding. No field IDs renamed or removed.
