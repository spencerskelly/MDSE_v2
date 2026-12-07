import test from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";
import {tmpdir} from "node:os";
import {transactionEvidenceStore} from "../src/transaction_evidence.ts";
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
