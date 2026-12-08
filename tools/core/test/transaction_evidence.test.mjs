import test from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";
import {tmpdir} from "node:os";
import {transactionEvidenceStore,assertApplicationWriteReady} from "../src/transaction_evidence.ts";
const id="TX-123-0123456789abcdef",base="_ops/Transactions/"+id,encode=x=>new TextEncoder().encode(JSON.stringify(x));
const fixture=t=>{const root=fs.mkdtempSync(path.join(tmpdir(),"mdse-evidence-"));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));return {root,store:transactionEvidenceStore(fs,path,root)};};
test("durable exclusive journal detects incomplete and conflicting records",t=>{
 const {store}=fixture(t);
 store.assertClear();store.create(base+"/prepared.json",encode({meta:{id},operations:[{path:"Parts/A.md",before:"a",after:"b"}]}));
 assert.throws(()=>store.assertClear(),/Unresolved/);
 assert.throws(()=>store.create(base+"/prepared.json",encode({})),/EEXIST/);
 store.create(base+"/receipt.json",encode({id,state:"completed",attempted:["Parts/A.md"],verified:["Parts/A.md"],conflicts:[]}));
 store.assertClear();assert.equal(store.inspect()[0].state,"completed");
});
test("receipt mismatch fails closed",t=>{
 const {store}=fixture(t);store.create(base+"/prepared.json",encode({meta:{id},operations:[{path:"Parts/A.md"}]}));
 store.create(base+"/receipt.json",encode({id,state:"completed",attempted:[],verified:[],conflicts:[]}));
 assert.throws(()=>store.assertClear(),/Unresolved/);
});
test("reject symlinked transaction folder",t=>{
 const {store,root}=fixture(t);fs.mkdirSync(path.join(root,"_ops"));fs.symlinkSync(root,path.join(root,"_ops","Transactions"),"dir");
 assert.throws(()=>store.assertClear(),/Unsafe/);
});

test("interrupted intent inspection distinguishes current targets and never alters evidence",async t=>{
 const {store,root}=fixture(t);
 fs.mkdirSync(path.join(root,"Parts"));
 fs.writeFileSync(path.join(root,"Parts/A.md"),"before");
 fs.writeFileSync(path.join(root,"Parts/B.md"),"after");
 fs.writeFileSync(path.join(root,"Parts/C.md"),"external");
 const operations=["A","B","C","D"].map(n=>({path:"Parts/"+n+".md",before:"before",after:"after"}));
 store.create(base+"/prepared.json",encode({meta:{id,actor:"fixture"},operations}));
 const original=fs.readFileSync(path.join(root,base,"prepared.json"));
 const review=await store.review(id);
 assert.deepEqual(review.targets.map(r=>r.state),["before","after","other","other"]);
 assert.equal(review.historical.state,"review");
 assert.deepEqual(fs.readFileSync(path.join(root,base,"prepared.json")),original);
 assert.equal(fs.existsSync(path.join(root,base,"receipt.json")),false);
 assert.throws(()=>store.assertClear(),/Unresolved/);
});
test("recovery inspection holds symlinked target or traversal",async t=>{
 const {store,root}=fixture(t);fs.mkdirSync(path.join(root,"Parts"));
 fs.symlinkSync(path.join(root,base),path.join(root,"Parts/A.md"));
 store.create(base+"/prepared.json",encode({meta:{id},operations:[{path:"Parts/A.md",before:null,after:"new"},{path:"../outside.md",before:null,after:"new"}]}));
 assert.deepEqual((await store.review(id)).targets.map(r=>r.state),["held","held"]);
});
test("binary intent is inspected by actual byte hash, not file name",async t=>{
 const {store,root}=fixture(t),bytes=new Uint8Array([1,2,3]),hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),b=>b.toString(16).padStart(2,"0")).join("");
 fs.mkdirSync(path.join(root,"Parts"));fs.writeFileSync(path.join(root,"Parts/A.db"),bytes);
 store.create(base+"/prepared.json",encode({meta:{id},path:"Parts/A.db",beforeHash:null,afterHash:hash}));
 assert.equal((await store.review(id)).targets[0].state,"after");
 fs.writeFileSync(path.join(root,"Parts/A.db"),new Uint8Array([4]));assert.equal((await store.review(id)).targets[0].state,"other");
});

test("recovery observation is explicit, exclusive, and never clears a blocked transaction",async t=>{
 const {store,root}=fixture(t);fs.mkdirSync(path.join(root,"Parts"));const target=path.join(root,"Parts/A.md");fs.writeFileSync(target,"after");
 store.create(base+"/prepared.json",encode({meta:{id,actor:"fixture"},operations:[{path:"Parts/A.md",before:"before",after:"after"}]}));
 const expected=await store.review(id);
 fs.writeFileSync(target,"unexpected");
 await assert.rejects(store.recordReview(id,expected,"fixture","Reviewed targets"),/changed/);
 fs.writeFileSync(target,"after");
 await assert.rejects(store.recordReview(id,expected,"fixture",""),/reason/);
 const rec=await store.recordReview(id,expected,"fixture","Observed intended content");
 assert.equal(rec.disposition,"observed-after");assert.equal(rec.blocking,true);
 assert.equal((await store.review(id)).disposition.disposition,"observed-after");
 assert.throws(()=>store.assertClear(),/Unresolved/);
 assert.equal(fs.existsSync(path.join(root,base,"receipt.json")),false);
 await assert.rejects(store.recordReview(id,expected,"fixture","Second review"),/not-yet-reviewed/);
});

