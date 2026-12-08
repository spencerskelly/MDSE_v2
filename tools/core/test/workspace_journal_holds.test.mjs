import test from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as path from "node:path";
import {tmpdir} from "node:os";
import {inspectWorkspaceJournalHolds,assertWorkspaceJournalReady} from "../src/workspace_journal_holds.ts";
import {gitScopeFingerprint} from "../src/git_operation_journal.ts";
const tx="TX-123-0123456789abcdef",id="document-000001",hash="a".repeat(64),git="git-operation-0001";
function fixture(t){
 const root=fs.mkdtempSync(path.join(tmpdir(),"mdse-holds-"));
 t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const put=(p,o)=>{const f=path.join(root,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,JSON.stringify(o));};
 return {root,put,inspect:()=>inspectWorkspaceJournalHolds(fs,path,root),ready:()=>assertWorkspaceJournalReady(fs,path,root)};
}
const docData={schema:1,notePath:"Parts/A.md",before:"old",after:"new",uid:"synthetic",actor:"engineer-a",at:"2026-12-07",ref:{root:"vault",file:"Documents/Managed/"+hash+"/A.pdf",sha256:hash},sha256:hash,action:"create"};
const gitIntent={schema:1,id:git,operation:"commit",actor:"engineer-a",at:"2026-12-07",branch:"main",localHead:"a".repeat(40),intendedHead:"b".repeat(40),remoteHead:null,scopeFingerprint:hash,endpointFingerprint:null};
test("empty journals clear without creating files",async t=>{
 const f=fixture(t);assert.equal((await f.ready()).state,"clear");assert.deepEqual(fs.readdirSync(f.root),[]);
});
test("all four journal classes are reported independently and block ordinary mutations",async t=>{
 const f=fixture(t);
 f.put("_ops/Transactions/"+tx+"/prepared.json",{meta:{id:tx},operations:[{path:"Parts/A.md",before:"old",after:"new"}]});
 f.put("_ops/ImportReceipts/"+hash+".intent.json",{schema:2,packageFingerprint:hash});
 f.put(".mdse/document-operations/"+id+".intent.json",{...docData,fingerprint:await gitScopeFingerprint(docData)});
 f.put(".mdse/sync-journal/"+git+".intent.json",gitIntent);
 const result=await f.inspect();assert.equal(result.state,"held");assert.deepEqual(result.holds.map(h=>h.kind),["transaction","import","document","git"]);
 await assert.rejects(f.ready(),/Workspace integrity held/);
});
test("terminal document and Git evidence plus legacy import remains readable",async t=>{
 const f=fixture(t);
 f.put(".mdse/document-operations/"+id+".intent.json",{...docData,fingerprint:await gitScopeFingerprint(docData)});
 f.put(".mdse/document-operations/"+id+".outcome.json",{state:"verified",detail:"Verified"});
 f.put(".mdse/sync-journal/"+git+".intent.json",gitIntent);
 f.put(".mdse/sync-journal/"+git+".outcome.json",{schema:1,id:git,state:"verified",at:"2026-12-07"});
 f.put("_ops/ImportReceipts/"+hash+".json",{schema:1,packageFingerprint:hash,decision:"approved",actor:"engineer-a",at:"2026-12-07"});
 const result=await f.ready();assert.deepEqual(result.legacyImports,[hash]);assert.equal(result.authorizesWrite,false);
});
test("orphaned outcome, malformed files and invalid document fingerprint hold",async t=>{
 const f=fixture(t);
 f.put(".mdse/document-operations/"+id+".outcome.json",{state:"verified",detail:"Verified"});
 f.put(".mdse/sync-journal/unknown.json",{});
 assert.deepEqual((await f.inspect()).holds.map(h=>h.kind),["document","git"]);
 f.put(".mdse/document-operations/"+id+".intent.json",{...docData,fingerprint:"bad"});
 assert.match((await f.inspect()).holds[0].detail,/fingerprint/);
});
test("symlink or directory substituted for journal record fails closed",async t=>{
 const f=fixture(t);fs.mkdirSync(path.join(f.root,".mdse/document-operations"),{recursive:true});
 fs.mkdirSync(path.join(f.root,".mdse/document-operations",id+".intent.json"));
 assert.equal((await f.inspect()).holds[0].kind,"document");
});
