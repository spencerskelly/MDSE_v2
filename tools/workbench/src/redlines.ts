/* Revision-bound redline working copies, distinct from immutable managed documents.
 * The original link and bytes are never modified. The edited copy is not a release. */
import MDSE from "../../core/src/mdse_core.js";
import {documentSafeRelative,verifyDocumentBytes} from "../../core/src/document_identity.ts";
import {sha256Text} from "../../importer/src/sha256.ts";
import {drawingRevisionMatches,extRefsOf,isRedlineName,userZoneEnd} from "./ext_files.ts";
import type {ExtRef} from "./ext_files.ts";
export const REDLINE_ROOT="Redlines";
export const REDLINE_COPY_LIMIT=25*1024*1024;
export interface RedlineFlowIdentity {flowId:string;guid:string;author:string;at:string}
export interface RedlineCopyPlan {notePath:string;before:string;after:string;copyPath:string;uid:string;revision:string;source:ExtRef;flow:RedlineFlowIdentity}
function redlineTarget(note:string){
 const n=MDSE.parse(note),m=n.meta;
 if(!["Object","Document"].includes(m.type??"")||!m.id||!/^\d{17}[a-z-]{13}$/.test(m.uid??"")||!m.partNumber||!m.revision||new Set(n.keys).size!==n.keys.length)throw Error("Select a governed part or drawing note with an explicit baseline revision; not a part master.");
 return {uid:m.uid!,revision:m.revision!,pn:m.partNumber!};
}
export function redlineSourceChoices(note:string):ExtRef[]{
 try{
  const t=redlineTarget(note);
  return extRefsOf(note).map(x=>x.ref).filter(r=>r.kind==="drawing"&&r.drawingRole!=="redline"&&!isRedlineName(r.file)&&!r.file.toLowerCase().startsWith("redlines/")&&documentSafeRelative(r.file)&&/\.(pdf|png|jpe?g)$/i.test(r.file)&&/^[a-f0-9]{64}$/.test(r.sha256)&&Number.isSafeInteger(r.size)&&r.size>0&&r.size<=REDLINE_COPY_LIMIT&&drawingRevisionMatches(t.revision,r.rev));
 }catch{return [];}
}
function redlineFlowValid(flow:RedlineFlowIdentity){
 if(!/^RDL-\d{4}-\d{4,}$/.test(flow.flowId)||!/^\d{17}[a-z-]{13}$/.test(flow.guid)||!/^[A-Za-z0-9_-]{3,80}$/.test(flow.author)||!Number.isFinite(Date.parse(flow.at)))throw Error("Explicit redline flow GUID, author and date required");
}
export function planRedlineCopy(notePath:string,before:string,source:ExtRef,flow:RedlineFlowIdentity):RedlineCopyPlan{
 redlineFlowValid(flow);const t=redlineTarget(before);
 if(!documentSafeRelative(notePath)||!notePath.endsWith(".md"))throw Error("Unsafe revision note path");
 const matches=redlineSourceChoices(before).filter(r=>JSON.stringify(r)===JSON.stringify(source));
 if(matches.length!==1)throw Error("Select exactly one linked, fingerprinted drawing matching the baseline revision.");
 const ext=source.file.slice(source.file.lastIndexOf(".")+1).toLowerCase();
 const key=sha256Text(JSON.stringify([source.root,source.file,source.sha256]));
 const copyPath=REDLINE_ROOT+"/"+t.uid+"/"+flow.guid+"/"+key+"-REDLINE."+ext;
 const marker="<!-- mdse-redline:"+flow.guid+":"+key+" -->",embed="![["+copyPath+"]]";
 const existing=before.split(marker).length-1;
 if(existing>1||existing===1&&before.split(embed).length!==2||existing===0&&before.includes(copyPath))throw Error("Conflicting redline association; review existing record.");
 let after=before;
 if(!existing){
  const record={schema:1,kind:"redline-working-copy",targetUid:t.uid,partNumber:t.pn,baselineRevision:t.revision,flowId:flow.flowId,flowGuid:flow.guid,author:flow.author,createdAt:flow.at,sourceRoot:source.root,sourceFile:source.file,sourceRevision:source.rev,sourceSha256:source.sha256,sourceSize:source.size,copyPath,productionApproved:false};
  const nl=before.includes("\r\n")?"\r\n":"\n",normalized=before.replace(/\r\n/g,"\n"),at=userZoneEnd(normalized),head=normalized.slice(0,at),tail=normalized.slice(at);
  const section=["","## Redline working copy — "+flow.flowId,"","> [!warning] REDLINE — draft; not a released drawing. Edit only the vault working copy.","",marker,"",embed,"","[["+copyPath+"|Open redline working copy]]","","\x60\x60\x60mdse-redline",JSON.stringify(record),"\x60\x60\x60",""].join("\n");
  after=(head+(head.endsWith("\n")?"":"\n")+section+"\n"+tail).replace(/\n/g,nl);
 }
 return {notePath,before,after,copyPath,uid:t.uid,revision:t.revision,source:{...source},flow:{...flow}};
}
export function redlineOpenPath(note:string,flow:RedlineFlowIdentity,copyPath:string):boolean{
 try{redlineFlowValid(flow);const t=redlineTarget(note),prefix=REDLINE_ROOT+"/"+t.uid+"/"+flow.guid+"/";
 if(!copyPath.startsWith(prefix))return false;
 const suffix=copyPath.slice(prefix.length),key=/^([a-f0-9]{64})-REDLINE\.(?:pdf|png|jpe?g)$/.exec(suffix)?.[1];
 return !!key&&note.split("<!-- mdse-redline:"+flow.guid+":"+key+" -->").length===2&&note.split("![["+copyPath+"]]").length===2;
 }catch{return false;}
}
export function validateRedlineBytes(bytes:Uint8Array,path:string){
 if(!bytes.length||bytes.length>REDLINE_COPY_LIMIT)throw Error("Redline file must be 1 byte–25 MiB");
 const starts=(v:number[])=>v.every((x,i)=>bytes[i]===x);
 if(/\.pdf$/i.test(path)&&starts([37,80,68,70,45])||/\.png$/i.test(path)&&starts([137,80,78,71,13,10,26,10])||/\.jpe?g$/i.test(path)&&starts([255,216,255]))return;
 throw Error("Unsupported drawing signature");
}
export interface RedlineCopyHost {
 note(path:string):Promise<string|null>;
 readSource(ref:ExtRef):Promise<Uint8Array|null>;
 readCopy(path:string):Promise<Uint8Array|null>;
 createCopy(path:string,bytes:Uint8Array):Promise<void>;
 link(plan:RedlineCopyPlan):Promise<void>;
}
export async function applyRedlineCopy(host:RedlineCopyHost,plan:RedlineCopyPlan){
 const fresh=await host.note(plan.notePath);
 if(fresh!==plan.before||JSON.stringify(planRedlineCopy(plan.notePath,plan.before,plan.source,plan.flow))!==JSON.stringify(plan))throw Error("Revision note or proposal changed; review again.");
 const existing=await host.readCopy(plan.copyPath);
 if(plan.before===plan.after){
  if(!existing)throw Error("Linked redline copy is missing; preserve the association for review.");
  validateRedlineBytes(existing,plan.copyPath);
  return {path:plan.copyPath,reused:true};
 }
 if(existing!==null)throw Error("Redline destination already exists without this association; preserve it for review: "+plan.copyPath);
 const source=await host.readSource(plan.source);
 if(!source||!await verifyDocumentBytes(source,plan.source))throw Error("Original drawing changed or is unavailable; review and relink before copying.");
 validateRedlineBytes(source,plan.copyPath);
 if(await host.note(plan.notePath)!==plan.before)throw Error("Revision note changed before copy; review again.");
 // Host retains the exact initial binary image in the normal transaction journal.
 // Separate note transaction: if association fails, preserve the copy; no rollback or overwrite.
 await host.createCopy(plan.copyPath,new Uint8Array(source));
 try{
  if(!await verifyDocumentBytes(await host.readCopy(plan.copyPath),plan.source))throw Error("Initial copy readback differs");
  if(await host.note(plan.notePath)!==plan.before)throw Error("Revision note changed");
  await host.link(plan);
  if(await host.note(plan.notePath)!==plan.after)throw Error("Association readback differs");
 }catch(e){throw Error("Preserve copied redline for review: "+plan.copyPath+" — "+(e instanceof Error?e.message:String(e)));}
 return {path:plan.copyPath,reused:false};
}
