import test from "node:test";
import assert from "node:assert/strict";
import {sha256Text} from "../../importer/src/sha256.ts";
import {withExtRef} from "../src/ext_files.ts";
import type {ExtRef} from "../src/ext_files.ts";
import {planRedlineCopy,applyRedlineCopy,redlineSourceChoices,redlineOpenPath} from "../src/redlines.ts";
const uid="20261208120000000aaaaaaaaaaaaa",guid="20261208120100000bbbbbbbbbbbbb",flow={flowId:"RDL-2612-0001",guid,author:"pilot",at:"2026-12-08T12:01:00Z"};
const sourceText="%PDF-1.7\nsynthetic fixture",bytes=new TextEncoder().encode(sourceText);
const source:ExtRef={kind:"drawing",root:"drawings",file:"SYN-001 A.pdf",rev:"A",sha256:sha256Text(sourceText),size:bytes.length,mtime:0,added:flow.at,by:"pilot"};
const notePath="BOM/Parts/Assembly/Synthetic/SYN-001 A.md",base="---\ntype: Object\nsubtype: part\nid: OBJ-00001\nuid: "+uid+"\npartNumber: SYN-001\nrevision: A\nstatus: Production\n---\n# Baseline\n\n## SysML v2\n\n"+String.fromCharCode(96).repeat(3)+"sysml\npart def SYN;\n"+String.fromCharCode(96).repeat(3)+"\n";
const before=withExtRef(base,source);
function fixture(){
 let note=before,copy:Uint8Array|null=null,creates=0,failLink=false,original=bytes;
 const plan=planRedlineCopy(notePath,before,source,flow);
 const host={note:async()=>note,readSource:async()=>original,readCopy:async()=>copy,createCopy:async(_p:string,b:Uint8Array)=>{assert.equal(copy,null);copy=b;creates++;},link:async(p:typeof plan)=>{if(failLink)throw Error("stale note");assert.equal(note,p.before);note=p.after;}};
 return {plan,host,get note(){return note;},get copy(){return copy;},get creates(){return creates;},editCopy:(b:Uint8Array)=>{copy=b;},changeSource:()=>{original=new TextEncoder().encode("%PDF-CHANGED");},failLink:()=>{failLink=true;}};
}
test("exact revision copies original bytes, embeds working copy and retains unchanged baseline",async()=>{
 const f=fixture();const r=await applyRedlineCopy(f.host,f.plan);
 assert.match(r.path,new RegExp("^Redlines/"+uid+"/"+guid+"/[a-f0-9]{64}-REDLINE\\.pdf$"));
 assert.deepEqual(f.copy,bytes);assert.equal(f.creates,1);assert.ok(f.note.includes("![["+r.path+"]]"));assert.ok(f.note.includes(source.sha256));assert.ok(f.note.includes("productionApproved\":false"));
 assert.equal(f.note.slice(f.note.indexOf("## SysML v2")),before.slice(before.indexOf("## SysML v2")));assert.ok(redlineOpenPath(f.note,flow,r.path));
 assert.equal(redlineSourceChoices(f.note).length,1);
 const edited=new TextEncoder().encode("%PDF-1.7\nedited redline");f.editCopy(edited);
 const repeat=planRedlineCopy(notePath,f.note,source,flow);assert.equal(repeat.before,repeat.after);assert.equal((await applyRedlineCopy(f.host,repeat)).reused,true);assert.deepEqual(f.copy,edited);assert.equal(f.creates,1);
});
test("master, wrong revision, redline source, and unsupported formats are refused",()=>{
 assert.throws(()=>planRedlineCopy(notePath,before.replace("revision: A\n",""),source,flow),/explicit baseline/);
 assert.throws(()=>planRedlineCopy(notePath,before.replace("revision: A\n","revision: B\n"),source,flow),/Select exactly/);
 assert.equal(redlineSourceChoices(withExtRef(base,{...source,drawingRole:"redline"})).length,0);
 assert.equal(redlineSourceChoices(withExtRef(base,{...source,file:"SYN-001 A.tif"})).length,0);
});
test("source hash mismatch and preexisting copy refuse before any write",async()=>{
 const a=fixture();a.changeSource();await assert.rejects(applyRedlineCopy(a.host,a.plan),/Original drawing changed/);assert.equal(a.creates,0);assert.equal(a.note,before);
 const b=fixture();b.editCopy(bytes);await assert.rejects(applyRedlineCopy(b.host,b.plan),/already exists/);assert.equal(b.creates,0);
});
test("failed association preserves copied bytes, no automatic replay or deletion",async()=>{
 const f=fixture();f.failLink();await assert.rejects(applyRedlineCopy(f.host,f.plan),/Preserve copied redline/);assert.deepEqual(f.copy,bytes);assert.equal(f.note,before);
 await assert.rejects(applyRedlineCopy(f.host,f.plan),/already exists/);assert.equal(f.creates,1);
});
