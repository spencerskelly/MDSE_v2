import test from "node:test";
import assert from "node:assert/strict";
import {browserWorkspaceWritable} from "../src/workspace_guard.ts";
const missing=()=>new DOMException("missing","NotFoundError");
const root=(names:string[]|null)=>({getDirectoryHandle:async()=>{if(names===null)throw missing();return {getFileHandle:async(name:string)=>{if(!names.includes(name))throw missing();return {};}} as unknown as FileSystemDirectoryHandle;}});
test("unmanaged browser targets retain compatibility",async()=>{await browserWorkspaceWritable(root(null));await browserWorkspaceWritable(root([]));});
test("managed marker or occupied lease blocks browser writes",async()=>{
 for(const name of ["workspace-coordination.json","workspace-lease.json"])await assert.rejects(browserWorkspaceWritable(root([name])),/direct browser writes disabled/);
});
test("unknown directory permission fails closed",async()=>{
 await assert.rejects(browserWorkspaceWritable({getDirectoryHandle:async()=>{throw new DOMException("denied","NotAllowedError");}}),/Cannot inspect/);
});
