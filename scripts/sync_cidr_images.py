"""Copy CIDR/ study images → static/cidr-images and attach to section 8.1 terms."""
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "CIDR"
DEST = ROOT / "static" / "cidr-images"
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"

# Source filename stem (before extension) → term id in section 8.1
TERM_MAP = {
    "CIDR cheat sheet (what to memorize)": 629,
    "Network ID, broadcast, usable range": 630,
    "Dion “devices  servers” wording": 631,
    "Find the network ID (mask-and)": 632,
    "Pick a prefix for N usable hosts": 633,
    "Equal subnets inside a parent": 634,
    "Question type host → network ID": 635,
    "Question type broadcast  first  last host": 636,
    "Question type most efficient CIDR for N devices": 637,
    "Question type child subnet in a parent block": 638,
    "Worked example 172.16.200.13026": 639,
    "Worked example 5 servers in 187.15.3.024": 640,
    "Worked example 13 devices → 28": 641,
    "Common traps on the exam": 642,
}


def slugify(name: str) -> str:
    text = name.lower().strip()
    text = text.replace("+", " plus ")
    text = text.replace("→", " to ")
    text = re.sub(r"[^\w\s-]", "", text)
    text = re.sub(r"[-\s]+", "-", text)
    return text.strip("-") or "image"


def find_source(stem: str) -> Path | None:
    for path in SRC.iterdir():
        if not path.is_file():
            continue
        if path.stem == stem:
            return path
    return None


def find_term(data: dict, term_id: int) -> dict:
    for chapter in data.get("chapters", []):
        for section in chapter.get("sections", []):
            for term in section.get("terms", []):
                if term.get("id") == term_id:
                    return term
    raise SystemExit(f"Term id {term_id} not found")


def write_notes(data: dict) -> None:
    payload = json.dumps(data, ensure_ascii=False, indent=2).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029") + "\n"
    CONTENT.write_text(payload, encoding="utf-8")
    NOTES.write_text(f"window.NETWORK_PLUS = {payload.rstrip()}\n", encoding="utf-8")


def main() -> None:
    if not SRC.is_dir():
        raise SystemExit(f"Missing folder: {SRC}")
    DEST.mkdir(parents=True, exist_ok=True)
    data = json.loads(CONTENT.read_text(encoding="utf-8"))
    updated = 0
    missing = []
    for label, term_id in TERM_MAP.items():
        source = find_source(label)
        if not source:
            missing.append(label)
            continue
        dest_name = f"{slugify(label)}{source.suffix.lower()}"
        shutil.copy2(source, DEST / dest_name)
        term = find_term(data, term_id)
        term["image_url"] = f"cidr-images/{dest_name}"
        updated += 1
        print(f"Term {term_id}: cidr-images/{dest_name}")
    write_notes(data)
    if missing:
        print("Not found in CIDR/:", ", ".join(missing))
    print(f"Updated {updated} term images ({DEST})")


if __name__ == "__main__":
    main()