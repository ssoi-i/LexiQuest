"""Compare current checked-out runtime files against the H6b.2 handoff. Read-only."""
from pathlib import Path
import hashlib
import json

root=Path(__file__).resolve().parents[1]
manifest=root/"docs"/"codex_handoff"/"H6B2_RUNTIME_MANIFEST.json"
def hash_path(p):
    h=hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda:f.read(1024*1024),b""):h.update(chunk)
    return h.hexdigest()
def main():
    expected=json.loads(manifest.read_text(encoding="utf-8"))["files"]
    missing=[]; changed=[]
    for name,item in expected.items():
        path=root/name
        if not path.is_file():missing.append(name)
        elif path.stat().st_size!=item["size"] or hash_path(path)!=item["sha256"]:changed.append(name)
    print(f"H6b.2 baseline: {len(expected)-len(missing)-len(changed)}/{len(expected)} exact files")
    for name in missing: print("MISSING:",name)
    for name in changed: print("CHANGED:",name)
    print("Differences can be intentional; do NOT overwrite local work based on this report. Extra files are not checked.")
    return int(bool(missing or changed))
if __name__=="__main__":raise SystemExit(main())
