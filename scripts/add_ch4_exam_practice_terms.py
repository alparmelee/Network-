"""Add Dion practice-exam supplement terms to Chapter 4 sections (4.1–4.3)."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"
CAT_NAME = "Dion practice exam highlights"
CAT_SUMMARY = "Topics Dion practice tests ask that are easy to miss in the main notes."

SUPPLEMENT: dict[str, tuple[str, list[tuple[str, str]]]] = {
    "4.1": (
        CAT_NAME,
        [
            (
                "IAM (identity and access management)",
                "**IAM** systems control **who** users are and **what** they may access (provisioning, groups, SSO hooks).\n\n"
                "**Exam**: “control and manage user identities and access” → **IAM**.",
            ),
            (
                "LDAP / directory services",
                "**LDAP** (and **Active Directory**) centralize **user/device credentials** and attributes for enterprise auth.\n\n"
                "**Exam**: centralized credentials for network devices → **directory / LDAP / AD**.",
            ),
            (
                "RADIUS / TACACS+ and AAA",
                "**AAA** — **Authentication, Authorization, Accounting**.\n"
                "**RADIUS** — common for **network access** (Wi‑Fi, VPN); encrypts password, not full payload.\n"
                "**TACACS+** — often for **device admin** login (Cisco AAA).\n\n"
                "**Exam**: “AAA via centralized database, challenge/response” → **RADIUS/TACACS+**; login fails → check **shared secret**, IP, UDP 1812.",
            ),
            (
                "Telnet and insecure remote access",
                "**Telnet (TCP 23)** sends credentials in **cleartext** — **never** use. Replace with **SSH** or VPN + encrypted management.",
            ),
            (
                "PCI DSS",
                "**PCI DSS** — security standard for organizations handling **credit card** data (segmentation, logging, encryption).\n\n"
                "**Exam**: credit card processing → **PCI DSS**.",
            ),
            (
                "Network segmentation benefits",
                "Segmentation (**VLANs, firewalls, subnets**) limits **blast radius**, contains breaches, and enforces policy between zones (users, servers, guests).\n\n"
                "**Exam**: “benefit of segmentation?” → **contain attacks / limit access**.",
            ),
            (
                "BYOD and guest wireless",
                "**BYOD/guest** networks use **separate VLAN/SSID** (often captive portal + NAC) so personal devices **do not** join trusted corporate LAN.\n\n"
                "**Exam**: personal devices on corp Wi‑Fi → **VLAN/segmentation**, not WPA2 alone.",
            ),
            (
                "CIA triad — Availability",
                "**Confidentiality, Integrity, Availability** — **Availability** = systems/data accessible when needed (DDoS attacks target availability).",
            ),
            (
                "Federation / SSO",
                "**Federation** trusts an external **IdP** so users sign in once (SAML/OIDC) to reach SaaS/partner apps.\n\n"
                "**Exam**: federation model for internal + external services → **SSO / federated identity**.",
            ),
            (
                "Kerberos and stronger internal auth",
                "**Kerberos** (tickets, KDC) provides **mutual authentication** for AD domains—stronger than NTLM for internal services when saving money vs per-app passwords.",
            ),
            (
                "Protecting confidential financial data",
                "Layer **access controls, encryption, segmentation, DLP, monitoring**, and **least privilege**—not a single appliance slogan.",
            ),
        ],
    ),
    "4.2": (
        CAT_NAME,
        [
            (
                "Lateral movement and data exfiltration",
                "Unexpected host-to-host traffic moving **sensitive data** suggests **lateral movement** or **exfiltration**—investigate endpoints, accounts, and firewall logs.",
            ),
            (
                "DNS pharming / hijacking",
                "**DNS poisoning/pharming** redirects users to **fake sites** even when typing the correct URL.\n\n"
                "**Exam**: correct URL, wrong malicious site → **DNS attack**.",
            ),
            (
                "Evil twin (rogue AP)",
                "Attacker **rogue AP** mimics legitimate SSID on public Wi‑Fi to **intercept** client traffic.",
            ),
            (
                "Man-in-the-middle (MITM)",
                "**MITM** attacks **intercept and alter** traffic in transit (ARP/DNS/ssl-strip variants on untrusted networks).",
            ),
            (
                "ARP poisoning / CAM table attack",
                "**Disgruntled insider** redirecting **Layer 2** traffic to their MAC → **ARP poisoning** or similar **L2 redirection**.",
            ),
            (
                "DNS cache poisoning",
                "Corrupting **DNS resolver cache** so clients get **attacker IP** for legitimate names—enables phishing without changing user bookmarks.",
            ),
            (
                "Social engineering / phishing",
                "**Non-technical** trick to reveal passwords or install malware—**phishing, vishing, pretexting**.",
            ),
            (
                "Keylogger and insider threat",
                "**Keylogger** on workstations captures credentials—**insider threat** with physical or malware access.",
            ),
            (
                "Least privilege",
                "Grant only **permissions required** for the job—limits malware and insider damage.\n\n"
                "**Exam**: “only allow certain permissions” → **least privilege**.",
            ),
            (
                "VLAN hopping / VLAN leak",
                "Traffic from **secure VLAN** seen on **guest VLAN** → misconfigured **trunk/tagging**, double tagging, or **router/firewall** rule error.",
            ),
        ],
    ),
    "4.3": (
        CAT_NAME,
        [
            (
                "Stateful firewall (inbound web)",
                "**Stateful** firewall allows **established/related** return traffic for outbound sessions—permit **inbound 80/443** only as needed while denying unsolicited inbound.",
            ),
            (
                "Screened subnet / DMZ purpose",
                "**DMZ (screened subnet)** hosts **public-facing** services (web, mail) **between** Internet and internal LAN—limits direct inbound to corp network.\n\n"
                "**Exam**: “primary purpose of screened subnet?” → **isolate public services**.",
            ),
            (
                "IoT / signage on public IP",
                "Marketing devices with **public IP** belong in **DMZ** or behind firewall with **strict ACLs**—not flat internal network.",
            ),
            (
                "FTP and firewall (active vs passive)",
                "**FTP** needs **data channel** ports; firewalls must allow **stateful inspection / ALG** or configured **passive** port range.\n\n"
                "**Exam**: secure Internet FTP → understand **active/passive FTP** through firewall.",
            ),
            (
                "Separation of duties",
                "**Bob orders, Kirsten receives** inventory → **separation of duties** prevents fraud/theft.",
            ),
            (
                "RFID badge access",
                "**RFID badges** are **physical access** control (door locks), not network AAA, though they are often integrated with building security.",
            ),
            (
                "Mantrap",
                "**Mantrap** — two-door airlock so **only one person** enters/leaves secure areas at a time.",
            ),
            (
                "Trusted vs untrusted networks",
                "**Trusted** — corporate controlled, policy enforced.\n"
                "**Untrusted** — Internet, guest, partner—assume hostile; **firewall/NAC** required.",
            ),
            (
                "NAC quarantine VLAN",
                "Infected endpoint from **NAC** → **quarantine/remediation VLAN** with limited access until patched.",
            ),
            (
                "MAC filtering vs DHCP for AP",
                "Office jack **blocks unknown MAC** or **DHCP from AP** → router **won’t DHCP** to AP but laptop OK: **MAC allow list** or **AP DHCP blocked** policy.\n\n"
                "**Exam**: AP no DHCP, laptop works → **port security / MAC filtering**, not bad cable.",
            ),
            (
                "Port security (sticky MAC)",
                "**Port security** learns first **MAC** on access port; different device → port **shuts down** (sticky/dynamic secure MAC).",
            ),
            (
                "Wireless MFA / EAP",
                "Add **802.1X / EAP** with **RADIUS** and **MFA** for stronger wireless auth beyond PSK.",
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
        section = section_by_code(data, 4, code)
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
    print(f"Added {added} exam-practice terms to Chapter 4 ({len(SUPPLEMENT)} sections).")
    print(f"Term ids {max_term + 1}–{next_term - 1}; categories {max_cat + 1}–{next_cat - 1}")


if __name__ == "__main__":
    main()