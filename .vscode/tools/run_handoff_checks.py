"""Run existing LexiQuest tests from project root. No dependency installs or game/save edits."""
from pathlib import Path
import subprocess
import shutil
import sys

root=Path(__file__).resolve().parents[1]
def run(cmd):
    print("\n>>>", " ".join(map(str,cmd)),flush=True)
    return subprocess.run([str(x) for x in cmd],cwd=root,check=False).returncode

def main():
    python_result=run([sys.executable,"-m","unittest","discover","-s","tests","-p","test*.py"])
    node=shutil.which("node")
    if not node:
        print("Node.js unavailable: JS tests NOT RUN. Install separately if approved.",file=sys.stderr)
        return 2 if python_result==0 else 1
    scripts=sorted((root/"tests").glob("test*.js"))
    failed=[]
    for file in scripts:
        if run([node,file.relative_to(root)]):
            failed.append(file.name)
    print(f"\nJS scripts: {len(scripts)-len(failed)}/{len(scripts)} passed; Python exit {python_result}.")
    if failed: print("Failed scripts:",", ".join(failed))
    print("Review unittest skips. These are automated tests, not real browser playthroughs.")
    return 1 if python_result or failed else 0

if __name__=="__main__": raise SystemExit(main())
