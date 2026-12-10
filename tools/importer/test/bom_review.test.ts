import test from "node:test";
import assert from "node:assert/strict";
import { bomReviewItems, addImportReviewFlags, reviewBullet, isReviewKind } from "../src/bom_review.ts";
const item = (id: string, kind: "add" | "change" | "remove", extra = {}) => ({ id, kind, category: "DESCRIPTION", path: "BOM/A.md", pn: "A", summary: "A: description", before: "RES 10K", after: "RES 10K 1%", key: "", edited: false, ...extra });
const scan = (items: any[], holds: any[] = []) => ({ items, holds, unchanged: 0, result: {} as any, generated: new Map([["BOM/B.md", "generated B"]]), current: new Map(), replaced: new Map() }) as any;
test("changes and removals are review items unless denied; additions are not; review holds are included", () => {
  const s = scan([item("u1", "change"), item("u2", "add"), item("u3", "remove", { edited: true }), item("u4", "change", { baseUnknown: true })], [{ code: "CONFLICT", path: "BOM/B.md", pn: "B", message: "layout" }, { code: "OLDER_IN_FILE", path: "BOM/C.md", pn: "C", message: "older" }]);
  const r = bomReviewItems(s, new Set(["u4"]));
  assert.deepEqual(r.map((x) => [x.path, x.field, x.previousSource]), [["BOM/A.md", "DESCRIPTION", "earlier-import"], ["BOM/A.md", "DESCRIPTION", "edited"], ["BOM/B.md", "CONFLICT", "unknown"]]);
  assert.equal(r[2]!.imported, "generated B");
  assert.equal(isReviewKind(item("x", "add") as any), false);
});
test("one flag per note per import; an item already open is not added again, so a re-import changes nothing", () => {
  const note = "---\nuid: 1\n---\n# A\n\n\n\n## Source: EA\n\n- BOM source: x\n";
  const r = bomReviewItems(scan([item("u1", "change")]), new Set());
  const first = addImportReviewFlags([], new Map([["BOM/A.md", note]]), r, "IMP-261209-231500-spencerkelly", "T.xlsx");
  assert.equal(first.writes.length, 1); assert.equal(first.added.length, 1);
  const text = first.writes[0]!.content;
  assert.match(text, /> \[!flagConflict\] Import IMP-261209-231500-spencerkelly: 1 value\(s\) to review/);
  assert.ok(text.includes(reviewBullet(r[0]!))); assert.ok(text.indexOf("flagConflict") < text.indexOf("## Source: EA"));
  const again = addImportReviewFlags([], new Map([["BOM/A.md", text]]), r, "IMP-261210-080000-spencerkelly", "T.xlsx");
  assert.equal(again.writes.length, 0); assert.equal(again.added.length, 0);
  const withWrite = addImportReviewFlags([{ path: "BOM/A.md", content: note + "added\n" }], new Map(), r, "IMP-261209-231500-spencerkelly", "T.xlsx");
  assert.equal(withWrite.writes.length, 1); assert.ok(withWrite.writes[0]!.content.includes("added") && withWrite.writes[0]!.content.includes("flagConflict"));
});
