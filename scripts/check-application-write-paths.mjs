/* Static anchor check for the migration register. Not a write-policy guard. */
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const root=new URL("../",import.meta.url);
const reg=JSON.parse(readFileSync(new URL("testing/acceptance/application-write-paths.json",root),"utf8"));
assert.equal(reg.schema,1);assert.match(reg.reviewedCommit,/^[a-f0-9]{40}$/);
const ids=new Set(),components=new Set(),domains=new Set();
for(const r of reg.routes){
 assert.match(r.id,/^[A-Z]{2}-[0-9]{2}$/);assert(!ids.has(r.id),"Duplicate route "+r.id);ids.add(r.id);
 assert.match(r.source,/^tools\/(?:core|workbench|testbench|importer)\/src\/[A-Za-z0-9_.-]+$/);
 assert.equal(typeof r.anchor,"string");assert(r.anchor.length>5);
 const text=readFileSync(new URL(r.source,root),"utf8");
 assert(text.includes(r.anchor),"Reviewed write boundary missing or renamed: "+r.id+" "+r.source);
 assert(r.observed&&r.target&&r.disposition);components.add(r.component);domains.add(r.domain);
}
for(const c of ["Core","Importer","Workbench","Testbench","Git"])assert(components.has(c),"Missing component "+c);
for(const d of ["engineering","control","local-draft","generated","scratch","git"])assert(domains.has(d),"Missing domain "+d);
console.log("Verified "+ids.size+" reviewed route anchors; not a production write guard.");
