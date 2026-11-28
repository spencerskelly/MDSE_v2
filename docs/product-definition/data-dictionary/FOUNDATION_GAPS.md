# Foundation record gaps — candidates, not approved schema

| ID | Record family | Work package | Required information to review | Constraint |
|---|---|---|---|---|
| GAP-01 | Permanent record reference | F03 | record GUID/UID; record kind; optional vault ID; resolved path; external source ID | Existing identities retained; collision and rename tests |
| GAP-02 | Person and organization | F08 | person GUID; org unit; position; role; assignment; reporting relation; effective interval; external account | Do not make author code authentication |
| GAP-03 | Controlled configuration | F10 | configuration GUID; part master; exact revision; BOM revision; firmware artifact; options; effectivity; source versions | Current PDM authority retained; unknown applicability explicit |
| GAP-04 | Work scope and AOE | F11 | work GUID; subject; direct scope; candidate affected configuration; propagation path; disposition; alignment; reviewer | Do not promote component issue to product issue |
| GAP-05 | Field binding | F04/F07 | record kind; field ID; source accessor; context; mode; expected version; validation | One authoritative field, explicit proposal/snapshot |
| GAP-06 | Transaction and draft checkpoint | F05/F06 | transaction GUID; actor; expected version; writes; journal; outcome; recovery; shared checkpoint | Local draft versus durable team checkpoint |
| GAP-07 | Approval evidence | F09 | decision GUID; subject; exact content; actor; role; authority evidence; timestamp; source ticket | Jira remains authority until transfer approved |
| GAP-08 | External observation | F12/F14 | observation GUID; manufacturer/MPN; source; timestamp; stock; price breaks; currency; packaging; MOQ; lead time | Retain decision evidence; provider terms and access open |
| GAP-09 | Analysis result | F12/F13 | analysis GUID; method version; input versions; scope; timestamp; result; unknowns; freshness | Rebuildable projection unless retained as evidence |
| GAP-10 | Evidence association | F06/F07 | evidence GUID; artifact content hash; record/step reference; capture metadata; storage location | Same bytes may have multiple associations |
| GAP-11 | Issue / resolution identity | F03/F07 | issue GUID; discovery; subject; disposition; related actions; verification; closure evidence | One issue authority; independent investigation flows |
| GAP-12 | Deviation applicability and disposition | F10/F11 | deviation GUID; drawing revision; item; affected lot/serial/quantity; limits; decision; expiry; incorporation | Do not confuse temporary authorization with permanent change |

Dependencies follow [foundation plan](../FOUNDATION_PLAN.md). These are missing or incomplete contracts, not an assertion that every record needs a new file or table. Reuse existing records where possible. No change in Jira/PDM authority. Lifecycle nomenclature review remains F10.
