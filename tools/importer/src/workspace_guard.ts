/* File System Access API cannot guarantee exclusive creation across Node writers.
 * Managed vaults are preview/export only in the browser. Never create a lock
 * using getFileHandle({create:true}) — it is not create-exclusive. */
export async function browserWorkspaceWritable(root:Pick<FileSystemDirectoryHandle,"getDirectoryHandle">):Promise<void>{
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
