"""Parse Dion Practice Test 3 Results docx into practice-test-3 JSON."""
from __future__ import annotations

import json
import sys
from pathlib import Path

# Reuse Test 2 Results parser (same export format)
from parse_test2_results_docx import parse_questions, read_paragraphs

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DOCX = Path.home() / "OneDrive" / "Desktop" / "Pratcie Test 3.docx"


def write_bank(questions: list[dict], docx_name: str) -> None:
    review_ids: list[int] | None = None
    existing = ROOT / "data" / "practice-test-3.json"
    if existing.is_file():
        try:
            prior = json.loads(existing.read_text(encoding="utf-8"))
            if isinstance(prior.get("review_ids"), list):
                review_ids = prior["review_ids"]
        except (json.JSONDecodeError, OSError):
            pass
    payload = {
        "format": 1,
        "title": "Network+ Practice Test 3",
        "source": docx_name,
        "count": len(questions),
        "questions": questions,
    }
    if review_ids is not None:
        payload["review_ids"] = review_ids
    body = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    for target in (ROOT / "data" / "practice-test-3.json", ROOT / "static" / "practice-test-3.json"):
        target.write_text(body, encoding="utf-8")
    (ROOT / "static" / "practice-data-3.js").write_text(
        f"window.PRACTICE_TEST_3 = {body}\n",
        encoding="utf-8",
    )


def main() -> None:
    docx = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_DOCX
    if not docx.is_file():
        raise SystemExit(f"Missing docx: {docx}")
    questions = parse_questions(read_paragraphs(docx))
    if len(questions) != 90:
        raise SystemExit(f"Expected 90 questions, parsed {len(questions)}")
    write_bank(questions, docx.name)
    print(f"Wrote {len(questions)} questions to practice-test-3.json and practice-data-3.js")


if __name__ == "__main__":
    main()