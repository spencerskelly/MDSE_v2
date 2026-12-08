/* Private, local recoverable DB checkpoints. Not engineering publication
 * or a native durability guarantee. No automatic restore, reset or deletion.
 * Full database images are retained on first save and changed kept state.
 * Host must guard archive creation and read back exact bytes. */
import {documentContentHash,verifyDocumentBytes} from "./document_identity.ts";
export interface LocalDbSnapshotHost {
 read(path:string):Promise<Uint8Array|null>;
 retain(path:string,bytes:Uint8Array):Promise<void>;
 write(path:string,bytes:Uint8Array):Promise<void>;
}
const localDbLimit=64*1024*1024;
const localDbSame=(a:Uint8Array|null,b:Uint8Array|null)=>a===null||b===null?a===b:a.length===b.length&&a.every((v,i)=>v===b[i]);
export function localDbRecoveryRoot(path:string):string{
 if(path!==".mdse/workbench.db"&&path!==".mdse/testbench.db")throw Error("Unsupported local database path");
 return ".mdse/local-db-recovery/"+path.slice(6,-3);
}
export function localDbSnapshots(host:LocalDbSnapshotHost,path:string,loaded:Uint8Array|null,keptState:string){
 const root=localDbRecoveryRoot(path);
 let expected=loaded===null?null:new Uint8Array(loaded),kept=keptState,first=true,busy=false;
 async function archive(bytes:Uint8Array){
  if(!bytes.length||bytes.length>localDbLimit)throw Error("Local database checkpoint size outside supported range");
  const sha256=await documentContentHash(bytes),rel=root+"/"+sha256+".db";
  if(await host.read(rel)===null)await host.retain(rel,new Uint8Array(bytes));
  if(!await verifyDocumentBytes(await host.read(rel),{sha256,size:bytes.length}))throw Error("Local database checkpoint missing or corrupt: "+rel);
 }
 async function save(source:Uint8Array,nextKept:string){
  if(busy)throw Error("Local database snapshot busy");
  busy=true;
  try{
   const next=new Uint8Array(source);
   if(!next.length||next.length>localDbLimit)throw Error("Local database exceeds checkpoint size limit");
   if(!localDbSame(await host.read(path),expected))throw Error("Local database changed since load or last verified save; preserve files and review");
   if(first||kept!==nextKept){
    if(expected!==null)await archive(expected);
    await archive(next);
   }
   if(!localDbSame(await host.read(path),expected))throw Error("Local database changed during checkpoint; preserve files and review");
   if(!localDbSame(next,expected))await host.write(path,new Uint8Array(next));
   if(!localDbSame(await host.read(path),next))throw Error("Local database readback failed; retained checkpoints preserved");
   expected=next;kept=nextKept;first=false;
  }finally{busy=false;}
 }
 return {save};
}
