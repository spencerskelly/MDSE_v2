/* Node-only local staging preparation, not bundled in Obsidian. Trusted local
 * filesystem and Git configuration required. Never install a private index. */
import {execFileSync} from "node:child_process";
import {closeSync,existsSync,fsyncSync,lstatSync,mkdirSync,openSync,readFileSync,realpathSync,readdirSync,unlinkSync,writeFileSync} from "node:fs";
import {join,dirname} from "node:path";
import * as fs from "node:fs";
import * as pathModule from "node:path";
import {workspaceCoordination,assertDirectoryDurability} from "../tools/core/src/workspace_coordination.ts";
import {sameGitDirectory} from "../tools/core/src/git_read_adapter.ts";
import {verifyPreparedIndex} from "../tools/core/src/isolated_stage.ts";
import {gitScopeFingerprint} from "../tools/core/src/git_operation_journal.ts";
import {assertWorkspaceJournalReady} from "../tools/core/src/workspace_journal_holds.ts";
const validId=id=>/^[A-Za-z0-9_-]{12,100}$/.test(id);
function syncDir(p){const fd=openSync(p,"r");try{fsyncSync(fd);}finally{closeSync(fd);}}
function safeDir(p){
 if(!existsSync(p)){mkdirSync(p,{mode:0o700});syncDir(dirname(p));}
 const st=lstatSync(p);if(!st.isDirectory()||st.isSymbolicLink())throw Error("Unsafe local staging directory");
}
function exclusive(p,bytes){
 const fd=openSync(p,"wx",0o600);try{writeFileSync(fd,bytes);fsyncSync(fd);}finally{closeSync(fd);}syncDir(dirname(p));
}
function readJson(p){
 if(!existsSync(p))return null;
 const st=lstatSync(p);if(!st.isFile()||st.isSymbolicLink()||st.size>32*1024*1024)throw Error("Unsafe or oversized local record");
 return JSON.parse(readFileSync(p,"utf8"));
}
export function isolatedStageHost(root,{planPath,validate}){
 root=realpathSync(root);
 const env={...process.env,GIT_TERMINAL_PROMPT:"0",GCM_INTERACTIVE:"Never"};
 for(const k of Object.keys(env))if(k.startsWith("GIT_")&&!["GIT_TERMINAL_PROMPT"].includes(k))delete env[k];
 const git=(args,{index,input}={})=>execFileSync("git",["--no-optional-locks","--literal-pathspecs","-c","core.fsmonitor=false","-c","core.splitIndex=false","-c","core.sparseCheckout=false","-c","protocol.ext.allow=never","-c","protocol.file.allow=never","-C",root,...args],{encoding:"utf8",env:index?{...env,GIT_INDEX_FILE:index}:env,input,timeout:15000,maxBuffer:32*1024*1024,stdio:["pipe","pipe","pipe"]});
 if(!sameGitDirectory(fs,git(["rev-parse","--show-toplevel"]).trim(),root))throw Error("Workspace must be Git root");
 // Store under the actual per-worktree Git directory, never a publishable vault path.
 const gitDir=realpathSync(git(["rev-parse","--absolute-git-dir"]).trim()),base=join(gitDir,"mdse-private-stage");
 assertDirectoryDurability(fs,gitDir); // private preparation needs durable intent
 safeDir(base);if(existsSync(join(base,"workspace-lease.json")))throw Error("Legacy staging lease exists; inspect before migration");
 const opDir=id=>{if(!validId(id))throw Error("Invalid operation ID");return join(base,id);};
 const record=(id,name)=>join(opDir(id),name+".json");
 const indexPath=git(["rev-parse","--path-format=absolute","--git-path","index"]).trim();
 const assertSafeIndex=()=>{const st=lstatSync(indexPath);if(!st.isFile()||st.isSymbolicLink()||st.size>32*1024*1024||existsSync(indexPath+".lock"))throw Error("Index unavailable or locked");};
 const readIndex=()=>{assertSafeIndex();return readFileSync(indexPath);};
 const safeText=p=>{
  let at=root;for(const part of p.split("/")){if(!part||part==="."||part===".."||part.includes("\\")||/[\x00-\x1f]/.test(part))throw Error("Unsafe target path");at=join(at,part);const st=lstatSync(at);if(st.isSymbolicLink())throw Error("Symlink target not supported");}
  const st=lstatSync(at);if(!st.isFile()||st.size>1024*1024)throw Error("Unsupported working file");
  const b=readFileSync(at),s=b.toString("utf8");if(!Buffer.from(s).equals(b))throw Error("Unsupported text encoding");return s;
 };
 const liveIndex=()=>git(["ls-files","--stage","-z"]);
 const snapshot=async path=>{
  const index=liveIndex(),worktreeText=safeText(path);
  const head=git(["rev-parse","HEAD"]).trim(),branch=git(["symbolic-ref","--short","HEAD"]).trim();
  const mergePath=git(["rev-parse","--path-format=absolute","--git-path","MERGE_HEAD"]).trim();
  const mergeHeads=existsSync(mergePath)?readFileSync(mergePath,"utf8").trim().split(/\s+/):[];
  for(const name of ["rebase-merge","rebase-apply","CHERRY_PICK_HEAD","REVERT_HEAD","sequencer","BISECT_START"]){if(existsSync(git(["rev-parse","--path-format=absolute","--git-path",name]).trim()))throw Error("Unsupported concurrent Git operation");}
  const archived=readJson(planPath);if(!archived||archived.path!==path)throw Error("Resolution archive target mismatch");
  const workspaceFingerprint=await validate(archived);
  return {head,branch,mergeHeads,index,worktreeText,workspaceFingerprint};
 };
 const lease=workspaceCoordination(fs,pathModule,root).store;
 return {
  lease,assertWorkspaceReady:async()=>{await assertWorkspaceJournalReady(fs,pathModule,root);},snapshot,validate:async plan=>validate(plan),readPlan:async()=>readJson(planPath),
  hashBlob:async text=>git(["hash-object","--no-filters","--stdin"],{input:text}).trim(),
  prepare:async intent=>{for(const id of readdirSync(base).filter(validId)){const prior=readJson(record(id,"outcome"));if(!prior||prior.state!=="prepared-index")throw Error("Unresolved private staging operation: "+id);}
   mkdirSync(opDir(intent.id),{mode:0o700});syncDir(base);exclusive(record(intent.id,"intent"),JSON.stringify(intent));},
  readIntent:async id=>readJson(record(id,"intent")),
  buildPrivateIndex:async(id,before,path,oid,text)=>{
   const privateIndex=join(opDir(id),"index");
   const bytes=readIndex();exclusive(privateIndex,bytes);
   if(git(["ls-files","--stage","-z"],{index:privateIndex})!==before.index)throw Error("Copied index differs from reviewed index");
   if(git(["hash-object","-w","--no-filters","--stdin"],{input:text}).trim()!==oid)throw Error("Candidate object mismatch");
   const zero="0".repeat(oid.length);
   git(["update-index","-z","--index-info"],{index:privateIndex,input:"0 "+zero+"\t"+path+"\0"+"100644 "+oid+"\t"+path+"\0"});
   const fd=openSync(privateIndex,"r");try{fsyncSync(fd);}finally{closeSync(fd);}syncDir(opDir(id));
   if(!readIndex().equals(bytes))throw Error("Live index bytes changed");
   return git(["ls-files","--stage","-z"],{index:privateIndex});
  },
  finish:async outcome=>exclusive(record(outcome.id,"outcome"),JSON.stringify(outcome)),
  readOutcome:async id=>readJson(record(id,"outcome")),
  inspect:()=>readdirSync(base).filter(validId).map(id=>({id,intent:readJson(record(id,"intent")),outcome:readJson(record(id,"outcome"))})),
  inspectRecovery:async id=>{
   try{
    const intent=readJson(record(id,"intent")),outcome=readJson(record(id,"outcome")),plan=readJson(planPath);
    if(!intent||!plan||intent.planFingerprint!==plan.fingerprint||intent.id!==id||intent.path!==plan.path)throw Error("Intent or archived plan missing or mismatched");
    const privateIndex=join(opDir(id),"index"),st=lstatSync(privateIndex);
    if(!st.isFile()||st.isSymbolicLink())throw Error("Private index missing or unsafe");
    const entries=git(["ls-files","--stage","-z"],{index:privateIndex});
    verifyPreparedIndex(intent.before.index,entries,plan.path,plan.expectedOids,intent.candidateOid);
    const fp=await gitScopeFingerprint(entries);
    if(outcome?.state==="prepared-index"&&outcome.indexFingerprint!==fp)throw Error("Prepared index fingerprint mismatch");
    const unchanged=JSON.stringify(await snapshot(intent.path))===JSON.stringify(intent.before);
    return {id,state:"verified-private-index",liveSnapshotMatches:unchanged,terminalOutcome:outcome?.state??null,detail:"Inspection only; no record or live index changed"};
   }catch(e){return {id,state:"needs-review",liveSnapshotMatches:null,detail:e.message};}
  }
 };
}
