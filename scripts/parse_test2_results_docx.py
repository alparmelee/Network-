"""Parse Dion Test 2 Results docx into practice-test-2 JSON."""
from __future__ import annotations

import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DOCX = Path.home() / "Downloads" / "Test 2 Results.docx"

QUESTION_HEAD = re.compile(r"^Question\s+(\d+)(?:\s*(Correct|Incorrect))?$", re.I)
QUESTION_HEAD_TIGHT = re.compile(r"^Question\s+(\d+)(Correct|Incorrect)$", re.I)
OBJ_LINE = re.compile(r"^OBJ\.?\s*(\d+\.\d+)\s*[-:]\s*(.*)$", re.I)
MARKERS = frozenset({"Your answer is correct", "Your answer is incorrect", "Correct answer"})


def read_paragraphs(path: Path) -> list[str]:
    with zipfile.ZipFile(path) as archive:
        root = ET.fromstring(archive.read("word/document.xml"))
    ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
    paragraphs = []
    for para in root.findall(".//w:p", ns):
        text = "".join(node.text or "" for node in para.findall(".//w:t", ns)).strip()
        if text:
            paragraphs.append(text)
    return paragraphs


def difficulty_for(stem: str) -> str:
    text = stem.strip()
    lower = text.lower()
    if len(text) > 180 or text.count("?") > 1:
        return "hard"
    scenario = ("troubleshoot", "technician", "administrator", "notice", "observe", "upgrade", "based on")
    if any(word in lower for word in scenario) or len(text) > 110:
        return "medium"
    return "easy"


def parse_choice_block(lines: list[str]) -> tuple[str, list[str]]:
    if not lines:
        raise ValueError("empty choice block")
    correct: str | None = None
    choices: list[str] = []

    if "Your answer is correct" in lines:
        marker_index = lines.index("Your answer is correct")
        before = lines[:marker_index]
        after = lines[marker_index + 1 :]
        if not after:
            raise ValueError("missing correct choice after Your answer is correct")
        correct = after[0].strip()
        choices = before + [correct] + after[1:]
    elif "Correct answer" in lines:
        marker_index = lines.index("Correct answer")
        if marker_index + 1 >= len(lines):
            raise ValueError("missing correct choice after Correct answer")
        correct = lines[marker_index + 1].strip()
        choices = [line.strip() for line in lines if line not in MARKERS]
    else:
        raise ValueError(f"no answer marker in choice lines: {lines!r}")

    seen: set[str] = set()
    unique: list[str] = []
    for item in choices:
        key = item.strip()
        if not key or key in MARKERS or key in seen:
            continue
        seen.add(key)
        unique.append(key)
    if correct and correct not in unique:
        unique.insert(0, correct)
    assert correct is not None
    if len(unique) < 4:
        raise ValueError(f"expected at least 4 choices, got {len(unique)}: {unique!r}")
    if len(unique) > 4:
        others = [item for item in unique if item != correct]
        unique = [correct, *others[:3]]
    return correct, unique


def is_question_head(line: str) -> bool:
    return bool(QUESTION_HEAD.match(line) or QUESTION_HEAD_TIGHT.match(line))


def parse_question_number(line: str) -> int:
    match = QUESTION_HEAD.match(line) or QUESTION_HEAD_TIGHT.match(line)
    if not match:
        raise ValueError(f"not a question head: {line!r}")
    return int(match.group(1))


def clean_explanation(text: str) -> tuple[str, str]:
    objective = ""
    obj_match = OBJ_LINE.match(text)
    if obj_match:
        objective = obj_match.group(1)
        text = obj_match.group(2).strip()
    text = re.split(r"For support or reporting issues", text, maxsplit=1)[0].strip()
    text = re.split(r"OBJ\.?\s*\d+\.\d+", text, maxsplit=1)[0].strip()
    return objective, text


def format_explanation(answer_id: str, answer_text: str, why: str) -> str:
    why = why.strip()
    prefix = f"**{answer_id}. {answer_text}** is correct."
    if why.startswith("**"):
        return why
    return f"{prefix} {why}"


def parse_questions(paragraphs: list[str]) -> list[dict]:
    questions: list[dict] = []
    domain_number = 0
    domain_title = ""
    index = 0

    while index < len(paragraphs):
        line = paragraphs[index]
        if not is_question_head(line):
            index += 1
            continue

        qnum = parse_question_number(line)
        index += 1
        stem = paragraphs[index]
        index += 1
        choice_lines: list[str] = []
        explanation_text = ""
        objective = ""

        while index < len(paragraphs) and not is_question_head(paragraphs[index]):
            current = paragraphs[index]
            if current == "Overall explanation":
                index += 1
                expl_parts: list[str] = []
                while index < len(paragraphs) and not is_question_head(paragraphs[index]):
                    if paragraphs[index] == "Domain":
                        if index + 1 < len(paragraphs):
                            domain_match = re.match(r"^(\d+)\s*-\s*(.+)$", paragraphs[index + 1])
                            if domain_match:
                                domain_number = int(domain_match.group(1))
                                domain_title = domain_match.group(2).strip()
                            index += 2
                        break
                    expl_parts.append(paragraphs[index])
                    index += 1
                explanation_text = " ".join(expl_parts).strip()
                objective, explanation_text = clean_explanation(explanation_text)
                if not objective and expl_parts:
                    obj_match = OBJ_LINE.match(expl_parts[0])
                    if obj_match:
                        objective = obj_match.group(1)
                        explanation_text = obj_match.group(2).strip()
                        if len(expl_parts) > 1:
                            explanation_text = " ".join([explanation_text, *expl_parts[1:]]).strip()
                        explanation_text = re.split(
                            r"For support or reporting issues", explanation_text, maxsplit=1
                        )[0].strip()
                break
            choice_lines.append(current)
            index += 1

        correct_text, choice_texts = parse_choice_block(choice_lines)
        labels = ["A", "B", "C", "D"]
        choice_map = {labels[i]: choice_texts[i] for i in range(4)}
        answer_label = next(label for label, text in choice_map.items() if text == correct_text)

        questions.append({
            "id": qnum,
            "stem": stem,
            "domain": domain_number,
            "domain_title": domain_title,
            "objective": objective,
            "choices": [{"id": label, "text": choice_map[label]} for label in labels],
            "answer": answer_label,
            "difficulty": difficulty_for(stem),
            "chapter": int(objective.split(".")[0]) if objective else domain_number,
            "explanation": format_explanation(answer_label, choice_map[answer_label], explanation_text),
        })

    questions.sort(key=lambda item: item["id"])
    return questions


def write_bank(questions: list[dict], docx_name: str) -> None:
    review_ids: list[int] | None = None
    existing = ROOT / "data" / "practice-test-2.json"
    if existing.is_file():
        try:
            prior = json.loads(existing.read_text(encoding="utf-8"))
            if isinstance(prior.get("review_ids"), list):
                review_ids = prior["review_ids"]
        except (json.JSONDecodeError, OSError):
            pass
    payload = {
        "format": 1,
        "title": "Network+ Practice Test 2",
        "source": docx_name,
        "count": len(questions),
        "questions": questions,
    }
    if review_ids is not None:
        payload["review_ids"] = review_ids
    body = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    for target in (ROOT / "data" / "practice-test-2.json", ROOT / "static" / "practice-test-2.json"):
        target.write_text(body, encoding="utf-8")
    (ROOT / "static" / "practice-data-2.js").write_text(
        f"window.PRACTICE_TEST_2 = {body}\n",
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
    print(f"Wrote {len(questions)} questions to practice-test-2.json and practice-data-2.js")


if __name__ == "__main__":
    main()