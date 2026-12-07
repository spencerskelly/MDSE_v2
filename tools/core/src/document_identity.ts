/* Shared byte identity and bounded readback. No content deletion or aliasing. */
export async function documentContentHash(bytes:Uint8Array):Promise<string>{
 return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new Uint8Array(bytes))),v=>v.toString(16).padStart(2,"0")).join("");
}
export function documentSafeRelative(path:string):boolean{
 return !!path&&!path.startsWith("/")&&!path.includes("\\")&&!/[<>:"|?*\x00-\x1f\x7f]/.test(path)&&path.split("/").every(p=>!!p&&!p.startsWith(".")&&!p.endsWith(".")&&!p.endsWith(" ")&&!/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(p));
}
export interface DocumentIdentity {sha256:string;size:number}
export async function verifyDocumentBytes(bytes:Uint8Array|null,expected:DocumentIdentity):Promise<boolean>{
 return bytes!==null&&bytes.length===expected.size&&await documentContentHash(bytes)===expected.sha256;
}
export interface DocumentInventoryCandidate {root:string;file:string;size:number;mtime:number}
export interface DocumentInventoryResult extends DocumentInventoryCandidate {sha256:string|null;state:"verified"|"held";reason:string}
export interface DocumentInventoryHost {fingerprint(entry:DocumentInventoryCandidate):Promise<DocumentIdentity>}
export async function fingerprintDocumentInventory(entries:readonly DocumentInventoryCandidate[],host:DocumentInventoryHost,progress?:(done:number,total:number)=>void,limit=10000):Promise<DocumentInventoryResult[]>{
 if(!Number.isSafeInteger(limit)||limit<1||limit>10000||entries.length>limit)throw Error("Inventory exceeds selected scan limit; narrow the scope");
 const result:DocumentInventoryResult[]=[],seen=new Set<string>();
 for(const entry of entries){
  const key=entry.root.toLowerCase()+":"+entry.file.normalize("NFKC").toLowerCase();
  if(!entry.root||!documentSafeRelative(entry.file)||seen.has(key)){result.push({...entry,sha256:null,state:"held",reason:"Unsafe or colliding inventory path"});continue;}
  seen.add(key);
  try{const identity=await host.fingerprint(entry);if(!/^[a-f0-9]{64}$/.test(identity.sha256)||!Number.isSafeInteger(identity.size)||identity.size<0)throw Error("Invalid content identity");result.push({...entry,size:identity.size,sha256:identity.sha256,state:"verified",reason:"Content read and fingerprinted"});}
  catch(e){result.push({...entry,sha256:null,state:"held",reason:e instanceof Error?e.message:String(e)});}
  progress?.(result.length,entries.length);
 }
 return result;
}
export function documentDuplicateGroups(rows:readonly DocumentInventoryResult[]){
 const groups=new Map<string,DocumentInventoryResult[]>();
 for(const row of rows)if(row.state==="verified"&&row.sha256){const key=row.sha256+":"+row.size;const group=groups.get(key)??[];group.push(row);groups.set(key,group);}
 return [...groups.values()].filter(g=>g.length>1).sort((a,b)=>b.length-a.length||a[0]!.file.localeCompare(b[0]!.file));
}
