import test from "node:test";
import assert from "node:assert/strict";
import {bomEvidenceJsonl, type BomRowAudit} from "../src/bom.ts";
test("100,000 source rows have lossless compact evidence accounting",()=>{
 const rows:BomRowAudit[]=Array.from({length:100000},(_,i)=>({row:i+1,disposition:i%2?"generated-part":"held",reason:"source | check\nvalue",parent:"A",child:String(i),evidence:i%2?undefined:"Unicode é | cell\nsecond line",target:"BOM/A.md",childTarget:"BOM/B.md",memberName:"member"}));
 const findings=[{level:"warn" as const,code:"TEST",message:"a | b\nc"}],skipped=[{row:3,code:"SKIP",cells:"a\nb"}];
 const lines=bomEvidenceJsonl("fixture.xlsx","fingerprint","flat",rows,findings,skipped).trimEnd().split("\n");
 const header=JSON.parse(lines[0]!);assert.equal(header.counts.rows,100000);assert.equal(header.dispositions.held,50000);assert.equal(lines.length,100003);
 for(let i=0;i<rows.length;i++){const record=JSON.parse(lines[i+1]!);assert.equal(record[0],"row");for(let k=0;k<header.fields.length;k++)assert.equal(record[k+1],rows[i]![header.fields[k] as keyof BomRowAudit]??null);}
 assert.deepEqual(JSON.parse(lines[100001]!),["finding","warn","TEST","a | b\nc"]);assert.deepEqual(JSON.parse(lines[100002]!),["skipped",3,"SKIP","a\nb"]);
});
