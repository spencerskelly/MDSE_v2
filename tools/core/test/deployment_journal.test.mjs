import test from "node:test";
import assert from "node:assert/strict";
import {inspectDeploymentJournal,DEPLOYMENT_JOURNAL_ROOT} from "../src/deployment_journal.ts";
const id="TX-123-0123456789abcdef",name=id+".intent.json",root=DEPLOYMENT_JOURNAL_ROOT,op={path:".obsidian/app.json",before:"old",after:"new"};
const intent={schema:1,kind:"vault-update",meta:{id,actor:"fixture"},operations:[op]};
test("deployment hold remains until exact completion receipt is retained",async()=>{
 const data=new Map([[root+"/"+name,JSON.stringify(intent)]]),store={list:async()=>[...data.keys()].map(p=>p.slice(root.length+1)),read:async p=>data.get(p)??null};
 assert.equal((await inspectDeploymentJournal(store))[0].id,id);
 data.set(root+"/"+id+".receipt.json",JSON.stringify({id,state:"completed",attempted:[op.path],verified:[],conflicts:[]}));
 assert.equal((await inspectDeploymentJournal(store)).length,1);
 data.set(root+"/"+id+".receipt.json",JSON.stringify({id,state:"completed",attempted:[op.path],verified:[op.path],conflicts:[]}));
 assert.deepEqual(await inspectDeploymentJournal(store),[]);
 data.delete(root+"/"+name);assert.equal((await inspectDeploymentJournal(store)).length,1);
});
