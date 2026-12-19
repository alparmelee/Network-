import json
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / "data" / "content.json").read_text(encoding="utf-8"))
ch2 = next(c for c in data["chapters"] if c["number"] == 2)
print("Chapter 2:", ch2["title"])
for s in ch2["sections"]:
    n = len(s.get("terms", []))
    print(f"  {s['code']} {s['title']} - {n} terms")

stems = defaultdict(list)
for fname in ["practice-test.json", "practice-test-2.json", "practice-test-3.json"]:
    d = json.loads((ROOT / "data" / fname).read_text(encoding="utf-8"))
    for q in d["questions"]:
        obj = str(q.get("objective", ""))
        if not obj.startswith("2."):
            continue
        stems[obj].append({
            "id": q["id"],
            "ans": q["answer"],
            "stem": q["stem"],
            "expl": (q.get("explanation") or "")[:400],
        })

for obj in sorted(stems.keys(), key=lambda x: tuple(map(int, x.split(".")))):
    print(f"\n=== {obj} ({len(stems[obj])} Q) ===")
    for q in stems[obj]:
        print(f"  Q{q['id']} {q['ans']}: {q['stem'][:120]}")