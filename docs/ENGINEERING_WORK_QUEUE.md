# Engineering work queue

Select **My work** in Workbench or **Workspace → Engineering work**. The queue reads working-tree flow records and the model index; no separate authoritative task database.

| View | Purpose |
| --- | --- |
| My active | Open flows originated by the registered author |
| My approvals | Pending assignments matching author code or uniquely resolved person name; recorded and proposed distinguished |
| Related | Active flows claiming the selected element or a direct modeled neighbor |
| Overlap / review | Multiple active flows claiming the same element, plus identified identity and section issues |
| Handoff candidates | Complete flows with matching section evidence, no deferred fields or identified row issues, and positive recorded listed approvals (if any) |
| All flows | Search existing engineering records |

Rows show progress, next section, required and deferred fields, author, ECO, assignments and claims. Open the record note in an artifact tab, or the original workflow in Workbench. Local drafts and Git review are directly accessible.

Claims are advisory: selected model element and uniquely resolved included parents in a submitted impact section. Exact part number and revision required; unresolved parents are findings, not guessed. Direct related-work edges use a selected relationship subset. Not full AOE or exclusive ownership.

Pending approval names are not authenticated approval. The change-flow approver list has no individual decision; the overall release decision is not inherited by each person. Handoff candidates are not release clearance. No automatic notification, approval, commit, push, merge, ERP release or manufacturing release. Local snapshots omit unshared work; refresh after approved synchronization.
