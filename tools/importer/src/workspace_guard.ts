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
