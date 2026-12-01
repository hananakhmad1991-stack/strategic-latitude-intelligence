#!/usr/bin/env python3
"""Ensure SLI public data delivery uses same-origin resources and hides operational telemetry."""
from pathlib import Path
root=Path(__file__).resolve().parents[1]
pages=sorted(p for p in root.glob("*.html") if p.name!="sli-user-intelligence-qa.html")
assert len(pages)>=20
for page in pages:
    body=page.read_text(encoding="utf-8")
    assert "</head>" in body,(page.name,"missing head")
live=(root/"js/sli-live-data.js").read_text(encoding="utf-8")
assert "raw.githubusercontent.com" not in live and "github.com" not in live
viewer=(root/"sli-source-viewer.html").read_text(encoding="utf-8")
assert "Internal JSON keys and record structure are intentionally not displayed" in viewer
home=(root/"index.html").read_text(encoding="utf-8")
assert "sliAutomationHealthRoot" not in home
assert "initSLIAutomationHealth" not in home
assert "github.com" not in (root/"sli-source-viewer.html").read_text(encoding="utf-8")
assert "github.com" not in (root/"sli-data-automation-center.html").read_text(encoding="utf-8")
print("PASS: public interface hides internal automation and infrastructure references")