test("unsupported directory flush blocks before creating any journal entry",t=>{
 const {root}=fixture(t);
 const incapable={...fs,fsyncSync:()=>{const e=Error("unsupported");e.code="EPERM";throw e;}};
 const store=transactionEvidenceStore(incapable,path,root);
 assert.throws(()=>store.assertWritable(),/directory durability unavailable/);
 assert.throws(()=>store.create(base+"/prepared.json",encode({meta:{id},operations:[]})),/directory durability unavailable/);
 assert.deepEqual(fs.readdirSync(root),[]);
 assert.deepEqual(store.inspect(),[]);
});

test("both desktop applications encounter the same held intent without requiring directory flush for inspection",t=>{
 const {root,store}=fixture(t);
 // Provision a retained fixture directly, including on hosts where the
 // production directory durability probe deliberately refuses writes.
 const dir=path.join(root,base);fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,"prepared.json"),encode({meta:{id},operations:[{path:"Parts/A.md",before:"old",after:"new"}]}));
 for(const managed of [false,true])assert.throws(()=>assertApplicationWriteReady(fs,path,root,managed),/Unresolved/);
 assert.equal(store.inspect()[0].state,"review");
 assert.equal(fs.existsSync(path.join(dir,"receipt.json")),false);
});
test("shared gate fails closed for malformed evidence and unsupported durability",t=>{
 const {root}=fixture(t),dir=path.join(root,base);fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,"prepared.json"),"{invalid");
 assert.throws(()=>assertApplicationWriteReady(fs,path,root,false),/Unresolved/);
 fs.rmSync(path.join(root,"_ops"),{recursive:true});
 const incapable={...fs,fsyncSync:()=>{const e=Error("unsupported");e.code="EPERM";throw e;}};
 assert.throws(()=>assertApplicationWriteReady(incapable,path,root,true),/directory durability unavailable/);
 assert.deepEqual(fs.readdirSync(root),[]);
});
test("shared gate permits a consistent prior receipt without claiming legacy durability",t=>{
 const {root}=fixture(t),dir=path.join(root,base);fs.mkdirSync(dir,{recursive:true});
 fs.writeFileSync(path.join(dir,"prepared.json"),encode({meta:{id},operations:[{path:"Parts/A.md",before:"old",after:"new"}]}));
 fs.writeFileSync(path.join(dir,"receipt.json"),encode({id,state:"completed",attempted:["Parts/A.md"],verified:["Parts/A.md"],conflicts:[]}));
 assert.equal(assertApplicationWriteReady(fs,path,root,false).inspect()[0].state,"completed");
});

test("retained binary journal verifies full archive and reviews non-text evidence",async t=>{
 const {root,store}=fixture(t),dir=path.join(root,base);fs.mkdirSync(dir,{recursive:true});fs.mkdirSync(path.join(root,"Reports"));
 const bytes=new Uint8Array([1,2,3]),afterHash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),b=>b.toString(16).padStart(2,"0")).join("");
 fs.writeFileSync(path.join(dir,"after.bin"),bytes);
 fs.writeFileSync(path.join(dir,"prepared.json"),encode({meta:{id},kind:"binary-create-v1",path:"Reports/evidence.png",beforeHash:null,afterHash,afterSize:3,afterArchive:base+"/after.bin"}));
 assert.equal((await store.review(id)).targets[0].state,"before");
 fs.writeFileSync(path.join(root,"Reports/evidence.png"),bytes);assert.equal((await store.review(id)).targets[0].state,"after");
 fs.writeFileSync(path.join(dir,"receipt.json"),encode({id,state:"completed",attempted:["Reports/evidence.png"],verified:["Reports/evidence.png"],conflicts:[]}));store.assertClear();
 fs.writeFileSync(path.join(dir,"after.bin"),new Uint8Array([9,9,9]));
 assert.throws(()=>store.assertClear(),/Unresolved/);assert.equal((await store.review(id)).targets[0].state,"held");
});

test("shared shard evidence verifies both images, owner scope and actual target",async t=>{
 const {root,store}=fixture(t),dir=path.join(root,base),rel="_ops/Databases/review-observation/owner-a.db";
 fs.mkdirSync(dir,{recursive:true});fs.mkdirSync(path.dirname(path.join(root,rel)),{recursive:true});
 const before=new Uint8Array([1,2,3]),after=new Uint8Array([4,5,6]);
 const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),b=>b.toString(16).padStart(2,"0")).join("");
 const p={meta:{id,actor:"owner-a"},kind:"user-db-append-v1",path:rel,owner:"owner-a",dataType:"review-observation",beforeHash:await hash(before),beforeArchive:base+"/before.db",beforeSize:3,afterHash:await hash(after),afterArchive:base+"/after.bin",afterSize:3};
 const prepared=path.join(dir,"prepared.json");
 fs.writeFileSync(prepared,encode(p));fs.writeFileSync(path.join(dir,"before.db"),before);fs.writeFileSync(path.join(dir,"after.bin"),after);fs.writeFileSync(path.join(root,rel),before);
 assert.equal((await store.review(id)).targets[0].state,"before");
 fs.writeFileSync(path.join(root,rel),after);assert.equal((await store.review(id)).targets[0].state,"after");
 fs.writeFileSync(path.join(dir,"receipt.json"),encode({id,state:"completed",attempted:[rel],verified:[rel],conflicts:[]}));store.assertClear();
 fs.writeFileSync(path.join(dir,"before.db"),after);assert.throws(()=>store.assertClear(),/Unresolved/);
 fs.writeFileSync(path.join(dir,"before.db"),before);store.assertClear();
 fs.writeFileSync(path.join(dir,"after.bin"),before);assert.throws(()=>store.assertClear(),/Unresolved/);
 fs.writeFileSync(path.join(dir,"after.bin"),after);fs.writeFileSync(prepared,encode({...p,owner:"owner-b"}));assert.throws(()=>store.assertClear(),/Unresolved/);
});
