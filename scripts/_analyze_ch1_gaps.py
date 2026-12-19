"""Analyze chapter 1 practice exam vs notes coverage."""
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
content = json.loads((ROOT / "data" / "content.json").read_text(encoding="utf-8"))
ch1 = next(c for c in content["chapters"] if c["number"] == 1)
print("Chapter 1 sections:")
for s in ch1["sections"]:
    terms = s.get("terms", [])
    names = [t["name"] for t in terms]
    print(f"  {s['code']} {s['title']} — {len(terms)} terms")

# term index for ch1
all_names = []
for s in ch1["sections"]:
    for t in s.get("terms", []):
        all_names.append((s["code"], t["name"], t.get("definition", "")[:80]))

stems_by_obj = defaultdict(list)
for fname in ["practice-test.json", "practice-test-2.json", "practice-test-3.json"]:
    d = json.loads((ROOT / "data" / fname).read_text(encoding="utf-8"))
    for q in d["questions"]:
        obj = str(q.get("objective", ""))
        if not obj.startswith("1."):
            continue
        stems_by_obj[obj].append(
            {
                "file": fname,
                "id": q["id"],
                "stem": q["stem"],
                "answer": q["answer"],
                "choices": [c["text"] for c in q["choices"]],
                "explanation": q.get("explanation", "")[:500],
            }
        )

for obj in sorted(stems_by_obj.keys(), key=lambda x: tuple(map(int, x.split(".")))):
    print(f"\n=== {obj} ({len(stems_by_obj[obj])} questions) ===")
    for q in stems_by_obj[obj]:
        print(f"  Q{q['id']} ans={q['answer']}: {q['stem'][:120]}")

# extract bold terms from explanations
keywords = set()
for qs in stems_by_obj.values():
    for q in qs:
        for m in re.finditer(r"\*\*([^*]+)\*\*", q.get("explanation", "")):
            keywords.add(m.group(1).strip().split(".")[0].split(",")[0][:60])
        for c in q["choices"]:
            if len(c) < 80:
                keywords.add(c.strip())

print("\n--- Sample answer keywords from explanations ---")
for k in sorted(keywords)[:40]:
    print(k)