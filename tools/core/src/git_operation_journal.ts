/* Local-only operation records. The host must provide create-exclusive durable
 * storage and readback. Records are not Git approvals or authenticated identity. */
export const GIT_JOURNAL_ROOT=".mdse/sync-journal";
export interface GitJournalStore {
  create(path:string,content:string):Promise<void>;
  read(path:string):Promise<string|null>;
  list(folder:string):Promise<readonly string[]>;
}
export interface GitJournalIntent {
  schema:1; id:string; operation:"commit"|"publish"|"fast-forward"; actor:string;
  at:string; branch:string; localHead:string; remoteHead:string|null;
  intendedHead:string; scopeFingerprint:string; endpointFingerprint:string|null;
}
export interface GitJournalOutcome {
  schema:1; id:string; state:"verified"|"uncertain"|"not-applied";
  at:string; localHead:string|null; remoteHead:string|null; detail:string;
}
export interface GitJournal {
  pending():Promise<string[]>;
  prepare(intent:GitJournalIntent):Promise<void>;
  finish(outcome:GitJournalOutcome):Promise<void>;
}
const journalId=(id:string)=>{if(!/^[a-zA-Z0-9_-]{12,100}$/.test(id))throw Error("Invalid operation ID");return id;};
const journalPath=(id:string,kind:"intent"|"outcome")=>GIT_JOURNAL_ROOT+"/"+journalId(id)+"."+kind+".json";
export function gitOperationJournal(store:GitJournalStore):GitJournal{
  async function write(path:string,value:unknown){
    const body=JSON.stringify(value,null,2)+"\n";
    if(await store.read(path)!==null)throw Error("Operation record already exists");
    await store.create(path,body);
    if(await store.read(path)!==body)throw Error("Operation journal readback failed");
  }
  async function pending():Promise<string[]>{
    const names=await store.list(GIT_JOURNAL_ROOT), ids=new Set<string>();
    for(const name of names){
      const m=/^([a-zA-Z0-9_-]{12,100})\.(intent|outcome)\.json$/.exec(name);
      if(!m)throw Error("Unexpected operation journal entry; inspect local journal");
      ids.add(m[1]!);
    }
    const out:string[]=[];
    for(const id of [...ids].sort()){
      const p=await store.read(journalPath(id,"intent")), q=await store.read(journalPath(id,"outcome"));
      if(p===null)throw Error("Operation outcome without intent; inspect local journal");
      const i=JSON.parse(p) as GitJournalIntent;
      if(i.schema!==1||i.id!==id||!["commit","publish","fast-forward"].includes(i.operation)||!i.actor||!i.at)throw Error("Invalid operation intent; inspect local journal");
      if(q===null){out.push(id);continue;}
      const r=JSON.parse(q) as GitJournalOutcome;
      if(r.schema!==1||r.id!==id||!["verified","uncertain","not-applied"].includes(r.state)||!r.at)throw Error("Invalid operation outcome; inspect local journal");
      if(r.state==="uncertain")out.push(id);
    }
    return out;
  }
  return {
    pending,
    prepare:async(intent)=>{
      if(await store.read(journalPath(intent.id,"outcome"))!==null)throw Error("Operation outcome already exists");
      await write(journalPath(intent.id,"intent"),intent);
    },
    finish:async(outcome)=>{
      if(await store.read(journalPath(outcome.id,"intent"))===null)throw Error("No prepared operation");
      await write(journalPath(outcome.id,"outcome"),outcome);
    }
  };
}
export async function gitScopeFingerprint(value:unknown):Promise<string>{
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(value)))),b=>b.toString(16).padStart(2,"0")).join("");
}
