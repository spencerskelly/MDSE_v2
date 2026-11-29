# Engineering definition — draft review

Native SysML v2 and current governance remain authoritative. The target dictionary provides accessors, proposals and projections, not a second modeling language. All 123 language catalog entries are retained; references in this slice are illustrative and not a claim of parser conformance. No new YAML storage keys for native semantics. The full scanner/index audit and actual model parser validation remain implementation work.

## Review topics
- ENG-D01: native semantic authority vs governed metadata vs explanatory Markdown.
- ENG-D02: definition identity and qualified symbols; usage/statement identity without mandatory note per usage.
- ENG-D03: preserve native feature typing, specialization, subsetting, redefinition and reference semantics.
- ENG-D04: multiplicity vs physical quantity, no automatic numeric coercion.
- ENG-D05: typed/untyped usage and unresolved endpoints remain visible.
- ENG-D06: native connection, binding, flow, transition and satisfaction/verification semantics remain distinct.
- ENG-D07: transactional graphical edits apply to exact source version; unknown syntax retained.
- ENG-D08: proposal fields do not create native model elements or relationships until validated and committed.
- ENG-D09: requirement review assertions distinct from computed traceability and verification evidence.
- ENG-D10: index projections, source locators and parser warnings are not canonical records or proof of full conformance.
- ENG-D11: existing Note.def and parser a/b fields are contextual containers/projections; exact adapter semantics require audit.
- ENG-D12: model design concept, native states/actions and engineering classification must follow existing decisions, not new generic classes.

## Acceptance candidates
1. Native source unchanged by index rebuild or view generation.
2. Rename/move preserves record identity; resolve native symbols or report unresolved.
3. Multiple usages can share definition without artificial notes.
4. Preserve specialization, subsetting and redefinition separately.
5. Untyped usage remains explicit; no fabricated typing.
6. Connection and binding remain distinct in display and edit.
7. Transition trigger, guard, effect retained without loss.
8. Unknown expression survives read/edit of unrelated field.
9. Proposal cannot alter authoritative model without validated transaction.
10. Requirement review checkbox cannot establish native satisfaction or completed verification.
11. Derived graph retains unresolved endpoint and source representation.
12. Stale native source rejects write; recover without partial edit.

Scope: all inventoried Specify and New Part concept/requirement fields; selected scanner and index accessors. Remaining runtime internals, verification cases, document/firmware release, approval, lifecycle and detailed native grammar coverage require separate work. No executable or governed schema changes.
