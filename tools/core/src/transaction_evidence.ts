/* Desktop-only durable evidence store; inject Node fs/path for browser bundles.
 * No journal cleanup or replay. A missing, malformed or conflict receipt blocks
 * another managed mutation. Trusted filesystem; no guarantee against external writers. */
import {assertDirectoryDurability} from "./workspace_coordination.ts";
import {Sha256} from "../../importer/src/sha256.ts";
import {documentSafeRelative} from "./document_identity.ts";
type EvidenceFs=typeof import("node:fs");
type EvidencePath=typeof import("node:path");
export interface TransactionTargetReview {path:string;state:"before"|"after"|"both"|"other"|"held";detail:string}
const evidenceId=/^TX-\d+-[a-f0-9]{16}(?:[a-f0-9]{16})?$/;
export function transactionEvidenceStore(fs:EvidenceFs,path:EvidencePath,vaultRoot:string){
 const root=fs.realpathSync(vaultRoot),base="_ops/Transactions",max=64*1024*1024;
 const stat=(p:string)=>{try{return fs.lstatSync(p);}catch(e){if((e as NodeJS.ErrnoException).code==="ENOENT")return null;throw e;}};
 const syncDir=(p:string)=>assertDirectoryDurability(fs,p);
 const assertWritable=()=>syncDir(root);
 const resolve=(rel:string,createParents=false)=>{
  if(!rel.startsWith(base+"/")&&rel!==base)throw Error("Outside evidence store");
  const parts=rel.split("/");if(parts.some(p=>!p||p==="."||p===".."||p.includes("\\")||/[\x00-\x1f]/.test(p)))throw Error("Unsafe evidence path");
  let at=root;
  for(const [i,part] of parts.entries()){
   if(fs.readdirSync(at).some(n=>n!==part&&n.normalize("NFKC").toLowerCase()===part.normalize("NFKC").toLowerCase()))throw Error("Evidence path alias");
   const parent=at;at=path.join(at,part);
   let s=stat(at);if(!s&&i<parts.length-1){if(!createParents)return null;fs.mkdirSync(at,{mode:0o700});syncDir(parent);s=stat(at);}
   if(s&&(s.isSymbolicLink()||(i<parts.length-1&&!s.isDirectory())))throw Error("Unsafe evidence path");
  }
  return at;
 };
 const read=(rel:string)=>{
  const p=resolve(rel);if(!p)return null;const s=stat(p);
  if(!s)return null;if(!s.isFile()||s.isSymbolicLink()||s.size>max)throw Error("Invalid evidence file");
  return new Uint8Array(fs.readFileSync(p));
 };
 const json=(rel:string)=>{const b=read(rel);return b===null?null:JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(b));};
 const list=()=>{
  const p=resolve(base);if(!p)return [];const s=stat(p);if(!s)return [];
  if(!s.isDirectory()||s.isSymbolicLink())throw Error("Unsafe evidence root");
  const names=fs.readdirSync(p);if(names.length>5000)throw Error("Transaction journal inspection limit exceeded");
  return names;
 };
 function inspectOne(id:string){
   try{
    if(!evidenceId.test(id))throw Error("Unrecognized transaction directory");
    const prepared=json(base+"/"+id+"/prepared.json"),receipt=json(base+"/"+id+"/receipt.json");
    if(!prepared||prepared.meta?.id!==id)throw Error("Prepared intent missing or invalid");
    if(prepared.kind==="binary-create-v1"||prepared.kind==="user-db-append-v1")validateBinaryArchive(id,prepared);
    if(!receipt||receipt.id!==id||!["completed","recovered","conflict"].includes(receipt.state)||!Array.isArray(receipt.attempted)||!Array.isArray(receipt.verified)||!Array.isArray(receipt.conflicts))throw Error("Terminal receipt missing or invalid");
    if(receipt.state==="conflict"||receipt.conflicts.length)throw Error("Unresolved transaction conflict");
    const operations=Array.isArray(prepared.operations)?prepared.operations.map((w:{path:string})=>w.path):typeof prepared.path==="string"?[prepared.path]:null;
    if(!operations||operations.some((p:unknown)=>typeof p!=="string")||new Set(operations).size!==operations.length)throw Error("Prepared targets invalid");
    if(receipt.attempted.some((p:unknown)=>!operations.includes(p))||receipt.verified.some((p:unknown)=>!receipt.attempted.includes(p)))throw Error("Receipt targets differ from intent");
    if(receipt.state==="completed"&&(JSON.stringify(receipt.verified)!==JSON.stringify(operations)||JSON.stringify(receipt.attempted)!==JSON.stringify(operations)))throw Error("Incomplete completion evidence");
    return {id,state:receipt.state as "completed"|"recovered",detail:"Terminal evidence present"};
   }catch(e){return {id,state:"review" as const,detail:e instanceof Error?e.message:String(e)};}
 }
 function validateBinaryArchive(id:string,p:any){
  const expected=base+"/"+id+"/after.bin";
  const validHash=(v:unknown)=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
  const validSize=(v:unknown)=>typeof v==="number"&&Number.isSafeInteger(v)&&v>0&&v<=25*1024*1024;
  const verify=(rel:string,size:number,hash:string)=>{
   const bytes=read(rel);
   if(bytes===null||bytes.length!==size||new Sha256().update(bytes).hex()!==hash)throw Error("Missing or corrupt retained binary image: "+rel);
  };
  if(typeof p.path!=="string"||!documentSafeRelative(p.path)||p.path.normalize("NFKC").toLowerCase().startsWith("_ops/transactions/")||!validHash(p.afterHash)||p.afterArchive!==expected||!validSize(p.afterSize))throw Error("Invalid retained binary intent");
  if(p.kind==="user-db-append-v1"){
   if(p.dataType!=="review-observation"||typeof p.owner!=="string"||!/^[a-z0-9][a-z0-9_-]{2,39}$/.test(p.owner)||/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(p.owner)||p.meta.actor!==p.owner||p.path!=="_ops/Databases/"+p.dataType+"/"+p.owner+".db")throw Error("Invalid retained shard owner or scope");
   if(p.beforeHash===null){
    if(p.beforeArchive!==null||p.beforeSize!==null)throw Error("Invalid absent shard baseline");
   }else{
    const prior=base+"/"+id+"/before.db";
    if(!validHash(p.beforeHash)||!validSize(p.beforeSize)||p.beforeArchive!==prior||p.beforeHash===p.afterHash)throw Error("Invalid retained shard baseline");
    verify(prior,p.beforeSize,p.beforeHash);
   }
  }else if(p.beforeHash!==null)throw Error("Invalid retained binary creation baseline");
  verify(expected,p.afterSize,p.afterHash);
 }
 function inspect(){return list().map(inspectOne);}
 // Read-only inspection of a retained plan. Never synthesize a terminal receipt.
 async function review(id:string){
  if(!evidenceId.test(id))throw Error("Invalid transaction identity");
  const preparedBytes=read(base+"/"+id+"/prepared.json"),receiptBytes=read(base+"/"+id+"/receipt.json");
  const prepared=preparedBytes===null?null:JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(preparedBytes));
  if(!prepared||prepared.meta?.id!==id)throw Error("Prepared transaction missing or invalid");
  const historical=inspectOne(id);
  const targets:TransactionTargetReview[]=[];
  const current= (rel:string,binary=false):Uint8Array|null=>{
   if(!rel||rel.startsWith("/")||rel.includes("\\")||/[<>:"|?*\x00-\x1f\x7f]/.test(rel)||rel.split("/").some(p=>!p||p.startsWith(".")||p.endsWith(".")||p.endsWith(" "))||rel.toLowerCase().startsWith("_ops/transactions/"))throw Error("Unsafe target path");
   if(!binary&&!/\.(md|json|db)$/i.test(rel))throw Error("Unsupported target type");
   if(binary&&!documentSafeRelative(rel))throw Error("Unsafe binary target");
   let at=root;
   for(const [i,part] of rel.split("/").entries()){
    if(fs.readdirSync(at).some(n=>n!==part&&n.normalize("NFKC").toLowerCase()===part.normalize("NFKC").toLowerCase()))throw Error("Target path alias");
    at=path.join(at,part);const s=stat(at);if(!s)return null;
    if(s.isSymbolicLink()||(i<rel.split("/").length-1&&!s.isDirectory()))throw Error("Unsafe target path");
   }
   const s=stat(at);if(!s||!s.isFile()||s.size>max)throw Error("Unsafe or oversized target");
   return new Uint8Array(fs.readFileSync(at));
  };
  const result=(p:string,b:boolean,a:boolean):TransactionTargetReview=>({path:p,state:b&&a?"both":b?"before":a?"after":"other",detail:b||a?"Current content matches retained witness":"Unexpected content preserved; inspect manually"});
  if(Array.isArray(prepared.operations)){
   if(prepared.operations.length>25000)throw Error("Transaction target inspection limit exceeded");
   const seen=new Set<string>();
   for(const w of prepared.operations){
    if(!w||typeof w.path!=="string"||seen.has(w.path.normalize("NFKC").toLowerCase())||!(w.before===null||typeof w.before==="string")||!(w.after===null||typeof w.after==="string"))throw Error("Invalid retained text operation");
    seen.add(w.path.normalize("NFKC").toLowerCase());
    try{const bytes=current(w.path),text=bytes===null?null:new TextDecoder("utf-8",{fatal:true,ignoreBOM:true}).decode(bytes);targets.push(result(w.path,text===w.before,text===w.after));}
    catch(e){targets.push({path:w.path,state:"held",detail:e instanceof Error?e.message:String(e)});}
   }
  }else if(typeof prepared.path==="string"&&/^[a-f0-9]{64}$/.test(prepared.afterHash??"")&&(prepared.beforeHash===null||/^[a-f0-9]{64}$/.test(prepared.beforeHash??""))){
   try{if(prepared.kind==="binary-create-v1"||prepared.kind==="user-db-append-v1")validateBinaryArchive(id,prepared);const bytes=current(prepared.path,prepared.kind==="binary-create-v1"),hash=bytes===null?null:Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new Uint8Array(bytes))),b=>b.toString(16).padStart(2,"0")).join("");targets.push(result(prepared.path,hash===prepared.beforeHash,hash===prepared.afterHash));}
   catch(e){targets.push({path:prepared.path,state:"held",detail:e instanceof Error?e.message:String(e)});}
  }else throw Error("Unsupported prepared intent format");
  const hash=async(b:Uint8Array|null)=>b===null?null:Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new Uint8Array(b))),v=>v.toString(16).padStart(2,"0")).join("");
  const preparedHash=await hash(preparedBytes),receiptHash=await hash(receiptBytes);
  if(preparedHash!==await hash(read(base+"/"+id+"/prepared.json"))||receiptHash!==await hash(read(base+"/"+id+"/receipt.json")))throw Error("Journal changed during inspection");
  const disposition=json(base+"/"+id+"/review.json");
  const reviewed=disposition!==null&&disposition.schema===1&&disposition.id===id&&disposition.preparedHash===preparedHash&&disposition.receiptHash===receiptHash&&["escalated","observed-before","observed-after"].includes(disposition.disposition)?disposition:null;
  return {id,historical,preparedHash,receiptHash,disposition:reviewed,dispositionPresent:disposition!==null,actor:typeof prepared.meta.actor==="string"?prepared.meta.actor:"unknown",at:typeof prepared.meta.at==="string"?prepared.meta.at:"",targets,checkedAt:new Date().toISOString()};
 }
 /** An explicit, immutable observation, not permission to replay or clear a
  * blocked transaction. Actor codes are local assertions, not authentication. */
 async function recordReview(id:string,expected:{preparedHash:string|null;receiptHash:string|null;targets:TransactionTargetReview[]},actor:string,reason:string){
  if(!/^[A-Za-z0-9_-]{3,80}$/.test(actor)||typeof reason!=="string"||!reason.trim()||reason.length>1000||/[\x00-\x1f\x7f]/.test(reason))throw Error("Explicit actor and single-line review reason required");
  const fresh=await review(id);
  if(fresh.historical.state!=="review"||fresh.dispositionPresent)throw Error("Only an unresolved, not-yet-reviewed intent can be recorded");
  if(!fresh.preparedHash||fresh.preparedHash!==expected.preparedHash||fresh.receiptHash!==expected.receiptHash||JSON.stringify(fresh.targets)!==JSON.stringify(expected.targets))throw Error("Transaction evidence changed; inspect again");
  const allBefore=fresh.targets.length>0&&fresh.targets.every(t=>t.state==="before"||t.state==="both");
  const allAfter=fresh.targets.length>0&&fresh.targets.every(t=>t.state==="after"||t.state==="both");
  const disposition=allAfter&&!allBefore?"observed-after":allBefore&&!allAfter?"observed-before":"escalated";
  const record={schema:1,id,actor,reason:reason.trim(),at:fresh.checkedAt,preparedHash:fresh.preparedHash,receiptHash:fresh.receiptHash,disposition,targets:fresh.targets,blocking:true};
  create(base+"/"+id+"/review.json",new TextEncoder().encode(JSON.stringify(record)));
  return record;
 }
 function assertClear(){const pending=inspect().filter(r=>r.state==="review");if(pending.length)throw Error("Unresolved transaction evidence: "+pending.map(r=>r.id).slice(0,5).join(", "));}
 function create(rel:string,bytes:Uint8Array){
  if(!/^_ops\/Transactions\/TX-\d+-[a-f0-9]{16}(?:[a-f0-9]{16})?\/(prepared\.json|receipt\.json|review\.json|before\.db|after\.bin)$/.test(rel)||bytes.length>max)throw Error("Invalid evidence destination or size");
  assertWritable(); // fail before creating any transaction folder or record
  const dest=resolve(rel,true);if(!dest)throw Error("Evidence destination unavailable");
  syncDir(path.dirname(dest));const fd=fs.openSync(dest,"wx",0o600);
  try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  syncDir(path.dirname(dest));const actual=read(rel);
  if(!actual||actual.length!==bytes.length||!actual.every((v,i)=>v===bytes[i]))throw Error("Evidence readback failed");
 }
 return {create,inspect,review,recordReview,assertClear,assertWritable};
}

/** Shared desktop application mutation gate. Invoke under existing workspace
 * coordination before any governed side effect. Inspection and local drafts
 * are separate calls, not an override of a failed gate. */
export function assertApplicationWriteReady(fs:EvidenceFs,path:EvidencePath,root:string,managed:boolean){
 const store=transactionEvidenceStore(fs,path,root);
 store.assertClear();
 if(managed)store.assertWritable();
 return store;
}
