#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {execFileSync,spawnSync} from "node:child_process";
import {verifyOperationalPackage} from "./package-integrity.mjs";
const packageRoot=path.resolve(process.argv[2]??"");
const manifest=verifyOperationalPackage(packageRoot);
const exec=(script,args)=>execFileSync(process.execPath,[path.join(packageRoot,"scripts",script),...args],{cwd:packageRoot,encoding:"utf8",timeout:120000});
for(const script of ["gitlab-workspace.mjs","workspace-enrollment.mjs","toolset-deploy.mjs"]){
 const r=spawnSync(process.execPath,[path.join(packageRoot,"scripts",script)],{cwd:packageRoot,encoding:"utf8",timeout:30000});
 assert.equal(r.status,1,script+" usage exit");assert.match(r.stderr,/Usage:/,script+" modules must load outside checkout");
}
exec("package-integrity.mjs",[]);
const temp=fs.mkdtempSync(path.join(os.tmpdir(),"mdse-operational-test-"));
try{
 const v=path.join(temp,"vault");fs.cpSync(path.join(packageRoot,"base-vault"),v,{recursive:true});
 const marker=path.join(v,".vault.yaml");
 fs.writeFileSync(marker,fs.readFileSync(marker,"utf8").replace("UNINITIALIZED","20261217000000000aaaaaaaaaaaaa").replace("UNINITIALIZED","Synthetic Evaluation").replace("UNINITIALIZED","aaaaaaaaaaaaa"));
 const preview=JSON.parse(exec("toolset-deploy.mjs",["preview",v,"update","aaaaaaaaaaaaa","SYNTHETIC-TEST"]));
 assert.equal(preview.release,manifest.release);
 assert.equal(preview.authorizesRelease,false);
 // Tampering, unlisted files and a missing hidden payload must fail verification.
 const extra=path.join(packageRoot,"unlisted.tmp");
 fs.writeFileSync(extra,"extra");
 try{assert.throws(()=>verifyOperationalPackage(packageRoot),/inventory/);}finally{fs.unlinkSync(extra);}
 const readme=path.join(packageRoot,"README_USER.md"),original=fs.readFileSync(readme);
 try{fs.appendFileSync(readme,"modified");assert.throws(()=>verifyOperationalPackage(packageRoot),/mismatch/);}finally{fs.writeFileSync(readme,original);}
 const hidden=path.join(packageRoot,"base-vault/.obsidian/plugin-lock.yaml"),bytes=fs.readFileSync(hidden);
 try{fs.unlinkSync(hidden);assert.throws(()=>verifyOperationalPackage(packageRoot),/inventory/);}finally{fs.writeFileSync(hidden,bytes);}
 verifyOperationalPackage(packageRoot);
 console.log("Operational package smoke passed: isolated command imports, package deployment preview, tamper/extra/missing-file holds.");
}finally{fs.rmSync(temp,{recursive:true,force:true});}
