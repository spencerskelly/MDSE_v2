/* Review a dependency-closed BOM change group. Never independently select
 * arbitrary generated note writes; return to the BOM planner to change choices. */
import {buildIndex} from "./index.ts";
import type {BuildOptions} from "./index.ts";
import type {ImportPackage} from "../../core/src/import_package.ts";
import {parseImportPackage,IMPORT_PACKAGE_LIMIT,verifyImportTarget} from "../../core/src/import_package.ts";
import {publicationPathProblems} from "../../core/src/publication_scope.ts";
import type {PublicationPolicy} from "../../core/src/publication_scope.ts";
export async function validateImportReview(pack:ImportPackage,marker:string,files:Map<string,string>,policy:PublicationPolicy,options:BuildOptions={}):Promise<string[]>{
 await verifyImportTarget(pack,marker,files);
 const issues:string[]=[],next=new Map(files),changed=new Set(pack.writes.map(w=>w.path));
 for(const w of pack.writes){if(publicationPathProblems(w.path,policy).length)issues.push("Outside configured scope: "+w.path);next.set(w.path,w.after);}
 const before=buildIndex(files,options),after=buildIndex(next,options);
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
interface ImportReviewHost{preview(pack:ImportPackage):Promise<string[]>;apply(pack:ImportPackage):Promise<string>;deny(pack:ImportPackage):Promise<string>}
export function mountImportReview(root:HTMLElement,host:ImportReviewHost){
 const doc=root.ownerDocument;
 const add=(tag:string,text="",parent=root)=>{const e=doc.createElement(tag);e.textContent=text;parent.appendChild(e);return e;};
 root.replaceChildren();add("h3","BOM change package review");add("p","Review a dependency-closed group exported by the Importer. To change individual BOM decisions, return to the Importer and export a revised package. No file deletions or release approval.");
 const input=add("input") as HTMLInputElement;input.type="file";input.accept=".json,application/json";
 const status=add("p");status.setAttribute("role","status");const body=add("div");let disposed=false,epoch=0,busy=false;
 input.onchange=async()=>{
  if(disposed||busy)return;
  const id=++epoch;body.replaceChildren();const file=input.files?.[0];if(!file)return;
  try{
   if(file.size>IMPORT_PACKAGE_LIMIT)throw Error("Package too large");
   status.textContent="Validating package…";const pack=await parseImportPackage(await file.text());const issues=await host.preview(pack);
   if(disposed||id!==epoch)return;
   add("p",pack.sources.map(s=>s.kind+": "+s.name+" · "+s.sha256).join("\n"),body);
   add("p",pack.writes.length+" proposed notes · preparer "+pack.actor+" · "+pack.fingerprint,body);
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
 return {destroy(){disposed=true;++epoch;root.replaceChildren();}};
}
