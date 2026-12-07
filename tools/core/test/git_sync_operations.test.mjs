import test from "node:test";
import assert from "node:assert/strict";
import {mkdtempSync,rmSync,writeFileSync,realpathSync,existsSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {execFileSync} from "node:child_process";
import {gitSyncOperations} from "../src/git_sync_operations.ts";
import {SyncGate} from "../src/sync_controller.ts";

// Real Git history and local bare remotes only. The test runner translates the
// synthetic HTTPS endpoint into a temporary local path; production never allows file transport.
function fixture(t){
 const dir=mkdtempSync(join(tmpdir(),"mdse-sync-"));t.after(()=>rmSync(dir,{recursive:true,force:true}));
 const bare=join(dir,"remote.git"), a=join(dir,"a"), b=join(dir,"b"), endpoint="https://example.invalid/synthetic.git";
 const git=(cwd,...args)=>execFileSync("git",["-C",cwd,...args],{encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();
 git(dir,"init","--bare","--initial-branch=main",bare);
 git(dir,"clone",bare,a);git(a,"config","user.name","Fixture");git(a,"config","user.email","fixture@example.invalid");
 git(a,"config","commit.gpgsign","false");git(a,"commit","--allow-empty","-m","initial");git(a,"push","origin","main");
 git(a,"switch","-c","shared");git(a,"push","-u","origin","shared");
 git(dir,"clone","-b","shared",bare,b);git(b,"config","user.name","Fixture");git(b,"config","user.email","fixture@example.invalid");git(b,"config","commit.gpgsign","false");
 const f={a,b,bare,git,gate:new SyncGate(),canUpdate:false,commands:[],endpoint,failPush:false,remoteChangeBeforePush:false};
 const host={sameRoot:async p=>realpathSync(p)===realpathSync(a),exists:async p=>existsSync(p),canUpdateWorktree:()=>f.canUpdate,run:async args=>{
  const cmd=args.find(x=>["rev-parse","symbolic-ref","config","status","ls-files","rev-list","ls-remote","remote","fetch","merge-base","push","merge"].includes(x));
  f.commands.push(cmd);
  if(cmd==="remote")return {code:0,stdout:f.endpoint+"\n"};
  if(cmd==="push"&&f.failPush)return {code:128,stdout:""};
  if(cmd==="push"&&f.remoteChangeBeforePush){git(b,"commit","--allow-empty","-m","racing remote");git(b,"push","origin","shared");}
  const translated=args.map(x=>x==="protocol.file.allow=never"?"protocol.file.allow=always":x===f.endpoint?bare:x);
  try{return {code:0,stdout:execFileSync("git",["-C",a,...translated],{encoding:"utf8",stdio:["ignore","pipe","pipe"]})};}
  catch(e){return {code:typeof e.status==="number"?e.status:128,stdout:String(e.stdout??"")};}
 }};
 f.ops=gitSyncOperations(host,{remote:"origin",branch:"shared"},f.gate);
 return f;
}
test("matching commits require no action; committed fast-forward publication is explicit",async t=>{
 const f=fixture(t);assert.equal((await f.ops.preview()).action,"none");
 f.git(f.a,"commit","--allow-empty","-m","local work");
 const p=await f.ops.preview();assert.equal(p.action,"publish");assert.ok(p.endpointFingerprint);
 assert.ok(!f.commands.includes("push"));
 const r=await f.ops.apply(p);assert.equal(r.state,"current",r.detail);
 assert.equal(f.git(f.bare,"rev-parse","refs/heads/shared"),f.git(f.a,"rev-parse","HEAD"));
});
test("incoming fast-forward requires independent workspace capability",async t=>{
 const f=fixture(t);f.git(f.b,"commit","--allow-empty","-m","remote work");f.git(f.b,"push","origin","shared");
 const base=f.git(f.a,"rev-parse","HEAD"),p=await f.ops.preview();assert.equal(p.action,"fast-forward",p.reason);
 assert.equal((await f.ops.apply(p)).state,"review");assert.equal(f.git(f.a,"rev-parse","HEAD"),base);
 f.canUpdate=true;const r=await f.ops.apply(p);assert.equal(r.state,"current",r.detail);
 assert.equal(f.git(f.a,"rev-parse","HEAD"),f.git(f.b,"rev-parse","HEAD"));
});
test("divergent commits and dirty worktree require review without merge or push",async t=>{
 const f=fixture(t);f.git(f.a,"commit","--allow-empty","-m","local work");f.git(f.b,"commit","--allow-empty","-m","remote work");f.git(f.b,"push","origin","shared");
 assert.equal((await f.ops.preview()).action,"review");assert.ok(!f.commands.includes("merge"));assert.ok(!f.commands.includes("push"));
 writeFileSync(join(f.a,"untracked.md"),"preserve");const count=f.commands.length;
 assert.equal((await f.ops.preview()).action,"review");assert.ok(!f.commands.slice(count).includes("fetch"));
});
test("stale preview, changed endpoint, active transaction prevent mutation",async t=>{
 const f=fixture(t);f.git(f.a,"commit","--allow-empty","-m","local work");const p=await f.ops.preview();
 const release=f.gate.tryAcquire("transaction");assert.equal((await f.ops.apply(p)).state,"deferred");release();
 f.endpoint="https://example.invalid/other.git";assert.equal((await f.ops.apply(p)).state,"review");
 f.endpoint="https://example.invalid/synthetic.git";f.git(f.a,"commit","--allow-empty","-m","new local work");assert.equal((await f.ops.apply(p)).state,"review");
 assert.ok(!f.commands.includes("push"));
});
test("remote advances immediately before push; lease preserves remote history",async t=>{
 const f=fixture(t);f.git(f.a,"commit","--allow-empty","-m","local work");
 const p=await f.ops.preview();f.remoteChangeBeforePush=true;
 const r=await f.ops.apply(p);assert.equal(r.state,"uncertain");assert.equal(f.git(f.bare,"rev-parse","refs/heads/shared"),f.git(f.b,"rev-parse","HEAD"));assert.equal(f.gate.active,null);
});
test("failed push reports uncertain and never silently retries",async t=>{
 const f=fixture(t);f.git(f.a,"commit","--allow-empty","-m","local work");const p=await f.ops.preview();f.failPush=true;
 const r=await f.ops.apply(p);assert.equal(r.state,"uncertain");assert.equal(f.commands.filter(c=>c==="push").length,1);
});
