import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");

test("public SLI source and automation interfaces do not expose internal infrastructure",()=>{
 const home=read("index.html"),nav=read("js/sli-navigation.js"),viewer=read("sli-source-viewer.html");
 const center=read("sli-data-automation-center.html"),health=read("js/sli-automation-health-dashboard.js");
 assert.doesNotMatch(home,/sliAutomationHealthRoot|initSLIAutomationHealth|sli-data-automation-center|Data Freshness &amp; QA/);
 assert.doesNotMatch(nav,/sli-data-automation-center\.html/);
 assert.doesNotMatch(viewer,/github\.com|raw\.githubusercontent\.com|workers\.dev|pages\.dev|cloudflare\.com/);
 assert.match(viewer,/automation\|workflow\|health\|inventory\|internal\|config\|registry\|audit/);
 assert.match(viewer,/Internal JSON keys and record structure are intentionally not displayed/);
 assert.match(center,/noindex,nofollow,noarchive/);
 assert.match(center,/location\.replace\("\.\/sli-glossary-methodology\.html"\)/);
 assert.doesNotMatch(center,/github\.com|raw\.githubusercontent\.com|workers\.dev|sliAutomationCenterRoot/);
 assert.doesNotMatch(health,/github\.com|raw\.githubusercontent\.com|workflow/);
});

test("public browser data transport and monitored datasets use same-origin snapshots",()=>{
 const live=read("js/sli-live-data.js");
 assert.doesNotMatch(live,/github\.com|raw\.githubusercontent\.com|window\.fetch\s*=/);
 for(const path of ["js/research-signal-radar.js","js/source-data-bridge.js","js/commodity-market-prices.js","indonesia-macroeconomic-intelligence.html"]){
  assert.doesNotMatch(read(path),/raw\.githubusercontent\.com|github\.com/,path);
 }
 const commodity=read("js/commodity-market-prices.js");
 assert.ok(commodity.indexOf('const FALLBACK="data/commodity-market-prices.json"')<commodity.indexOf("const SOURCE=FALLBACK"),"Fallback must be initialized before use");
});

test("public navigation, data inventory and static routes conceal the automation audit",()=>{
 const inventory=read("sli-data-inventory.html"),redirects=read("_redirects");
 assert.match(inventory,/sli-automation-health\.json/);
 assert.match(inventory,/data=obj\.datasets\.filter/);
 assert.match(redirects,/\/data\/sli-automation-health\.json \/sli-glossary-methodology\.html 404!/);
 const owner=read("sli-research-ai.html");
 const bnpb=read("js/sli-bnpb-gis-2025-gate.js"),figures=read("js/sli-ai-figure-audit-status.js"),ruptl=read("js/sli-ruptl-annex-index.js"),grid=read("js/sli-ruptl-raw-grid-explorer.js");
 for(const source of [bnpb,figures,ruptl,grid])assert.doesNotMatch(source,/github\\.com|evidence_run|audit_run|extraction_artifact/);
 assert.doesNotMatch(owner,/github\.com|raw\.githubusercontent\.com|OWNER_TEST_SETUP\.md/);
 for(const path of ["data/sli-ai-figure-source-audit.json","data/sli-bnpb-gis-2025-methodology-gate.json","data/pln-statistics-source-register.json","data/sli-ruptl-full-official-annex-index.json","data/sli-ruptl-provincial-source-projects-2025.json","data/sli-ruptl-970-raw-grid-candidates-review.json","data/pln-statistics-regional-baseline-2024.json"]){
  assert.ok(!read(path).includes("github.com/hananakhmad1991-stack/"),"Internal workflow URL remains in "+path);
 }
 const macro=read("indonesia-macroeconomic-intelligence.html");
 assert.doesNotMatch(macro,/github\.com|raw\.githubusercontent\.com/);
});
console.log("SLI public hardening checks defined.");
