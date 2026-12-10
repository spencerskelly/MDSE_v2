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


import {LEGACY_BROWSER_RECORD_LIMIT} from "../../core/src/legacy_import_journal.ts";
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
 for(const parts of [[".mdse","enrollment-journal"],[".mdse","document-operations"],[".mdse","sync-journal"],[".git","mdse-private-stage"]]){
  const dir=await browserGuardFolder(root,parts);
  if(!dir)continue;
  for await(const _entry of (dir as unknown as {entries():AsyncIterable<[string,FileSystemHandle]>}).entries())throw Error("Desktop journal evidence present: "+parts.join("/")+". Direct browser writes disabled; preview/export and use desktop review.");
 }
}
/** Outer boundary only, before a new browser journal is created. Operation logs,
 * import receipts and earlier browser import records no longer stop a run here:
 * browserImportHolds turns them into note-level holds (IMP-143, D-0201). */
export async function browserAllJournalsReady(root:BrowserGuardDirectory):Promise<void>{
 await browserWorkspaceWritable(root);
 await browserNativeJournalReady(root);
 await browserDeploymentReady(root);
}
import {browserNoteHolds} from "../../core/src/browser_journal_holds.ts";
import type {BrowserJournalStore,BrowserJournalEntry,NoteHold} from "../../core/src/browser_journal_holds.ts";
export function browserJournalStore(root:BrowserGuardDirectory):BrowserJournalStore{
 const folder=async(rel:string)=>browserGuardFolder(root,rel.split("/"));
 return {
  list:async(rel:string)=>{
   const dir=await folder(rel);if(!dir)return [];
   const out:BrowserJournalEntry[]=[];
   for await(const [name,h] of (dir as unknown as {entries():AsyncIterable<[string,FileSystemHandle]>}).entries()){out.push({name,kind:h.kind});if(out.length>10000)throw Error("Journal inventory exceeds inspection limit: "+rel);}
   return out;
  },
  read:async(rel:string)=>{
   const parts=rel.split("/"),dir=await folder(parts.slice(0,-1).join("/"));if(!dir)return null;
   try{
    const file=await (await dir.getFileHandle(parts.at(-1)!)).getFile();
    if(file.size>LEGACY_BROWSER_RECORD_LIMIT)throw Error("Journal record oversized: "+rel);
    return new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer());
   }catch(e){if((e as DOMException).name==="NotFoundError"||(e as DOMException).name==="TypeMismatchError")return null;throw e;}
  }
 };
}
/** Note-level holds from unfinished operations; finished logs and receipts give none. */
export async function browserImportHolds(root:BrowserGuardDirectory):Promise<NoteHold[]>{
 return browserNoteHolds(browserJournalStore(root));
}
