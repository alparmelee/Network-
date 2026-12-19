"""Add Dion practice-exam supplement terms to Chapter 3 sections (3.1–3.5)."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"
CAT_NAME = "Dion practice exam highlights"
CAT_SUMMARY = "Topics Dion practice tests ask that are easy to miss in the main notes."

SUPPLEMENT: dict[str, tuple[str, list[tuple[str, str]]]] = {
    "3.1": (
        CAT_NAME,
        [
            (
                "Network documentation (floor plan / cabling)",
                "**Physical network diagrams** overlaid on **floor plans** show cable runs, IDF/MDF locations, and drops—used for troubleshooting, moves, and **wireless site surveys**.\n\n"
                "**Exam**: drawing of cabling on office floor plan → **physical / layout documentation**.",
            ),
            (
                "Wireless site survey reference",
                "Before estimating **WAP count/placement**, use **site survey** data (coverage maps, signal strength, interference) and building materials—not guesswork.",
            ),
            (
                "MOU vs NDA vs SLA vs AUP",
                "**MOU** — **non-binding** intent to cooperate (common actions, not legally enforced).\n"
                "**NDA** — **legally binding** protection of **confidential / intellectual property**.\n"
                "**SLA** — measurable **service levels** (uptime, response time).\n"
                "**AUP** — acceptable **employee use** of company systems.\n\n"
                "**Exam traps**: MOU = not legally binding; NDA = IP/secrets; VPN policy = **AUP** or security policy.",
            ),
            (
                "Incident response vs disaster recovery vs BCP",
                "**IR plan** — malware, breaches, containment/eradication.\n"
                "**DR plan** — restore IT after major outage (fire, hurricane).\n"
                "**BCP** — keep **business functions** running (people/processes), not only cables.\n\n"
                "**Exam**: hurricane HQ → **BCP/DR**; malware outbreak → **IR**; Internet down → **DR/BCP**.",
            ),
            (
                "Change management",
                "Approved changes have a **change window**. If a change stalls, **rollback** using documented back-out steps—not leaving a broken state until timeout.\n\n"
                "**Exam**: firewall rule breaks FTP → **change rollback / back-out plan** should have been defined first.",
            ),
            (
                "Chain of custody",
                "Forensics **chain of custody** log tracks **who handled evidence**, when, and where—required for legal admissibility.",
            ),
            (
                "SNMP traps and proactive monitoring",
                "**SNMP traps/informs** push events (link down, high CPU) to the NMS—**proactive** notification vs polling only.",
            ),
            (
                "Penetration test findings",
                "Pentest reports list exploitable weaknesses (e.g., **weak segmentation**, default credentials). Remediate per risk, not ignore as “informational only.”",
            ),
            (
                "Software licensing compliance",
                "Track licenses to avoid **audit fines** and ensure legal use of server/client software on the network.",
            ),
            (
                "Hardware warranty tracking",
                "Know **support/Warranty end dates** for switches, APs, firewalls—expired coverage delays RMA and extends outages.",
            ),
            (
                "Troubleshooting half-office outage",
                "Partial site failure → check **local switch/power**, **VLAN/subnet**, **routing to print server**, or **single IDF**—not only server reboot.",
            ),
            (
                "Patch cable vs wall plant",
                "If patch cable tests good but link fails, suspect **horizontal cabling**, **punch-down**, or **switch port**—swap components systematically.",
            ),
        ],
    ),
    "3.2": (
        CAT_NAME,
        [
            (
                "Bandwidth vs throughput vs goodput",
                "**Bandwidth** — theoretical **capacity** of the link.\n"
                "**Throughput** — **actual** data transferred successfully.\n"
                "**Goodput** — useful application data (excludes retransmits/headers).\n\n"
                "**Exam**: “theoretical maximum” → **bandwidth**; “actual measure transferred” → **throughput**.",
            ),
            (
                "Latency, jitter, and bottlenecks",
                "High **latency** or **bufferbloat** makes apps feel slow even if bandwidth looks fine. Look for **congested links**, duplex issues, or oversubscription.",
            ),
            (
                "SNMPv3 security",
                "**SNMPv3** adds **authentication + encryption** (user security model). v1/v2c community strings are **cleartext**—not for production.",
            ),
            (
                "Syslog severity levels",
                "Common levels: **Emergency, Alert, Critical, Error, Warning, Notice, Informational, Debug**.\n\n"
                "**Exam**: **Warning** = concerning but not yet failure; **Debug** = verbose troubleshooting (not routine production logging).",
            ),
            (
                "SIEM / log correlation",
                "**SIEM** collects logs from firewalls, servers, switches to **correlate events** (login failures + malware + outbound traffic).",
            ),
            (
                "NetFlow / traffic analysis for anomalies",
                "**Flow data** baselines normal traffic; SOC uses it to spot **anomalies** (DDoS, exfiltration, scanning).",
            ),
            (
                "Digital forensics (e-discovery)",
                "Investigations involve **identifying, preserving, recovering, and exchanging** electronic evidence under legal rules—not casual log deletion.",
            ),
        ],
    ),
    "3.3": (
        CAT_NAME,
        [
            (
                "BCP — long-term organizational health",
                "**Business continuity** focuses on processes, people, and alternate workflows so the company survives disaster—not only restoring VLANs.",
            ),
            (
                "RTO vs RPO",
                "**RTO** — max **time** to restore service after outage.\n"
                "**RPO** — max **age of data** you can afford to lose (backup frequency).\n\n"
                "**Exam**: “maximum acceptable data loss measured in time” → **RPO** (often confused with RTO—read carefully).",
            ),
            (
                "Hot, warm, and cold DR sites",
                "**Hot** — fully staffed/equipped; **failover in minutes**.\n"
                "**Warm** — hardware present; **hours** to bring online.\n"
                "**Cold** — little/no hardware; **days/weeks** to build out.",
            ),
            (
                "Configuration backups for fast replacement",
                "Restore switches quickly after fire/flood with **backed-up configs** (and spares) — not manual re-entry from memory.",
            ),
            (
                "Spare hardware and documented builds",
                "Keep **same-model spares** or verified substitutes; document **firmware/license** so replacement router from closet still works.",
            ),
            (
                "RAID controller replacement",
                "New RAID controller may need **import foreign config** or restore from backup—arrays are not always plug-and-play across brands.",
            ),
            (
                "UPS/generator and site access after disaster",
                "DR sites need **power, connectivity, and runbooks** validated by **tests**—not only a contract on paper.",
            ),
        ],
    ),
    "3.4": (
        CAT_NAME,
        [
            (
                "DNS A and AAAA records",
                "**A** — hostname → **IPv4**.\n"
                "**AAAA** — hostname → **IPv6**.\n\n"
                "**Exam**: “maps domain to IPv4 server” → **A record**.",
            ),
            (
                "PTR and reverse DNS",
                "**PTR** — **reverse lookup** (IP → name). Used for mail validation and troubleshooting.",
            ),
            (
                "SRV records",
                "**SRV** — specifies **service, protocol, port, and priority** (e.g., instant messaging, LDAP, SIP).",
            ),
            (
                "MX and mail",
                "**MX** — mail exchanger for a domain (with priority).",
            ),
            (
                "nslookup commands",
                "Interactive **nslookup**: `set type=mx`, `set type=ptr`, `server <ip>` to test **recursive vs authoritative** answers.",
            ),
            (
                "Split DNS (internal vs external)",
                "**Internal DNS** resolves private resources; **external** view for public records. Same FQDN may resolve **different IPs** inside vs outside.",
            ),
            (
                "DNS forwarders and recursion",
                "If resolver cache misses, it queries **forwarder** or root path for **recursive** resolution to authoritative servers.",
            ),
            (
                "DHCP options",
                "DHCP can deliver **default gateway, DNS servers, domain name, NTP**, etc. via **options** (e.g., Option 3 router, Option 6 DNS).",
            ),
            (
                "DHCP snooping (MAC/IP binding attacks)",
                "**DHCP snooping** on switches mitigates **rogue DHCP** and **ARP poisoning** that alters MAC–IP bindings.",
            ),
            (
                "NTP clock sync",
                "**NTP (UDP 123)** synchronizes clocks for logs, auth, and certificates—critical for correlation.",
            ),
            (
                "IPv6 address assignment (SLAAC / DHCPv6)",
                "IPv6 segments may use **SLAAC (RA)**, **stateful DHCPv6**, or both for addresses and options (DNS via DHCPv6 or RA).",
            ),
            (
                "High-availability DNS designs",
                "**Secondary zones, anycast DNS, or cloud DNS** improve branch resilience—avoid single DNS server for entire org.",
            ),
        ],
    ),
    "3.5": (
        CAT_NAME,
        [
            (
                "SSH for remote Linux administration",
                "**SSH (TCP 22)** — encrypted CLI for remote servers. **Telnet/VNC without TLS** are unacceptable over the Internet.\n\n"
                "**Exam**: remote Linux 50 miles away, VNC not encrypted → use **SSH** (or VPN + encrypted tool).",
            ),
            (
                "NETCONF / RESTCONF / northbound APIs",
                "Modern **programmatic management** — apps use **NETCONF/RESTCONF/APIs** (often over HTTPS) to configure devices at scale vs manual CLI only.\n\n"
                "**Exam**: “software interacts with devices for configuration” → **northbound API / NETCONF / RESTCONF**.",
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
        section = section_by_code(data, 3, code)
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
    print(f"Added {added} exam-practice terms to Chapter 3 ({len(SUPPLEMENT)} sections).")
    print(f"Term ids {max_term + 1}–{next_term - 1}; categories {max_cat + 1}–{next_cat - 1}")


if __name__ == "__main__":
    main()