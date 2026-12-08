#!/usr/bin/env node
// Real browser check on the actual file:// distributable, with synthetic data only.
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import {pathToFileURL} from "node:url";
import {spawn} from "node:child_process";
import {createHash} from "node:crypto";
const chrome=process.env.CHROME_BIN||"google-chrome";
const profile=await fs.mkdtemp(path.join(os.tmpdir(),"mdse-importer-smoke-"));
const browser=spawn(chrome,["--headless","--no-sandbox","--disable-dev-shm-usage","--disable-gpu","--no-first-run","--no-default-browser-check","--remote-debugging-port=0","--user-data-dir="+profile,"about:blank"],{stdio:["ignore","ignore","inherit"]});
let socket,spawnError;browser.on("error",e=>{spawnError=e;});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,label,ms=20000){
 const end=Date.now()+ms;let last;
 while(Date.now()<end){if(spawnError)throw spawnError;if(browser.exitCode!==null)throw Error("Chrome exited: "+browser.exitCode);try{const v=await fn();if(v)return v;}catch(e){last=e;}await sleep(100);}
 throw Error(label+" timed out"+(last?": "+last.message:""));
}
try{
 const port=await until(async()=>Number((await fs.readFile(path.join(profile,"DevToolsActivePort"),"utf8")).split("\n")[0]),"Chrome debugging port");
 const tabs=await (await fetch("http://127.0.0.1:"+port+"/json/list")).json(),tab=tabs.find(t=>t.type==="page");
 if(!tab)throw Error("Chrome page unavailable");
 socket=new WebSocket(tab.webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{socket.addEventListener("open",resolve,{once:true});socket.addEventListener("error",reject,{once:true});});
 let seq=0;const pending=new Map(),exceptions=[];
 socket.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.method==="Runtime.exceptionThrown")exceptions.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);if(m.id&&pending.has(m.id)){const f=pending.get(m.id);pending.delete(m.id);clearTimeout(f.timer);m.error?f.reject(Error(m.error.message)):f.resolve(m.result);}});
 function cdp(method,params={}){return new Promise((resolve,reject)=>{const id=++seq;const timer=setTimeout(()=>{pending.delete(id);reject(Error(method+" timed out"));},30000);pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}));});}
 async function evaluate(expression){const r=await cdp("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;}
 await cdp("Runtime.enable");await cdp("Page.enable");
 const file=path.resolve("tools/importer/dist/mdse_importer.html");
 await cdp("Page.navigate",{url:pathToFileURL(file).href});
 await until(()=>evaluate("document.readyState === 'complete' && !!document.getElementById('whoName')"),"Importer document");
 const boot=await evaluate("({dialog:document.getElementById('whoDlg').open, scripts:document.scripts.length, ready:typeof refreshButtons==='function' && typeof BASEVAULT==='object', leaked:document.body.innerText.includes('function openPairSession')})");
 if(!boot.dialog||!boot.ready||boot.leaked)throw Error("Importer startup failed: "+JSON.stringify(boot)+"; "+exceptions.join("; "));
 // Verify the embedded Testbench bytes, rather than just checking the tag escape.
 const expected=createHash("sha256").update(await fs.readFile("tools/testbench/dist/plugin/main.js")).digest("hex");
 const actual=await evaluate("(async()=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(BASEVAULT['.obsidian/plugins/mdse-testbench/main.js']))),x=>x.toString(16).padStart(2,'0')).join(''))()");
 if(actual!==expected)throw Error("Embedded Testbench plugin differs from original");
 await evaluate("(()=>{const n=document.getElementById('whoName');n.value='Pilot Engineer';n.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('whoSave').click();const d=new DataTransfer();d.items.add(new File(['Parent Part Number,Child Part Number,Linenumber,Amount,Unit\\nPILOT-100,PILOT-101,10,1,EA\\n'],'pilot.csv',{type:'text/csv'}));const input=document.getElementById('bomFile');input.files=d.files;input.dispatchEvent(new Event('change',{bubbles:true}));return true;})()");
 await until(()=>evaluate("!document.getElementById('genNew').disabled && document.getElementById('bomStatus').querySelector('.ok')!==null"),"Synthetic BOM recognized");
 if(exceptions.length)throw Error("Browser JavaScript exceptions: "+exceptions.join("; "));
 console.log("Importer browser smoke PASS: author registration, synthetic BOM recognition, ZIP enabled, no leaked source, exact embedded Testbench SHA-256");
}finally{socket?.close();browser.kill();await sleep(300);await fs.rm(profile,{recursive:true,force:true}).catch(()=>{});}
