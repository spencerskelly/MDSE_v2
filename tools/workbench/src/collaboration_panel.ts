/* Collaboration review stays in the existing Workbench panel. No mutation controls. */
import type {CollaborationReview} from "../../core/src/collaboration_review.ts";
import type {PublicationScope} from "../../core/src/publication_scope.ts";

export interface CollaborationPanelHost {
  review(remote:boolean):Promise<CollaborationReview>;
  openExisting(path:string):void;
}
export function mountCollaborationPanel(root:HTMLElement,host:CollaborationPanelHost){
  const doc=root.ownerDocument;
  const make=(tag:string,text="",parent:HTMLElement=root):HTMLElement=>{
    const e=doc.createElement(tag);if(text)e.textContent=text;parent.appendChild(e);return e;
  };
  root.replaceChildren();
  const heading=make("h3","Collaboration review");
  heading.style.margin="0 0 8px";
  make("p","Review local changes, committed history and recovery records. This view cannot commit, publish, merge or approve a release.");
  const controls=make("div");controls.style.display="flex";controls.style.gap="8px";controls.style.flexWrap="wrap";
  const local=make("button","Refresh local",controls) as HTMLButtonElement;
  const remote=make("button","Review shared branch",controls) as HTMLButtonElement;
  remote.title="Explicit remote observation; may download Git objects without updating refs";
  const filter=make("input","",controls) as HTMLInputElement;filter.type="search";filter.placeholder="Filter paths, commits, journal";filter.setAttribute("aria-label","Filter collaboration review");
  const status=make("p","");status.setAttribute("role","status");
  const body=make("div");
  let current:CollaborationReview|null=null,disposed=false,serial=0,busy=false,limit=200;
  const short=(s:string|null)=>s?s.slice(0,12):"—";
  const matches=(...values:string[])=>values.join(" ").toLowerCase().includes(filter.value.trim().toLowerCase());
  const item=(parent:HTMLElement,lines:string[])=>{
    const row=make("div","",parent);row.style.padding="6px 0";row.style.borderBottom="1px solid var(--background-modifier-border)";row.style.overflowWrap="anywhere";
    for(const [i,line] of lines.entries()){const e=make(i===0?"strong":"div",line,row);if(i>0)e.style.fontSize="var(--font-ui-smaller)";}
    return row;
  };
  function draw(){
    if(disposed)return;
    body.replaceChildren();if(!current)return;
    const r=current, localState=r.local;
    make("h4","Repository snapshot",body);
    item(body,["Branch: "+(localState.branch??"detached"),"Local "+short(localState.head)+" · comparison "+short(r.comparisonHead),
      r.source==="observed"?"Remote observed at review time":r.source==="cached"?"Cached upstream only — not remote freshness evidence":"Remote unavailable",
      "Checked "+r.checkedAt,"Cached ahead "+(localState.ahead??"unknown")+" · behind "+(localState.behind??"unknown")]);
    if(r.issues.length){const section=make("div","",body);make("h4","Needs review",section);for(const issue of r.issues)item(section,[issue]);}
    make("h4","Local file changes ("+r.changes.length+")",body);
    make("p","Path checks are preliminary, not content or file-mode approval. Ignored files are not enumerated.",body);
    const localRows=r.changes.filter(c=>matches(c.path,c.index+c.worktree,...c.problems));
    for(const c of localRows.slice(0,limit)){
      const row=item(body,[c.path,"Index "+c.index+" · working copy "+c.worktree,c.problems.length?c.problems.join("; "):"Path within configured scope"]);
      if(c.path.toLowerCase().endsWith(".md")&&c.index!=="D"&&c.worktree!=="D"&&!c.conflict){const b=make("button","Open existing note",row) as HTMLButtonElement;b.onclick=()=>host.openExisting(c.path);}
    }
    if(!localRows.length)make("p","No matching local changes.",body);
    if(localRows.length>limit)make("p","Showing "+limit+" of "+localRows.length+" matching files.",body);
    function history(title:string,h:PublicationScope|null){
      make("h4",title+(h?" ("+h.commits.length+")":""),body);
      if(!h){make("p","No history available in this snapshot. Check repository and comparison status above.",body);return;}
      const entries=h.commits.filter(c=>matches(c.oid)||c.changes.some(x=>matches(x.path,...x.problems)));
      let remaining=limit;
      for(const commit of entries.slice(0,limit)){
        const section=item(body,[commit.oid,commit.changes.length+" changed paths · parent "+short(commit.parent)]);
        const matched=commit.changes.filter(c=>matches(commit.oid,c.path,...c.problems)), shown=matched.slice(0,remaining);
        for(const c of shown)make("div",c.status+" "+c.path+(c.problems.length?" — "+c.problems.join("; "):" — scope check passed"),section);
        remaining-=shown.length;
        if(matched.length>shown.length)make("div","Some matching files are hidden by the display limit; filter or show more.",section);
      }
      if(entries.length>limit)make("p","Showing "+limit+" of "+entries.length+" matching commits.",body);
      if(!entries.length)make("p","No matching commits.",body);
    }
    history("Local committed history",r.localHistory);history("Shared committed history",r.remoteHistory);
    make("h4","Operation journal ("+r.journal.length+")",body);
    if(r.pending.length)make("p",r.pending.length+" unresolved operation(s). Do not retry before review.",body);
    const records=r.journal.filter(j=>matches(j.id,j.actor,j.branch,j.operation,j.state,j.detail,j.at));
    for(const j of records.slice(0,limit))item(body,[j.operation+" · "+j.state,j.id+" · "+j.actor+" · "+j.at,"Branch "+j.branch+" · local "+short(j.localHead)+" · remote "+short(j.remoteHead)+" · intended "+short(j.intendedHead),j.detail]);
    if(!records.length)make("p","No matching journal records.",body);
    if(records.length>limit)make("p","Showing "+limit+" of "+records.length+" matching records.",body);
    if(localRows.length>limit||records.length>limit||[r.localHistory,r.remoteHistory].some(h=>h&&(h.commits.length>limit||h.commits.reduce((n,c)=>n+c.changes.length,0)>limit))){
      const more=make("button","Show more results",body) as HTMLButtonElement;more.onclick=()=>{limit+=200;draw();};
    }
  }
  async function refresh(observe:boolean){
    if(disposed||busy)return;busy=true;const request=++serial;
    local.disabled=remote.disabled=true;current=null;draw();status.textContent=observe?"Reviewing shared branch…":"Reviewing local repository…";
    try{
      const result=await host.review(observe);if(disposed||serial!==request)return;
      current=result;limit=200;status.textContent=result.complete?"Snapshot collected. Not publication authorization.":"Snapshot collected with review items.";draw();
    }catch(e){if(!disposed&&serial===request)status.textContent=e instanceof Error?e.message:"Collaboration review unavailable";}
    finally{if(!disposed&&serial===request){busy=false;local.disabled=remote.disabled=false;}}
  }
  local.onclick=()=>void refresh(false);remote.onclick=()=>void refresh(true);filter.oninput=()=>{limit=200;draw();};
  void refresh(false);
  return {destroy(){disposed=true;++serial;root.replaceChildren();}};
}
