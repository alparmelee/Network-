"""Regenerate static/exam-objectives.js from chapters 1-5 in content.json."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
OUT = ROOT / "static" / "exam-objectives.js"


def main() -> None:
    data = json.loads(CONTENT.read_text(encoding="utf-8"))
    domains = []
    for chapter in data["chapters"]:
        num = chapter.get("number")
        if num is None or num < 1 or num > 5:
            continue
        domains.append({
            "number": num,
            "code": f"{num}.0",
            "title": chapter["title"],
            "percent": chapter.get("exam_percent"),
            "sections": [
                {"code": section["code"], "title": section["title"]}
                for section in chapter.get("sections", [])
            ],
        })
    payload = {"version": "N10-009", "domains": domains}
    body = json.dumps(payload, ensure_ascii=False, indent=2)
    OUT.write_text(f"window.N10_009_OBJECTIVES = {body};\n", encoding="utf-8")
    print(f"Wrote {len(domains)} domains to {OUT.name}")


if __name__ == "__main__":
    main()