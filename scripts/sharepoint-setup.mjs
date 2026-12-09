// Administrator-only, one writer, all other Obsidian clients closed.
// Preview by default; no migration or removal of any legacy data.
import fs from "node:fs";
import path from "node:path";
import {deriveAuthorCode} from "../tools/importer/src/identity.ts";
import {personalProfileUid,personalRegistry,requirePersonalPerson,PERSONAL_PEOPLE} from "../tools/core/src/personal_identity.ts";
const [rootArg,...args]=process.argv.slice(2),apply=args.includes("--apply"),names=args.filter(x=>x!=="--apply");
if(!rootArg||!names.length||args.filter(x=>x==="--apply").length>1)throw Error('Usage: node scripts/sharepoint-setup.mjs "<vault>" "First Last" "First Last" [--apply]');
const root=fs.realpathSync(rootArg),markerPath=path.join(root,".vault.yaml");
for(const p of [".git",".mdse-workspace.json",".mdse/workspace-coordination.json",".mdse/workspace-lease.json"])if(fs.existsSync(path.join(root,p)))throw Error("Managed/Git marker present; no downgrade: "+p);
const marker=fs.readFileSync(markerPath,"utf8"),release=/^mdse_release:\s*(\S+)\s*$/m.exec(marker)?.[1];if(release!=="0.20.70")throw Error("Install approved 0.20.70 on all PCs before enabling SharePoint profile");
const next=personalProfileUid(marker)?marker:marker.replace(/\s*$/,"\n")+"collaboration: sharepoint\n";personalProfileUid(next);
const folder=path.join(root,...PERSONAL_PEOPLE.split("/")),records=[];
if(fs.existsSync(folder))for(const e of fs.readdirSync(folder,{withFileTypes:true}))if(e.isFile()&&e.name.endsWith(".md"))records.push([PERSONAL_PEOPLE+"/"+e.name,fs.readFileSync(path.join(folder,e.name),"utf8")]);
let rows=personalRegistry(records);const additions=[];
for(const n of names){
 const name=n.trim().replace(/\s+/g," ");if(!/^[A-Za-z]/.test(name)||name.split(" ").length<2||name.length>100||/[\\/:*?"<>|\x00-\x1f]/.test(name))throw Error("Enter a valid full name");
 const code=deriveAuthorCode(name),existing=rows.filter(r=>r.name.normalize("NFKC").toLowerCase()===name.normalize("NFKC").toLowerCase());
 if(existing.length){requirePersonalPerson(rows,name,code);continue;}
 if(rows.some(r=>r.code===code))throw Error("Author code collision: "+code+"; resolve before registration");
 const rel=PERSONAL_PEOPLE+"/"+name+".md",text="---\nname: "+JSON.stringify(name)+"\nauthorCode: "+code+"\ntimezone: "+Intl.DateTimeFormat().resolvedOptions().timeZone+"\npreviousCodes: []\neaNames: []\ntags: [person]\n---\n# "+name+"\n";
 if(records.some(r=>r[0].toLowerCase()===rel.toLowerCase())||fs.existsSync(path.join(root,rel)))throw Error("Existing person note requires review");
 additions.push([rel,text]);records.push([rel,text]);rows=personalRegistry(records);
}
console.log(JSON.stringify({mode:apply?"apply":"preview",root,profile:personalProfileUid(next),registered:names.map(n=>requirePersonalPerson(rows,n)),newNotes:additions.map(x=>x[0]),changesMarker:next!==marker},null,2));
if(!apply)process.exit(0);
if(fs.readFileSync(markerPath,"utf8")!==marker)throw Error("Vault configuration changed; preview again");
fs.mkdirSync(folder,{recursive:true});
for(const [rel,text] of additions){const p=path.join(root,rel);fs.writeFileSync(p,text,{flag:"wx"});if(fs.readFileSync(p,"utf8")!==text)throw Error("Person note readback differs");}
if(next!==marker){
 if(fs.readFileSync(markerPath,"utf8")!==marker)throw Error("Vault configuration changed; registered notes retained");
 const backup=path.join(root,".vault.yaml.before-sharepoint");fs.writeFileSync(backup,marker,{flag:"wx"});
 fs.writeFileSync(markerPath,next);if(fs.readFileSync(markerPath,"utf8")!==next)throw Error("Profile readback differs; preserve backup");
}
console.log("Registered people and profile verified locally. Confirm SharePoint synchronization and register each PC. No cross-PC lock or atomic sync claim.");
