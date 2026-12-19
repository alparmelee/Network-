import json
from pathlib import Path

d = json.loads(Path(__file__).resolve().parents[1].joinpath("data/content.json").read_text(encoding="utf-8"))
CAT = "Dion practice exam highlights"
for ch in d["chapters"]:
    for s in ch.get("sections", []):
        cats = {c["id"]: c["name"] for c in s.get("categories", [])}
        dc = {i for i, n in cats.items() if n == CAT}
        if not dc:
            continue
        terms = [t for t in s["terms"] if t.get("category_id") in dc]
        if terms:
            print(f"Ch{ch['number']} {s['code']}: {len(terms)}")
            for t in terms:
                print(f"  {t['id']} {t['name'][:60]}")