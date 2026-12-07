import test from "node:test";
import assert from "node:assert/strict";
import * as X from "../src/ext_files.ts";

const NOTE = "---\ntype: Part\nuid: 20260101000000000-abc\npartNumber: \"1000001\"\nrevision: B02\n---\n# 1000001 B02\n\nMy notes about this part.\n\n## Source: EA\n\n- BOM Part Number: 1000001\n\n## SysML v2\n\n```sysml\npart def P_1000001_B;\n```\n";
const ref = (o: Partial<X.ExtRef> = {}): X.ExtRef => ({ kind: "drawing", root: "drawings", file: "Synthetic/1000001 B02.pdf", rev: "B02", sha256: "ab".repeat(32), size: 1234, mtime: 1700000000000, added: "2026-11-29T16:00:00", by: "pat", ...o });

test("a block round-trips, with quoting where a value needs it", () => {
  const r = ref({ file: "A folder/1000001: odd #1.pdf", flow: "CHG-2611-0001" });
  const text = X.renderExtBlock(r);
  assert.match(text, /^```mdse-file\n/);
  const back = X.extRefsOf("x\n\n" + text + "\n");
  assert.equal(back.length, 1);
  assert.deepEqual(back[0]!.ref, r);
  assert.equal(X.parseExtBlock("kind: model\nroot: x\nfile: y"), null, "an unknown kind is not a reference");
});

test("file names match the part number only at a separator", () => {
  for (const n of ["1000001.pdf", "1000001 B02.pdf", "1000001-60 B02.pdf", "sub/1000001_B02.PDF", "1000001(B02).pdf"]) assert.ok(X.nameMatchesPn(n, "1000001"), n);
  for (const n of ["10000010.pdf", "x1000001.pdf", "100000.pdf"]) assert.ok(!X.nameMatchesPn(n, "1000001"), n);
});

test("the revision is read from the end of the name", () => {
  assert.equal(X.revFromName("1000001 B02.pdf", "1000001"), "B02");
  assert.equal(X.revFromName("1000001-60 B02.pdf", "1000001"), "B02");
  assert.equal(X.revFromName("1000001 rev C.pdf", "1000001"), "C");
  assert.equal(X.revFromName("1000001.pdf", "1000001"), "");
  assert.equal(X.revFromName("1000001-60.pdf", "1000001"), "", "a document suffix is not a revision");
});

test("search puts part-number matches and the wanted revision first, and text narrows it", () => {
  const e = (file: string): X.ExtEntry => ({ root: "drawings", file, size: 1, mtime: 1 });
  const all = [e("A/1000001 A01.pdf"), e("A/1000001 B02.pdf"), e("B/10000010 B02.pdf"), e("C/notes 1000001.pdf"), e("A/1000001 B02.dwg")];
  const r = X.findExtFiles(all, { kind: "drawing", pn: "1000001", rev: "B02" });
  assert.deepEqual(r.hits.map((h) => h.file), ["A/1000001 B02.pdf", "A/1000001 A01.pdf"]);
  assert.equal(r.hits[0]!.revMatch, true);
  const t = X.findExtFiles(all, { kind: "drawing", pn: "1000001", text: "notes" });
  assert.deepEqual(t.hits.map((h) => h.file), ["C/notes 1000001.pdf"], "the search text finds names that do not start with the part number");
});

test("adding writes a section at the end of the user zone, above Source: EA, and leaves the rest byte for byte", () => {
  const out = X.withExtRef(NOTE, ref());
  const i = out.indexOf("## Drawing"), s = out.indexOf("## Source: EA");
  assert.ok(i > out.indexOf("My notes about this part.") && i < s);
  assert.equal(out.slice(s), NOTE.slice(NOTE.indexOf("## Source: EA")), "Source and SysML untouched");
  assert.equal(X.extRefsOf(out).length, 1);
  assert.match(out, /The file stays in its folder/);
});

test("drawings accumulate; the same document identity updates itself", () => {
  let t = X.withExtRef(NOTE, ref());
  t = X.withExtRef(t, ref({ file: "Synthetic/1000001 B03.pdf", rev: "B03" }));
  assert.deepEqual(X.extRefsOf(t).map((x) => x.ref.file), ["Synthetic/1000001 B02.pdf", "Synthetic/1000001 B03.pdf"]);
  assert.equal(t.match(/^## Drawing$/gm)!.length, 1);
  t = X.withExtRef(t, ref({ kind: "datasheet", root: "datasheets", file: "Acme/Acme_X1.pdf", rev: "" }));
  t = X.withExtRef(t, ref({ kind: "datasheet", root: "datasheets", file: "Acme/Acme_X2.pdf", rev: "" }));
  t = X.withExtRef(t, ref({ kind: "datasheet", root: "datasheets", file: "Acme/Acme_X1.pdf", rev: "", sha256: "cd".repeat(32) }));
  const ds = X.extRefsOf(t).filter((x) => x.ref.kind === "datasheet");
  assert.deepEqual(ds.map((x) => x.ref.file), ["Acme/Acme_X2.pdf", "Acme/Acme_X1.pdf"]);
  assert.equal(ds[1]!.ref.sha256, "cd".repeat(32));
  assert.ok(t.indexOf("## Datasheets") < t.indexOf("## Source: EA"));
  assert.equal(t.slice(t.indexOf("## Source: EA")), NOTE.slice(NOTE.indexOf("## Source: EA")));
});

test("removing the last reference removes its section and gives the note back", () => {
  const t = X.withExtRef(NOTE, ref());
  assert.equal(X.withoutExtRef(t, ref()), NOTE);
  const crlf = NOTE.replace(/\n/g, "\r\n");
  assert.equal(X.withoutExtRef(X.withExtRef(crlf, ref()), ref()), crlf, "CRLF notes keep CRLF");
});

test("a note without Source or SysML gets the section at its end; a fence is not a heading", () => {
  const plain = "# Notes\n\n```\n## Source: EA\n```\n";
  const out = X.withExtRef(plain, ref());
  assert.ok(out.indexOf("## Drawing") > out.lastIndexOf("```\n## Source"), "the heading inside a fence is not the zone end");
});

test("plans write only the selected note, and the target comes from the frontmatter", () => {
  const f = new Map([["BOM/Parts/1000001 B02.md", NOTE]]);
  const p = X.planAddExtRef(f, "BOM/Parts/1000001 B02.md", ref());
  assert.deepEqual(p.problems, []); assert.equal(p.writes.length, 1); assert.equal(p.writes[0]!.before, NOTE);
  assert.deepEqual(X.planAddExtRef(f, "missing.md", ref()).problems, ["missing.md is not in the vault."]);
  assert.deepEqual(X.extTargetOf("BOM/Parts/1000001 B02.md", NOTE), { pn: "1000001", rev: "B02", manufacturerPn: [] });
  assert.deepEqual(X.extTargetOf("BOM/Parts/2000002 C.md", "# no frontmatter"), { pn: "2000002", rev: "C", manufacturerPn: [] });
});

test("the viewer's check: size and time first, the hash decides", () => {
  const r = ref();
  assert.equal(X.extCheck(r, null), "missing");
  assert.equal(X.extCheck(r, { size: 1234, mtime: 1700000000500 }), "ok");
  assert.equal(X.extCheck(r, { size: 99, mtime: 1 }), "unchecked");
  assert.equal(X.extCheck(r, { size: 99, mtime: 1 }, "AB".repeat(32)), "ok");
  assert.equal(X.extCheck(r, { size: 99, mtime: 1 }, "00".repeat(32)), "changed");
});

test("revision links are exact while masters show all applicable revisions, including MPNs", () => {
  const master = X.extTargetOf("Parts/8302764.md", "---\npartNumber: 8302764\nmanufacturerPartNumber: ABC123\n---\n");
  const revision = X.extTargetOf("Parts/8302764 E.md", "---\npartNumber: 8302764\nrevision: E\nmanufacturerPartNumber: ABC123\n---\n");
  for (const n of ["8302764E.pdf", "8302764 E.pdf", "8302764 D.pdf", "8302764-01.pdf", "ABC123.pdf"]) {
    assert.equal(X.matchDocumentToPart(n, master).matched, true, n);
  }
  for (const n of ["8302764E.pdf", "8302764 E.pdf", "ABC123 E.pdf"]) assert.equal(X.matchDocumentToPart(n, revision).matched, true, n);
  for (const n of ["8302764 D.pdf", "8302764-01.pdf", "ABC123.pdf", "83027640.pdf"]) assert.equal(X.matchDocumentToPart(n, revision).matched, false, n);
  assert.equal(X.matchDocumentToPart("83027640.pdf", master).matched, false);
});

test("batch links preserve separate drawings and are idempotent", () => {
  const files = new Map([["Parts/1000001 B02.md", NOTE]]);
  const refs = [ref(), ref({ file: "Synthetic/1000001 B02-sheet2.pdf" })];
  const first = X.planAddExtRefs(files, [{ path: "Parts/1000001 B02.md", refs }]);
  assert.equal(first.writes.length, 1);
  assert.equal(X.extRefsOf(first.writes[0]!.after).length, 2);
  files.set("Parts/1000001 B02.md", first.writes[0]!.after);
  assert.equal(X.planAddExtRefs(files, [{ path: "Parts/1000001 B02.md", refs }]).writes.length, 0);
});

test("D-0183: CL1 drawing matching, appended names and numbered manufacturer part numbers",()=>{
 const target=X.extTargetOf("Parts/1000001 B.md",NOTE.replace("revision: B02","revision: B").replace("revision: B","mfgPn1: ACME1\nrevision: B"));
 assert.deepEqual(target.manufacturerPn,["ACME1"]);
 for(const file of ["1000001 B02.pdf","1000001B03.pdf","1000001(B01).pdf","ACME1 B02.pdf"]) assert.ok(X.matchDocumentToPart(file,target).matched,file);
 for(const file of ["1000001 C01.pdf","1000001.pdf","10000010 B02.pdf"]) assert.ok(!X.matchDocumentToPart(file,target).matched,file);
});
test("D-0183: explicit current and redline baseline preserve history and reject overwritten drawings",()=>{
 const path="Parts/1000001 B02.md", a=ref(), b=ref({file:"Synthetic/1000001 B02-sheet2.pdf"});
 let t=X.withExtRef(X.withExtRef(NOTE,a),b), f=new Map([[path,t]]);
 let plan=X.planCurrentDrawing(f,path,a); assert.deepEqual(plan.problems,[]); f.set(path,plan.writes[0]!.after);
 plan=X.planCurrentDrawing(f,path,b); f.set(path,plan.writes[0]!.after);
 assert.deepEqual(X.extRefsOf(f.get(path)!).map(x=>x.ref.drawingRole),["historical","current"]);
 assert.ok(X.planAddExtRef(f,path,ref({sha256:"cd".repeat(32)})).problems.length);
 const red=ref({file:"1000001 B02 redline.pdf",drawingRole:"redline",baseline:"B02"});
 assert.ok(X.planAddExtRef(f,path,{...red,baseline:"C"}).problems.length);
 const accepted=X.planAddExtRef(f,path,red); assert.deepEqual(accepted.problems,[]); f.set(path,accepted.writes[0]!.after);
 assert.ok(X.planCurrentDrawing(f,path,red).problems.length);
 assert.ok(X.isRedlineName(red.file));
});
