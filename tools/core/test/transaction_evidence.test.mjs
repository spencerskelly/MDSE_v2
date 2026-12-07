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
