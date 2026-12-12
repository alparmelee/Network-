"""Copy New images, patch existing terms, add Chapter 7 Memory Holes Review."""
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "New images"
DEST = ROOT / "static" / "review-images"
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"

REPLACE = {
    146: "BGP.webp",
    147: "EIGRP.jpeg",
    148: "OSPF.webp",
    149: "Route Selection by prefix Length.webp",
    150: "Admin Distance.webp",
    151: "Routing metrics.webp",
    120: "CIDR Subnetting Prefix Length.webp",
    163: "Link Aggregation.webp",
    440: "LLDP Vs CDP.jpeg",
    221: "SLA.webp",
    229: "Change Management VS Service Request.webp",
    446: "VFL Fiber Optic Fault and Break Detection.webp",
    445: "WI-FI Analyzer Vs Spectrum Analyzer.webp",
}

SEE_ALSO = {
    146: "2.1",
    147: "2.1",
    148: "2.1",
    149: "2.1",
    150: "2.1",
    151: "2.1",
    120: "1.7",
    163: "2.2",
    440: "5.5",
    221: "3.1",
    229: "3.1",
    446: "5.5",
    445: "5.5",
}

MEMORY_TERMS = [
    {
        "file": "Collisions and Broadcast Explained Simply.webp",
        "name": "Collisions and Broadcast Explained Simply",
        "definition": (
            "**Collision domain:** devices whose frames can collide with each other on shared media.\n\n"
            "**Broadcast domain:** devices that receive each other's broadcast frames.\n\n"
            "Hubs and repeaters do not split either domain. Switches split collision domains (per port) "
            "but share one broadcast domain until VLANs are used. Routers split broadcast domains at each routed interface."
        ),
        "category_id": 148,
        "source_term_id": None,
    },
    {
        "file": "Hub Collisions and Broadcast.webp",
        "name": "Hub — Collisions and Broadcast",
        "definition": (
            "A **hub** (Layer 1) forwards bits to all ports. Every connected device shares **one collision domain** "
            "and **one broadcast domain**. Only one conversation at a time on half-duplex; collisions affect everyone."
        ),
        "category_id": 148,
        "source_term_id": None,
    },
    {
        "file": "Switch collisions and Broadcast.webp",
        "name": "Switch — Collisions and Broadcast",
        "definition": (
            "A **switch** (Layer 2) forwards frames by MAC address. Each switch port is typically its own "
            "**collision domain**, but the whole switch (one VLAN) is usually **one broadcast domain**."
        ),
        "category_id": 148,
        "source_term_id": None,
    },
    {
        "file": "Router Collisions and Broadcast.webp",
        "name": "Router — Collisions and Broadcast",
        "definition": (
            "A **router** (Layer 3) forwards packets between networks. **Each routed interface is a separate broadcast domain**. "
            "Routers do not extend Ethernet collision domains across subnets."
        ),
        "category_id": 148,
        "source_term_id": None,
    },
    {
        "file": "Vlan Collisions and Broadcast.jpeg",
        "name": "VLAN — Collisions and Broadcast",
        "definition": (
            "**VLANs** on a switch create separate **broadcast domains** without extra hardware. "
            "Collision domains remain per port; broadcasts stay inside the VLAN ID assigned to the port."
        ),
        "category_id": 148,
        "source_term_id": None,
    },
    {
        "file": "BGP.webp",
        "name": "Dynamic — Border Gateway Protocol (BGP)",
        "definition": None,
        "category_id": 149,
        "source_term_id": 146,
    },
    {
        "file": "EIGRP.jpeg",
        "name": "Dynamic — Enhanced Interior Gateway Routing Protocol (EIGRP)",
        "definition": None,
        "category_id": 149,
        "source_term_id": 147,
    },
    {
        "file": "OSPF.webp",
        "name": "Dynamic — Open Shortest Path First (OSPF)",
        "definition": None,
        "category_id": 149,
        "source_term_id": 148,
    },
    {
        "file": "Route Selection by prefix Length.webp",
        "name": "Prefix Length (Route Selection)",
        "definition": None,
        "category_id": 149,
        "source_term_id": 149,
    },
    {
        "file": "Admin Distance.webp",
        "name": "Administrative Distance",
        "definition": None,
        "category_id": 149,
        "source_term_id": 150,
    },
    {
        "file": "Routing metrics.webp",
        "name": "Metric",
        "definition": None,
        "category_id": 149,
        "source_term_id": 151,
    },
    {
        "file": "CIDR Subnetting Prefix Length.webp",
        "name": "Classless Inter-domain Routing (CIDR)",
        "definition": None,
        "category_id": 150,
        "source_term_id": 120,
    },
    {
        "file": "CIDR most efficient subnet.webp",
        "name": "CIDR — Most Efficient Subnet",
        "definition": (
            "Pick the **longest prefix (smallest subnet)** that still fits the required host count—no wasted addresses. "
            "Compare host bits needed (2^n − 2 usable) to the slash notation (/24, /25, etc.) when designing subnets."
        ),
        "category_id": 150,
        "source_term_id": None,
    },
    {
        "file": "BCP vs DRP.webp",
        "name": "BCP vs. DRP",
        "definition": (
            "**Business Continuity Plan (BCP):** keeps critical operations running during a disruption (people, processes, alternate sites).\n\n"
            "**Disaster Recovery Plan (DRP):** restores IT systems and data after a major outage (backups, RPO/RTO, failover sites). "
            "DR is a subset of broader business continuity."
        ),
        "category_id": 151,
        "source_term_id": None,
    },
    {
        "file": "SLA.webp",
        "name": "Service-Level Agreement (SLA)",
        "definition": None,
        "category_id": 151,
        "source_term_id": 221,
    },
    {
        "file": "Change Management VS Service Request.webp",
        "name": "Change Management vs. Service Request",
        "definition": None,
        "category_id": 151,
        "source_term_id": 229,
    },
    {
        "file": "Link Aggregation.webp",
        "name": "Link Aggregation (LAG / Port Bonding)",
        "definition": None,
        "category_id": 152,
        "source_term_id": 163,
    },
    {
        "file": "LLDP Vs CDP.jpeg",
        "name": "Link Layer Discovery Protocol (LLDP) / Cisco Discovery Protocol (CDP)",
        "definition": None,
        "category_id": 152,
        "source_term_id": 440,
    },
    {
        "file": "VFL Fiber Optic Fault and Break Detection.webp",
        "name": "Visual Fault Locator",
        "definition": None,
        "category_id": 152,
        "source_term_id": 446,
    },
    {
        "file": "WI-FI Analyzer Vs Spectrum Analyzer.webp",
        "name": "Wi-Fi Analyzer / Spectrum Analyzer",
        "definition": None,
        "category_id": 152,
        "source_term_id": 445,
    },
]


