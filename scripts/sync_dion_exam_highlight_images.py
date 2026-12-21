"""Copy Dion exam highlight images → static/exam-highlight-images and attach to Ch.1 terms."""
from __future__ import annotations

import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "Dion exam highlight pictures"
DEST = ROOT / "static" / "exam-highlight-images"
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"
CATEGORY_LABEL = "dion practice exam highlights"

IMAGE_SUFFIXES = {".jpg", ".jpeg", ".png", ".webp", ".gif"}

# Source JPEGs are often mislabeled: picture content is the *next* topic in this chain.
# term id → exact source filename stem in "Dion exam highlight pictures"
SOURCE_OVERRIDE_BY_TERM_ID = {
    659: "POTS",
    660: "10Base-T two-pair wiring",
    661: "Multimode vs single-mode fiber",
    662: "Plenum-rated cable",
    663: "SFP  SFP+ form factors",
    741: "UPSgenerator and site access after disaster",
    750: "DHCP snooping (MACIP binding attacks)",
    819: "WPAWPA2 mismatch",
    839: "T1  WAN CSUDSU",
}


def slugify(name: str) -> str:
    text = name.lower().strip()
    text = text.replace("+", " plus ")
    text = text.replace("/", " ")
    text = text.replace("–", "-")
    text = re.sub(r"[^\w\s-]", "", text)
    text = re.sub(r"[-\s]+", "-", text)
    return text.strip("-") or "image"


def norm_key(text: str) -> str:
    text = text.lower()
    text = text.replace("–", "-")
    text = text.replace("/", " ")
    text = text.replace("+", " plus ")
    text = re.sub(r"\bten base\b", "10base", text)
    text = re.sub(r"[^\w\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    text = text.replace("169 254 0 0 16", "169 254 0 016")
    return text


def exam_highlight_terms(data: dict, chapters: tuple[int, ...] = (1, 2, 3, 4, 5)) -> list[dict]:
    terms = []
    for chapter in data.get("chapters", []):
        if chapter.get("number") not in chapters:
            continue
        for section in chapter.get("sections", []):
            cats = {
                int(c["id"]): c["name"]
                for c in section.get("categories", [])
            }
            for term in section.get("terms", []):
                cat = cats.get(int(term.get("category_id") or 0), "")
                if CATEGORY_LABEL in cat.lower():
                    terms.append(term)
    return terms


def write_notes(data: dict) -> None:
    payload = (
        json.dumps(data, ensure_ascii=False, indent=2)
        .replace("\u2028", "\\u2028")
        .replace("\u2029", "\\u2029")
        + "\n"
    )
    CONTENT.write_text(payload, encoding="utf-8")
    NOTES.write_text(f"window.NETWORK_PLUS = {payload.rstrip()}\n", encoding="utf-8")


def list_source_images() -> list[Path]:
    return sorted(
        p
        for p in SRC.iterdir()
        if p.is_file() and p.suffix.lower() in IMAGE_SUFFIXES
    )


def find_source_by_stem(stem: str, sources: list[Path]) -> Path | None:
    want = norm_key(stem)
    exact = [p for p in sources if norm_key(p.stem) == want]
    if len(exact) == 1:
        return exact[0]
    if len(exact) > 1:
        exact.sort(key=lambda p: (0 if "10base" in p.stem.lower() else 1, p.name))
        return exact[0]
    return None


def find_source_for_term(term: dict, sources: list[Path]) -> Path | None:
    override = SOURCE_OVERRIDE_BY_TERM_ID.get(int(term["id"]))
    if override:
        match = find_source_by_stem(override, sources)
        if match:
            return match
    return find_source_by_stem(term["name"], sources)


def main() -> None:
    if not SRC.is_dir():
        raise SystemExit(f"Missing folder: {SRC}")
    DEST.mkdir(parents=True, exist_ok=True)
    data = json.loads(CONTENT.read_text(encoding="utf-8"))
    terms = exam_highlight_terms(data)
    if not terms:
        raise SystemExit("No Dion practice exam highlight terms found.")

    sources = list_source_images()
    used_sources: set[Path] = set()
    updated = 0
    missing: list[str] = []

    for term in terms:
        source = find_source_for_term(term, sources)
        if not source:
            missing.append(term["name"])
            continue
        if source in used_sources:
            raise SystemExit(f"Duplicate mapping: {source.name} already used for another term.")
        used_sources.add(source)
        dest_name = f"{slugify(term['name'])}{source.suffix.lower()}"
        shutil.copy2(source, DEST / dest_name)
        term["image_url"] = f"exam-highlight-images/{dest_name}"
        updated += 1

    unused = [p.name for p in sources if p not in used_sources]
    write_notes(data)
    print(f"Attached {updated} images under static/exam-highlight-images/")
    if missing:
        print("Terms without a matching file:", ", ".join(missing))
    if unused:
        print("Unused source files:", ", ".join(unused))


if __name__ == "__main__":
    main()