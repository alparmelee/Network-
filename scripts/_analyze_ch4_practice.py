import json
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / "data" / "content.json").read_text(encoding="utf-8"))
ch = next(c for c in data["chapters"] if c["number"] == 4)
print("Chapter 4:", ch["title"])
for s in ch["sections"]:
    print(f"  {s['code']} {s['title']} - {len(s.get('terms', []))} terms")

stems = defaultdict(list)
for fname in ["practice-test.json", "practice-test-2.json", "practice-test-3.json"]:
    d = json.loads((ROOT / "data" / fname).read_text(encoding="utf-8"))
    for q in d["questions"]:
        obj = str(q.get("objective", ""))
        if not obj.startswith("4."):
            continue
        stems[obj].append((q["id"], q["answer"], q["stem"][:150]))

for obj in sorted(stems.keys(), key=lambda x: tuple(map(int, x.split(".")))):
    print(f"\n=== {obj} ({len(stems[obj])} Q) ===")
    for row in stems[obj]:
        print(f"  Q{row[0]} {row[1]}: {row[2]}")