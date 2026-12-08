import test from "node:test";
import assert from "node:assert/strict";
import {prepareManagedDocument,applyManagedDocument,managedDocumentHash,inspectDocumentOperations} from "../src/managed_documents.ts";
import {extRefsOf} from "../src/ext_files.ts";
import {retainedBinaryCreate} from "../../core/src/binary_evidence.ts";
import type {ManagedDocumentHost,ManagedDocumentSource,ManagedDocumentPlan} from "../src/managed_documents.ts";
const path="Parts/8302764 E.md",base="---\ntype: Object\nid: OBJ-00001\nuid: 20261206120000000abcdefghijklm\nstatus: Draft\ntags: []\npartNumber: 8302764\nrevision: E\n---\n# Controller\n";
const source:ManagedDocumentSource={name:"8302764 E02.pdf",kind:"drawing",bytes:new TextEncoder().encode("%PDF-1.7\nsynthetic")};
const policy={roots:["Parts","Documents"],extensions:[".md",".pdf"]},at="2026-12-06T00:00:00Z",actor="engineer-a";
function fixture(){
 const notes=new Map([[path,base]]),files=new Map<string,Uint8Array>(),intents=new Map<string,ManagedDocumentPlan>(),outcomes=new Map<string,{state:string;detail:string}>();
 let fail=false,creates=0;
 const host:ManagedDocumentHost={note:async p=>notes.get(p)??null,bucket:async h=>[...files.keys()].filter(p=>p.startsWith("Documents/Managed/"+h+"/")),read:async p=>files.get(p)??null,create:async(p,b)=>{if(files.has(p))throw Error("exists");assert.ok(intents.size);files.set(p,new Uint8Array(b));creates++;},intent:async(id,p)=>{if(intents.has(id))throw Error("exists");intents.set(id,p);},outcome:async(id,r)=>{outcomes.set(id,r);},link:async p=>{if(fail)throw Error("link failure");assert.equal(notes.get(p.notePath),p.before);notes.set(p.notePath,p.after);}};
 return {host,notes,files,intents,outcomes,fail:()=>{fail=true;},creates:()=>creates};
}
test("managed drawing verifies CL1/CL2 association, content identity and source preservation",async()=>{
 const f=fixture(),p=await prepareManagedDocument(f.host,path,source,policy,actor,at);
 assert.equal(p.action,"create");assert.equal(p.ref.rev,"E02");assert.equal(f.files.size,0);
 await applyManagedDocument(f.host,p,source,policy,"document-000001");
 assert.equal(f.creates(),1);assert.equal(extRefsOf(f.notes.get(path)!)[0]!.ref.sha256,p.sha256);assert.equal(f.outcomes.get("document-000001")?.state,"verified");
 const again=await prepareManagedDocument(f.host,path,source,policy,actor,at);
 assert.equal(again.action,"reuse");assert.equal(again.before,again.after);
 await applyManagedDocument(f.host,again,source,policy,"document-000002");assert.equal(f.creates(),1);
});
test("different filename for identical content and corrupt existing file require review",async()=>{
 const f=fixture(),p=await prepareManagedDocument(f.host,path,source,policy,actor,at);
 f.files.set(p.ref.file,new Uint8Array(source.bytes));
 await assert.rejects(prepareManagedDocument(f.host,path,{...source,name:"8302764 E.pdf"},policy,actor,at),/Duplicate content/);
 f.files.set(p.ref.file,new TextEncoder().encode("%PDF-1.7\nchanged"));
 await assert.rejects(prepareManagedDocument(f.host,path,source,policy,actor,at),/differs/);
});
test("revision mismatch, redline, unsupported signatures and unsafe names are blocked",async()=>{
 const f=fixture();for(const name of ["8302764 D.pdf","8302764 E redline.pdf","../8302764 E.pdf"])await assert.rejects(prepareManagedDocument(f.host,path,{...source,name},policy,actor,at));
 await assert.rejects(prepareManagedDocument(f.host,path,{...source,bytes:new TextEncoder().encode("not pdf")},policy,actor,at),/signature/);
});
test("stale proposal and failed association preserve existing document and review evidence",async()=>{
 const f=fixture(),p=await prepareManagedDocument(f.host,path,source,policy,actor,at);
 f.notes.set(path,base+"edited");await assert.rejects(applyManagedDocument(f.host,p,source,policy,"document-000001"),/stale/);assert.equal(f.files.size,0);
 f.notes.set(path,base);f.fail();await assert.rejects(applyManagedDocument(f.host,p,source,policy,"document-000002"),/requires review/);
 assert.equal(await managedDocumentHash(f.files.get(p.ref.file)!),p.sha256);assert.equal(f.notes.get(path),base);assert.equal(f.outcomes.get("document-000002")?.state,"review");
});

