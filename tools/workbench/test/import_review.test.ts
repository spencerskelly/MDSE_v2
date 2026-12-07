import test from "node:test";
import assert from "node:assert/strict";
import {validateImportReview} from "../src/import_review.ts";
import {createImportPackage,importPackageHash,importSnapshotFingerprint} from "../../core/src/import_package.ts";
const path="Parts/Controller.md",marker="uid: fixture\n",base="---\ntype: Object\nsubtype: part\nid: OBJ-00001\nuid: 20261206120000000abcdefghijklm\nstatus: Draft\ntags: []\npartNumber: 42000001\ndescription: Original\n---\n# Controller\n",next=base.replace("description: Original","description: Updated");
async function pack(files:Map<string,string>,after=next){
 return createImportPackage({actor:"engineer-a",createdAt:"2026-12-06T00:00:00Z",sources:[{kind:"BOM",name:"synthetic.xlsx",sha256:"a".repeat(64)}],vaultFingerprint:await importPackageHash(marker),snapshotFingerprint:await importSnapshotFingerprint(files),writes:[{path,before:base,after}],proposalReport:"Proposal"});
}
test("review verifies current snapshot and configured scope",async()=>{
 const files=new Map([[path,base]]),p=await pack(files);
 assert.deepEqual(await validateImportReview(p,marker,files,{roots:["Parts"],extensions:[".md"]}),[]);
 assert.ok((await validateImportReview(p,marker,files,{roots:["Other"],extensions:[".md"]})).some(x=>x.includes("Outside configured scope")));
});
test("review blocks colliding identities and newly unresolved relationships",async()=>{
 const files=new Map([[path,base],["Parts/Other.md",base]]),p=await pack(files);
 assert.ok((await validateImportReview(p,marker,files,{roots:["Parts"],extensions:[".md"]})).some(x=>x.includes("Duplicate identity")));
 const clean=new Map([[path,base]]),bad=next.replace("description: Updated","description: Updated\ntrace: \"[[Missing]]\"");
 assert.ok((await validateImportReview(await pack(clean,bad),marker,clean,{roots:["Parts"],extensions:[".md"]})).some(x=>x.includes("New unresolved relationship")));
});
