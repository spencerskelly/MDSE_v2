/* Local deployment records. No automatic rollback, retry or repair.
 * Browser record creation is guarded/readback only, not exclusive or durable.
 * This module is intentionally host-independent. */
import {txValidate} from "./transaction.ts";
import type {TxMeta,TxWrite,TxReceipt} from "./transaction.ts";
export const DEPLOYMENT_JOURNAL_ROOT=".mdse/deployment-journal";
export const DEPLOYMENT_RECORD_LIMIT=64*1024*1024;
export interface DeploymentJournalReader{
 list():Promise<readonly string[]>;
 read(path:string):Promise<string|null>;
}
export interface DeploymentIntent{schema:1;kind:"vault-update";meta:TxMeta;operations:readonly TxWrite<string>[]}
const deploymentId=/^TX-\d+-[a-f0-9]{16}$/;
export function deploymentJournalPath(id:string,kind:"intent"|"receipt"){
 if(!deploymentId.test(id))throw Error("Invalid deployment operation ID");
 return DEPLOYMENT_JOURNAL_ROOT+"/"+id+"."+kind+".json";
}
export async function inspectDeploymentJournal(store:DeploymentJournalReader){
 const names=await store.list(),ids=new Set<string>(),holds:{id:string;detail:string}[]=[];
 if(names.length>2000)throw Error("Deployment journal listing limit exceeded");
 for(const name of names){
  const m=/^(TX-\d+-[a-f0-9]{16})\.(intent|receipt)\.json$/.exec(name);
  if(!m)throw Error("Unexpected deployment journal entry: "+name);
  ids.add(m[1]!);
 }
 for(const id of [...ids].sort()){
  try{
   const raw=await store.read(deploymentJournalPath(id,"intent")),terminal=await store.read(deploymentJournalPath(id,"receipt"));
   if(raw===null||raw.length>DEPLOYMENT_RECORD_LIMIT)throw Error("Missing or oversized deployment intent");
   const p=JSON.parse(raw) as DeploymentIntent;
   if(p.schema!==1||p.kind!=="vault-update"||p.meta?.id!==id||!p.meta.actor||!Array.isArray(p.operations)||!p.operations.length||p.operations.length>2000)throw Error("Invalid deployment intent");
   txValidate(p.operations);
   if(p.operations.some(w=>!(w.before===null||typeof w.before==="string")||typeof w.after!=="string"||w.before===w.after||w.path.normalize("NFKC").toLowerCase().startsWith(".mdse/")))throw Error("Invalid deployment target or retained image");
   if(terminal===null)throw Error("Deployment has no verified completion receipt");
   const r=JSON.parse(terminal) as TxReceipt,targets=p.operations.map(w=>w.path);
   if(r.id!==id||r.state!=="completed"||JSON.stringify(r.attempted)!==JSON.stringify(targets)||JSON.stringify(r.verified)!==JSON.stringify(targets)||!Array.isArray(r.conflicts)||r.conflicts.length)throw Error("Invalid deployment completion receipt");
  }catch(e){holds.push({id,detail:e instanceof Error?e.message:String(e)});}
 }
 return holds;
}
