/* Shared desktop/Node lease store. Inject Node fs/path so browser bundles never
 * resolve Node modules. A managed workspace marker is explicit opt-in.
 * This is cooperative, not a guarantee against arbitrary filesystem writers. */
import {withWorkspaceLease} from "./workspace_lease.ts";
import type {WorkspaceLeaseRecord,WorkspaceLeaseStore} from "./workspace_lease.ts";
export const WORKSPACE_COORDINATION_MARKER=".mdse/workspace-coordination.json";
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
 const canonical=fs.realpathSync(root),folder=path.join(canonical,".mdse"),marker=path.join(canonical,WORKSPACE_COORDINATION_MARKER),lock=path.join(canonical,WORKSPACE_LEASE_PATH);
 function checkFolder(create=false){
  let st=coordinationStat(fs,folder);
  if(!st&&create){try{fs.mkdirSync(folder,{mode:0o700});}catch(e){if((e as NodeJS.ErrnoException).code!=="EEXIST")throw e;}st=coordinationStat(fs,folder);}
  if(st&&(!st.isDirectory()||st.isSymbolicLink()))throw Error("Unsafe workspace coordination folder");
 }
 function managed(){
  checkFolder();const raw=coordinationRead(fs,marker);
  if(raw===null)return false;
  const m=JSON.parse(raw);if(m?.schema!==1||m.mode!=="managed")throw Error("Unknown workspace coordination marker");
  return true;
 }
 const read=async():Promise<WorkspaceLeaseRecord|null>=>{
  checkFolder();const raw=coordinationRead(fs,lock);if(raw===null)return null;
  const r=JSON.parse(raw) as WorkspaceLeaseRecord;
  if(!r||r.schema!==1||!/^[A-Za-z0-9_-]{12,100}$/.test(r.id)||!/^[A-Za-z0-9_-]{3,80}$/.test(r.actor)||typeof r.operation!=="string"||!/^[A-Za-z0-9_-]{1,100}$/.test(r.operation)||typeof r.at!=="string"||!Number.isFinite(Date.parse(r.at)))throw Error("Invalid workspace lease; inspect before proceeding");
  return r;
 };
 const store:WorkspaceLeaseStore={
  acquire:async(record)=>{
   checkFolder(true);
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
  // Legacy vaults retain existing behavior. Never ignore an existing lock.
  if(!managed()&&await read()===null)return work();
  const record:WorkspaceLeaseRecord={schema:1,id:crypto.randomUUID(),actor,operation,at:new Date().toISOString()};
  return withWorkspaceLease(store,record,async assertOwned=>{await assertOwned();const result=await work();await assertOwned();return result;});
 }
 async function diagnose(){
  try{
   const enrolled=managed(),record=await read();
   return {state:record?"occupied":enrolled?"available":"legacy",managed:enrolled,record,detail:record?"Lease present; age does not prove abandonment. No automatic removal.":enrolled?"No lease observed; not a reservation or proof of exclusive access.":"Workspace not enrolled in cooperative coordination."};
  }catch(e){return {state:"review",managed:null,record:null,detail:e instanceof Error?e.message:String(e)};}
 }
 return {managed,store,run,diagnose};
}
