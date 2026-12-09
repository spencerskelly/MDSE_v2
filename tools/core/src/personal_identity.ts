/* Explicit SharePoint deployment profile. Local identity is a user assertion,
 * not authentication or a distributed lock. Never regenerate historical UIDs. */
export const PERSONAL_PEOPLE="99_System/04_People";
export function personalProfileUid(marker:string|null):string|null{
 const lines=(marker??"").split(/\r?\n/),profile=lines.filter(x=>/^\s*(?:collaboration|["']collaboration["'])\s*:/.test(x));
 if(!profile.length)return null;
 if(profile.length!==1||!/^collaboration:\s*sharepoint\s*$/.test(profile[0]!))throw Error("Unknown or ambiguous collaboration profile; review vault configuration");
 const u=lines.filter(x=>/^\s*(?:vault_uid|["']vault_uid["'])\s*:/.test(x));
 const uid=u.length===1?/^vault_uid:\s*(\d{17}[a-z-]{13})\s*$/.exec(u[0]!)?.[1]:null;
 if(!uid)throw Error("SharePoint profile requires a canonical initialized vault UID");
 return uid;
}
export interface PersonalPerson {name:string;code:string;path:string}
export interface PersonalIdentity {schema:1;vaultUid:string;name:string;code:string}
const personalNameKey=(s:string)=>s.trim().replace(/\s+/g," ").normalize("NFKC").toLowerCase();
const personalCodeValid=(s:string)=>/^[a-z][a-z-]{12}$/.test(s);
export function personalRegistry(files:Iterable<readonly [string,string]>):PersonalPerson[]{
 const out:PersonalPerson[]=[];
 for(const [path,text] of files){
  if(!path.startsWith(PERSONAL_PEOPLE+"/")||!path.endsWith(".md"))continue;
  const fm=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text)?.[1];if(!fm)continue;
  const codes=fm.split(/\r?\n/).filter(x=>/^\s*(?:authorCode|["']authorCode["'])\s*:/.test(x));
  if(!codes.length)continue;
  const code=codes.length===1?/^authorCode:\s*["']?([a-z-]{13})["']?\s*$/.exec(codes[0]!)?.[1]:null;
  const names=fm.split(/\r?\n/).filter(x=>/^\s*(?:name|["']name["'])\s*:/.test(x));
  let name=names.length===1?/^name:\s*(.+?)\s*$/.exec(names[0]!)?.[1]??"":"";
  if(name.startsWith('"')){try{name=JSON.parse(name);}catch{name="";}}else if(name.startsWith("'")&&name.endsWith("'"))name=name.slice(1,-1).replace(/''/g,"'");
  if(!code||!personalCodeValid(code)||typeof name!=="string"||!name.trim()||/[\x00-\x1f]/.test(name))throw Error("Malformed registered person: "+path);
  out.push({name,code,path});
 }
 return out;
}
export function requirePersonalPerson(rows:readonly PersonalPerson[],name:string,code?:string):PersonalPerson{
 const matches=rows.filter(r=>personalNameKey(r.name)===personalNameKey(name));
 if(matches.length!==1)throw Error("Expected one registered person for "+name+"; ask the vault administrator to register or resolve duplicates");
 const p=matches[0]!;
 if((code!==undefined&&p.code!==code)||rows.filter(r=>r.code===p.code).length!==1)throw Error("Author code collision or identity mismatch; administrator review required");
 return p;
}
export function validatePersonalIdentity(raw:unknown,uid:string,rows:readonly PersonalPerson[]):PersonalIdentity{
 const r=raw as Partial<PersonalIdentity>|null;
 if(!r||r.schema!==1||r.vaultUid!==uid||typeof r.name!=="string"||typeof r.code!=="string"||!personalCodeValid(r.code))throw Error("Invalid personal identity; preserve existing record and review");
 const p=requirePersonalPerson(rows,r.name,r.code);return {schema:1,vaultUid:uid,name:p.name,code:p.code};
}
export async function readPersonalRegistry(a:any):Promise<PersonalPerson[]>{
 if(!await a.exists(PERSONAL_PEOPLE))return [];
 const listing=await a.list(PERSONAL_PEOPLE),files:Array<[string,string]>=[];
 for(const p of listing.files as string[])if(p.endsWith(".md"))files.push([p,await a.read(p)]);
 return personalRegistry(files);
}
/** Filesystem adapters receive Node modules from the desktop shell. Browser
 * Importer uses only the pure registry/profile functions. */
export function personalLocalRoot(fs:any,path:any,base:string,vaultRoot:string,uid:string){
 if(!/^\d{17}[a-z-]{13}$/.test(uid)||!base||!path.isAbsolute(base))throw Error("Local application-data path unavailable");
 const local=fs.realpathSync(base),vault=fs.realpathSync(vaultRoot),root=path.join(local,"MDSE",uid),relative=path.relative(vault,root);
 if(!relative||!relative.startsWith(".."+path.sep)&&relative!==".."&&!path.isAbsolute(relative))throw Error("Personal storage must be outside the synchronized vault");
 return root;
}
export function personalStateAdapter(fs:any,path:any,root:string){
 const stat=(p:string)=>{try{return fs.lstatSync(p);}catch(e:any){if(e?.code==="ENOENT")return null;throw e;}};
 // Check every component including the local application-data path. No symlink
 // traversal, path escapes, silent reset or creation on read.
 const locate=(rel:string,parents=false):string=>{
  const parts=rel.split("/");if(parts.some(x=>!x||x==="."||x===".."||/[\\<>:"|?*\x00-\x1f]/.test(x)))throw Error("Unsafe personal path");
  const dest=path.join(root,...parts),parsed=path.parse(dest);let at=parsed.root;
  const components=dest.slice(parsed.root.length).split(path.sep);
  for(let i=0;i<components.length;i++){
   at=path.join(at,components[i]);const s=stat(at),last=i===components.length-1;
   if(s){if(s.isSymbolicLink()||!last&&!s.isDirectory())throw Error("Unsafe personal storage path");}
   else if(parents&&!last)fs.mkdirSync(at,{mode:0o700});
  }
  return dest;
 };
 const readBytes=(rel:string):Uint8Array=>{const p=locate(rel),s=stat(p);if(!s||!s.isFile()||s.isSymbolicLink()||s.nlink!==1||s.size>64*1024*1024)throw Error("Missing, unsafe or oversized personal file: "+rel);return new Uint8Array(fs.readFileSync(p));};
 const writeBytes=(rel:string,b:Uint8Array,exclusive=false)=>{
  const p=locate(rel,true),s=stat(p);if(s&&(!s.isFile()||s.isSymbolicLink()||s.nlink!==1))throw Error("Unsafe personal destination");
  if(b.length>64*1024*1024)throw Error("Personal file too large");
  const fd=fs.openSync(p,exclusive?"wx":"w",0o600);try{fs.writeFileSync(fd,b);fs.fsyncSync(fd);}finally{fs.closeSync(fd);}
  const actual=readBytes(rel);if(actual.length!==b.length||!actual.every((v,i)=>v===b[i]))throw Error("Personal file readback differs");
 };
 return {
  exists:async(rel:string)=>stat(locate(rel))!==null,
  mkdir:async(rel:string)=>{const p=locate(rel,true),s=stat(p);if(s&&!s.isDirectory())throw Error("Personal directory path occupied");if(!s)fs.mkdirSync(p,{mode:0o700});},
  list:async(rel:string)=>{const p=locate(rel),s=stat(p);if(!s)return {files:[],folders:[]};if(!s.isDirectory())throw Error("Personal directory unavailable");const files:string[]=[],folders:string[]=[];for(const e of fs.readdirSync(p,{withFileTypes:true})){if(e.isSymbolicLink())throw Error("Unexpected link in personal storage");(e.isDirectory()?folders:files).push(rel+"/"+e.name);}return {files,folders};},
  read:async(rel:string)=>new TextDecoder("utf-8",{fatal:true}).decode(readBytes(rel)),
  readBinary:async(rel:string)=>readBytes(rel).buffer,
  write:async(rel:string,s:string)=>writeBytes(rel,new TextEncoder().encode(s)),
  writeBinary:async(rel:string,b:ArrayBuffer)=>writeBytes(rel,new Uint8Array(b)),
  create:async(rel:string,s:string)=>writeBytes(rel,new TextEncoder().encode(s),true)
 };
}
export async function readPersonalDesktop(a:any,fs:any,path:any,base:string){
 const marker=await a.read(".vault.yaml"),uid=personalProfileUid(marker);
 if(!uid)return {uid:null,author:"",state:null,identity:null};
 if(typeof a.getBasePath!=="function")throw Error("SharePoint personal profile requires Obsidian desktop");
 const root=personalLocalRoot(fs,path,base,a.getBasePath(),uid),store=personalStateAdapter(fs,path,root);
 if(!await store.exists("identity.json"))return {uid,author:"",state:null,identity:null};
 const rows=await readPersonalRegistry(a),identity=validatePersonalIdentity(JSON.parse(await store.read("identity.json")),uid,rows);
 return {uid,author:identity.code,state:personalStateAdapter(fs,path,path.join(root,identity.code)),identity};
}
export async function selectPersonalDesktop(a:any,fs:any,path:any,base:string,name:string){
 const marker=await a.read(".vault.yaml"),uid=personalProfileUid(marker);
 if(!uid||typeof a.getBasePath!=="function")throw Error("Enable the SharePoint profile before selecting an author");
 const person=requirePersonalPerson(await readPersonalRegistry(a),name),root=personalLocalRoot(fs,path,base,a.getBasePath(),uid),store=personalStateAdapter(fs,path,root),identity:PersonalIdentity={schema:1,vaultUid:uid,name:person.name,code:person.code};
 if(await store.exists("identity.json")){
  const existing=validatePersonalIdentity(JSON.parse(await store.read("identity.json")),uid,await readPersonalRegistry(a));
  if(existing.code!==identity.code)throw Error("Different local identity already exists; administrator review required, no automatic switch");
  return existing;
 }
 if(await a.read(".vault.yaml")!==marker)throw Error("Vault configuration changed; select again");
 requirePersonalPerson(await readPersonalRegistry(a),identity.name,identity.code);
 await store.create("identity.json",JSON.stringify(identity,null,2)+"\n");
 return validatePersonalIdentity(JSON.parse(await store.read("identity.json")),uid,await readPersonalRegistry(a));
}
