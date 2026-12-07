"""Write static/cause-lab-scenarios-ch4.js from embedded scenario data."""
import json
from pathlib import Path

SCENARIOS = {
    # 4.1 Network Security Concepts
    "305": (
        "Users on public Wi-Fi captured unencrypted HTTP logins; packets were read in cleartext between the café and your webmail.",
        "Data in transit was not protected—traffic needed encryption such as TLS/HTTPS or IPsec VPN instead of plain protocols.",
    ),
    "306": (
        "A stolen laptop from the parking lot booted into an alternate OS and read payroll files from the drive without any login.",
        "Data at rest was not encrypted on the storage device, so anyone with physical access could read the files.",
    ),
    "307": (
        "Browsers warn that multiple internal services use certificates nobody on the PKI team can trace back to a trusted root.",
        "Weak or missing PKI governance—certificates and keys are not issued, tracked, and renewed through a managed PKI program.",
    ),
    "308": (
        "Remote users see certificate warnings every time they hit the intranet site because IT issued its own cert that browsers do not trust.",
        "Self-signed certificates are in use where publicly trusted or enterprise CA-issued certificates should be deployed.",
    ),
    "309": (
        "Help desk reset a password for 'Andre' but never verified the caller was Andre—only the account name was checked.",
        "Authentication failed to prove identity before access (weak or missing AAA authentication step).",
    ),
    "310": (
        "An attacker reused a password from a breach and signed into corporate email because only a single factor was required.",
        "Multifactor authentication was not enforced, so a stolen password alone was enough to get in.",
    ),
    "311": (
        "Staff complain about signing in separately to mail, files, and the ticketing system dozens of times per day, leading to password reuse on sticky notes.",
        "Single sign-on was not implemented—users lack one trusted login that federates to multiple authorized apps.",
    ),
    "312": (
        "Wireless users authenticate at the controller, but wired ports in conference rooms allow plug-and-play without the same identity check.",
        "802.1X/RADIUS is not used on access ports, so there is no centralized AAA for device and user network admission.",
    ),
    "313": (
        "HR updates a title in one system but VPN group membership stays wrong until someone manually edits three other tools.",
        "Identity data is not centralized in LDAP/directory services, so authorization groups are out of sync across systems.",
    ),
    "314": (
        "Cloud SaaS apps each maintain separate passwords, and contractors keep sharing one shared login for the vendor portal.",
        "Federated SSO (for example SAML) was not adopted, so web apps do not trust the corporate identity provider.",
    ),
    "315": (
        "Router administrators share one root password stored in a spreadsheet instead of individual accountable admin logins.",
        "TACACS+ (or similar) is not used to separate authentication, authorization, and accounting for device admin access.",
    ),
    "316": (
        "VPN tokens drift because laptop clocks are wrong, and users are locked out until NTP is fixed.",
        "Time-based one-time passwords require synchronized time (NTP); clock skew breaks TOTP-style MFA.",
    ),
    "317": (
        "Interns can open finance shares because they were copied into the 'All Employees' group with full control years ago.",
        "Authorization is too broad—authenticated users were not limited to least-privilege permissions.",
    ),
    "318": (
        "A compromised service account domain admin token let malware spread because that account had far more rights than it needed.",
        "Least privilege was violated—the account had excessive administrative rights beyond what the task required.",
    ),
    "319": (
        "Every time someone joins Sales, IT manually edits ACLs on twelve file servers instead of assigning a role once.",
        "Role-based access control is not used—permissions are assigned per user instead of by job role groups.",
    ),
    "320": (
        "VPN logins from overseas succeed even though policy says finance data may only be accessed from corporate offices.",
        "Geofencing or location-aware access policy is not enforced to restrict where sensitive resources can be reached.",
    ),
    "321": (
        "After a break-in, there is no video of who entered the server room because cameras were never monitored or recorded.",
        "Physical monitoring (CCTV) was missing or not used to detect unauthorized facility access.",
    ),
    "322": (
        "A lost badge was not deactivated, and the finder walked into the wiring closet overnight.",
        "Physical access controls (electronic locks, badge revocation, or stronger door control) failed to stop unauthorized entry.",
    ),
    "323": (
        "SOC needs early warning when attackers probe legacy servers—nothing real should be on that VLAN except decoys.",
        "No honeypot was deployed to attract and reveal attacker activity without risking production systems.",
    ),
    "324": (
        "Red team moved laterally for days because production and decoy environments looked identical and nothing alerted on fake assets.",
        "A broader deception honeynet was not in place to study attacker paths across fake workloads.",
    ),
    "325": (
        "Leadership approves opening port 3389 to the Internet because nobody documented how often brute-force hits occur.",
        "Risk was not assessed—exposure and likelihood of harm were not quantified before accepting the change.",
    ),
    "326": (
        "Emergency patch Tuesday fails because an unpatched VPN appliance still runs firmware with a known remote code flaw.",
        "An unpatched vulnerability remains on a network device—software flaw or misconfiguration was not remediated.",
    ),
    "327": (
        "An attacker used a public exploit kit against the outdated portal and gained a shell within minutes of scanning.",
        "A known vulnerability was exploited—the system was not hardened or patched before exposure.",
    ),
    "328": (
        "Ransomware spread after a phishing email—treated as random malware, not as an intentional threat actor campaign.",
        "A deliberate threat (malware actor or campaign) was not accounted for in defenses and user training.",
    ),
    "329": (
        "Patient records were posted publicly; investigation shows no encryption, access control, or integrity checks on charts.",
        "CIA triad failures—confidentiality, integrity, or availability controls were missing for sensitive data.",
    ),
    "330": (
        "EU customer data was replicated to a U.S. data center, triggering regulatory review and fines.",
        "Data locality rules were violated—regulated data left the jurisdiction where it must remain stored.",
    ),
    "331": (
        "Card processors flagged missing encryption on POS segments and weak segmentation around cardholder data.",
        "PCI DSS requirements (segmentation, encryption, monitoring) were not met for payment card environments.",
    ),
    "332": (
        "Marketing exported EU contact lists without consent tracking, and subjects requested erasure the company could not prove.",
        "GDPR privacy controls (consent, erasure, data handling) were not followed for personal data.",
    ),
    "333": (
        "Smart thermostats and cameras share the same VLAN as accounting servers after a vendor install.",
        "IoT/IIoT devices were not segmented onto isolated networks away from corporate resources.",
    ),
    "334": (
        "A PLC firmware update rebooted the plant floor because OT traffic shared a flat network with guest Wi-Fi.",
        "SCADA/ICS/OT systems were not segmented for maximum uptime and safety away from IT and guest traffic.",
    ),
    "335": (
        "Visitors on guest Wi-Fi can browse internal file shares because the WLAN was only isolated on paper.",
        "Guest wireless was not truly isolated from internal corporate networks and services.",
    ),
    "336": (
        "Personal phones with MDM gaps can reach HR databases while also running untrusted consumer apps.",
        "BYOD segmentation and management failed—corporate data on personal devices is not properly isolated and controlled.",
    ),
    # 4.2 Attacks
    "337": (
        "The corporate website and VPN gateway become unreachable after millions of junk packets and reflection traffic hit one public IP.",
        "A denial-of-service or distributed denial-of-service attack is flooding or exhausting resources (possibly via botnet or amplification).",
    ),
    "338": (
        "During the outage, operations halt and SOC notices backup jobs failing—no bandwidth left for real work.",
        "Impact of DoS/DDoS—availability loss and business disruption, sometimes as a smokescreen for other attacks.",
    ),
    "339": (
        "A contractor laptop on a user VLAN suddenly tags traffic for the finance VLAN after plugging into an access port.",
        "VLAN hopping (switch spoofing or double-tagging) is being used to bypass segmentation without routing.",
    ),
    "340": (
        "Packets that should stay on the user VLAN appear on the server VLAN after the contractor's test finished.",
        "Successful VLAN hopping impact—attackers reached a restricted VLAN they should not access.",
    ),
    "341": (
        "Switch MAC table shows thousands of random entries on one access port after a penetration test tool ran.",
        "MAC flooding is filling the switch CAM table with forged source MAC addresses.",
    ),
    "342": (
        "After the table overflowed, traffic meant for one workstation is visible to another on the same switch—like a hub.",
        "MAC flooding impact—the switch floods frames out all ports, enabling sniffing of other users' traffic.",
    ),
    "343": (
        "Wireshark on a laptop shows unsolicited ARP replies claiming the default gateway IP belongs to the attacker's MAC.",
        "ARP poisoning/spoofing—forged ARP replies tie the gateway IP to the attacker's hardware address.",
    ),
    "344": (
        "Users' traffic to the Internet now flows through a mysterious desktop before reaching the real router.",
        "ARP cache corruption enabling an on-path attack—gateway traffic is redirected through the attacker.",
    ),
    "345": (
        "DNS lookups for the company portal return an IP in another country even though the real server never moved.",
        "DNS poisoning or spoofing—records were tampered with on the server, host file, or in transit during lookup.",
    ),
    "346": (
        "Employees who type the correct URL still land on a fake login page that harvests credentials.",
        "DNS spoofing impact—users are redirected to a malicious site mimicking the legitimate service.",
    ),
    "347": (
        "Laptops started getting 192.168.99.x addresses and wrong gateways after a new box was plugged into a conference room jack.",
        "A rogue DHCP server is handing out bad IP configuration and causing conflicts.",
    ),
    "348": (
        "Security finds an unmanaged Wi-Fi SSID bridged into the LAN from an employee's personal hotspot under a desk.",
        "A rogue wireless access point bypasses perimeter controls and exposes internal networks.",
    ),
    "349": (
        "In the lobby, phones auto-join 'CorpWiFi' with stronger signal than the real AP, and a captive portal asks for domain creds.",
        "An evil twin access point is impersonating the legitimate SSID to capture users.",
    ),
    "350": (
        "Users who connected in the lobby later report suspicious MFA prompts and reused passwords being tried elsewhere.",
        "Evil twin impact—credentials and traffic were harvested on the attacker's wireless network.",
    ),
    "351": (
        "TLS sessions still complete, but certificate warnings were ignored and traffic copies appear on an unknown laptop between client and server.",
        "An on-path (man-in-the-middle) attacker is positioned between the two endpoints intercepting packets.",
    ),
    "352": (
        "Chat messages were altered in transit though both users believed they talked directly to each other.",
        "On-path attack impact—confidentiality and integrity are lost while endpoints remain unaware.",
    ),
    "353": (
        "Finance clicked a 'password expired' link in email and typed domain credentials into a site that looked like Microsoft 365.",
        "A phishing attack tricked the user into surrendering credentials via a fake message and website.",
    ),
    "354": (
        "Incident response finds org charts and vendor contracts in recycling, later used to craft convincing vishing calls.",
        "Dumpster diving recovered sensitive paperwork that enabled follow-on social engineering.",
    ),
    "355": (
        "An attacker in the airport lounge filmed an executive entering a VPN token PIN on their phone screen.",
        "Shoulder surfing captured credentials or sensitive data by observing the user's display.",
    ),
    "356": (
        "A stranger without a badge entered the data hall behind an engineer carrying boxes through the badge reader.",
        "Tailgating or piggybacking defeated physical door controls and granted unauthorized facility access.",
    ),
    "357": (
        "Endpoints encrypt files overnight, new scheduled tasks appear, and outbound C2 traffic spikes after a USB was found in the lot.",
        "Malware (ransomware, worm, trojan, or similar) infected systems and is running malicious code.",
    ),
    "358": (
        "Help desk tickets explode: PCs slow to a crawl, encrypted shares, and strange outbound botnet traffic after the outbreak.",
        "Malware impact—instability, data encryption/loss, credential theft, or botnet command-and-control activity.",
    ),
    # 4.3 Defenses — framed as root cause of incidents
    "359": (
        "A legacy FTP service nobody uses was exploited through its open port after it was left running on a DMZ server.",
        "Unused ports and services were not disabled, leaving unnecessary attack surface exposed.",
    ),
    "360": (
        "A digital sign on the Internet was defaced because the vendor left factory admin credentials unchanged.",
        "Default passwords were not changed on network-connected devices, allowing trivial takeover.",
    ),
    "361": (
        "Someone unplugged a phone in accounting and a laptop immediately took the port—traffic flowed until MAC changed again.",
        "Port security was not enabled to lock switch ports to expected MAC addresses.",
    ),
    "362": (
        "Guest laptops plug into Ethernet and reach internal servers without ever presenting domain credentials.",
        "802.1X network access control is not enforced before granting LAN connectivity.",
    ),
    "363": (
        "An attacker spoofed a printer MAC and joined the LAN even though an outdated ACL listed allowed hardware addresses.",
        "Reliance on MAC filtering alone—addresses are easily spoofed and are not a strong access control.",
    ),
    "364": (
        "TLS services failed company-wide after a wildcard cert expired with no alert—admins hunted keys in scattered keystores.",
        "Centralized key and certificate management was missing to track expiry and renewal.",
    ),
    "365": (
        "Contractors reach internal databases from the Internet because the firewall still has an old 'temp' permit any rule at the top.",
        "Firewall/router ACLs are misordered or overly permissive, allowing traffic that should be denied.",
    ),
    "366": (
        "Users reach gambling and malware sites during work hours despite policy—no web category enforcement exists.",
        "URL filtering is not implemented to block risky or disallowed web destinations.",
    ),
    "367": (
        "Sensitive PDFs leave the network in outbound mail and nobody blocks the upload to personal webmail.",
        "Content filtering/DLP inspection is not stopping leakage of sensitive payloads.",
    ),
    "368": (
        "Firewall rules became an unreadable list of hundreds of /32s because trust boundaries were never defined.",
        "Network zones (trusted vs untrusted) were not modeled, making policy complex and error-prone.",
    ),
    "369": (
        "Internet-facing FTP sits on the same subnet as domain controllers; forensics fears lateral movement after compromise.",
        "Public services were not placed in a screened subnet/DMZ isolated from the internal LAN.",
    ),
}


def main() -> None:
    root = Path(__file__).resolve().parents[1]
    out = root / "static" / "cause-lab-scenarios-ch4.js"
    lines = [
        "/** Problem-based scenarios for chapter 4 (4.1–4.3) symptoms & causes labs. */",
        "(function () {",
        "  const chapter4 = " + json.dumps(
            {k: {"scenario": v[0], "reason": v[1]} for k, v in SCENARIOS.items()},
            ensure_ascii=False,
            indent=2,
        ) + ";",
        "  Object.assign(window.CAUSE_LAB_SCENARIOS || (window.CAUSE_LAB_SCENARIOS = {}), chapter4);",
        "})();",
        "",
    ]
    out.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {len(SCENARIOS)} scenarios to {out}")


if __name__ == "__main__":
    main()