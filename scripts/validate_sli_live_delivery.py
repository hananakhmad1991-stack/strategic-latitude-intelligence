#!/usr/bin/env python3
"""Validate public SLI source transport and separation of operational telemetry."""
from pathlib import Path
root=Path(__file__).resolve().parents[1]
pages=sorted(p for p in root.glob("*.html") if p.name!="sli-user-intelligence-qa.html")
assert len(pages)>=20
for page in pages:
    body=page.read_text(encoding="utf-8")
    assert "</head>" in body,(page.name,"missing head")
    assert "js/sli-live-data.js" in body,(page.name,"missing same-origin data transport")
    assert body.count("js/sli-live-data.js")==1,(page.name,"duplicate data transport")
live=(root/"js/sli-live-data.js").read_text(encoding="utf-8")
assert "raw.githubusercontent.com" not in live and "github.com" not in live
assert "window.fetch=function" not in live
for path in ("js/research-signal-radar.js","js/source-data-bridge.js","js/commodity-market-prices.js","indonesia-macroeconomic-intelligence.html"):
    body=(root/path).read_text(encoding="utf-8")
    assert "raw.githubusercontent.com" not in body,path
home=(root/"index.html").read_text(encoding="utf-8")
assert "sliAutomationHealthRoot" not in home
assert "initSLIAutomationHealth" not in home
assert "sli-data-automation-center.html" not in home
viewer=(root/"sli-source-viewer.html").read_text(encoding="utf-8")
assert "Internal JSON keys and record structure are intentionally not displayed" in viewer
assert "github.com" not in viewer
assert "github.com" not in (root/"sli-data-automation-center.html").read_text(encoding="utf-8")
print("PASS: all public HTML pages use the single same-origin loader; internal automation is not rendered.")
