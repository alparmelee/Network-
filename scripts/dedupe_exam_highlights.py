"""Remove Dion practice exam highlight terms already covered by main section notes."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"
CAT_NAME = "Dion practice exam highlights"

# Dion terms redundant with the same section's main notes (exam scenarios kept).
REMOVE_TERM_IDS: frozenset[int] = frozenset(
    {
        # 5.1 — methodology steps already in Identify / Test / Document categories
        790,
        791,
        792,
        # 5.2 — cabling counters, EMI, length, transceivers covered in main terms
        796,
        797,
        798,
        799,
        800,
        803,
        # 5.3 — STP, routes, duplicate IP, loops; CRC belongs under 5.2 interface counters
        808,
        810,
        811,
        812,
        813,
        # 5.4 — jitter/packet loss/interference already in performance section
        817,
        818,
        820,
        822,
        # 5.5 — tools/commands duplicated under Software/Hardware/Commands
        823,
        825,
        826,
        827,
        829,
        831,
        832,
        833,
        834,
        835,
        836,
        837,
        841,
        # Other chapters — same topic, main note is enough
        683,
        745,
        763,
        # 1.x — topic already in main notes (images stay on main terms where applicable)
        648,
        651,
        657,
        660,
        661,
        662,
        663,
        664,
        668,
        676,
        # 2.1 — routing basics duplicated under Route Selection / NAT
        677,
        681,
        682,
        684,
        # 2.2 — LAG, 802.1Q, voice VLAN, duplex, basic STP (keep scenario-only cards)
        687,
        689,
        690,
        691,
        692,
        694,
        # 2.3 — bands, WPA, channels, captive portal, ac (keep WEP / MU-MIMO / NFC / BLE / AP mode)
        697,
        698,
        699,
        702,
        703,
        704,
        708,
        # 2.4 — patch panel, humidity, airflow (main facilities terms)
        710,
        712,
        713,
        # 3.1 — documentation/monitoring duplicates (keep MOU/SLA, IR/DR, pen test, outage scenario)
        716,
        717,
        720,
        721,
        722,
        724,
        725,
        727,
        # 3.2
        733,
        # 3.4 — record types and options covered in DNS/DHCP sections
        742,
        743,
        744,
        746,
        748,
        749,
        752,
        # 4.1
        757,
        758,
        760,
        # 4.2 — attacks covered in main Malware/Attacks categories
        767,
        768,
        769,
        770,
        771,
        772,
        773,
        774,
        775,
        776,
        # 4.3 — DMZ, zones, port/MAC security duplicates
        777,
        778,
        784,
        786,
        787,
        # 5.4 — latency definition already on page
        815,
    }
)


def main() -> None:
    data = json.loads(CONTENT.read_text(encoding="utf-8"))
    removed = 0
    empty_dion_cats: list[int] = []

    for chapter in data["chapters"]:
        for section in chapter.get("sections", []):
            dion_cat_ids = {
                c["id"]
                for c in section.get("categories", [])
                if c.get("name") == CAT_NAME
            }
            if not dion_cat_ids:
                continue
            before = len(section.get("terms", []))
            section["terms"] = [
                t for t in section.get("terms", []) if t["id"] not in REMOVE_TERM_IDS
            ]
            removed += before - len(section["terms"])
            for cat_id in dion_cat_ids:
                if not any(t.get("category_id") == cat_id for t in section["terms"]):
                    empty_dion_cats.append(cat_id)

    if empty_dion_cats:
        empty_set = set(empty_dion_cats)
        for chapter in data["chapters"]:
            for section in chapter.get("sections", []):
                section["categories"] = [
                    c for c in section.get("categories", []) if c["id"] not in empty_set
                ]

    body = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    CONTENT.write_text(body, encoding="utf-8")
    NOTES.write_text(
        f"window.NETWORK_PLUS = {json.dumps(data, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )
    print(f"Removed {removed} Dion highlight terms ({len(REMOVE_TERM_IDS)} ids in policy).")
    if empty_dion_cats:
        print(f"Removed {len(empty_dion_cats)} empty Dion categories.")


if __name__ == "__main__":
    main()