def slug_filename(filename: str) -> str:
    stem = Path(filename).stem
    ext = Path(filename).suffix.lower()
    base = re.sub(r"[^a-z0-9]+", "-", stem.lower()).strip("-")
    return f"{base}{ext}"


def copy_images() -> dict[str, str]:
    if not SRC.is_dir():
        raise SystemExit(f"Missing folder: {SRC}")
    DEST.mkdir(parents=True, exist_ok=True)
    paths: dict[str, str] = {}
    for filename in sorted({item["file"] for item in MEMORY_TERMS} | set(REPLACE.values())):
        source = SRC / filename
        if not source.is_file():
            raise SystemExit(f"Missing image: {source}")
        dest_name = slug_filename(filename)
        shutil.copy2(source, DEST / dest_name)
        paths[filename] = f"review-images/{dest_name}"
    return paths


def find_term(data: dict, term_id: int) -> dict | None:
    for chapter in data["chapters"]:
        for section in chapter.get("sections", []):
            for term in section.get("terms", []):
                if term.get("id") == term_id:
                    return term
    return None


def chapter_seven_exists(data: dict) -> bool:
    return any(ch.get("number") == 7 and ch.get("title") == "Memory Holes Review" for ch in data["chapters"])


def build_chapter_section(paths: dict[str, str], data: dict) -> dict:
    terms = []
    next_id = 609
    for index, spec in enumerate(MEMORY_TERMS):
        rel = paths[spec["file"]]
        if spec["source_term_id"]:
            source = find_term(data, spec["source_term_id"])
            if not source:
                raise SystemExit(f"Source term {spec['source_term_id']} not found")
            definition = source["definition"]
            see = SEE_ALSO.get(spec["source_term_id"])
            if see:
                definition = f"{definition}\n\n**See also:** Section {see} in the main guides."
            name = spec["name"] or source["name"]
        else:
            definition = spec["definition"]
            name = spec["name"]
        terms.append({
            "id": next_id,
            "section_id": 27,
            "name": name,
            "definition": definition,
            "image_url": rel,
            "sort_order": index,
            "category_id": spec["category_id"],
        })
        next_id += 1

    return {
        "id": 7,
        "number": 7,
        "title": "Memory Holes Review",
        "summary": "Quick visual review for topics that are easy to forget before the exam.",
        "exam_percent": None,
        "sort_order": 6,
        "sections": [
            {
                "id": 27,
                "chapter_id": 7,
                "code": "7.1",
                "title": "Memory Holes Review",
                "summary": "Image-first recap of collision vs. broadcast domains, routing decisions, subnetting, operations, and tools.",
                "sort_order": 0,
                "categories": [
                    {"id": 148, "section_id": 27, "name": "Collision & broadcast domains", "summary": "", "sort_order": 0, "parent_id": None},
                    {"id": 149, "section_id": 27, "name": "Routing tie-breakers", "summary": "", "sort_order": 1, "parent_id": None},
                    {"id": 150, "section_id": 27, "name": "Subnetting", "summary": "", "sort_order": 2, "parent_id": None},
                    {"id": 151, "section_id": 27, "name": "Operations", "summary": "", "sort_order": 3, "parent_id": None},
                    {"id": 152, "section_id": 27, "name": "Tools & switching", "summary": "", "sort_order": 4, "parent_id": None},
                ],
                "terms": terms,
            }
        ],
    }


