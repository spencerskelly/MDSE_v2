# People and organization — review draft

Existing evidence: governance/schemas/authors.yaml documents person notes in 99_System/04_People, author codes, time zones, previous codes and EA names. tools/importer/src/identity.ts derives author codes, resolves unambiguous source logins and records mapping/fallback/derived attribution. tools/workbench/src/flows.ts authorName reads name and authorCode. These are attribution mechanisms, not authentication. Exact person-note writer/schema and account integration have not been fully audited; this slice proposes target definitions rather than asserting implemented fields. No actual personnel data added.

## Record model

Person and organizational unit, position, position assignment, reporting relationship, role, role assignment, external account, authority grant and authorship attribution inherit common permanent record identity where applicable. Position and role are not interchangeable. Historical assignments remain effective-dated. Organizational chart derives from unit hierarchy and active position/reporting assignments at a selected date; vacant positions remain visible. Functional reporting may be separate from primary hierarchy. No manager or position automatically grants approval authority.

## Review register
- ORG-D01: person GUID/UID reuse versus separate registration; never change existing model UIDs.
- ORG-D02: exact existing person-note property names and source mappings require writer audit.
- ORG-D03: identity provider, verified account association and account eligibility policy.
- ORG-D04: organization source authority, access and confidentiality; no personal HR records or credentials in general vault.
- ORG-D05: primary versus functional reporting; multiple positions and vacant positions.
- ORG-D06: assignment interval boundary and overlapping assignment policy.
- ORG-D07: managed roles and review disciplines; responsibility distinct from authority.
- ORG-D08: authority grant scope, revocation and authenticated decision evidence; Jira remains ECO approval authority.
- ORG-D09: historical names/codes, AI attribution, fallback and ambiguous login mappings.
- ORG-D10: business-line classification versus organization unit; avoid assumed equivalence.

## Acceptance candidates
1. Person rename preserves all historical record references and UID attribution.
2. Ambiguous author code or login cannot establish authenticated identity.
3. Same person can hold multiple roles or positions without duplicating person record.
4. Chart displays vacant positions and historical assignments at selected date.
5. Reject primary reporting cycles; distinguish functional reporting.
6. Expired role/authority does not confer current permission; historical approval evidence remains.
7. No authority inferred from position title or manager relation.
8. Information Explorer exposes only authorized organization data and remains read/export only.
9. AI/fallback attribution preserved without fictitious person.
10. No secrets stored in vault; external source identifiers retained exactly.

No runtime, schema, governance or authority change. Lifecycle F10 remains deferred.
