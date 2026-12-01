# MDSE Number Register and ECO / Part Identity Control

Status: **candidate implementation, policy not approved** — November 30, 2026. The synchronized 0.20.0 candidate build passed its Workbench tests, TypeScript checks, and generated-artifact checks at build commit `be14bc8`; full repository CI and Obsidian staging remain separate acceptance gates.

## Explicitly undecided

The company part-number range **has not been selected**. The earlier eight-digit `42000000` prototype remains in the default draft policy as a historical candidate only. `50000` and `500000` from Engineering_Data BOM analysis are alternatives, **not configuration decisions**. No numbering strategy is declared approved until ERP item-master, SOLIDWORKS PDM/Manage, retired items, reserved numbers, and active engineering vaults are checked.

No automatic assignment of a controlled part number is allowed while policy status is **draft**. Engineers can still create an unnumbered part with `numberingStatus: Review`. Do **not** represent the model UID/ID as a business PN.

## One contextual Workbench

Under **Structure → Numbers** (also command palette: **Review part-number policy and ECO/part register**), engineers see:

- Draft/approved policy state and candidate lower and upper bounds.
- Candidate next sequential internal part number and next ECO date code.
- Counts of **issued**, **reserved** and **voided** allocations, with recent provenance.
- Read-only reconciliation results for older unregistered master notes, duplicate master identifiers and issued numbers whose expected note is missing.
- Preview/Apply/Undo for changing **draft** candidate bounds. The dialog intentionally never approves a number range.

Draft policy is stored at `_ops/Numbering/Policy.md` with an `MDSE_NUMBER_DATA`-delimited JSON record. Without that note, the earlier prototype range is used for display but is still **draft**.

## Number creation

- **New part master:** When the policy is explicitly approved in the governed policy record, assign the next number above the highest existing/issued/reserved/voided number within the configured range. No filling holes, no reuse. Range width and end are configurable (4–8 digits). One authoritative master may have many revision notes; revisions are not new assignments.
- **New unnumbered part:** Create a real SysML v2 `Object/part` with `numberingStatus: Review`, without a `partNumber`. It may be linked to requirements, interfaces, usages and ECOs pending business identity.
- **Number assignment to existing part:** A previously unnumbered master may acquire its first PN through **Edit → Part and links → Preview assignment of next PN** after range approval; the same register records its first issuance. Its original SysML and UID remain unchanged. Changing or removing an existing controlled identity through a generic edit is blocked and requires a reviewed replacement or correction workflow.
- **ECO:** Continue `ECO-YYMMDD` from the **local date it is opened**; a second ECO on the same day receives `-02`, then `-03`, etc. The ECO creation form and the New menu use the same occupied-number registry. An ECO remains a separate controlled business record with its own model `id` and `uid`.

## YAML governance

`numberingStatus`, `partLifecycle`, `ecoNumber` and `openedOn` are registered in `governance/schemas/properties.json` v1.8. `partNumber` remains a string and is marked `bom+person` ownership to allow controlled first assignment without changing imported data.

## Issuance journal

`_ops/Numbering/Number Register.md` holds records:

| Field | Purpose |
|---|---|
| `kind` | `part` or `eco` |
| `number` | Exact issued controlled identifier (string) |
| `path` | Original note path at issuance |
| `at` | ISO-8601 issuance timestamp |
| `by` | Author-code provenance |
| `status` | `issued`, `reserved`, `voided` |
| `reason` | Optional void / exception rationale |

The journal is created as part of the same compare-before-write plan that creates or first numbers a part/ECO note. Undo **voids** the new number while undoing the note change. An issued or voided number never returns to the pool. A subsequent creation takes the next free **higher** candidate. The journal is not silently reconstructed or overwritten when legacy notes lack entries; reconciliation marks these `unregistered` for review.

All writes are previewed, and the vault's file text is compared before modification. Do not directly manipulate the ledger to free an identifier. Unexpected edits or missing records must be reviewed.

## Outstanding limits before production

1. **No enterprise allocator yet.** Two engineers with independently cloned vaults can still issue the same next number before synchronization. Git conflicts and duplicate reconciliation must block release; a centrally serialized service or approved Git-controlled reservation workflow is required for multi-user production use.
2. **No final PN range.** Approved status must be governed after enterprise source checks; Workbench draft UI does not offer an approval shortcut.
3. Existing ECO/part notes without journal entries are **not automatically backfilled**; these are read-only review findings.
4. Existing **part-number correction** workflows, rename/relocation updates, explicit reservations, cancellations and ERP/PDM assignment reconciliation need additional formal lifecycle controls. An existing unnumbered note retains its original file path when first numbered; path migration requires explicit review.
5. The database is vault-local. Cross-vault collisions need aggregation before release.

## Candidate acceptance checks

- Draft blocks numbered part creation yet permits a Review/unassigned part.
- Configurable range emits the first number and then strictly increasing numbers; no collisions with imported, assigned, reserved or voided identifiers.
- New ECO on the date gets `ECO-YYMMDD`; second and third are suffixes; voided first is never reused.
- New part/ECO creates its note and ledger entry together; undo restores the note change but tombstones the ledger entry.
- Adding a PN later to an unnumbered part writes its first issuance; attempting to renumber an existing numbered note is refused.
- Missing-note, duplicate master and previously unregistered legacy records are visible in reconciliation.
- Workbench remains in the same panel; no new tool view tab for number management.
