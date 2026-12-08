/* Shared desktop/Node lease store. Inject Node fs/path so browser bundles never
 * resolve Node modules. A managed workspace marker is explicit opt-in.
 * This is cooperative, not a guarantee against arbitrary filesystem writers. */
import {withWorkspaceLease} from "./workspace_lease.ts";
import type {WorkspaceLeaseRecord,WorkspaceLeaseStore} from "./workspace_lease.ts";
export const WORKSPACE_COORDINATION_MARKER=".mdse/workspace-coordination.json";
export const WORKSPACE_ENROLLMENT_POLICY=".mdse-workspace.json";
export const WORKSPACE_LEASE_PATH=".mdse/workspace-lease.json";
type WorkspaceFs=typeof import("node:fs");
type WorkspacePath=typeof import("node:path");
/** Check the actual existing directory before any journal/target creation.
 * Directory flush failure is a capability failure, never a successful sync.
 * A successful probe is not proof against arbitrary hardware/power loss. */
export function assertDirectoryDurability(fs:WorkspaceFs,dir:string):void {
 try{
  const fd=fs.openSync(dir,"r");try{fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
 }catch(e){
  const code=(e as NodeJS.ErrnoException)?.code??"unknown";
  throw Error("Managed write blocked: directory durability unavailable ("+code+"). Read-only review remains available; no fallback write.");
 }
}
function coordinationStat(fs:WorkspaceFs,p:string){
 try{return fs.lstatSync(p);}catch(e){if((e as NodeJS.ErrnoException).code==="ENOENT")return null;throw e;}
}
function coordinationRead(fs:WorkspaceFs,p:string):string|null{
 const st=coordinationStat(fs,p);if(!st)return null;
 if(st.isSymbolicLink()||!st.isFile()||st.size>16384)throw Error("Unsafe workspace coordination record");
 return fs.readFileSync(p,"utf8");
}
export function workspaceCoordination(fs:WorkspaceFs,path:WorkspacePath,root:string){
 const canonical=fs.realpathSync(root),folder=path.join(canonical,".mdse"),marker=path.join(canonical,WORKSPACE_COORDINATION_MARKER),lock=path.join(canonical,WORKSPACE_LEASE_PATH),policy=path.join(canonical,WORKSPACE_ENROLLMENT_POLICY);
 function exactName(parent:string,name:string){
  if(fs.readdirSync(parent).some(n=>n!==name&&n.normalize("NFKC").toLowerCase()===name.normalize("NFKC").toLowerCase()))throw Error("Workspace enrollment path alias: "+name);
 }
 function rootIdentity(){
  const s=coordinationStat(fs,canonical);
  if(!s||!s.isDirectory()||s.isSymbolicLink())throw Error("Workspace root changed");
  return fs.realpathSync(canonical);
 }
 function checkFolder(create=false){
  exactName(canonical,".mdse");
  let st=coordinationStat(fs,folder);
  if(!st&&create){try{fs.mkdirSync(folder,{mode:0o700});}catch(e){if((e as NodeJS.ErrnoException).code!=="EEXIST")throw e;}st=coordinationStat(fs,folder);}
  if(st&&(!st.isDirectory()||st.isSymbolicLink()))throw Error("Unsafe workspace coordination folder");
 }
 function enrollmentSnapshot(){
  checkFolder();exactName(canonical,WORKSPACE_ENROLLMENT_POLICY);exactName(canonical,".git");
  if(coordinationStat(fs,folder))exactName(folder,"workspace-coordination.json");
  const raw=coordinationRead(fs,marker),shared=coordinationRead(fs,policy),git=coordinationStat(fs,path.join(canonical,".git"));
  if(git&&(git.isSymbolicLink()||(!git.isDirectory()&&!git.isFile())))throw Error("Unsafe Git workspace marker");
  const rootPath=rootIdentity();
  if(raw===null){
   if(shared!==null||git)throw Error("Workspace enrollment required: local managed marker missing. No legacy fallback.");
   return {managed:false,rootPath,marker:null,policy:null,uid:null};
  }
  const m=JSON.parse(raw);
  if(m?.mode!=="managed"||![1,2].includes(m.schema))throw Error("Unknown workspace coordination marker");
  if(shared===null){
   if(m.schema!==1)throw Error("Shared workspace enrollment policy missing. No legacy fallback.");
   return {managed:true,rootPath,marker:raw,policy:null,uid:null}; // legacy schema 1; explicit migration required
  }
  const p=JSON.parse(shared);
  const validUid=(v:unknown)=>typeof v==="string"&&/^\d{17}[a-z-]{13}$/.test(v);
  const validEnrollment=(v:unknown)=>typeof v==="string"&&/^[A-Za-z0-9_-]{12,100}$/.test(v);
  if(p?.schema!==1||p.mode!=="managed"||!validUid(p.vaultUid)||!validEnrollment(p.enrollmentId)||m.schema!==2||m.vaultUid!==p.vaultUid||m.enrollmentId!==p.enrollmentId)throw Error("Workspace enrollment policy and local marker disagree");
  exactName(canonical,".vault.yaml");
  const yaml=coordinationRead(fs,path.join(canonical,".vault.yaml"));
  const candidates=yaml===null?[]:yaml.split(/\r?\n/).filter(line=>/^\s*(?:vault_uid|["']vault_uid["'])\s*:/.test(line));
  const uid=candidates.length===1?/^vault_uid:\s*(\d{17}[a-z-]{13})\s*$/.exec(candidates[0]!)?.[1]:undefined;
  if(uid!==p.vaultUid)throw Error("Workspace vault UID differs from enrollment policy");
  return {managed:true,rootPath,marker:raw,policy:shared,uid};
 }
 function managed(){return enrollmentSnapshot().managed;}
 // Local draft writes are deliberately separate from governed mutations.
 // They still honor the shared lease in Git/policy/marker-backed workspaces.
 function requiresCoordination(){
  checkFolder();exactName(canonical,WORKSPACE_ENROLLMENT_POLICY);exactName(canonical,".git");
  if(coordinationStat(fs,folder))exactName(folder,"workspace-coordination.json");
  return !!(coordinationStat(fs,marker)||coordinationStat(fs,policy)||coordinationStat(fs,path.join(canonical,".git")));
 }
 const read=async():Promise<WorkspaceLeaseRecord|null>=>{
  checkFolder();if(coordinationStat(fs,folder))exactName(folder,"workspace-lease.json");const raw=coordinationRead(fs,lock);if(raw===null)return null;
  const r=JSON.parse(raw) as WorkspaceLeaseRecord;
  if(!r||r.schema!==1||!/^[A-Za-z0-9_-]{12,100}$/.test(r.id)||!/^[A-Za-z0-9_-]{3,80}$/.test(r.actor)||typeof r.operation!=="string"||!/^[A-Za-z0-9_-]{1,100}$/.test(r.operation)||typeof r.at!=="string"||!Number.isFinite(Date.parse(r.at)))throw Error("Invalid workspace lease; inspect before proceeding");
  return r;
 };
 const store:WorkspaceLeaseStore={
  acquire:async(record)=>{
   checkFolder(true);exactName(folder,"workspace-lease.json");
   let fd:number;
   try{fd=fs.openSync(lock,"wx",0o600);}catch(e){if((e as NodeJS.ErrnoException).code==="EEXIST")return false;throw e;}
   try{fs.writeFileSync(fd,JSON.stringify(record));fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
   // Do not claim power-loss durability of the directory entry on every OS.
   return true;
  },
  read,
  release:async record=>{
   if(JSON.stringify(await read())!==JSON.stringify(record))throw Error("Lease changed; preserve current owner");
   fs.unlinkSync(lock);
  }
 };
 async function run<T>(actor:string,operation:string,work:()=>Promise<T>):Promise<T>{
  const expected=enrollmentSnapshot();
  const assertEnrollment=()=>{if(JSON.stringify(enrollmentSnapshot())!==JSON.stringify(expected))throw Error("Workspace enrollment changed during operation; preserve evidence");};
  if(!expected.managed&&await read()===null){assertEnrollment();const result=await work();assertEnrollment();return result;}
  const record:WorkspaceLeaseRecord={schema:1,id:crypto.randomUUID(),actor,operation,at:new Date().toISOString()};
  return withWorkspaceLease(store,record,async assertOwned=>{await assertOwned();assertEnrollment();const result=await work();await assertOwned();assertEnrollment();return result;});
 }
 async function runLocalDraft<T>(actor:string,operation:"flow-db-save"|"test-db-save",work:()=>Promise<T>):Promise<T>{
  if(operation!=="flow-db-save"&&operation!=="test-db-save")throw Error("Unsupported local draft operation");
  if(!requiresCoordination()&&await read()===null)return work();
  const record:WorkspaceLeaseRecord={schema:1,id:crypto.randomUUID(),actor,operation,at:new Date().toISOString()};
  return withWorkspaceLease(store,record,async assertOwned=>{await assertOwned();const result=await work();await assertOwned();return result;});
 }
 async function diagnose(){
  try{
   const enrolled=managed(),record=await read();
   return {state:record?"occupied":enrolled?"available":"legacy",managed:enrolled,record,detail:record?"Lease present; age does not prove abandonment. No automatic removal.":enrolled?"No lease observed; not a reservation or proof of exclusive access.":"Workspace not enrolled in cooperative coordination."};
  }catch(e){return {state:"review",managed:null,record:null,detail:e instanceof Error?e.message:String(e)};}
 }
 return {managed,requiresCoordination,store,run,runLocalDraft,diagnose};
}
