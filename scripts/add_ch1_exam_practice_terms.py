"""Add Dion practice-exam supplement terms to Chapter 1 sections (1.1–1.8)."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "data" / "content.json"
NOTES = ROOT / "static" / "notes.js"

# section_code -> (category_name, terms[])
SUPPLEMENT = {
    "1.1": (
        "Dion practice exam highlights",
        [
            (
                "TCP control flags (SYN, ACK, FIN, RST)",
                "**Layer 4 (Transport)** — TCP uses flags in the header to manage connections.\n\n"
                "**SYN** — starts a connection (three-way handshake).\n"
                "**ACK** — acknowledges received data.\n"
                "**FIN** — politely requests **termination** of a TCP session (common Network+ trap: FIN ends the connection; RST resets it).\n"
                "**RST** — aborts a connection immediately.\n\n"
                "**Network+ Tip**: “Which flag terminates a connection?” → **FIN**.",
            ),
            (
                "Jumbo frames and MTU",
                "Standard Ethernet **MTU** is **1500 bytes**. **Jumbo frames** raise the MTU (often **9000 bytes**) to move more payload per frame on storage/backbone links.\n\n"
                "**Every hop** (NICs, switches, routers) must support the same jumbo MTU or frames are dropped or fragmented unpredictably.\n\n"
                "**Exam angle**: “Enable jumbo frames” → increase **MTU** on devices along the path.",
            ),
        ],
    ),
    "1.2": (
        "Dion practice exam highlights",
        [
            (
                "Hub (Ethernet hub)",
                "**Layer 1** device that repeats incoming bits out **all other ports**. All ports share **one collision domain** and **one broadcast domain**.\n\n"
                "**Exam**: “Separates collision domains?” → **Not a hub**. “Repeats signal on one port out others?” → **Hub or repeater**.",
            ),
            (
                "Repeater",
                "**Layer 1** device that **regenerates** a degraded signal to extend cable distance. Does **not** segment collision or broadcast domains.",
            ),
            (
                "Collision vs broadcast domains",
                "**Collision domain** — devices whose frames can collide (shared half-duplex media or legacy hubs).\n"
                "**Broadcast domain** — devices that receive each other’s broadcasts.\n\n"
                "| Device | Collision domains | Broadcast domains |\n"
                "|--------|-------------------|--------------------|\n"
                "| Hub / repeater | 1 shared | 1 shared |\n"
                "| Switch (one VLAN) | 1 per port | 1 for whole switch |\n"
                "| Router | N/A at L2 | **1 per routed interface** |\n\n"
                "**Exam**: 24-port switch, no VLANs → **24** collision domains (modern full-duplex still cited this way on Dion), **1** broadcast domain.",
            ),
            (
                "Perimeter firewall placement",
                "A **firewall** sits at the **network edge** between trusted internal networks and untrusted outside networks (Internet or partner links). It **proactively blocks** unwanted inbound traffic based on policy—unlike a passive **IDS**.",
            ),
        ],
    ),
    "1.3": (
        "Dion practice exam highlights",
        [
            (
                "Dedicated cloud interconnect",
                "A **private, dedicated** link from your data center to a cloud provider (e.g., AWS Direct Connect, Azure ExpressRoute, GCP Dedicated Interconnect). Lower latency and more predictable bandwidth than riding the public Internet.\n\n"
                "**Exam**: “Dedicated private connection to the cloud” → **direct / dedicated interconnect**, not VPN over Internet alone.",
            ),
            (
                "SaaS and sensitive data",
                "With **SaaS**, the provider operates the application stack. Customers still must verify **encryption in transit and at rest**, key management, data residency, and contractual controls before placing regulated data in the tenant.\n\n"
                "**Exam**: CEO fears SaaS for sensitive data → review **provider security controls and encryption**, not “buy more routers.”",
            ),
            (
                "Multitenancy security concern",
                "In **multitenant** clouds, many customers share hardware. A misconfiguration or hypervisor flaw could allow **cross-tenant** access. Mitigations include strong isolation, encryption, and provider attestations.",
            ),
            (
                "Rapid elasticity",
                "**Elasticity** — automatically add or remove compute, storage, or network capacity **within minutes** as demand changes. Distinct from long-term **scalability** planning.\n\n"
                "**Exam**: “More storage/resources as fast as possible” → **elastic / on-demand scaling**.",
            ),
        ],
    ),
    "1.4": (
        "Dion practice exam highlights",
        [
            (
                "POP3 – Port 110 (TCP)",
                "**Post Office Protocol v3** — client **downloads** mail from a server; often deletes mail on server after download. **Port 110 TCP** (legacy cleartext). Prefer **IMAP** or TLS-protected variants in production.",
            ),
            (
                "IMAP – Port 143 (TCP)",
                "**Internet Message Access Protocol** — client **syncs** mail with the server (folders stay on server). **Port 143 TCP**; **993** for IMAPS (TLS).",
            ),
            (
                "SMB legacy port 139",
                "**SMB** file sharing: modern Windows uses **TCP 445**. Legacy NetBIOS over TCP uses **139**—still referenced on exams alongside 445.",
            ),
            (
                "IPv6 traffic types (exam)",
                "**Unicast** — one source to one destination.\n"
                "**Multicast** — one to many subscribers (IPv6 relies heavily on multicast; IPv4 broadcast has no IPv6 equivalent).\n"
                "**Anycast** — same address on multiple nodes; routing delivers to the **nearest** instance (common for DNS and CDN).\n\n"
                "**Exam**: “Nearest interface with same address” → **anycast**. “Direct host-to-server request” → **unicast**.",
            ),
        ],
    ),
    "1.5": (
        "Dion practice exam highlights",
        [
            (
                "RJ-45 connector (Cat 5e)",
                "**RJ-45** 8P8C modular connector used on **Cat 5e / Cat 6** twisted-pair Ethernet runs to switches and hosts.",
            ),
            (
                "Media converter",
                "Converts between **physical media types** (e.g., **copper RJ-45 to fiber**, multimode to single-mode, or coax RG-6 to fiber) while forwarding the same Layer 2 protocol.",
            ),
            (
                "10Base-T two-pair wiring",
                "Classic **10Base-T** can operate using only **pins 4 and 5** (one pair) on an RJ-45 jack—enough for 10 Mbps but **not** for modern 100/1000 Mbps which need more pairs.",
            ),
            (
                "Multimode vs single-mode fiber",
                "**Multimode** — shorter campus/building runs; larger core; common with **LED/VCSEL** optics.\n"
                "**Single-mode** — long distance; single light path; used with **laser** optics and WAN links.",
            ),
            (
                "Plenum-rated cable",
                "**Plenum** spaces (air-handling ceilings) require **low-smoke, fire-retardant** cable jackets (CMP/plenum rating) to meet building codes.",
            ),
            (
                "SFP / SFP+ form factors",
                "Hot-swappable **small form-factor pluggable** transceivers: **SFP** (1 Gbps), **SFP+** (10 Gbps). Wrong optic type or wavelength prevents link even with good fiber.",
            ),
        ],
    ),
    "1.6": (
        "Dion practice exam highlights",
        [
            (
                "Full mesh topology",
                "**Full mesh** — every device has a direct link to **every other** device. Maximum redundancy; expensive. Best when each node must reach all others without relying on a central device.",
            ),
            (
                "Three-tier distribution layer role",
                "In the **three-tier hierarchical model**, the **distribution layer** sits **between access and core**: aggregates access switches, applies policies (ACLs, QoS), routes between VLANs, and provides redundancy paths to the core.",
            ),
            (
                "Datacenter three-tier vs campus",
                "Traditional **data center** designs used core / aggregation / access. Modern DCs often use **spine-leaf** instead. Dion may ask which **campus** tier is “in the middle” → **distribution**.",
            ),
        ],
    ),
    "1.7": (
        "Dion practice exam highlights",
        [
            (
                "Loopback address 127.0.0.1",
                "**127.0.0.0/8** loopback tests the local **TCP/IP stack** on the device itself—ping **127.0.0.1** to verify the NIC/driver stack without sending traffic on the wire.",
            ),
            (
                "APIPA 169.254.0.0/16",
                "When DHCP fails, Windows/clients self-assign **169.254.x.x** (APIPA). Local subnet only; **not routable** to other networks—symptom of DHCP or scope problems.",
            ),
            (
                "Class D multicast IPv4",
                "**224.0.0.0 – 239.255.255.255** — **Class D** for **multicast** groups (video, routing protocols). Not assigned to individual hosts.",
            ),
            (
                "Point-to-point /30 subnets",
                "Router-to-router links often use a **/30** (4 addresses, 2 usable) — e.g. **77.81.12.14/30** → network **77.81.12.12**, usable **.13** and **.14**, broadcast **.15**.",
            ),
            (
                "Dion subnetting on the exam",
                "Practice tests hit **network ID**, **broadcast**, **host range**, **CIDR sizing**, and **minimum mask for N hosts**. Use the **Chapter 8 CIDR drill** (`#/s/28/lab/cidr`) for the same math patterns.",
            ),
        ],
    ),
    "1.8": (
        "Dion practice exam highlights",
        [
            (
                "Dynamic network inventory",
                "A **dynamic inventory** (often tied to **CMDB / discovery tools**) automatically updates what devices, IPs, and configs exist on the network. Advantage: always-current documentation for troubleshooting and change control.",
            ),
            (
                "Playbooks vs configuration templates",
                "**Templates** define **static desired configuration** (golden config files). **Playbooks** (automation runbooks) define **ordered steps** to deploy, remediate, or respond to incidents—may call templates but add logic and triggers.",
            ),
            (
                "Configuration drift",
                "Gradual, unplanned deviation of live device configs from the **approved baseline**—caused by manual hotfixes without documentation. Opposite of IaC/template compliance.",
            ),
            (
                "SDN control plane",
                "In **SDN**, the **control plane** (central controller) decides **how to route/forward** flows; the **data plane** devices execute forwarding. Exam: “Which layer decides how to route packets?” → **control plane**.",
            ),
            (
                "SLAAC (IPv6)",
                "**Stateless Address Autoconfiguration** — hosts build an IPv6 address from the prefix advertised by the router (RA) without a DHCPv6 lease for the address itself (may still use DHCPv6 for DNS/options).",
            ),
            (
                "NAT64 / DNS64",
                "Allows **IPv6-only clients** to reach **IPv4 servers** by translating at a NAT64 gateway; **DNS64** synthesizes AAAA records pointing to the translator.",
            ),
        ],
    ),
}


def section_by_code(data: dict, code: str) -> dict:
    for chapter in data["chapters"]:
        if chapter.get("number") != 1:
            continue
        for section in chapter.get("sections", []):
            if section.get("code") == code:
                return section
    raise KeyError(code)


def main() -> None:
    data = json.loads(CONTENT.read_text(encoding="utf-8"))
    max_term = max(
        t["id"]
        for ch in data["chapters"]
        for s in ch.get("sections", [])
        for t in s.get("terms", [])
    )
    max_cat = max(
        c["id"]
        for ch in data["chapters"]
        for s in ch.get("sections", [])
        for c in s.get("categories", [])
    )
    next_term = max_term + 1
    next_cat = max_cat + 1
    added = 0

    for code, (cat_name, terms) in SUPPLEMENT.items():
        section = section_by_code(data, code)
        section.setdefault("categories", [])
        category = {
            "id": next_cat,
            "section_id": section["id"],
            "name": cat_name,
            "summary": "Topics Dion practice tests ask that are easy to miss in the main notes.",
            "sort_order": 99,
            "parent_id": None,
        }
        section["categories"].append(category)
        sort_base = max((t.get("sort_order", 0) for t in section.get("terms", [])), default=0) + 1
        for offset, (name, definition) in enumerate(terms):
            section.setdefault("terms", []).append({
                "id": next_term,
                "section_id": section["id"],
                "name": name,
                "definition": definition,
                "image_url": None,
                "sort_order": sort_base + offset,
                "category_id": next_cat,
            })
            next_term += 1
            added += 1
        next_cat += 1

    body = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    CONTENT.write_text(body, encoding="utf-8")
    NOTES.write_text(f"window.NETWORK_PLUS = {json.dumps(data, ensure_ascii=False, indent=2)};\n", encoding="utf-8")
    print(f"Added {added} exam-practice terms to Chapter 1 ({len(SUPPLEMENT)} sections).")
    print(f"Term ids {max_term + 1}–{next_term - 1}; categories {max_cat + 1}–{next_cat - 1}")


if __name__ == "__main__":
    main()