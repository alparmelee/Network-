/** Problem-based scenarios for chapter 4 (4.1–4.3) symptoms & causes labs. */
(function () {
  const chapter4 = {
  "305": {
    "scenario": "Users on public Wi-Fi captured unencrypted HTTP logins; packets were read in cleartext between the café and your webmail.",
    "reason": "Data in transit was not protected—traffic needed encryption such as TLS/HTTPS or IPsec VPN instead of plain protocols."
  },
  "306": {
    "scenario": "A stolen laptop from the parking lot booted into an alternate OS and read payroll files from the drive without any login.",
    "reason": "Data at rest was not encrypted on the storage device, so anyone with physical access could read the files."
  },
  "307": {
    "scenario": "Browsers warn that multiple internal services use certificates nobody on the PKI team can trace back to a trusted root.",
    "reason": "Weak or missing PKI governance—certificates and keys are not issued, tracked, and renewed through a managed PKI program."
  },
  "308": {
    "scenario": "Remote users see certificate warnings every time they hit the intranet site because IT issued its own cert that browsers do not trust.",
    "reason": "Self-signed certificates are in use where publicly trusted or enterprise CA-issued certificates should be deployed."
  },
  "309": {
    "scenario": "Help desk reset a password for 'Andre' but never verified the caller was Andre—only the account name was checked.",
    "reason": "Authentication failed to prove identity before access (weak or missing AAA authentication step)."
  },
  "310": {
    "scenario": "An attacker reused a password from a breach and signed into corporate email because only a single factor was required.",
    "reason": "Multifactor authentication was not enforced, so a stolen password alone was enough to get in."
  },
  "311": {
    "scenario": "Staff complain about signing in separately to mail, files, and the ticketing system dozens of times per day, leading to password reuse on sticky notes.",
    "reason": "Single sign-on was not implemented—users lack one trusted login that federates to multiple authorized apps."
  },
  "312": {
    "scenario": "Wireless users authenticate at the controller, but wired ports in conference rooms allow plug-and-play without the same identity check.",
    "reason": "802.1X/RADIUS is not used on access ports, so there is no centralized AAA for device and user network admission."
  },
  "313": {
    "scenario": "HR updates a title in one system but VPN group membership stays wrong until someone manually edits three other tools.",
    "reason": "Identity data is not centralized in LDAP/directory services, so authorization groups are out of sync across systems."
  },
  "314": {
    "scenario": "Cloud SaaS apps each maintain separate passwords, and contractors keep sharing one shared login for the vendor portal.",
    "reason": "Federated SSO (for example SAML) was not adopted, so web apps do not trust the corporate identity provider."
  },
  "315": {
    "scenario": "Router administrators share one root password stored in a spreadsheet instead of individual accountable admin logins.",
    "reason": "TACACS+ (or similar) is not used to separate authentication, authorization, and accounting for device admin access."
  },
  "316": {
    "scenario": "VPN tokens drift because laptop clocks are wrong, and users are locked out until NTP is fixed.",
    "reason": "Time-based one-time passwords require synchronized time (NTP); clock skew breaks TOTP-style MFA."
  },
  "317": {
    "scenario": "Interns can open finance shares because they were copied into the 'All Employees' group with full control years ago.",
    "reason": "Authorization is too broad—authenticated users were not limited to least-privilege permissions."
  },
  "318": {
    "scenario": "A compromised service account domain admin token let malware spread because that account had far more rights than it needed.",
    "reason": "Least privilege was violated—the account had excessive administrative rights beyond what the task required."
  },
  "319": {
    "scenario": "Every time someone joins Sales, IT manually edits ACLs on twelve file servers instead of assigning a role once.",
    "reason": "Role-based access control is not used—permissions are assigned per user instead of by job role groups."
  },
  "320": {
    "scenario": "VPN logins from overseas succeed even though policy says finance data may only be accessed from corporate offices.",
    "reason": "Geofencing or location-aware access policy is not enforced to restrict where sensitive resources can be reached."
  },
  "321": {
    "scenario": "After a break-in, there is no video of who entered the server room because cameras were never monitored or recorded.",
    "reason": "Physical monitoring (CCTV) was missing or not used to detect unauthorized facility access."
  },
  "322": {
    "scenario": "A lost badge was not deactivated, and the finder walked into the wiring closet overnight.",
    "reason": "Physical access controls (electronic locks, badge revocation, or stronger door control) failed to stop unauthorized entry."
  },
  "323": {
    "scenario": "SOC needs early warning when attackers probe legacy servers—nothing real should be on that VLAN except decoys.",
    "reason": "No honeypot was deployed to attract and reveal attacker activity without risking production systems."
  },
  "324": {
    "scenario": "Red team moved laterally for days because production and decoy environments looked identical and nothing alerted on fake assets.",
    "reason": "A broader deception honeynet was not in place to study attacker paths across fake workloads."
  },
  "325": {
    "scenario": "Leadership approves opening port 3389 to the Internet because nobody documented how often brute-force hits occur.",
    "reason": "Risk was not assessed—exposure and likelihood of harm were not quantified before accepting the change."
  },
  "326": {
    "scenario": "Emergency patch Tuesday fails because an unpatched VPN appliance still runs firmware with a known remote code flaw.",
    "reason": "An unpatched vulnerability remains on a network device—software flaw or misconfiguration was not remediated."
  },
  "327": {
    "scenario": "An attacker used a public exploit kit against the outdated portal and gained a shell within minutes of scanning.",
    "reason": "A known vulnerability was exploited—the system was not hardened or patched before exposure."
  },
  "328": {
    "scenario": "Ransomware spread after a phishing email—treated as random malware, not as an intentional threat actor campaign.",
    "reason": "A deliberate threat (malware actor or campaign) was not accounted for in defenses and user training."
  },
  "329": {
    "scenario": "Patient records were posted publicly; investigation shows no encryption, access control, or integrity checks on charts.",
    "reason": "CIA triad failures—confidentiality, integrity, or availability controls were missing for sensitive data."
  },
  "330": {
    "scenario": "EU customer data was replicated to a U.S. data center, triggering regulatory review and fines.",
    "reason": "Data locality rules were violated—regulated data left the jurisdiction where it must remain stored."
  },
  "331": {
    "scenario": "Card processors flagged missing encryption on POS segments and weak segmentation around cardholder data.",
    "reason": "PCI DSS requirements (segmentation, encryption, monitoring) were not met for payment card environments."
  },
  "332": {
    "scenario": "Marketing exported EU contact lists without consent tracking, and subjects requested erasure the company could not prove.",
    "reason": "GDPR privacy controls (consent, erasure, data handling) were not followed for personal data."
  },
  "333": {
    "scenario": "Smart thermostats and cameras share the same VLAN as accounting servers after a vendor install.",
    "reason": "IoT/IIoT devices were not segmented onto isolated networks away from corporate resources."
  },
  "334": {
    "scenario": "A PLC firmware update rebooted the plant floor because OT traffic shared a flat network with guest Wi-Fi.",
    "reason": "SCADA/ICS/OT systems were not segmented for maximum uptime and safety away from IT and guest traffic."
  },
  "335": {
    "scenario": "Visitors on guest Wi-Fi can browse internal file shares because the WLAN was only isolated on paper.",
    "reason": "Guest wireless was not truly isolated from internal corporate networks and services."
  },
  "336": {
    "scenario": "Personal phones with MDM gaps can reach HR databases while also running untrusted consumer apps.",
    "reason": "BYOD segmentation and management failed—corporate data on personal devices is not properly isolated and controlled."
  },
  "337": {
    "scenario": "The corporate website and VPN gateway become unreachable after millions of junk packets and reflection traffic hit one public IP.",
    "reason": "A denial-of-service or distributed denial-of-service attack is flooding or exhausting resources (possibly via botnet or amplification)."
  },
  "338": {
    "scenario": "During the outage, operations halt and SOC notices backup jobs failing—no bandwidth left for real work.",
    "reason": "Impact of DoS/DDoS—availability loss and business disruption, sometimes as a smokescreen for other attacks."
  },
  "339": {
    "scenario": "A contractor laptop on a user VLAN suddenly tags traffic for the finance VLAN after plugging into an access port.",
    "reason": "VLAN hopping (switch spoofing or double-tagging) is being used to bypass segmentation without routing."
  },
  "340": {
    "scenario": "Packets that should stay on the user VLAN appear on the server VLAN after the contractor's test finished.",
    "reason": "Successful VLAN hopping impact—attackers reached a restricted VLAN they should not access."
  },
  "341": {
    "scenario": "Switch MAC table shows thousands of random entries on one access port after a penetration test tool ran.",
    "reason": "MAC flooding is filling the switch CAM table with forged source MAC addresses."
  },
  "342": {
    "scenario": "After the table overflowed, traffic meant for one workstation is visible to another on the same switch—like a hub.",
    "reason": "MAC flooding impact—the switch floods frames out all ports, enabling sniffing of other users' traffic."
  },
  "343": {
    "scenario": "Wireshark on a laptop shows unsolicited ARP replies claiming the default gateway IP belongs to the attacker's MAC.",
    "reason": "ARP poisoning/spoofing—forged ARP replies tie the gateway IP to the attacker's hardware address."
  },
  "344": {
    "scenario": "Users' traffic to the Internet now flows through a mysterious desktop before reaching the real router.",
    "reason": "ARP cache corruption enabling an on-path attack—gateway traffic is redirected through the attacker."
  },
  "345": {
    "scenario": "DNS lookups for the company portal return an IP in another country even though the real server never moved.",
    "reason": "DNS poisoning or spoofing—records were tampered with on the server, host file, or in transit during lookup."
  },
  "346": {
    "scenario": "Employees who type the correct URL still land on a fake login page that harvests credentials.",
    "reason": "DNS spoofing impact—users are redirected to a malicious site mimicking the legitimate service."
  },
  "347": {
    "scenario": "Laptops started getting 192.168.99.x addresses and wrong gateways after a new box was plugged into a conference room jack.",
    "reason": "A rogue DHCP server is handing out bad IP configuration and causing conflicts."
  },
  "348": {
    "scenario": "Security finds an unmanaged Wi-Fi SSID bridged into the LAN from an employee's personal hotspot under a desk.",
    "reason": "A rogue wireless access point bypasses perimeter controls and exposes internal networks."
  },
  "349": {
    "scenario": "In the lobby, phones auto-join 'CorpWiFi' with stronger signal than the real AP, and a captive portal asks for domain creds.",
    "reason": "An evil twin access point is impersonating the legitimate SSID to capture users."
  },
  "350": {
    "scenario": "Users who connected in the lobby later report suspicious MFA prompts and reused passwords being tried elsewhere.",
    "reason": "Evil twin impact—credentials and traffic were harvested on the attacker's wireless network."
  },
  "351": {
    "scenario": "TLS sessions still complete, but certificate warnings were ignored and traffic copies appear on an unknown laptop between client and server.",
    "reason": "An on-path (man-in-the-middle) attacker is positioned between the two endpoints intercepting packets."
  },
  "352": {
    "scenario": "Chat messages were altered in transit though both users believed they talked directly to each other.",
    "reason": "On-path attack impact—confidentiality and integrity are lost while endpoints remain unaware."
  },
  "353": {
    "scenario": "Finance clicked a 'password expired' link in email and typed domain credentials into a site that looked like Microsoft 365.",
    "reason": "A phishing attack tricked the user into surrendering credentials via a fake message and website."
  },
  "354": {
    "scenario": "Incident response finds org charts and vendor contracts in recycling, later used to craft convincing vishing calls.",
    "reason": "Dumpster diving recovered sensitive paperwork that enabled follow-on social engineering."
  },
  "355": {
    "scenario": "An attacker in the airport lounge filmed an executive entering a VPN token PIN on their phone screen.",
    "reason": "Shoulder surfing captured credentials or sensitive data by observing the user's display."
  },
  "356": {
    "scenario": "A stranger without a badge entered the data hall behind an engineer carrying boxes through the badge reader.",
    "reason": "Tailgating or piggybacking defeated physical door controls and granted unauthorized facility access."
  },
  "357": {
    "scenario": "Endpoints encrypt files overnight, new scheduled tasks appear, and outbound C2 traffic spikes after a USB was found in the lot.",
    "reason": "Malware (ransomware, worm, trojan, or similar) infected systems and is running malicious code."
  },
  "358": {
    "scenario": "Help desk tickets explode: PCs slow to a crawl, encrypted shares, and strange outbound botnet traffic after the outbreak.",
    "reason": "Malware impact—instability, data encryption/loss, credential theft, or botnet command-and-control activity."
  },
  "359": {
    "scenario": "A legacy FTP service nobody uses was exploited through its open port after it was left running on a DMZ server.",
    "reason": "Unused ports and services were not disabled, leaving unnecessary attack surface exposed."
  },
  "360": {
    "scenario": "A digital sign on the Internet was defaced because the vendor left factory admin credentials unchanged.",
    "reason": "Default passwords were not changed on network-connected devices, allowing trivial takeover."
  },
  "361": {
    "scenario": "Someone unplugged a phone in accounting and a laptop immediately took the port—traffic flowed until MAC changed again.",
    "reason": "Port security was not enabled to lock switch ports to expected MAC addresses."
  },
  "362": {
    "scenario": "Guest laptops plug into Ethernet and reach internal servers without ever presenting domain credentials.",
    "reason": "802.1X network access control is not enforced before granting LAN connectivity."
  },
  "363": {
    "scenario": "An attacker spoofed a printer MAC and joined the LAN even though an outdated ACL listed allowed hardware addresses.",
    "reason": "Reliance on MAC filtering alone—addresses are easily spoofed and are not a strong access control."
  },
  "364": {
    "scenario": "TLS services failed company-wide after a wildcard cert expired with no alert—admins hunted keys in scattered keystores.",
    "reason": "Centralized key and certificate management was missing to track expiry and renewal."
  },
  "365": {
    "scenario": "Contractors reach internal databases from the Internet because the firewall still has an old 'temp' permit any rule at the top.",
    "reason": "Firewall/router ACLs are misordered or overly permissive, allowing traffic that should be denied."
  },
  "366": {
    "scenario": "Users reach gambling and malware sites during work hours despite policy—no web category enforcement exists.",
    "reason": "URL filtering is not implemented to block risky or disallowed web destinations."
  },
  "367": {
    "scenario": "Sensitive PDFs leave the network in outbound mail and nobody blocks the upload to personal webmail.",
    "reason": "Content filtering/DLP inspection is not stopping leakage of sensitive payloads."
  },
  "368": {
    "scenario": "Firewall rules became an unreadable list of hundreds of /32s because trust boundaries were never defined.",
    "reason": "Network zones (trusted vs untrusted) were not modeled, making policy complex and error-prone."
  },
  "369": {
    "scenario": "Internet-facing FTP sits on the same subnet as domain controllers; forensics fears lateral movement after compromise.",
    "reason": "Public services were not placed in a screened subnet/DMZ isolated from the internal LAN."
  }
};
  Object.assign(window.CAUSE_LAB_SCENARIOS || (window.CAUSE_LAB_SCENARIOS = {}), chapter4);
})();
