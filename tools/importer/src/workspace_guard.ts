/* File System Access API cannot guarantee exclusive creation across Node writers.
 * Managed vaults are preview/export only in the browser. Never create a lock
 * using getFileHandle({create:true}) — it is not create-exclusive. */
export async function browserWorkspaceWritable(root:Pick<FileSystemDirectoryHandle,"getDirectoryHandle"|"getFileHandle">):Promise<void>{
 try{await root.getFileHandle(".mdse-workspace.json");throw Error("Shared workspace enrollment present: direct browser writes disabled.");}
 catch(e){if((e as DOMException).name!=="NotFoundError")throw e;}
 try{await root.getDirectoryHandle(".git");throw Error("Git-backed workspace requires desktop enrollment: direct browser writes disabled.");}
 catch(e){if((e as DOMException).name==="TypeMismatchError")throw Error("Cannot establish browser journal safety for linked Git workspace; direct browser writes disabled.");if((e as DOMException).name!=="NotFoundError")throw e;}
 let dir:FileSystemDirectoryHandle;
 try{dir=await root.getDirectoryHandle(".mdse");}catch(e){if((e as DOMException).name==="NotFoundError")return;throw Error("Cannot inspect workspace coordination directory");}
 for(const name of ["workspace-coordination.json","workspace-lease.json"]){
  try{await dir.getFileHandle(name);}
  catch(e){if((e as DOMException).name==="NotFoundError")continue;throw Error("Cannot establish browser workspace write safety");}
  throw Error("Managed or occupied workspace: direct browser writes disabled. Preview or export a ZIP; use a coordinated desktop import workflow.");
 }
}

/** Separate outer preflight; never run inside a deployment's own writes. */
import {inspectDeploymentJournal,DEPLOYMENT_RECORD_LIMIT} from "../../core/src/deployment_journal.ts";
export async function browserDeploymentReady(root:Pick<FileSystemDirectoryHandle,"getDirectoryHandle">):Promise<void>{
 let dir:FileSystemDirectoryHandle;
 try{dir=await (await root.getDirectoryHandle(".mdse")).getDirectoryHandle("deployment-journal");}
 catch(e){if((e as DOMException).name==="NotFoundError")return;throw Error("Cannot inspect deployment journal");}
 const list=async()=>{
  const names:string[]=[];
  for await(const [name,h] of (dir as unknown as {entries():AsyncIterable<[string,FileSystemHandle]>}).entries()){
   if(h.kind!=="file")throw Error("Unexpected deployment journal folder");
   names.push(name);if(names.length>2000)throw Error("Deployment journal listing limit exceeded");
  }
  return names;
 };
 const read=async(path:string)=>{
  try{const f=await (await dir.getFileHandle(path.split("/").at(-1)!)).getFile();
   if(f.size>DEPLOYMENT_RECORD_LIMIT)throw Error("Deployment journal record oversized");
   return new TextDecoder("utf-8",{fatal:true,ignoreBOM:true}).decode(await f.arrayBuffer());
  }catch(e){if((e as DOMException).name==="NotFoundError")return null;throw e;}
 };
 const holds=await inspectDeploymentJournal({list,read});
 if(holds.length)throw Error("Unresolved deployment evidence: "+holds.slice(0,5).map(h=>h.id+" "+h.detail).join("; "));
}


import {inspectLegacyBrowserImports,LEGACY_BROWSER_IMPORT_ROOT,LEGACY_BROWSER_RECORD_LIMIT} from "../../core/src/legacy_import_journal.ts";
type BrowserGuardDirectory=Pick<FileSystemDirectoryHandle,"getDirectoryHandle"|"getFileHandle">;
async function browserGuardFolder(root:BrowserGuardDirectory,parts:string[]):Promise<FileSystemDirectoryHandle|null>{
 let dir=root;
 try{for(const part of parts)dir=await dir.getDirectoryHandle(part);return dir as FileSystemDirectoryHandle;}
 catch(e){if((e as DOMException).name==="NotFoundError")return null;throw Error("Cannot establish browser journal safety: "+parts.join("/"));}
}
/** Native journal presence is an explicit desktop handoff even if a managed
 * marker is missing. Browser cannot validate native binary/Git evidence.
 * Empty native directories are permitted; a linked Git marker is held. */
export async function browserNativeJournalReady(root:BrowserGuardDirectory):Promise<void>{
 for(const parts of [["_ops","Transactions"],["_ops","ImportReceipts"],[".mdse","enrollment-journal"],[".mdse","document-operations"],[".mdse","sync-journal"],[".git","mdse-private-stage"]]){
  const dir=await browserGuardFolder(root,parts);
  if(!dir)continue;
  for await(const _entry of (dir as unknown as {entries():AsyncIterable<[string,FileSystemHandle]>}).entries())throw Error("Desktop journal evidence present: "+parts.join("/")+". Direct browser writes disabled; preview/export and use desktop review.");
 }
}
/** Outer boundary only, before a new browser journal is created. */
export async function browserAllJournalsReady(root:BrowserGuardDirectory):Promise<void>{
 await browserWorkspaceWritable(root);
 await browserNativeJournalReady(root);
 await browserDeploymentReady(root);
 const dir=await browserGuardFolder(root,LEGACY_BROWSER_IMPORT_ROOT.split("/"));
 if(!dir)return;
 const result=await inspectLegacyBrowserImports({
  list:async()=>{
   const entries:{name:string;kind:"file"|"directory"}[]=[];
   for await(const [name,h] of (dir as unknown as {entries():AsyncIterable<[string,FileSystemHandle]>}).entries()){
    entries.push({name,kind:h.kind});if(entries.length>10000)throw Error("Legacy import inventory exceeds inspection limit");
   }
   return entries;
  },
  read:async(folder,name)=>{
   try{
    const file=await (await (await dir.getDirectoryHandle(folder)).getFileHandle(name)).getFile();
    if(file.size>LEGACY_BROWSER_RECORD_LIMIT)throw Error("Browser import record oversized");
    return new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer());
   }catch(e){if((e as DOMException).name==="NotFoundError")return null;throw e;}
  }
 });
 if(result.holds.length)throw Error("Unresolved browser import evidence: "+result.holds.slice(0,5).map(h=>h.id+" "+h.detail).join("; "));
}
