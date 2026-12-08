import test from "node:test";
import assert from "node:assert/strict";
import {browserWorkspaceWritable,browserAllJournalsReady} from "../src/workspace_guard.ts";
const missing=()=>new DOMException("missing","NotFoundError");
const root=(names:string[]|null)=>({getFileHandle:async()=>{throw missing();},getDirectoryHandle:async(name:string)=>{if(name!==".mdse"||names===null)throw missing();return {getFileHandle:async(name:string)=>{if(!names.includes(name))throw missing();return {};}} as unknown as FileSystemDirectoryHandle;}});
test("unmanaged browser targets retain compatibility",async()=>{await browserWorkspaceWritable(root(null));await browserWorkspaceWritable(root([]));});
test("managed marker or occupied lease blocks browser writes",async()=>{
 for(const name of ["workspace-coordination.json","workspace-lease.json"])await assert.rejects(browserWorkspaceWritable(root([name])),/direct browser writes disabled/);
});
test("unknown directory permission fails closed",async()=>{
 await assert.rejects(browserWorkspaceWritable({getFileHandle:async()=>{throw missing();},getDirectoryHandle:async()=>{throw new DOMException("denied","NotAllowedError");}}),/denied/);
});

type MockEntry={ [key:string]:MockEntry|string };
function guardTree(tree:MockEntry):FileSystemDirectoryHandle{
 return {
  getDirectoryHandle:async(name:string)=>{const v=tree[name];if(v===undefined)throw missing();if(typeof v==="string")throw new DOMException("not directory","TypeMismatchError");return guardTree(v);},
  getFileHandle:async(name:string)=>{const v=tree[name];if(v===undefined)throw missing();if(typeof v!=="string")throw new DOMException("not file","TypeMismatchError");return {getFile:async()=>new Blob([v])};},
  entries:async function*(){for(const [name,v] of Object.entries(tree))yield [name,{kind:typeof v==="string"?"file":"directory"}];}
 } as unknown as FileSystemDirectoryHandle;
}
test("browser native journal handoff survives a missing managed marker",async()=>{
 await browserAllJournalsReady(guardTree({_ops:{Transactions:{}}}));
 await assert.rejects(browserAllJournalsReady(guardTree({_ops:{Transactions:{"TX-123":{}}}})),/Desktop journal evidence present/);
 await assert.rejects(browserAllJournalsReady(guardTree({".git":"gitdir: elsewhere"})),/Cannot establish browser journal safety/);
});
test("browser outer preflight recognizes incomplete import records and complete historical receipts",async()=>{
 const id="TX-123-1111111111111111",name="Import 2026 "+id,rel="Parts/A.md";
 const records:MockEntry={"prepared.json":JSON.stringify({meta:{id,actor:"eng",context:"Importer guarded write",at:"2026-12-07"},operations:[{path:rel,beforeHash:null,afterHash:"a".repeat(64),beforeArchive:null}]})};
 const tree=guardTree({"99_System":{"11_Import":{[name]:records}}});
 await assert.rejects(browserAllJournalsReady(tree),/Unresolved browser import evidence/);
 records["receipt.json"]=JSON.stringify({id,state:"completed",attempted:[rel],verified:[rel],conflicts:[]});
 await browserAllJournalsReady(tree);
 records["receipt.json"]=JSON.stringify({id,state:"conflict",attempted:[rel],verified:[],conflicts:["unexpected"]});
 await assert.rejects(browserAllJournalsReady(tree),/Unresolved browser import evidence/);
});
