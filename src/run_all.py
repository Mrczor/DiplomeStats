import subprocess
import sys

STEPS = [
    "download.py",
    "download_national.py",
    "download_monmaster.py",
    "plot.py",
    "compare.py",
    "rank_changes.py",
    "groups.py",
    "export_site.py",
    "export_universities.py",
    "composition.py",
    "selectivity.py",
    "check.py",
]

for step in STEPS:
    print(f"\n=== {step} ===")
    subprocess.run([sys.executable, f"src/{step}"], check=True)

print("\nAll steps finished.")
