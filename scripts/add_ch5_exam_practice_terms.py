"""Add Dion practice-exam supplement terms to Chapter 5 sections (5.1–5.5).

Run once after sections exist. Follow with dedupe_exam_highlights.py if main notes overlap.
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"
CAT_NAME = "Dion practice exam highlights"
CAT_SUMMARY = "Topics Dion practice tests ask that are easy to miss in the main notes."

SUPPLEMENT: dict[str, tuple[str, list[tuple[str, str]]]] = {
    "5.1": (
        CAT_NAME,
        [
            (
                "When to use the troubleshooting methodology",
                "Use the **CompTIA/network troubleshooting methodology** for **any** network issue—large or small—not only major outages.\n\n"
                "**Exam**: “When should methodology be employed?” → **whenever troubleshooting network issues**.",
            ),
            (
                "Wide-scale outage — core switch",
                "After gather/identify, suspect **hardware failure, loop, or uplink** on **core/distribution**—verify power, logs, and redundant paths.",
            ),
            (
                "Slow Internet after internal changes",
                "May be **WAN uplink saturation**, **DNS**, **proxy**, or **mis-routed default**—don’t assume ISP only; check internal path.",
            ),
        ],
    ),
    "5.2": (
        CAT_NAME,
        [
            (
                "Wrong cable type (non-networking)",
                "Telephone/alarm cable or **CAT3** is **not** suitable for Ethernet—use **Cat5e/Cat6** (or better) with correct pinout.",
            ),
            (
                "Fiber troubleshooting — light and polarity",
                "No link: verify **TX/RX**, **clean connectors**, correct **mode**, and **LED/ laser** on optics; use **visual fault locator** or **light meter**.",
            ),
            (
                "OTDR and light meter",
                "**OTDR** locates **breaks/distance** on fiber; **light meter** checks **attenuation** (too much loss = dirty connectors or long run).",
            ),
            (
                "PoE camera deployment",
                "Many **PoE cameras** need **PoE budget** on switch (**show power**), correct **802.3af/at/bt** class, and **VLAN** reachability.",
            ),
            (
                "IDF vertical cabling",
                "Runs between **IDFs/floors** must meet **plenum rating**, length, and **backbone** type (fiber often preferred between floors).",
            ),
            (
                "Disabled switch port still an issue",
                "Before repurposing ports, verify **STP**, **BPDU guard**, and **shutdown** state—document moves on patch panels.",
            ),
            (
                "Unstable fiber — dirty connectors",
                "Intermittent fiber → **clean/reseat** connectors; high **light loss** on meter points to contamination or bend radius.",
            ),
        ],
    ),
    "5.3": (
        CAT_NAME,
        [
            (
                "DNS and web access",
                "Connected but **no web** → test **DNS resolution** (`nslookup`), proxy, and firewall; ping IP vs name.",
            ),
        ],
    ),
    "5.4": (
        CAT_NAME,
        [
            (
                "Wireless after AP replacement",
                "New AP may use **different channel, power, or SSID/security**—compare **coverage**, **co-channel interference**, and **WPA2/WPA3** settings.",
            ),
            (
                "Latency to cloud apps — QoS and path",
                "High **latency** to SaaS → check **ISP path**, **DNS**, **proxy**, and **QoS**; not only LAN speed.",
            ),
            (
                "OSPF congested WAN link",
                "**OSPF cost** rises on slow/congested links; traffic may take suboptimal path—address **bandwidth** or **QoS** on WAN.",
            ),
            (
                "WPA/WPA2 mismatch",
                "Client configured **WPA2** but AP **WPA3-only** (or wrong PSK) → auth failures; align **security mode** and cipher.",
            ),
            (
                "Department video slowness",
                "After hardware ruled out → **QoS**, **switch uplink saturation**, or **multicast** flooding during conferences.",
            ),
        ],
    ),
    "5.5": (
        CAT_NAME,
        [
            (
                "show ip protocols / routing protocol",
                "`show ip protocols` — see if **OSPF/EIGRP** is running on an interface.",
            ),
            (
                "ipconfig / release / renew",
                "Windows **duplicate IP** → `ipconfig /release` and `/renew`; check DHCP scope.",
            ),
            (
                "pathping / mtr",
                "**pathping** combines **ping + traceroute** for loss per hop.",
            ),
            (
                "Crimping tool (Cat 7)",
                "**RJ-45 crimper** and correct **termination** for solid/stranded when making patch cables.",
            ),
            (
                "T1 / WAN CSU/DSU",
                "T1 issues → check **CSU/DSU**, **clocking**, cabling, and **provider loopback** tests.",
            ),
            (
                "Linux quick checks",
                "**`ip a`** / **`ip link`** — interface up/down and addresses on Ubuntu workstations.",
            ),
            (
                "Cable test result interpretation",
                "Failed pair on **fluke/certifier** report → re-terminate; **open/short/split pair** clues.",
            ),
        ],
    ),
}


def section_by_code(data: dict, chapter_number: int, code: str) -> dict:
    for chapter in data["chapters"]:
        if chapter.get("number") != chapter_number:
            continue
        for section in chapter.get("sections", []):
            if section.get("code") == code:
                return section
    raise KeyError(f"Chapter {chapter_number} section {code}")


def main() -> None:
    data = json.loads(CONTENT.read_text(encoding="utf-8"))
    for code in SUPPLEMENT:
        section = section_by_code(data, 5, code)
        if any(c.get("name") == CAT_NAME for c in section.get("categories", [])):
            raise SystemExit(f"Section {code} already has Dion highlights — skip or remove category first.")

    max_term = max(
        t["id"] for ch in data["chapters"] for s in ch.get("sections", []) for t in s.get("terms", [])
    )
    max_cat = max(
        c["id"] for ch in data["chapters"] for s in ch.get("sections", []) for c in s.get("categories", [])
    )
    next_term = max_term + 1
    next_cat = max_cat + 1
    added = 0

    for code, (cat_name, terms) in SUPPLEMENT.items():
        section = section_by_code(data, 5, code)
        section.setdefault("categories", [])
        category = {
            "id": next_cat,
            "section_id": section["id"],
            "name": cat_name,
            "summary": CAT_SUMMARY,
            "sort_order": 99,
            "parent_id": None,
        }
        section["categories"].append(category)
        sort_base = max((t.get("sort_order", 0) for t in section.get("terms", [])), default=0) + 1
        for offset, (name, definition) in enumerate(terms):
            section.setdefault("terms", []).append(
                {
                    "id": next_term,
                    "section_id": section["id"],
                    "name": name,
                    "definition": definition,
                    "image_url": None,
                    "sort_order": sort_base + offset,
                    "category_id": next_cat,
                }
            )
            next_term += 1
            added += 1
        next_cat += 1

    body = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    CONTENT.write_text(body, encoding="utf-8")
    NOTES.write_text(f"window.NETWORK_PLUS = {json.dumps(data, ensure_ascii=False, indent=2)};\n", encoding="utf-8")
    print(f"Added {added} exam-practice terms to Chapter 5 ({len(SUPPLEMENT)} sections).")
    print(f"Term ids {max_term + 1}–{next_term - 1}; categories {max_cat + 1}–{next_cat - 1}")


if __name__ == "__main__":
    main()