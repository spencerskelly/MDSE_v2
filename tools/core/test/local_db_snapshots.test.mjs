import test from "node:test";
import assert from "node:assert/strict";
import {localDbSnapshots,localDbRecoveryRoot} from "../src/local_db_snapshots.ts";
const path=".mdse/workbench.db",b=s=>new TextEncoder().encode(s),decode=b=>new TextDecoder().decode(b);
function fixture(initial="original"){
 const files=new Map(initial===null?[]:[[path,b(initial)]]),events=[];
 const host={read:async p=>files.get(p)??null,retain:async(p,v)=>{assert(!files.has(p));files.set(p,v);events.push("archive");},write:async(p,v)=>{files.set(p,v);events.push("write");}};
 const s=localDbSnapshots(host,path,files.get(path)??null,"draft-1");
 return {files,events,host,s};
}
test("first save archives original and intended content; derived-only changes do not add checkpoints",async()=>{
 const f=fixture();await f.s.save(b("first"),"draft-1");assert.deepEqual(f.events,["archive","archive","write"]);
 await f.s.save(b("derived"),"draft-1");assert.deepEqual(f.events.slice(3),["write"]);
 await f.s.save(b("draft-change"),"draft-2");assert.deepEqual(f.events.slice(4),["archive","archive","write"]);
 assert.equal(decode(f.files.get(path)),"draft-change");
});
test("new database is retained before first write",async()=>{
 const f=fixture(null);await f.s.save(b("new"),"draft-1");assert.deepEqual(f.events,["archive","write"]);
});
test("intervening disk changes block without overwriting or archiving external state",async()=>{
 const f=fixture();f.files.set(path,b("external"));
 await assert.rejects(f.s.save(b("next"),"draft-2"),/changed since load/);assert.equal(f.events.length,0);assert.equal(decode(f.files.get(path)),"external");
});
test("partial primary write preserves full original and next checkpoint; retry holds",async()=>{
 const f=fixture();f.host.write=async(p)=>{f.files.set(p,b("partial"));throw Error("disk failure");};
 await assert.rejects(f.s.save(b("next"),"draft-2"),/disk failure/);
 const archives=[...f.files].filter(([p])=>p.startsWith(localDbRecoveryRoot(path)+"/")).map(([,v])=>decode(v)).sort();
 assert.deepEqual(archives,["next","original"]);
 await assert.rejects(f.s.save(b("newer"),"draft-3"),/changed since load/);assert.equal(decode(f.files.get(path)),"partial");
});
test("failed archive readback prevents primary mutation",async()=>{
 const f=fixture();f.host.retain=async()=>{};await assert.rejects(f.s.save(b("next"),"draft-2"),/missing or corrupt/);assert.equal(decode(f.files.get(path)),"original");
});
test("reject unsupported database path",()=>{assert.throws(()=>localDbRecoveryRoot("_ops/Databases/user.db"),/Unsupported/);});
