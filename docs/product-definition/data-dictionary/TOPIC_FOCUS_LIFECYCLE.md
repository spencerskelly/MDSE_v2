# Topic, focus and information lifecycle — review proposal

Owner direction: consider information as topics and focus points, with data lifecycle for modifications. Consider industry standards as a basis for semantics, and intuitive terminology familiar from games, such as AOE. Consider a consistent draft-to-decommissioned value strategy. This document proposes terminology; it is not an approved governance rule.

## Interaction vocabulary

Topic: subject of investigation or work, e.g. supply risk. Focus: selected primary record(s) or configuration in a contextual workspace. Context: relevant connected records and applicable source baseline. Scope: explicit limits of a query, work effort or decision. Area of Effect (AOE): candidate or evaluated downstream/upstream effects, with typed relationship paths and exact configuration context. Objective: intended outcome. Action: discrete work item. Quest or mission may be considered as optional UI aliases for objective-driven work, not canonical engineering record names. Loadout may be considered as an optional UI alias for a configuration view, never a replacement for a controlled configuration identifier. Map: navigable relationship view. Checkpoint: recoverable saved working version, not an approval or release. These are candidate UI vocabulary; avoid implying a game mechanic where safety, authorization or regulatory meaning is involved.

## Lifecycle strategy

Consider a shared family of human-readable lifecycle labels and scoped machine-readable lower_snake_case codes: draft, in_review, approved, released, active, deprecated, retired, decommissioned. These are a vocabulary pool, NOT a universal mandatory state machine or an ordered numeric scale. Select only applicable values for each record type. Unknown/not recorded is separate; do not default existing data to released. Rejected, withdrawn and superseded may be separate dispositions or transitions, depending on record type. Decommissioned means removal from operational service under applicable authority; it is inappropriate for many documents and model records. Retired means no longer intended for current use, while historical applicability remains queryable. Deprecated indicates discouraged future use, not prohibition of existing use. Approved is a decision, not release. Active is applicability/operational use, not evidence of authorization. A released revision can remain applicable alongside other released revisions. New draft modifications do not overwrite a released baseline.

Candidate dimensions: information maturity (draft/in_review/approved, as applicable); revision authorization (unreleased/released/withdrawn, review); applicability (explicit configuration/effectivity, current or historical); operational lifecycle (active/deprecated/retired/decommissioned as applicable); work progress (not started/in progress/complete); decision outcomes; evidence quality/freshness. Separate information lifecycle from physical asset lifecycle, manufacturer lifecycle, approval, execution and issue disposition. Preserve existing codes and raw source values pending review. Never use a single generic status for all dimensions.

## Standards alignment research (not a compliance claim)

Evaluate ISO 10007 configuration management, ISO/IEC/IEEE 15288 system life cycle processes, ISO/IEC/IEEE 12207 software life cycle processes, ISO 9001 documented information and change control, and native OMG SysML v2 / KerML semantics. These are candidate references for a later verified crosswalk, not claims that they prescribe the proposed labels. No standards text or edition-specific compliance assertions included. Prefer official terminology for controlled semantics and intuitive UI aliases for navigation. Validate terms and applicability against actual standards before adoption.

## Review

- NOM-D01 topic/focus/context/scope as shared navigation contract; focus may be multiple records.
- NOM-D02 optional intuitive aliases must resolve to canonical record/field identifiers; no duplicate data.
- NOM-D03 distinguish AOE candidate, confirmed impact, alignment and exclusion.
- NOM-D04 shared lifecycle vocabulary pool versus scoped state sets and transition policies.
- NOM-D05 modification lifecycle: draft working version, reviewed proposal, authorized release; baseline immutability and historical references.
- NOM-D06 distinguish retired/decommissioned, obsolete manufacturer status and supersession.
- NOM-D07 standards crosswalk and actual edition/applicability verification before governance changes.
- NOM-D08 lifecycle events, actor, authority, reason, source version and effective date/time; no inferred defaults.
