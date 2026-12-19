"""Find Dion highlight terms that overlap main section terms."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
CAT = "Dion practice exam highlights"

STOP = frozenset(
    {
        "the",
        "and",
        "for",
        "with",
        "from",
        "that",
        "this",
        "when",
        "into",
        "your",
        "have",
        "are",
        "not",
        "use",
        "using",
        "often",
        "such",
        "like",
        "over",
        "than",
        "check",
    }
)


def norm(text: str) -> set[str]:
    text = text.lower()
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    return {w for w in text.split() if len(w) > 2 and w not in STOP}


def main() -> None:
    data = json.loads(CONTENT.read_text(encoding="utf-8"))
    hits: list[tuple] = []
    for ch in data["chapters"]:
        for sec in ch.get("sections", []):
            cats = {c["id"]: c["name"] for c in sec.get("categories", [])}
            dion_cat_ids = {cid for cid, n in cats.items() if n == CAT}
            if not dion_cat_ids:
                continue
            main = [t for t in sec.get("terms", []) if t.get("category_id") not in dion_cat_ids]
            dion = [t for t in sec.get("terms", []) if t.get("category_id") in dion_cat_ids]
            main_names = [
                (t["id"], t["name"], norm(t["name"] + " " + t.get("definition", "")[:240]))
                for t in main
            ]
            def name_key(s: str) -> str:
                return re.sub(r"[^a-z0-9]", "", s.lower())

            for dt in dion:
                dn = norm(dt["name"] + " " + dt.get("definition", "")[:160])
                dn_name = norm(dt["name"])
                dt_key = name_key(dt["name"])
                if len(dn) < 2 and len(dn_name) < 1:
                    continue
                best: list[tuple[float, int, str, str]] = []
                for mid, mn, mt in main_names:
                    inter = dn & mt
                    j = len(inter) / len(dn) if dn else 0
                    mn_key = name_key(mn)
                    reason = ""
                    if dt_key and mn_key and (dt_key in mn_key or mn_key in dt_key) and len(dt_key) > 6:
                        j = max(j, 0.85)
                        reason = "name-substring"
                    inter_name = dn_name & norm(mn)
                    if dn_name and len(inter_name) / len(dn_name) >= 0.6:
                        j = max(j, 0.75)
                        reason = reason or "name-tokens"
                    if j >= 0.5:
                        best.append((j, mid, mn, reason))
                best.sort(reverse=True)
                if best:
                    j, mid, mn, reason = best[0]
                    hits.append((ch["number"], sec["code"], dt["id"], dt["name"], j, mid, mn, reason))

    hits.sort(key=lambda x: (-x[4], x[0], x[1]))
    print(f"High-overlap Dion terms: {len(hits)}")
    for row in hits:
        ch, code, tid, name, j, mid, mn, reason = row
        print(f"Ch{ch} {code} id={tid} j={j:.2f} ({reason})")
        print(f"  Dion: {name}")
        print(f"  Main: [{mid}] {mn}")
        print()


if __name__ == "__main__":
    main()