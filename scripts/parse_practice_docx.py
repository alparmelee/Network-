"""Rebuild data/practice-test.json and static/practice-test.json from the Dion Training docx."""
from __future__ import annotations

import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_DOCX = Path.home() / "Downloads" / "Network Practice Test Questions and Answers.docx"
DEFAULT_WHY_DOCX = Path.home() / "Downloads" / "Network Practice Test Why Answers Are Correct.docx"
EXPLANATIONS_PATH = ROOT / "data" / "practice-explanations.json"

CHOICE = re.compile(r"^(?:✓\s*)?([A-D])\.\s*(.+)$")
QUESTION = re.compile(r"^Q(\d+)\.\s*(.*)$")
OBJECTIVE = re.compile(r"^Objective\s+(\d+\.\d+)$", re.I)
DOMAIN = re.compile(r"^Domain\s+(\d+)\s*-\s*(.+)$", re.I)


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


def parse_questions(paragraphs: list[str]) -> list[dict]:
    domain_number = None
    domain_title = ""
    objective = ""
    current = None
    questions = []

    def flush() -> None:
        nonlocal current
        if not current:
            return
        if len(current["choices"]) != 4 or current["answer"] is None:
            raise ValueError(f"Question {current['id']} is incomplete")
        current["difficulty"] = difficulty_for(current["stem"])
        current["chapter"] = int(objective.split(".")[0]) if objective else domain_number or 0
        questions.append(current)
        current = None

    for line in paragraphs:
        if match := DOMAIN.match(line):
            flush()
            domain_number = int(match.group(1))
            domain_title = match.group(2).strip()
            continue
        if match := OBJECTIVE.match(line):
            flush()
            objective = match.group(1)
            continue
        if match := QUESTION.match(line):
            flush()
            current = {
                "id": int(match.group(1)),
                "stem": match.group(2).strip(),
                "domain": domain_number,
                "domain_title": domain_title,
                "objective": objective,
                "choices": [],
                "answer": None,
            }
            continue
        if match := CHOICE.match(line):
            if not current:
                continue
            label = match.group(1)
            current["choices"].append({"id": label, "text": match.group(2).strip()})
            if line.startswith("✓"):
                current["answer"] = label
            continue
        if current and not current["choices"]:
            current["stem"] = f"{current['stem']} {line}".strip()
    flush()
    return questions


def load_explanations() -> dict:
    if not EXPLANATIONS_PATH.is_file():
        return {}
    data = json.loads(EXPLANATIONS_PATH.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        return {}
    return data


def parse_why_docx(path: Path) -> dict[int, str]:
    paragraphs = read_paragraphs(path)
    reasons: dict[int, str] = {}
    index = 0
    while index < len(paragraphs):
        if re.fullmatch(r"\d{1,3}", paragraphs[index]):
            question_id = int(paragraphs[index])
            if question_id < 1 or question_id > 90 or index + 3 >= len(paragraphs):
                index += 1
                continue
            why = paragraphs[index + 3].strip()
            if why:
                reasons[question_id] = why
            index += 4
            continue
        index += 1
    return reasons


def format_explanation(question: dict, why: str) -> str:
    answer = next(choice for choice in question["choices"] if choice["id"] == question["answer"])
    why = why.strip()
    prefix = f"**{answer['id']}. {answer['text']}** is correct."
    if why.lower().startswith(prefix.lower()):
        return why
    return f"{prefix} {why}"


def write_explanations_sidecar(questions: list[dict], reasons: dict[int, str]) -> None:
    payload = {}
    for question in questions:
        why = reasons.get(question["id"])
        if not why:
            continue
        payload[str(question["id"])] = {"explanation": format_explanation(question, why)}
    EXPLANATIONS_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def attach_explanations(questions: list[dict]) -> None:
    bank = load_explanations()
    for question in questions:
        entry = bank.get(str(question["id"])) or bank.get(question["id"])
        text = ""
        if isinstance(entry, str):
            text = entry.strip()
        elif isinstance(entry, dict):
            text = str(entry.get("explanation") or "").strip()
        if text:
            question["explanation"] = text
        else:
            question.pop("explanation", None)


def main() -> None:
    docx = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_DOCX
    why_docx = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_WHY_DOCX
    if not docx.is_file():
        raise SystemExit(f"Missing docx: {docx}")
    questions = parse_questions(read_paragraphs(docx))
    if why_docx.is_file():
        reasons = parse_why_docx(why_docx)
        write_explanations_sidecar(questions, reasons)
        print(f"Wrote {len(reasons)} explanations from {why_docx.name}")
    attach_explanations(questions)
    payload = {
        "format": 1,
        "title": "Network+ Practice Test",
        "source": docx.name,
        "count": 0,
        "questions": questions,
    }
    payload["count"] = len(payload["questions"])
    body = json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
    for target in (ROOT / "data" / "practice-test.json", ROOT / "static" / "practice-test.json"):
        target.write_text(body, encoding="utf-8")
    (ROOT / "static" / "practice-data.js").write_text(f"window.PRACTICE_TEST = {body}", encoding="utf-8")
    explained = sum(1 for question in questions if question.get("explanation"))
    print(f"Wrote {payload['count']} questions ({explained} with explanations) to data/ and static/")


if __name__ == "__main__":
    main()
