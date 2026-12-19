import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
content = json.loads((ROOT / "data" / "content.json").read_text(encoding="utf-8"))
ch1 = next(c for c in content["chapters"] if c["number"] == 1)

# build corpus
corpus = ""
term_names = []
for s in ch1["sections"]:
    for t in s.get("terms", []):
        term_names.append(t["name"].lower())
        corpus += " " + t["name"].lower() + " " + t.get("definition", "").lower()

# concepts from practice exams (manual seed from Dion ch1 questions)
checks = [
    ("1.1", "TCP FIN flag / connection termination"),
    ("1.1", "jumbo frame MTU 9000"),
    ("1.2", "repeater hub collision domain"),
    ("1.2", "broadcast domain switch router"),
    ("1.2", "IDS passive vs IPS inline"),
    ("1.3", "direct connect dedicated cloud link"),
    ("1.3", "multi-tenancy cloud"),
    ("1.3", "elasticity rapid scale cloud"),
    ("1.3", "SaaS security encryption provider"),
    ("1.4", "SIP port 5060"),
    ("1.4", "POP3 port 110"),
    ("1.4", "IMAP 143"),
    ("1.4", "Telnet port 23"),
    ("1.4", "SMTP TLS port 587"),
    ("1.4", "SMB ports 139 445"),
    ("1.4", "FTP 20 21 SFTP 22"),
    ("1.4", "HTTPS 443 RDP 3389"),
    ("1.4", "IPv6 anycast"),
    ("1.4", "IPv6 multicast"),
    ("1.5", "RJ-45 Cat5e connector"),
    ("1.5", "plenum cable fire rating"),
    ("1.5", "multimode fiber short distance"),
    ("1.5", "SFP SFP+ form factor"),
    ("1.5", "media converter"),
    ("1.5", "10Base-T two pair pins 4 5"),
    ("1.6", "full mesh topology"),
    ("1.6", "three-tier distribution layer"),
    ("1.7", "APIPA 169.254"),
    ("1.7", "loopback 127.0.0.1"),
    ("1.7", "IPv4 multicast class D"),
    ("1.8", "dynamic inventory CMDB"),
    ("1.8", "playbooks runbooks templates"),
    ("1.8", "NAT64 DNS64 IPv6 IPv4"),
    ("1.8", "SDN control plane"),
    ("1.8", "SD-WAN"),
    ("1.8", "configuration drift"),
    ("1.8", "VXLAN"),
    ("1.8", "SLAAC IPv6"),
    ("1.8", "three-tier datacenter access core not layer"),
]

def hits(phrase):
    words = [w for w in re.findall(r"[a-z0-9]+", phrase.lower()) if len(w) > 2]
    found = sum(1 for w in words if w in corpus)
    return found, words

print("Gap check (weak = few keyword hits in ch1 notes):\n")
for obj, phrase in checks:
    found, words = hits(phrase)
    pct = found / max(len(words), 1)
    status = "OK" if pct >= 0.5 else "GAP"
    print(f"{status} [{obj}] {phrase} ({found}/{len(words)} hits)")

print("\n--- All ch1 term names ---")
for s in ch1["sections"]:
    print(s["code"], ":", ", ".join(t["name"] for t in s.get("terms", []))[:200])