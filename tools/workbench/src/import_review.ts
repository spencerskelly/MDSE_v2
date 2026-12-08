/* Review a dependency-closed BOM change group. Never independently select
 * arbitrary generated note writes; return to the BOM planner to change choices. */
import {createIndexParseCache} from "./index.ts";
import type {BuildOptions} from "./index.ts";
import type {ImportPackage} from "../../core/src/import_package.ts";
import {parseImportPackage,IMPORT_PACKAGE_LIMIT,verifyImportTarget} from "../../core/src/import_package.ts";
import {publicationPathProblems} from "../../core/src/publication_scope.ts";
import type {PublicationPolicy} from "../../core/src/publication_scope.ts";
export async function validateImportReview(pack:ImportPackage,marker:string,files:Map<string,string>,policy:PublicationPolicy,options:BuildOptions={},verifiedAttachments=false):Promise<string[]>{
 await verifyImportTarget(pack,marker,files);
 const issues:string[]=[],next=new Map(files),changed=new Set(pack.writes.map(w=>w.path));
 if(pack.eaEvidence?.attachments.length&&!verifiedAttachments)issues.push(pack.eaEvidence.attachments.length+" binary additions require a separate coordinated attachment workflow; do not apply incomplete references");
 for(const w of pack.writes){if(publicationPathProblems(w.path,policy).length)issues.push("Outside configured scope: "+w.path);next.set(w.path,w.after);}
 const cache=createIndexParseCache();
 const before=(await cache.build(files,options)).index,after=(await cache.build(next,options)).index;
 const identifiers=new Map<string,string>();
 for(const [p,n] of after.notes){
  for(const key of ["uid:"+n.uid,...(n.id?["id:"+n.id]:[]),...(n.guid?["guid:"+n.guid]:[]),...[...new Set([n.def?.symbol,n.meta.primarySymbol].filter(Boolean))].map(s=>"symbol:"+s)]){
   const prior=identifiers.get(key);if(prior&&(changed.has(p)||changed.has(prior)))issues.push("Duplicate identity "+key+": "+prior+" / "+p);else if(!prior)identifiers.set(key,p);
  }
 }
 for(const p of changed){const n=after.notes.get(p);if(!n){issues.push("Not an indexed engineering note: "+p);continue;}for(const x of n.issues)issues.push(p+": "+x);}
 const edgeKey=(e:{from:string;kind:string;toSymbol:string;ref?:{owner:string}})=>JSON.stringify([e.from,e.kind,e.toSymbol,e.ref?.owner??""]);
 const existing=new Set(before.edges.filter(e=>!e.to).map(edgeKey));
 for(const e of after.edges)if(!e.to&&!existing.has(edgeKey(e)))issues.push("New unresolved relationship: "+e.from+" / "+e.kind+" / "+e.toSymbol);
 return [...new Set(issues)].sort();
}
import type {ImportHistoryEntry,ImportIntent,ImportReconciliationRecord,ImportParentEligibility} from "../../core/src/import_history.ts";
interface ImportReviewHost{recover(fingerprint:string,reason:string):Promise<string>;history():Promise<ImportHistoryEntry[]>;inspect(fingerprint:string):Promise<{intent:ImportIntent;current:ImportReconciliationRecord;historical:ImportReconciliationRecord|null;parentEligibility?:ImportParentEligibility}>;preview(pack:ImportPackage):Promise<string[]>;apply(pack:ImportPackage):Promise<string>;deny(pack:ImportPackage):Promise<string>}
export function mountImportReview(root:HTMLElement,host:ImportReviewHost,initialId?:string){
 const doc=root.ownerDocument;
 const add=(tag:string,text="",parent=root)=>{const e=doc.createElement(tag);e.textContent=text;parent.appendChild(e);return e;};
 root.replaceChildren();add("h3","Engineering import package review");add("p","Review a dependency-closed group exported by the Importer. BOM decisions remain in the Importer; EA changes use the existing merge planner. No file deletions or release approval.");
 const input=add("input") as HTMLInputElement;input.type="file";input.accept=".json,application/json";
 const status=add("p");status.setAttribute("role","status");const history=add("button","Import history");const historyBody=add("div");const body=add("div");let disposed=false,epoch=0,busy=false;
 history.onclick=async()=>{
  if(disposed||busy)return;
  const request=++epoch;body.replaceChildren();historyBody.replaceChildren();status.textContent="Reading import evidence…";
  try{
   const records=await host.history();if(disposed||request!==epoch)return;
   status.textContent=records.length+" import package(s), "+records.filter(r=>r.state==="unresolved").length+" unresolved operations. Historical reconciliation is not a guarantee of current state.";
   for(const r of records){
    if(initialId&&initialId!=="inventory"&&r.fingerprint!==initialId&&r.txId!==initialId)continue;
    const section=add("details","",historyBody);add("summary",r.state+" · "+(r.source||r.fingerprint.slice(0,16))+" · "+r.at,section);
    add("p",r.decision+" · "+r.actor+" · "+r.targetCount+" proposed targets · "+r.detail,section);
    if(r.counts)add("p",Object.entries(r.counts).map(([k,n])=>k+": "+n).join(" · "),section);
    if(!r.txId)continue;
    const inspect=add("button","Inspect current state / retained evidence",section);
    const details=add("div","",section);
    inspect.onclick=async()=>{
     if(disposed||busy||request!==epoch)return;details.replaceChildren();add("p","Inspecting…",details);
     try{
      const snapshot=await host.inspect(r.fingerprint);if(disposed||request!==epoch)return;details.replaceChildren();
      add("p","Transaction "+snapshot.intent.txId+" · Current inspection only; no retry or rollback.",details);
      if(snapshot.parentEligibility)add("p","Parent recovery eligibility: "+snapshot.parentEligibility.state+" · "+snapshot.parentEligibility.detail,details);
      if(r.state==="unresolved"&&snapshot.historical===null){
        add("p","If the terminal transaction receipt verifies completion, record a new reconciliation of current state. This cannot prove the original row coverage.",details);
        const reason=add("input","",details) as HTMLInputElement;reason.placeholder="Recovery reason";reason.setAttribute("aria-label","Recovery reason");
        const confirm=add("button","Record current recovery evidence",details) as HTMLButtonElement;
        confirm.onclick=async()=>{
          if(disposed||busy||request!==epoch)return;busy=true;confirm.disabled=true;input.disabled=true;
          try{const msg=await host.recover(r.fingerprint,reason.value);if(!disposed&&request===epoch){details.replaceChildren();add("p",msg,details);}}
          catch(e){if(!disposed&&request===epoch)add("p",e instanceof Error?e.message:"Recovery blocked",details);}
          finally{busy=false;if(!disposed){input.disabled=false;confirm.disabled=false;}}
        };
      }
      if(snapshot.current.facts){
        const fs=add("details","",details);add("summary","Source-derived scalar facts ("+snapshot.current.facts.length+")",fs);
        const problems=snapshot.current.facts.filter(f=>f.status!=="present");
        add("p",problems.length+" missing or different facts; distinct from worksheet row coverage.",fs);
        for(const f of problems.slice(0,100))add("p",f.path+" · "+f.key+" · expected "+f.expected+" · current "+(f.actual??"(absent)"),fs);
        if(problems.length>100)add("p","First 100 findings shown; full evidence retained in reconciliation record.",fs);
      }
      if(snapshot.current.attachmentStates){
        const section=add("details","",details);add("summary","Current attachment verification ("+snapshot.current.attachmentStates.length+")",section);
        for(const a of snapshot.current.attachmentStates.slice(0,200))add("p",a.path+" · "+a.state,section);
        if(snapshot.current.attachmentStates.length>200)add("p","First 200 attachment results shown.",section);
      }
      const states=snapshot.current.noteStates;add("p",["before","after","other"].map(s=>s+": "+states.filter(x=>x.state===s).length).join(" · "),details);
      for(const n of states.filter(x=>x.state==="other").slice(0,100))add("p","Unexpected target content: "+n.path,details);
      const filter=add("input","",details) as HTMLInputElement;filter.type="search";filter.placeholder="Filter rows / paths / reasons";
      const select=add("select","",details) as HTMLSelectElement;
      for(const s of ["all","missing","differs","held","by-rule","present"]){const option=add("option",s,select) as HTMLOptionElement;option.value=s;}
      const results=add("div","",details),more=add("button","Show more",details);let limit=100;
      const draw=()=>{
       results.replaceChildren();const toRows=(rec:ImportReconciliationRecord|null)=>rec?.rows??rec?.eaRows?.map((x,i)=>({row:i+1,status:x.status,target:x.target,reason:x.table+" / "+x.pk+" · "+x.reason,relatedDecisions:[],changedTargets:[]}))??[];
       const old=toRows(snapshot.historical),current=toRows(snapshot.current);
       const rows=current.filter(x=>(select.value==="all"||x.status===select.value)&&[x.row,x.target,x.reason,...x.relatedDecisions].join(" ").toLowerCase().includes(filter.value.trim().toLowerCase()));
       add("p",rows.length+" matching current rows. Prior values refer to recorded reconciliation only.",results);
       for(const x of rows.slice(0,limit)){
        const row=add("details","",results);add("summary","Row "+x.row+" · "+x.status+" · "+x.target,row);
        const w=snapshot.intent.rowEvidence?.rows[x.row-1];add("p",x.reason+" · related proposal decisions: "+(x.relatedDecisions.join(", ")||"none"),row);
        if(old[x.row-1])add("p","Recorded result: "+old[x.row-1]!.status+" · "+old[x.row-1]!.reason,row);
        if(w)add("pre",w.disposition+" · "+w.reason+"\n"+w.evidence,row).style.whiteSpace="pre-wrap";
       }
       more.hidden=rows.length<=limit;
      };
      filter.oninput=select.onchange=()=>{limit=100;draw();};more.onclick=()=>{limit+=100;draw();};draw();
     }catch(e){if(!disposed&&request===epoch)details.textContent=e instanceof Error?e.message:"Inspection unavailable";}
    };
   }
  }catch(e){if(!disposed&&request===epoch)status.textContent=e instanceof Error?e.message:"History unavailable";}
 };
 input.onchange=async()=>{
  if(disposed||busy)return;
  const id=++epoch;historyBody.replaceChildren();body.replaceChildren();const file=input.files?.[0];if(!file)return;
  try{
   if(file.size>IMPORT_PACKAGE_LIMIT)throw Error("Package too large");
   status.textContent="Validating package…";const pack=await parseImportPackage(await file.text());const issues=await host.preview(pack);
   if(disposed||id!==epoch)return;
   add("p",pack.sources.map(s=>s.kind+": "+s.name+" · "+s.sha256).join("\n"),body);
   add("p",pack.writes.length+" proposed notes · preparer "+pack.actor+" · "+pack.fingerprint,body);
   if(pack.rowEvidence)add("p",pack.rowEvidence.rows.length+" audited worksheet rows · "+pack.rowEvidence.decisions.length+" proposal decisions. Coverage will be verified after the decision.",body);else if(pack.eaEvidence){add("p",pack.eaEvidence.records.length+" EA ledger records · "+pack.eaEvidence.attachments.length+" binary attachment witnesses",body);for(const f of pack.eaEvidence.attachments.slice(0,100))add("p",f.path+" · "+f.size+" bytes · "+f.sha256,body);}else add("p","Legacy package: no structured source-row evidence.",body);
   const proposal=add("details","",body);add("summary","Importer proposal report (not executed)",proposal);add("pre",pack.proposalReport,proposal).style.whiteSpace="pre-wrap";
   const changes=add("div","",body);let shown=0;
   const more=add("button","Show more",body);
   const show=()=>{for(const w of pack.writes.slice(shown,shown+50)){const row=add("details","",changes);add("summary",(w.before===null?"Add ":"Replace ")+w.path,row);for(const [label,value] of [["Before",w.before??"(absent)"],["Proposed",w.after]]){add("strong",label,row);const pre=add("pre",value,row);pre.style.whiteSpace="pre-wrap";pre.style.maxHeight="300px";pre.style.overflow="auto";}}shown+=50;more.hidden=shown>=pack.writes.length;};more.onclick=show;show();
   status.textContent=issues.length?"Review blocked":"Validation passed for current snapshot; confirm explicitly.";
   for(const issue of issues.slice(0,100))add("p",issue,body);
   const apply=add("button","Approve and apply entire group",body) as HTMLButtonElement;apply.disabled=!!issues.length;
   const deny=add("button","Deny group and record decision",body) as HTMLButtonElement;
   async function confirm(approved:boolean){if(disposed||busy||id!==epoch)return;busy=true;input.disabled=apply.disabled=deny.disabled=true;try{const msg=await (approved?host.apply(pack):host.deny(pack));if(!disposed){status.textContent=msg;body.replaceChildren();}}catch(e){if(!disposed)status.textContent=e instanceof Error?e.message:"Import operation failed; inspect transaction history";}finally{busy=false;if(!disposed)input.disabled=false;}}
   apply.onclick=()=>void confirm(true);deny.onclick=()=>void confirm(false);
  }catch(e){if(!disposed&&id===epoch)status.textContent=e instanceof Error?e.message:"Invalid import package";}
 };
 if(initialId)history.click();
 return {destroy(){disposed=true;++epoch;root.replaceChildren();}};
}
