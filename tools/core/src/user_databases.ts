/* Explicitly shared, per-owner/type operational records. Never auto-reset or migrate. */
import type { SqlStatic, SqlDatabase } from "./mdse_db.ts";
export const USER_DB_ROOT="_ops/Databases";
export const USER_DB_TYPES=["review-observation"] as const;
export type UserDbType=(typeof USER_DB_TYPES)[number];
export interface UserDbRecord { id:string; targetUid:string; notePath:string; text:string; at:string; author:string }
export interface UserDbSource { path:string; bytes:Uint8Array }
export interface UserDbEntry extends UserDbRecord { source:string; duplicateId:boolean; duplicateObservation:boolean }
export interface UserDbQuery { rows:UserDbEntry[]; issues:string[]; sources:number }
export function userDbOwner(value:string):string{
 if(!/^[a-z0-9][a-z0-9_-]{2,39}$/.test(value)||/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(value))throw Error("Set a unique lowercase personal database owner code (3–40 letters, digits, - or _).");
 return value;
}
export function userDbPath(type:UserDbType,owner:string):string{
 if(!USER_DB_TYPES.includes(type))throw Error("Unknown database type");
 return USER_DB_ROOT+"/"+type+"/"+userDbOwner(owner)+".db";
}
function userDbOpen(SQL:SqlStatic,type:UserDbType,owner:string,bytes:Uint8Array|null):SqlDatabase{
 userDbPath(type,owner);
 const db=new SQL.Database(bytes??undefined);
 try{
  if(bytes===null){
   db.run("CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)");
   db.run("INSERT INTO meta VALUES ('schema_name',?),('schema_version',?),('data_type',?),('owner',?)",["mdse-user-records","1",type,owner]);
   db.run("CREATE TABLE records (id TEXT PRIMARY KEY NOT NULL,target_uid TEXT NOT NULL,note_path TEXT NOT NULL,text TEXT NOT NULL,at TEXT NOT NULL,author TEXT NOT NULL)");
  }else{
   const check=(k:string)=>db.exec("SELECT value FROM meta WHERE key = ?",[k])[0]?.values[0]?.[0];
   if(check("schema_name")!=="mdse-user-records"||check("schema_version")!=="1"||check("data_type")!==type||check("owner")!==owner)throw Error("Unrecognized schema version, data type or owner; no migration or reset performed");
  }
  return db;
 }catch(e){db.close();throw e;}
}
function userDbRows(db:SqlDatabase,owner:string):UserDbRecord[]{
 const r=db.exec("SELECT id,target_uid,note_path,text,at,author FROM records ORDER BY id")[0];
 return (r?.values??[]).map(v=>{
  if(v.length!==6||v.some(x=>typeof x!=="string")||v[5]!==owner||!v[0]||!v[1]||!v[3])throw Error("Invalid record or author mismatch");
  return {id:String(v[0]),targetUid:String(v[1]),notePath:String(v[2]),text:String(v[3]),at:String(v[4]),author:String(v[5])};
 });
}
export function userDbAppend(SQL:SqlStatic,type:UserDbType,owner:string,bytes:Uint8Array|null,record:UserDbRecord):Uint8Array{
 if(record.author!==owner||!record.id||!record.targetUid||!record.text.trim()||!record.at)throw Error("Missing record identity, target UID, content, timestamp or matching owner");
 const db=userDbOpen(SQL,type,owner,bytes);
 try{
  userDbRows(db,owner);
  db.run("INSERT INTO records (id,target_uid,note_path,text,at,author) VALUES (?,?,?,?,?,?)",[record.id,record.targetUid,record.notePath,record.text,record.at,record.author]);
  return db.export();
 }finally{db.close();}
}
export function userDbQuery(SQL:SqlStatic,type:UserDbType,sources:readonly UserDbSource[]):UserDbQuery{
 const rows:UserDbEntry[]=[],issues:string[]=[],seen=new Set<string>();
 let count=0;
 for(const source of sources){
  try{
   const owner=source.path.slice((USER_DB_ROOT+"/"+type+"/").length,-3);
   if(source.path!==userDbPath(type,owner))throw Error("Invalid shard path");
   if(seen.has(source.path))throw Error("Duplicate shard path");seen.add(source.path);
   const db=userDbOpen(SQL,type,owner,source.bytes);
   try{for(const row of userDbRows(db,owner))rows.push({...row,source:source.path,duplicateId:false,duplicateObservation:false});count++;}finally{db.close();}
  }catch(e){issues.push(source.path+": "+(e instanceof Error?e.message:String(e)));}
 }
 const ids=new Map<string,number>(), observations=new Map<string,number>();
 const key=(r:UserDbRecord)=>JSON.stringify([r.targetUid,r.text.trim().replace(/\s+/g," ").toLowerCase()]);
 for(const r of rows){ids.set(r.id,(ids.get(r.id)??0)+1);const k=key(r);observations.set(k,(observations.get(k)??0)+1);}
 for(const r of rows){r.duplicateId=(ids.get(r.id)??0)>1;r.duplicateObservation=(observations.get(key(r))??0)>1;}
 rows.sort((a,b)=>b.at.localeCompare(a.at)||a.source.localeCompare(b.source)||a.id.localeCompare(b.id));
 return {rows,issues,sources:count};
}

/** Three-way comparison of the known append-only shard schema. No binary merge,
 * no deletion/replacement of existing records and no implicit publication. */
export interface UserDbConflictRow {id:string;base:UserDbRecord|null;first:UserDbRecord|null;second:UserDbRecord|null;state:"first-addition"|"second-addition"|"same-addition"|"review"}
export function userDbCompare(SQL:SqlStatic,type:UserDbType,owner:string,base:Uint8Array|null,first:Uint8Array|null,second:Uint8Array|null):{rows:UserDbConflictRow[];issues:string[];candidateRecords:UserDbRecord[]|null}{
 const issues:string[]=[],rows:UserDbConflictRow[]=[];
 try{
  const load=(bytes:Uint8Array|null)=>{
   if(bytes===null)return new Map<string,UserDbRecord>();
   const db=userDbOpen(SQL,type,owner,bytes);
   try{return new Map(userDbRows(db,owner).map(r=>[r.id,r]));}finally{db.close();}
  };
  userDbPath(type,owner);
  const b=load(base),l=load(first),r=load(second),combined=new Map(b);
  if(base!==null&&(first===null||second===null))issues.push("Shard deletion requires review");
  const same=(x:UserDbRecord|null,y:UserDbRecord|null)=>JSON.stringify(x)===JSON.stringify(y);
  for(const id of [...new Set([...b.keys(),...l.keys(),...r.keys()])].sort()){
   const a=b.get(id)??null,x=l.get(id)??null,y=r.get(id)??null;
   if(same(a,x)&&same(a,y))continue;
   let state:UserDbConflictRow["state"]="review";
   if(a===null){
    if(x&&y&&same(x,y)){state="same-addition";combined.set(id,x);}
    else if(x&&!y){state="first-addition";combined.set(id,x);}
    else if(y&&!x){state="second-addition";combined.set(id,y);}
   }
   if(state==="review")issues.push("Record "+id+": existing record changed/deleted or competing values for the same ID");
   rows.push({id,base:a,first:x,second:y,state});
  }
  return {rows,issues,candidateRecords:issues.length?null:[...combined.values()].sort((a,b)=>a.id.localeCompare(b.id))};
 }catch(e){return {rows,issues:[...issues,e instanceof Error?e.message:"Shard comparison failed"],candidateRecords:null};}
}
