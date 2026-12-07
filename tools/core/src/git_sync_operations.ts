/* Guarded collaboration on already committed work. Never creates commits, merges
 * divergent history, resolves conflicts, resets, stashes or approves releases.
 * Preview may fetch objects without updating tracking refs. Host must supply a
 * trusted Git runner, the shared gate, and explicit worktree capability. */
import { gitReadAdapter } from "./git_read_adapter.ts";
import type { GitReadHost, GitTarget } from "./git_read_adapter.ts";
import type { SyncLocal, SyncGate } from "./sync_controller.ts";

export type GitSyncAction = "none" | "publish" | "fast-forward" | "review";
export interface GitSyncPreview { action:GitSyncAction; reason:string; branch:string; remote:string; localHead:string|null; remoteHead:string|null; cachedHead:string|null; endpointFingerprint:string|null }
export interface GitSyncReceipt { state:"current"|"review"|"deferred"|"uncertain"; detail:string; action:GitSyncAction; localHead:string|null; remoteHead:string|null }
export interface GitSyncHost extends GitReadHost {
  /** True only in a dedicated, quiescent workspace with independent writers excluded.
   * The Obsidian desktop host cannot yet supply this guarantee. */
  canUpdateWorktree(): boolean;
}
const gitSyncOid = (s:string|null):s is string=>!!s&&/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(s);
export function gitSyncOperations(host:GitSyncHost,target:GitTarget,gate:SyncGate) {
  const expected={...target}, read=gitReadAdapter(host,expected), ref="refs/heads/"+expected.branch;
  const run=async(...args:string[])=>host.run(["--no-optional-locks","-c","core.fsmonitor=false","-c","protocol.ext.allow=never","-c","protocol.file.allow=never","-c","push.followTags=false","-c","push.recurseSubmodules=no","-c","remote."+expected.remote+".mirror=false",...args]);
  const out=async(...args:string[])=>{const r=await run(...args);if(r.code!==0)throw Error("Git operation unavailable: "+args[0]);return r.stdout.trimEnd();};
  const blocked=(s:SyncLocal)=>s.blockers.length||s.dirty||s.unmerged||s.operations.length||!gitSyncOid(s.head)||!gitSyncOid(s.upstreamHead);
  const view=(s:SyncLocal|null,action:GitSyncAction,reason:string,remoteHead:string|null=null,endpointFingerprint:string|null=null):GitSyncPreview=>({action,reason,branch:expected.branch,remote:expected.remote,localHead:s?.head??null,remoteHead,cachedHead:s?.upstreamHead??null,endpointFingerprint});
  const receipt=(p:GitSyncPreview,state:GitSyncReceipt["state"],detail:string,localHead=p.localHead,remoteHead=p.remoteHead):GitSyncReceipt=>({state,detail,action:p.action,localHead,remoteHead});
  async function endpoint():Promise<string>{
    if(/^(main|master|trunk|release|production)(\/|$)/i.test(expected.branch))throw Error("Protected branch is not a collaboration target");
    const fetch=await out("remote","get-url","--all",expected.remote), push=await out("remote","get-url","--push","--all",expected.remote);
    if(!fetch||/[\r\n]/.test(fetch)||fetch!==push)throw Error("One identical fetch and push endpoint is required");
    // Do not leak credentials or endpoint paths in previews or receipts.
    if(!/^(https:\/\/|ssh:\/\/|[^@\s]+@[^:\s]+:)/.test(fetch))throw Error("Unsupported collaboration remote transport");
    const sym=await out("ls-remote","--symref",expected.remote,"HEAD");
    const defaultRef=sym.split(/\r?\n/).map(s=>/^ref: (refs\/heads\/[^\t]+)\tHEAD$/.exec(s)?.[1]).filter(Boolean);
    if(defaultRef.length!==1||defaultRef[0]===ref)throw Error("Cannot establish non-default collaboration branch");
    return fetch;
  }
  async function endpointFingerprint(ep:string):Promise<string>{return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(ep))),b=>b.toString(16).padStart(2,"0")).join("");}
  async function ancestor(a:string,b:string):Promise<boolean>{
    const r=await run("merge-base","--is-ancestor",a,b);
    if(r.code===0)return true;if(r.code===1)return false;throw Error("Cannot establish commit ancestry");
  }
  async function classify():Promise<GitSyncPreview>{
    const s=await read.inspect();
    if(blocked(s))return view(s,"review","Local changes, operations or target identity require review");
    const h=s.head!, cached=s.upstreamHead!, ep=await endpoint(), fingerprint=await endpointFingerprint(ep);
    const r=await read.observe(s);
    if(r.kind!=="observed"||!gitSyncOid(r.head))return view(s,"review",r.kind==="observed"?"Invalid remote identity":r.reason);
    if(h===r.head)return view(s,"none","Local and observed remote commits match",r.head);
    // Download objects only, without writing tracking refs or FETCH_HEAD.
    await out("fetch","--no-tags","--no-write-fetch-head","--refmap=","--no-recurse-submodules","--no-auto-maintenance",expected.remote,ref);
    const again=await read.inspect(), observed=await read.observe(again);
    if(blocked(again)||again.head!==h||again.upstreamHead!==cached||observed.kind!=="observed"||observed.head!==r.head||await endpoint()!==ep)
      return view(again,"review","Repository changed during preview; check again");
    if(await ancestor(r.head,h))return view(s,"publish","Committed local history is a fast-forward of the observed remote",r.head,fingerprint);
    if(await ancestor(h,r.head))return view(s,"fast-forward","Remote history is a fast-forward of the local commit",r.head,fingerprint);
    return view(s,"review","Divergent history; preserve both sides and review",r.head);
  }
  async function preview():Promise<GitSyncPreview>{
    const release=gate.tryAcquire("sync");if(!release)return view(null,"review","Another transaction or Git operation is active");
    try{return await classify();}catch(e){return view(null,"review",e instanceof Error?e.message:String(e));}finally{release();}
  }
  async function apply(approved:GitSyncPreview):Promise<GitSyncReceipt>{
    const release=gate.tryAcquire("sync");if(!release)return receipt(approved,"deferred","Another transaction or Git operation is active");
    let attempted=false;
    try{
      if(approved.action!=="publish"&&approved.action!=="fast-forward")return receipt(approved,"review","Only explicitly reviewed publish or fast-forward plans may be applied");
      const fresh=await classify();
      if(fresh.action!==approved.action||fresh.branch!==approved.branch||fresh.remote!==approved.remote||fresh.localHead!==approved.localHead||fresh.remoteHead!==approved.remoteHead||fresh.cachedHead!==approved.cachedHead||fresh.endpointFingerprint!==approved.endpointFingerprint)
        return receipt(fresh,"review","Preview is stale; review a new plan");
      const h=fresh.localHead!, r=fresh.remoteHead!, ep=await endpoint();
      if(await endpointFingerprint(ep)!==fresh.endpointFingerprint)return receipt(fresh,"review","Configured endpoint changed; review a new plan");
      const last=await read.inspect(), remote=await read.observe(last);
      if(blocked(last)||last.head!==h||last.upstreamHead!==fresh.cachedHead||remote.kind!=="observed"||remote.head!==r||await endpoint()!==ep)
        return receipt(fresh,"review","State changed before operation; no mutation attempted");
      if(fresh.action==="fast-forward"&&!host.canUpdateWorktree())return receipt(fresh,"review","Worktree update requires an independently quiescent workspace");
      if(fresh.action==="publish"){
        if(!await ancestor(r,h))return receipt(fresh,"review","Fast-forward ancestry no longer established");
        // Explicit expected remote OID is a lease, not permission to rewrite history.
        // Pinned source OID + proven ancestor + exact lease prevent a non-fast-forward.
        attempted=true;
        await out("push","--porcelain","--force-with-lease="+ref+":"+r,"--",ep,h+":"+ref);
      }else{
        if(!await ancestor(h,r))return receipt(fresh,"review","Fast-forward ancestry no longer established");
        attempted=true;
        await out("merge","--ff-only","--no-autostash","--no-edit",r);
      }
      const after=await read.inspect(), actual=await read.observe(after);
      const wanted=fresh.action==="publish"?h:r;
      if(blocked(after)||after.head!==wanted||actual.kind!=="observed"||actual.head!==wanted)
        return receipt(fresh,"uncertain","Operation attempted; final state differs or is unavailable. Inspect before retrying.",after.head,actual.kind==="observed"?actual.head:null);
      return receipt(fresh,"current","Local and remote commits verified at the same identity",after.head,actual.head);
    }catch(e){
      return receipt(approved,attempted?"uncertain":"review",(attempted?"Operation attempted; inspect before retrying. ":"No mutation attempted. ")+(e instanceof Error?e.message:String(e)),null,null);
    }finally{release();}
  }
  return {preview,apply};
}
