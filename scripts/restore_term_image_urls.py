"""Restore image_url for terms that use local troubleshoot assets (quiz-only)."""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"
TERM_IDS = list(range(388, 420))


def main() -> None:
    old_text = subprocess.check_output(
        ["git", "show", "HEAD:data/content.json"],
        cwd=ROOT,
        text=True,
        encoding="utf-8",
    )
    old = json.loads(old_text)
    old_urls = {}
    for chapter in old.get("chapters", []):
        for section in chapter.get("sections", []):
            for term in section.get("terms", []):
                if term.get("id") in TERM_IDS:
                    old_urls[term["id"]] = term.get("image_url", "")

    data = json.loads(CONTENT.read_text(encoding="utf-8"))
    changed = 0
    for chapter in data.get("chapters", []):
        for section in chapter.get("sections", []):
            for term in section.get("terms", []):
                tid = term.get("id")
                if tid in old_urls:
                    term["image_url"] = old_urls[tid]
                    changed += 1

    payload = json.dumps(data, ensure_ascii=False, indent=2).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029") + "\n"
    CONTENT.write_text(payload, encoding="utf-8")
    NOTES.write_text(f"window.NETWORK_PLUS = {payload.rstrip()}\n", encoding="utf-8")
    print(f"Restored image_url for {changed} terms in content.json and notes.js")


if __name__ == "__main__":
    main()