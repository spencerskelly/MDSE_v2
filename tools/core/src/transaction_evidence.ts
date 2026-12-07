/* Desktop-only durable evidence store; inject Node fs/path for browser bundles.
 * No journal cleanup or replay. A missing, malformed or conflict receipt blocks
 * another managed mutation. Trusted filesystem; no guarantee against external writers. */
type EvidenceFs=typeof import("node:fs");
type EvidencePath=typeof import("node:path");
const evidenceId=/^TX-\d+-[a-f0-9]{16}(?:[a-f0-9]{16})?$/;
export function transactionEvidenceStore(fs:EvidenceFs,path:EvidencePath,vaultRoot:string){
 const root=fs.realpathSync(vaultRoot),base="_ops/Transactions",max=64*1024*1024;
 const stat=(p:string)=>{try{return fs.lstatSync(p);}catch(e){if((e as NodeJS.ErrnoException).code==="ENOENT")return null;throw e;}};
 const syncDir=(p:string)=>{const fd=fs.openSync(p,"r");try{fs.fsyncSync(fd);}finally{fs.closeSync(fd);}};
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
 function inspect(){
  return list().map(id=>{
   try{
    if(!evidenceId.test(id))throw Error("Unrecognized transaction directory");
    const prepared=json(base+"/"+id+"/prepared.json"),receipt=json(base+"/"+id+"/receipt.json");
    if(!prepared||prepared.meta?.id!==id)throw Error("Prepared intent missing or invalid");
    if(!receipt||receipt.id!==id||!["completed","recovered","conflict"].includes(receipt.state)||!Array.isArray(receipt.attempted)||!Array.isArray(receipt.verified)||!Array.isArray(receipt.conflicts))throw Error("Terminal receipt missing or invalid");
    if(receipt.state==="conflict"||receipt.conflicts.length)throw Error("Unresolved transaction conflict");
    const operations=Array.isArray(prepared.operations)?prepared.operations.map((w:{path:string})=>w.path):typeof prepared.path==="string"?[prepared.path]:null;
    if(!operations||operations.some((p:unknown)=>typeof p!=="string")||new Set(operations).size!==operations.length)throw Error("Prepared targets invalid");
    if(receipt.attempted.some((p:unknown)=>!operations.includes(p))||receipt.verified.some((p:unknown)=>!receipt.attempted.includes(p)))throw Error("Receipt targets differ from intent");
    if(receipt.state==="completed"&&(JSON.stringify(receipt.verified)!==JSON.stringify(operations)||JSON.stringify(receipt.attempted)!==JSON.stringify(operations)))throw Error("Incomplete completion evidence");
    return {id,state:receipt.state as "completed"|"recovered",detail:"Terminal evidence present"};
   }catch(e){return {id,state:"review" as const,detail:e instanceof Error?e.message:String(e)};}
  });
 }
 function assertClear(){const pending=inspect().filter(r=>r.state==="review");if(pending.length)throw Error("Unresolved transaction evidence: "+pending.map(r=>r.id).slice(0,5).join(", "));}
 function create(rel:string,bytes:Uint8Array){
  if(!/^_ops\/Transactions\/TX-\d+-[a-f0-9]{16}(?:[a-f0-9]{16})?\/(prepared\.json|receipt\.json|before\.db)$/.test(rel)||bytes.length>max)throw Error("Invalid evidence destination or size");
  const dest=resolve(rel,true);if(!dest)throw Error("Evidence destination unavailable");
  syncDir(path.dirname(dest));const fd=fs.openSync(dest,"wx",0o600);
  try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  syncDir(path.dirname(dest));const actual=read(rel);
  if(!actual||actual.length!==bytes.length||!actual.every((v,i)=>v===bytes[i]))throw Error("Evidence readback failed");
 }
 return {create,inspect,assertClear};
}
