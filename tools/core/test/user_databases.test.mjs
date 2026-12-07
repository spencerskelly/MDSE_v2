import test from "node:test";
import assert from "node:assert/strict";
import {loadSqlJsNode} from "../src/sqljs_node.ts";
import {userDbPath,userDbAppend,userDbQuery} from "../src/user_databases.ts";
const SQL=await loadSqlJsNode(),type="review-observation";
const record=(author,id="id1",text="Check source")=>({id,author,targetUid:"synthetic-uid",notePath:"Synthetic.md",text,at:"2026-12-06T00:00:00Z"});
test("separate owner/type shards, append only, combined query preserves provenance and duplicates",()=>{
 const a=userDbAppend(SQL,type,"owner-a",null,record("owner-a"));
 const b=userDbAppend(SQL,type,"owner-b",null,record("owner-b"));
 const pathA=userDbPath(type,"owner-a"),pathB=userDbPath(type,"owner-b");
 const a2=userDbAppend(SQL,type,"owner-a",a,record("owner-a","id2","Other"));
 const q=userDbQuery(SQL,type,[{path:pathA,bytes:a2},{path:pathB,bytes:b}]);
 assert.equal(q.sources,2);assert.equal(q.rows.length,3);assert.equal(q.rows.filter(r=>r.duplicateId&&r.duplicateObservation).length,2);
 assert.equal(q.rows.filter(r=>r.source===pathA).length,2);assert.equal(q.issues.length,0);
 assert.throws(()=>userDbAppend(SQL,type,"owner-a",a,record("owner-a")),/UNIQUE/);
});
test("wrong owner, unsafe path, corrupt and future schema files are not reset",()=>{
 const a=userDbAppend(SQL,type,"owner-a",null,record("owner-a"));
 assert.throws(()=>userDbAppend(SQL,type,"owner-b",a,record("owner-b")),/owner/);
 assert.throws(()=>userDbAppend(SQL,type,"owner-a",a,record("owner-b")),/owner/);
 assert.throws(()=>userDbPath(type,"../bad"),/owner/);
 const q=userDbQuery(SQL,type,[{path:userDbPath(type,"owner-b"),bytes:a},{path:userDbPath(type,"owner-c"),bytes:new Uint8Array([1,2,3])},{path:userDbPath(type,"owner-a"),bytes:a}]);
 assert.equal(q.sources,1);assert.equal(q.rows.length,1);assert.equal(q.issues.length,2);
 const db=new SQL.Database(a);db.run("UPDATE meta SET value='99' WHERE key='schema_version'");const future=db.export();db.close();
 assert.throws(()=>userDbAppend(SQL,type,"owner-a",future,record("owner-a","id2")),/schema version/);
});