test("operation recovery inspection distinguishes verified binary from unlinked note",async()=>{
 const f=fixture(),plan=await prepareManagedDocument(f.host,path,source,policy,actor,at);
 f.fail();await assert.rejects(applyManagedDocument(f.host,plan,source,policy,"document-000003"));
 const rows=await inspectDocumentOperations({list:async()=>["document-000003.intent.json","document-000003.outcome.json"],record:async n=>n.endsWith(".intent.json")?plan:f.outcomes.get("document-000003")??null,note:f.host.note,read:f.host.read});
 assert.equal(rows[0]?.state,"review");assert.equal(rows[0]?.fileState,"matches");assert.equal(rows[0]?.noteState,"before");
 assert.equal(f.files.size,1);
});

test("managed drawing creation can use retained shared binary transaction before association",async()=>{
 const f=fixture(),records=new Map<string,unknown>(),archives=new Map<string,Uint8Array>(),order:string[]=[];
 const create=f.host.create,link=f.host.link;
 f.host.create=async(p,b)=>{
  await retainedBinaryCreate({
   read:async p=>archives.get(p)??await f.host.read(p),
   retain:async(p,b)=>{archives.set(p,b);order.push("archive");},
   record:async(p,r)=>{records.set(p,r);order.push(p.endsWith("prepared.json")?"prepare":"receipt");},
   create:async(p,b)=>{order.push("create");await create(p,b);}
  },{id:"TX-123-0123456789abcdef",actor,context:"Managed drawing",capability:"synthetic",at},p,b);
 };
 f.host.link=async p=>{order.push("link");await link(p);};
 const p=await prepareManagedDocument(f.host,path,source,policy,actor,at);
 await applyManagedDocument(f.host,p,source,policy,"document-000004");
 assert.deepEqual(order,["archive","prepare","create","receipt","link"]);
 assert.equal(archives.size,1);assert.equal(records.size,2);
 assert.equal(f.outcomes.get("document-000004")?.state,"verified");
 const again=await prepareManagedDocument(f.host,path,source,policy,actor,at);
 await applyManagedDocument(f.host,again,source,policy,"document-000005");
 assert.equal(archives.size,1);assert.equal(f.creates(),1);
});
test("binary divergence during note association is held instead of reporting verified",async()=>{
 const f=fixture(),link=f.host.link;
 f.host.link=async p=>{await link(p);f.files.set(p.ref.file,new TextEncoder().encode("external edit"));};
 const plan=await prepareManagedDocument(f.host,path,source,policy,actor,at);
 await assert.rejects(applyManagedDocument(f.host,plan,source,policy,"document-000006"),/requires review/);
 assert.equal(f.outcomes.get("document-000006")?.state,"review");
 assert.equal(new TextDecoder().decode(f.files.get(plan.ref.file)),"external edit");
});
test("copying the reviewed source isolates application from later input mutation",async()=>{
 const f=fixture(),local={...source,bytes:new Uint8Array(source.bytes)},original=new Uint8Array(local.bytes),intent=f.host.intent;
 f.host.intent=async(id,p)=>{await intent(id,p);local.bytes.fill(0);};
 const plan=await prepareManagedDocument(f.host,path,local,policy,actor,at);
 await applyManagedDocument(f.host,plan,local,policy,"document-000007");
 assert.deepEqual(f.files.get(plan.ref.file),original);
 assert.equal(f.outcomes.get("document-000007")?.state,"verified");
});
