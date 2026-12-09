# BOM classification review — pilot correction

The historical compatibility rule derives level from BOM position: final becomes Product. An independently imported assembly can become Product without evidence of a sold system or kit. The owner direction is Product = sold systems and kits; Assembly = subsystem/module/assembly with a BOM; Part = individual component or piece. Keep source position (bomRole) independent of classification. A sold spare is not automatically a product. No sales data or no children in a partial import is not proof of absence. Explicit authoritative classification should outrank inference; unknown or conflicting evidence is a review finding. Document lines do not establish physical assembly structure.

## Read-only review utility

From the development checkout with Node 22+, run:

    node scripts/review-bom-classification.mjs "<private vault root>" > "<private report outside vault>.json"

Run against a stable private snapshot. The utility examines only BOM/Parts, excludes import replacement archives, groups by exact PN, distinguishes master and CL1 notes, checks duplicate UID/master/CL1, recognizes generated owned usage syntax, and compares current folder and objectType against a conservative candidate. Product requires a recorded product sales role and recognized family in this initial review; Assembly requires recognized structure in at least one group member without that sales evidence; Part requires recorded leaf role without contrary type or recognized structure. Otherwise Review. Recorded sales roles may themselves be incorrect and need source verification. This is a narrow structural audit, not a full SysML parser, source workbook reconciliation or classification authority. No automatic note moves, UID or revision changes, or writes to the vault. Output contains private PNs and paths; never commit it to the public tool repository.

## Next correction

Separate physical role from commercial classification in the importer. Use approved source classification first, then qualified commercial and structural evidence. Define explicit product/assembly/part input column and source precedence; do not infer product solely from top-level position. Keep existing reviewed values and paths intact until an explicit governed review. Test top-level subsystems, sold systems and kits, sold spares, products with no ledger supplied, different revisions, partial source, and existing notes. Update the compatibility rules MOD-178/BOM-041/042/063/074 and the build/version together when the new mapping is approved. The audit does not change those rules or the 0.20.65 evaluation package. Existing folder corrections require a separately reviewed move plan and link/UID checks.

Automated fixture tests: node --test scripts/review-bom-classification.test.mjs. Current standalone evaluation passed four real-file cases on all three OSes (run 48227104691); desktop UI testing remains pending. No production authorization.


## 0.20.67 candidate implementation

D-0192 now separates source structural role and inferred placement. Physical rows from parsed source across revisions, excluding document lines and undetermined identities, support Assembly. Existing positive sales plus family and top-level evidence, with physical structure or KIT-leading description, support Product. No qualifying evidence means provisional assembly/part placement, not an authoritative classification. Root warnings are aggregated; existing conflicting metadata/folders are held for review; no paths move. Existing 0.20.65 package remains the approved evaluation pin until the corrective package passes. Explicit source object-type column and classification migration remain pending. Sales joins and family inference still need private source validation. No native provider integration.