def patch_replace_terms(data: dict, paths: dict[str, str]) -> int:
    changed = 0
    for term_id, filename in REPLACE.items():
        term = find_term(data, term_id)
        if not term:
            raise SystemExit(f"Replace term {term_id} not found")
        term["image_url"] = paths[filename]
        changed += 1
    return changed


def write_notes(data: dict) -> None:
    payload = json.dumps(data, ensure_ascii=False, indent=2).replace("\u2028", "\\u2028").replace("\u2029", "\\u2029") + "\n"
    CONTENT.write_text(payload, encoding="utf-8")
    NOTES.write_text(f"window.NETWORK_PLUS = {payload.rstrip()}\n", encoding="utf-8")


def main() -> None:
    paths = copy_images()
    data = json.loads(CONTENT.read_text(encoding="utf-8"))

    if chapter_seven_exists(data):
        data["chapters"] = [ch for ch in data["chapters"] if not (ch.get("number") == 7 and ch.get("title") == "Memory Holes Review")]

    chapter = build_chapter_section(paths, data)
    insert_at = next(i for i, ch in enumerate(data["chapters"]) if ch.get("number") == 6)
    data["chapters"].insert(insert_at, chapter)

    replaced = patch_replace_terms(data, paths)
    write_notes(data)
    print(f"Copied {len(paths)} images to {DEST}")
    print(f"Inserted Chapter 7 with {len(chapter['sections'][0]['terms'])} terms")
    print(f"Updated image_url on {replaced} existing terms")


if __name__ == "__main__":
    main()