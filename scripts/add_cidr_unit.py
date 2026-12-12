"""Add Chapter 8 — CIDR & Subnetting Drills (study guide section 8.1)."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"
CHAPTER_TITLE = "CIDR & Subnetting Drills"


def write_notes(data: dict) -> None:
    payload = json.dumps(data, ensure_ascii=False, indent=2).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029") + "\n"
    CONTENT.write_text(payload, encoding="utf-8")
    NOTES.write_text(f"window.NETWORK_PLUS = {payload.rstrip()}\n", encoding="utf-8")


def build_chapter() -> dict:
    categories = [
        {"id": 153, "section_id": 28, "name": "Rules & formulas", "summary": "", "sort_order": 0, "parent_id": None},
        {"id": 154, "section_id": 28, "name": "Step-by-step", "summary": "", "sort_order": 1, "parent_id": None},
        {"id": 155, "section_id": 28, "name": "Exam question shapes", "summary": "", "sort_order": 2, "parent_id": None},
        {"id": 156, "section_id": 28, "name": "Worked examples", "summary": "", "sort_order": 3, "parent_id": None},
        {"id": 157, "section_id": 28, "name": "Traps & Dion wording", "summary": "", "sort_order": 4, "parent_id": None},
    ]
    terms = [
        {
            "id": 629,
            "section_id": 28,
            "name": "CIDR cheat sheet (what to memorize)",
            "definition": (
                "**Prefix → host bits → block size → usable hosts**\n\n"
                "| Prefix | Host bits | Total addresses | Usable hosts* |\n"
                "| /24 | 8 | 256 | 254 |\n"
                "| /25 | 7 | 128 | 126 |\n"
                "| /26 | 6 | 64 | 62 |\n"
                "| /27 | 5 | 32 | 30 |\n"
                "| /28 | 4 | 16 | 14 |\n"
                "| /29 | 3 | 8 | 6 |\n"
                "| /30 | 2 | 4 | 2† |\n\n"
                "\\*Classic model: subtract network ID + broadcast. †/30 often used for point-to-point links.\n\n"
                "**Formulas:** total addresses = 2^(32−prefix). Usable ≈ total − 2."
            ),
            "image_url": "cidr-images/cidr-cheat-sheet-what-to-memorize.jpeg",
            "sort_order": 0,
            "category_id": 153,
        },
        {
            "id": 630,
            "section_id": 28,
            "name": "Network ID, broadcast, usable range",
            "definition": (
                "**Network ID** — first address in the subnet (host bits all 0). Not assignable to hosts in the classic model.\n\n"
                "**Broadcast** — last address in the subnet (host bits all 1).\n\n"
                "**Usable hosts** — everything strictly between network ID and broadcast.\n\n"
                "**Network+ Tip:** If a question says “host at x.y.z.w/nn”, they usually want the **network ID** of that host’s subnet."
            ),
            "image_url": "cidr-images/network-id-broadcast-usable-range.webp",
            "sort_order": 1,
            "category_id": 153,
        },
        {
            "id": 631,
            "section_id": 28,
            "name": "Dion “devices / servers” wording",
            "definition": (
                "Story problems often say “**N servers**” or “**N devices**” that need addresses.\n\n"
                "In the **classic** exam model you still need:\n"
                "- 1 network ID\n"
                "- 1 broadcast\n"
                "- N host addresses\n\n"
                "So plan for **N + 2** total addresses, then pick the **smallest** prefix whose block fits.\n\n"
                "**Example:** 5 servers → need 7 addresses → next power of two is 8 → **/29** (8 total, 6 usable)."
            ),
            "image_url": "cidr-images/dion-devices-servers-wording.jpeg",
            "sort_order": 2,
            "category_id": 157,
        },
        {
            "id": 632,
            "section_id": 28,
            "name": "Find the network ID (mask-and)",
            "definition": (
                "1. Write the prefix (e.g. /26).\n"
                "2. Find **block size** = 2^(32−prefix). For /26 → 64.\n"
                "3. Align to multiples of block size in the **interesting octet** (often the last octet for /24–/30).\n"
                "4. Faster method: AND host IP with subnet mask; result is network ID.\n\n"
                "For /26, boundaries in the last octet are 0, 64, 128, 192…"
            ),
            "image_url": "cidr-images/find-the-network-id-mask-and.webp",
            "sort_order": 0,
            "category_id": 154,
        },
        {
            "id": 633,
            "section_id": 28,
            "name": "Pick a prefix for N usable hosts",
            "definition": (
                "1. Convert requirement to **usable** hosts (devices only) or **total** addresses (if story counts servers + overhead).\n"
                "2. Find smallest host-bit count **h** where 2^h ≥ needed total addresses.\n"
                "3. Prefix = 32 − h.\n\n"
                "**Usable shortcut:** need **U** usable → need 2^h − 2 ≥ U → solve for smallest h, then prefix = 32 − h."
            ),
            "image_url": "cidr-images/pick-a-prefix-for-n-usable-hosts.webp",
            "sort_order": 1,
            "category_id": 154,
        },
        {
            "id": 634,
            "section_id": 28,
            "name": "Equal subnets inside a parent",
            "definition": (
                "Subnetting **a /P into /Q** (Q > P):\n"
                "- Borrow **Q − P** bits.\n"
                "- Number of subnets = **2^(Q−P)**.\n"
                "- Each child block size = **2^(32−Q)**.\n"
                "- Subnet **k** network = parent network + (k−1) × block size.\n\n"
                "Exam may ask **how many** subnets or the **network ID of subnet #3**."
            ),
            "image_url": "cidr-images/equal-subnets-inside-a-parent.webp",
            "sort_order": 2,
            "category_id": 154,
        },
        {
            "id": 635,
            "section_id": 28,
            "name": "Question type: host → network ID",
            "definition": (
                "*“What is the network ID associated with the host located at 172.16.200.130/26?”*\n\n"
                "Find block (64), see 130 lives in 128–191 block → **172.16.200.128/26**."
            ),
            "image_url": "cidr-images/question-type-host-to-network-id.webp",
            "sort_order": 0,
            "category_id": 155,
        },
        {
            "id": 636,
            "section_id": 28,
            "name": "Question type: broadcast / first / last host",
            "definition": (
                "Once you know **network ID** and **prefix**:\n"
                "- **Broadcast** = network + block size − 1\n"
                "- **First usable** = network + 1\n"
                "- **Last usable** = broadcast − 1\n\n"
                "Distractors are often the network ID, broadcast, or the adjacent subnet’s network."
            ),
            "image_url": "cidr-images/question-type-broadcast-first-last-host.jpeg",
            "sort_order": 1,
            "category_id": 155,
        },
        {
            "id": 637,
            "section_id": 28,
            "name": "Question type: most efficient CIDR for N devices",
            "definition": (
                "*“Which CIDR fits N devices with minimum waste?”*\n\n"
                "Compute required total addresses (usually N+2), pick smallest prefix. "
                "Wrong answers are usually one step too large (/27 vs /28) or count only N without reserved addresses."
            ),
            "image_url": "cidr-images/question-type-most-efficient-cidr-for-n-devices.jpeg",
            "sort_order": 2,
            "category_id": 155,
        },
        {
            "id": 638,
            "section_id": 28,
            "name": "Question type: child subnet in a parent block",
            "definition": (
                "*“Class C 187.15.3.0/24 — screened subnet for 5 servers?”*\n\n"
                "5+2=7 → /29. Pick an aligned network inside the /24 such as **187.15.3.0/29**, **187.15.3.8/29**, etc. "
                "Answers must include **correct CIDR**, not just an IP."
            ),
            "image_url": "cidr-images/question-type-child-subnet-in-a-parent-block.jpeg",
            "sort_order": 3,
            "category_id": 155,
        },
        {
            "id": 639,
            "section_id": 28,
            "name": "Worked example: 172.16.200.130/26",
            "definition": (
                "**Host:** 172.16.200.130/26\n\n"
                "- /26 → block 64; last octet ranges: 0–63, 64–127, **128–191**, 192–255\n"
                "- 130 is in 128–191 → **network ID 172.16.200.128**\n"
                "- Broadcast: 172.16.200.191\n"
                "- Usable: 172.16.200.129 – 172.16.200.190"
            ),
            "image_url": "cidr-images/worked-example-1721620013026.jpeg",
            "sort_order": 0,
            "category_id": 156,
        },
        {
            "id": 640,
            "section_id": 28,
            "name": "Worked example: 5 servers in 187.15.3.0/24",
            "definition": (
                "**Parent:** 187.15.3.0/24\n"
                "**Need:** 5 lab servers (classic model)\n\n"
                "- Addresses required: 5 + network + broadcast = **7**\n"
                "- Smallest block ≥ 7 is **8** → **/29**\n"
                "- First valid screened subnet: **187.15.3.0/29** (hosts .1–.6; .0 network, .7 broadcast)\n"
                "- Next slice would be 187.15.3.8/29 if you need another subnet later (VLSM)."
            ),
            "image_url": "cidr-images/worked-example-5-servers-in-187153024.jpeg",
            "sort_order": 1,
            "category_id": 156,
        },
        {
            "id": 641,
            "section_id": 28,
            "name": "Worked example: 13 devices → /28",
            "definition": (
                "**Need:** 13 devices\n"
                "- Total addresses: 13 + 2 = **15**\n"
                "- Next power of two: **16** → **/28**\n"
                "- 16 total, **14 usable** hosts — fits 13 with minimal waste.\n\n"
                "This pattern appears often in Dion practice tests."
            ),
            "image_url": "cidr-images/worked-example-13-devices-to-28.jpeg",
            "sort_order": 2,
            "category_id": 156,
        },
        {
            "id": 642,
            "section_id": 28,
            "name": "Common traps on the exam",
            "definition": (
                "- Confusing **total** addresses with **usable** hosts.\n"
                "- Forgetting **+2** for network/broadcast on “servers” questions.\n"
                "- Picking a prefix **too small** (wastes space is OK; too small doesn’t fit).\n"
                "- Answering with a host IP when they asked for **network ID**.\n"
                "- Choosing network ID or broadcast as **default gateway**.\n"
                "- /30 broadcast question: last address in a 4-address block (router IDs often .1–.2 in stories)."
            ),
            "image_url": "cidr-images/common-traps-on-the-exam.jpeg",
            "sort_order": 0,
            "category_id": 157,
        },
    ]
    return {
        "id": 8,
        "number": 8,
        "title": CHAPTER_TITLE,
        "summary": "Subnetting math study guide plus generated drills for every common Network+ CIDR question pattern.",
        "exam_percent": None,
        "sort_order": 7,
        "sections": [
            {
                "id": 28,
                "chapter_id": 8,
                "code": "8.1",
                "title": "CIDR & subnetting",
                "summary": "Formulas, worked examples, and a drill that rotates through all CIDR question types.",
                "sort_order": 0,
                "categories": categories,
                "terms": terms,
            }
        ],
    }


def main() -> None:
    data = json.loads(CONTENT.read_text(encoding="utf-8"))
    if any(ch.get("id") == 8 for ch in data["chapters"]):
        print("Chapter 8 already present — updating section content only")
        for ch in data["chapters"]:
            if ch.get("id") == 8:
                ch.update({k: v for k, v in build_chapter().items() if k != "sections"})
                ch["sections"] = build_chapter()["sections"]
        write_notes(data)
        return
    data["chapters"].append(build_chapter())
    write_notes(data)
    print("Added Chapter 8 CIDR & Subnetting Drills (section 8.1, 14 study terms)")


if __name__ == "__main__":
    main()