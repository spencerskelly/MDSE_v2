/* D-0199 for BOM updates: a value that differs from the vault's is never written at import.
 * It becomes a review item: recorded in the import record (IMP-141) and listed on the note in
 * one flagConflict callout per import (IMP-083). An item already open on the note is not added
 * again, so an identical re-import changes nothing (IMP-076). */
import type { UpdateScan, UpdateItem } from "./bom_update.ts";
import type { OutFile } from "./merge.ts";
export interface BomReviewItem {
  path: string; field: string; previous: string | null; imported: string | null;
  previousSource: "earlier-import" | "edited" | "unknown" | null; detail: string;
}
/** Hold codes that are differences to review (the others are recorded as not written). */
export const REVIEW_HOLDS = new Set(["CONFLICT", "SPEC_REVIEW", "CLASSIFICATION_REVIEW", "NO_BASELINE"]);
const brField = (i: UpdateItem): string => i.category + (i.key ? " " + i.key : "");
/** True when an item would replace or remove existing content: it is reviewed, never applied at import. */
export const isReviewKind = (i: UpdateItem): boolean => i.kind !== "add";
/** Where the existing value came from (D-0199). With import records (item 10): "earlier-import" only when it equals
 * the value the last record gave that field, otherwise "edited". Without a record for the field: the note's import stamp. */
export function bomPreviousSource(i: UpdateItem, history?: ReadonlyMap<string, string | null>): BomReviewItem["previousSource"] {
  const key = i.path + "\u0000" + brField(i);
  if (history && history.has(key)) return (history.get(key) ?? null) === (i.before || null) ? "earlier-import" : "edited";
  return i.baseUnknown ? "unknown" : i.edited ? "edited" : "earlier-import";
}
export function bomReviewItems(scan: UpdateScan, denied: ReadonlySet<string>, history?: ReadonlyMap<string, string | null>): BomReviewItem[] {
  const out: BomReviewItem[] = [];
  for (const i of scan.items) if (isReviewKind(i) && !denied.has(i.id))
    out.push({ path: i.path, field: brField(i), previous: i.before || null, imported: i.after || null, previousSource: bomPreviousSource(i, history), detail: i.summary });
  for (const h of scan.holds) if (REVIEW_HOLDS.has(h.code))
    out.push({ path: h.path, field: h.code, previous: null, imported: h.code === "CONFLICT" ? scan.generated.get(h.path) ?? null : null, previousSource: "unknown", detail: h.message });
  return out;
}
const brShort = (v: string | null): string => { const t = (v ?? "").replace(/\s+/g, " ").trim(); return t.length > 80 ? t.slice(0, 77) + "..." : t; };
const brTick = (v: string | null): string => "`" + brShort(v).replace(/`/g, "'") + "`";
/** One bullet per item; the same text identifies an item already open on a note. */
export const reviewBullet = (r: BomReviewItem): string => `> - ${r.field}: ${brTick(r.previous)} → ${brTick(r.imported)}`;
/** Adds one flagConflict callout per note for the items not already listed on it. Returns the writes and the items actually added. */
export function addImportReviewFlags(writes: OutFile[], current: ReadonlyMap<string, string>, review: readonly BomReviewItem[], importId: string, sourceName: string): { writes: OutFile[]; added: BomReviewItem[] } {
  const byPath = new Map<string, BomReviewItem[]>();
  for (const r of review) (byPath.get(r.path) ?? byPath.set(r.path, []).get(r.path)!).push(r);
  const out = writes.map((w) => ({ ...w })), at = new Map(out.map((w, i) => [w.path, i])), added: BomReviewItem[] = [];
  for (const [path, items] of byPath) {
    const i = at.get(path), base = i !== undefined ? out[i]!.content : current.get(path);
    if (base === undefined) continue;
    const fresh = items.filter((r) => !base.includes(reviewBullet(r)));
    if (!fresh.length) continue;
    const callout = [`> [!flagConflict] Import ${importId}: ${fresh.length} value(s) to review`, `> Source: \`${sourceName.replace(/`/g, "'")}\`. Not changed by the import; resolve in the Workbench review.`, ...fresh.map(reviewBullet)].join("\n");
    const cut = base.indexOf("\n\n\n\n## Source: EA");
    const next = cut >= 0 ? base.slice(0, cut).replace(/\n+$/, "") + "\n\n" + callout + base.slice(cut) : base.replace(/\n+$/, "") + "\n\n" + callout + "\n";
    if (i !== undefined) out[i] = { ...out[i]!, content: next }; else { at.set(path, out.length); out.push({ path, content: next }); }
    added.push(...fresh);
  }
  return { writes: out, added };
}
