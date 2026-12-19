"""Add Dion practice-exam supplement terms to Chapter 2 sections (2.1–2.4)."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"
CAT_NAME = "Dion practice exam highlights"
CAT_SUMMARY = "Topics Dion practice tests ask that are easy to miss in the main notes."

SUPPLEMENT: dict[str, tuple[str, list[tuple[str, str]]]] = {
    "2.1": (
        CAT_NAME,
        [
            (
                "Static vs dynamic routing",
                "**Static routing** — admin-entered routes; predictable; good for small/stable segments, default routes, or stub networks.\n"
                "**Dynamic routing** — protocols exchange routes automatically; better for large/ changing topologies.\n\n"
                "**Exam**: “Why static over dynamic?” → **control, simplicity, no routing protocol overhead** on that segment.",
            ),
            (
                "Longest prefix match",
                "When multiple routes reach the same destination, routers prefer the **most specific (longest prefix)** match.\n\n"
                "**Example**: `10.0.0.0/8` and `10.1.0.0/16` → traffic to `10.1.2.3` uses **/16**.",
            ),
            (
                "Classless vs classful routing",
                "**Classless** protocols (RIPv2, OSPF, EIGRP, BGP) advertise **subnet mask** with the prefix.\n"
                "Legacy **classful** RIP v1 does not—avoid unless question is historical.\n\n"
                "**Exam**: “Classless routing protocol?” → **OSPF, EIGRP, RIPv2, BGP** (not RIPv1).",
            ),
            (
                "Interior vs exterior routing protocols",
                "**IGP** (interior) — within an org: **RIP, OSPF, EIGRP, IS-IS**.\n"
                "**EGP/Exterior** — between autonomous systems: **BGP**.\n\n"
                "**Exam**: “External routing protocol” → **BGP**.",
            ),
            (
                "OSPF metric and path selection",
                "**OSPF** uses **cost** based on **interface bandwidth** (lower cost = preferred path). Not hop count alone.\n\n"
                "All routers consider: **prefix length**, **metric/cost**, **administrative distance**, and protocol rules.",
            ),
            (
                "Administrative distance (AD)",
                "Trust ranking when two protocols offer the same route. **Lower AD wins**.\n"
                "Typical: connected **0**, static **1**, OSPF **110**, RIP **120**, external EIGRP **170**.\n\n"
                "**Exam**: “Most efficient routes chosen” → **lowest metric within a protocol**; AD breaks ties **between** protocols.",
            ),
            (
                "PAT (port forwarding) and NAT",
                "Many internal hosts share **one public IP** using **PAT (NAT overload)** — unique **source port** per session.\n\n"
                "**Exam**: “Conserve public IPv4 addresses” → **PAT / NAT overload**, not static routing alone.",
            ),
            (
                "Router subinterfaces",
                "**Subinterfaces** on one physical router port carry **multiple logical networks** (often **802.1Q** VLAN tags) — classic **router-on-a-stick** design.\n\n"
                "**Exam**: “Subinterfaces?” → **multiple VLANs/subnets on one physical interface**.",
            ),
            (
                "WAN routing protocols (branch offices)",
                "Sites connected over MPLS/Internet VPNs still need **reachable routes**—often **BGP** (provider), **OSPF/EIGRP** (internal), or static defaults toward the WAN edge.\n\n"
                "**Exam**: corporate HQ + many branches → think **scalable dynamic routing** or provider BGP, not manual static-only at scale.",
            ),
        ],
    ),
    "2.2": (
        CAT_NAME,
        [
            (
                "Gigabit switch port to high-throughput server",
                "Server uplinks often need **gigabit (or faster)**, **full duplex**, correct **speed/duplex** match, and sometimes **multiple NICs** or **LACP** for throughput.\n\n"
                "**Exam**: large file server → **1 Gbps+ full-duplex** port; verify **autonegotiation** or forced speed on both ends.",
            ),
            (
                "RSTP port roles and states",
                "**Root port** — best path to root bridge.\n"
                "**Designated port** — forwards on a segment.\n"
                "**Alternate port** — backup path to root; **blocked/discarding** until needed.\n\n"
                "**Exam**: “Alternate port in RSTP?” → **redundant path blocked until primary fails**.",
            ),
            (
                "MDI-X and cable types (legacy switches)",
                "**MDI vs MDI-X** — straight-through vs crossover. Modern **auto-MDIX** fixes most mistakes; legacy gear may need the **correct cable type**.\n\n"
                "**Exam**: legacy switch link won’t come up after new cable → wrong **straight/crossover** pairing.",
            ),
            (
                "Broadcast-heavy applications on switched LAN",
                "Switches flood unknown broadcasts; chatty apps can stress VLANs. Mitigate with **VLAN segmentation**, **storm control**, and proper **L3 boundaries**.\n\n"
                "**Exam**: stats broadcast per host → limit broadcast domain / segment traffic.",
            ),
            (
                "Redundant switch links without STP",
                "Redundant links without STP → **bridging loop**. With STP/RSTP, one link may show **blocking** while redundant—**expected**.\n\n"
                "**Exam**: redundant links, one port blocking → **normal STP behavior**, not bad cable.",
            ),
        ],
    ),
    "2.3": (
        CAT_NAME,
        [
            (
                "802.11 bands (2.4 vs 5 vs 6 GHz)",
                "**2.4 GHz** — longer range, crowded, fewer non-overlapping channels.\n"
                "**5 GHz** — more throughput/channels, shorter range.\n"
                "**6 GHz (Wi‑Fi 6E)** — newest, very wide channels, needs compatible clients/APs.\n\n"
                "**Exam**: “High speed, 802.11ac” → **5 GHz** (and often **40/80 MHz** channels).",
            ),
            (
                "802.11 standards mix (b/g/n/ac/ax)",
                "Access points can support **multiple standards**; legacy clients **associate at their best common mode** (e.g. **802.11b** client on **11g** AP works at b speeds).\n\n"
                "**Exam**: 11b card to 11g router → **compatible, but limited to 802.11b rates**.",
            ),
            (
                "WPA2 vs WPA3",
                "**WPA3** adds stronger **SAE** key exchange, better **offline dictionary** resistance, and improved IoT options.\n\n"
                "**Exam**: “Why WPA3 over WPA2?” → **stronger encryption / harder offline attacks**.",
            ),
            (
                "WEP weakness",
                "**WEP** is **broken**—do not use. Easy to crack with captured traffic.\n\n"
                "**Exam**: 802.11g AP with WEP + incompatible issues → upgrade to **WPA2/WPA3**; WEP is not acceptable.",
            ),
            (
                "MU-MIMO and channel bonding",
                "**MU-MIMO** — AP talks to **multiple clients** at once (where supported).\n"
                "**Channel bonding** — wider channels (40/80/160 MHz) → **higher throughput** (not “signal strength” or “coverage area”).\n\n"
                "**Exam**: “Channel bonding improves?” → **connection speed / throughput**.",
            ),
            (
                "Wireless antenna types",
                "**Omnidirectional** — 360° coverage (office, cafeteria with few APs).\n"
                "**Directional / patch / Yagi** — focused beam down a hallway or yard.\n\n"
                "**Exam**: large backyard one direction → **directional antenna**; cafeteria minimal APs → **omnidirectional**.",
            ),
            (
                "RF interference and non-overlapping channels",
                "On **2.4 GHz**, use **1, 6, 11** (US) to avoid overlap. **DFS** regulations affect **5 GHz** channel choice in dense environments.\n\n"
                "**Exam**: crowded apartments → **5 GHz**, proper channel plan, lower power where needed.",
            ),
            (
                "Captive portal",
                "Public Wi‑Fi **captive portal** — HTTP redirect to **accept terms / login** before full network access.\n\n"
                "**Exam**: coffee shop Wi‑Fi shows login webpage → **captive portal**.",
            ),
            (
                "NFC / contactless (wireless objective)",
                "**NFC** — very short-range (~cm) wireless for **tap-to-pay** and pairing; not Wi‑Fi replacement.\n\n"
                "**Exam**: contactless payments on phones → **NFC**, not Bluetooth/Wi‑Fi.",
            ),
            (
                "Bluetooth / BLE scanning (warehouse)",
                "**Bluetooth Low Energy** beacons/scanners for **short-range asset tracking** at loading docks—distinct from Wi‑Fi LAN.\n\n"
                "**Exam**: scan packages at warehouse door → **Bluetooth/BLE** readers, not 802.11 alone.",
            ),
            (
                "Standalone vs controller-based Wi‑Fi",
                "**Standalone AP** — simple, small office, no central controller.\n"
                "**Controller/Lightweight AP** — enterprise scale, roaming, RF management.\n\n"
                "**Exam**: small office, no extra hardware → **standalone / autonomous AP**.",
            ),
            (
                "802.11ac requirements",
                "**802.11ac** is **5 GHz**-centric (Wave 2 adds features). Clients and AP must both support **ac** for full benefit.\n\n"
                "**Exam**: must be 802.11ac capable → verify **5 GHz radio + ac chipset** on AP and clients.",
            ),
        ],
    ),
    "2.4": (
        CAT_NAME,
        [
            (
                "Lockable rack / cabinet",
                "**Lockable network racks/cabinets** prevent unauthorized physical access to switches, patch panels, and servers.\n\n"
                "**Exam**: “Lockable feature for physical security?” → **locking rack or cabinet**.",
            ),
            (
                "Port-side intake vs exhaust",
                "Server/switch **airflow direction**: **port-side intake** (cool air in at port side) vs **exhaust** (hot air out). Rack layout must align **hot/cold aisles**.\n\n"
                "**Exam**: “Port-side exhaust/intake” → **which direction equipment moves air through the rack**.",
            ),
            (
                "UPS battery replacement (hot vs cold)",
                "Replace UPS **batteries** per vendor procedure—often **power down** or use **hot-swappable battery module** if supported. A dead battery = no runtime during outage.\n\n"
                "**Exam**: UPS battery dead → **replace battery module**; verify load rating after.",
            ),
            (
                "Temperature and humidity in IDF/MDF",
                "Networking gear needs stable **temperature/humidity**; overheating causes **throttling, errors, and shortened life**.\n\n"
                "**Exam**: “Why temperature maintenance?” → **reliability and prevent thermal damage**.",
            ),
            (
                "Structured cabling / patch panels",
                "**Patch panels** plus horizontal cabling improve **labeling, moves/adds/changes, and fault isolation** vs tangled long runs.\n\n"
                "**Exam**: improve cable management & fault isolation → **patch panels / structured cabling**.",
            ),
            (
                "Voltage vs current (electrical basics)",
                "**Voltage** — electrical **potential difference** between two points (volts).\n"
                "**Current** — flow of charge (amps). Both matter for **PoE budgets** and circuit planning.",
            ),
            (
                "Brownouts and UPS",
                "**Brownout** — prolonged **low voltage**. Causes gear to reboot or fail. **UPS** provides ride-through; **surge protector** alone does not.\n\n"
                "**Exam**: router reboots on low voltage → **UPS** (battery backup), not only surge strip.",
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
        section = section_by_code(data, 2, code)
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
    print(f"Added {added} exam-practice terms to Chapter 2 ({len(SUPPLEMENT)} sections).")
    print(f"Term ids {max_term + 1}–{next_term - 1}; categories {max_cat + 1}–{next_cat - 1}")


if __name__ == "__main__":
    main()