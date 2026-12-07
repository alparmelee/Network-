/** Problem-based scenarios for 5.2–5.4 symptoms & causes labs (keyed by term id). Chapter 4: cause-lab-scenarios-ch4.js */
window.CAUSE_LAB_SCENARIOS = {
  "388": {
    scenario: "A new fiber link between two buildings shows constant errors and will not stay up. One side was pulled from single-mode stock and the other from multimode, and the jackets were not double-checked.",
    reason: "Single-mode and multimode fiber (or the wrong core size) were mixed on the same link, so the light modes do not match and the link fails.",
  },
  "389": {
    scenario: "A user cannot get a stable gigabit connection—link lights come up, but speed sticks at 100 Mbps or flaps. The run is longer than the standard allows for the cable category installed.",
    reason: "The cable category or length does not meet the IEEE requirement for the speed (for example Cat 5 instead of Cat 6/6A for gigabit, or exceeding the maximum distance).",
  },
  "390": {
    scenario: "Workstations near elevator motors and fluorescent ballasts see random Ethernet errors and slowdowns on unshielded copper runs in the ceiling.",
    reason: "Electromagnetic interference on unshielded twisted pair (UTP); shielded twisted pair (STP) or rerouting away from noise sources would reduce EMI.",
  },
  "391": {
    scenario: "After a sloppy termination job with pairs untwisted too far at the jack, users on adjacent pairs see corrupted traffic and failed certification tests for NEXT/FEXT.",
    reason: "Crosstalk (signal leakage between pairs), often made worse by poor termination and alien crosstalk from bundled cables.",
  },
  "392": {
    scenario: "Users cannot access network resources reliably only on drops that were stapled alongside power extension cords and ballast wiring in the ceiling.",
    reason: "Electromagnetic interference (EMI) from power lines, fluorescent lights, or other noisy equipment coupled into the data cable.",
  },
  "393": {
    scenario: "A camera at the far end of a long copper home run connects intermittently—signal is weak and errors rise as cable length approaches the limit.",
    reason: "Attenuation (signal loss over distance); the run exceeds what that media and speed can support without repeaters or fiber.",
  },
  "394": {
    scenario: "A workstation cannot negotiate gigabit and stays at 100 Mbps after a new patch cable was crimped in-house. A cable tester shows swapped or split pairs.",
    reason: "Improper termination (wrong pinout, split pairs, or bad crimp) preventing the link from running at the expected speed.",
  },
  "395": {
    scenario: "A technician installed a new fiber patch cord but the link stays down—link LEDs never come on even though both SFPs show power.",
    reason: "Transmit and receive fiber strands are reversed (TX/RX transposed), so each side is talking into another transmitter instead of a receiver.",
  },
  "396": {
    scenario: "Users on one switch port report slow transfers and retransmissions. show interfaces displays a climbing CRC or FCS error counter on that port only.",
    reason: "Physical-layer corruption (bad cable, damaged connector, or failing transceiver) causing frame checksum failures.",
  },
  "397": {
    scenario: "The switch logs many undersized frames on a half-duplex segment and collisions are high. Users see intermittent connectivity on that collision domain.",
    reason: "Runt frames (under 64 bytes), commonly seen with collisions on half-duplex links or a failing NIC.",
  },
  "398": {
    scenario: "A monitoring tool flags jumbo-sized or malformed frames on a port configured for standard Ethernet frame sizes.",
    reason: "Giant frames larger than the standard 1,518-byte Ethernet maximum (or above the configured jumbo limit).",
  },
  "399": {
    scenario: "During a traffic spike, applications time out for many users. Switch interface counters show output drops and queues filling on an uplink.",
    reason: "Drops from buffer exhaustion or congestion—the device cannot forward fast enough and discards frames.",
  },
  "400": {
    scenario: "A user plugs a rogue switch into an access port and immediately that port goes err-disabled and traffic stops until an admin intervenes.",
    reason: "The port was placed in error-disabled state (for example port security violation or interface flapping protection).",
  },
  "401": {
    scenario: "A workstation shows 'network cable unplugged' on a port that was deliberately shut as part of a change freeze last night.",
    reason: "The interface is administratively down—an administrator manually disabled the port.",
  },
  "402": {
    scenario: "After bundling two links into an EtherChannel, one member port shows suspended and does not forward, while the other works.",
    reason: "LACP/EtherChannel mismatch between ends put the port in a suspended state until configuration matches.",
  },
  "403": {
    scenario: "Several high-draw PoE access points were added to one switch and now some PoE phones power off when more devices boot.",
    reason: "PoE power budget exceeded—the switch cannot supply total wattage for all connected powered devices.",
  },
  "404": {
    scenario: "A new 802.3bt access point was connected to a PoE+ switch; it powers briefly then shuts down or runs in low-power mode.",
    reason: "Incorrect PoE standard— powering a higher-class device from a lower PoE class port (for example PoE++ device on PoE+ only).",
  },
  "405": {
    scenario: "A 10 Gbps fiber link was lit with mismatched SFPs (850 nm multimode on one side, 1310 nm on the other). Error counters spike and the link will not stabilize.",
    reason: "Transceiver mismatch (wrong wavelength or incompatible optic type) causing immediate signal loss.",
  },
  "406": {
    scenario: "A fiber span was installed without verifying total loss against the SFP data sheet; the receiver sees little light and packets drop even though the cable is connected.",
    reason: "Fiber power budget exceeded—attenuation from length, splices, and connectors exceeds receiver sensitivity.",
  },
  "407": {
    scenario: "After connecting a second cable between two closets for redundancy, broadcast storms begin, CPU on switches hits 100%, and the LAN becomes unusable.",
    reason: "A switching loop without STP (or STP disabled)—broadcast frames circulate endlessly on redundant links.",
  },
  "408": {
    scenario: "After a power event, multiple switches disagree on which bridge is root and ports block/unblock repeatedly, causing intermittent outages.",
    reason: "STP root bridge election or bridge ID inconsistency—topology must reconverge on a single root bridge.",
  },
  "409": {
    scenario: "Traffic takes an unexpected path through the access layer and some redundant links never forward even though cables are up.",
    reason: "Incorrect STP port roles (root, designated, alternate/backup) so blocking/forwarding ports are wrong for the topology.",
  },
  "410": {
    scenario: "A switch port stays in listening/learning for a long time and users cannot connect until STP finally moves it to forwarding—or it stays blocked.",
    reason: "STP port state issue (blocking, listening, learning, or disabled) preventing timely forwarding on that port.",
  },
  "411": {
    scenario: "A laptop gets a valid IP but cannot reach other devices that should be on the 'same' network. Those devices are on another VLAN on the same switch.",
    reason: "Incorrect VLAN assignment on the access port—the host is on the wrong VLAN ID.",
  },
  "412": {
    scenario: "Ping and routing look fine in diagrams, but traffic to a subnet silently fails. An ACL on an intermediate router denies the flow before it reaches the destination.",
    reason: "An access control list (ACL) along the path is dropping permitted traffic (implicit deny or wrong rule order).",
  },
  "413": {
    scenario: "Users cannot reach a newly added branch subnet. Traceroute dies inside your network and the edge router has no entry for that prefix.",
    reason: "Missing or incorrect route in a routing table along the path (no valid next-hop for the destination).",
  },
  "414": {
    scenario: "Internal hosts reach each other but nothing on the Internet responds after a core router change. Only specific static routes exist—no fallback for unknown destinations.",
    reason: "Missing default route (gateway of last resort, 0.0.0.0/0) so Internet-bound packets have nowhere to go.",
  },
  "415": {
    scenario: "New laptops on Wi-Fi receive 169.254.x.x addresses and cannot reach servers or the Internet, while older leases still work.",
    reason: "DHCP address pool exhaustion—server has no free leases, so clients fall back to APIPA.",
  },
  "416": {
    scenario: "The DHCP scope shows zero available addresses during peak bring-up in the morning; help desk sees more APIPA clients every hour.",
    reason: "DHCP scope depleted—need more addresses, shorter leases, or cleanup of stale leases in IPAM.",
  },
  "417": {
    scenario: "A user can ping locally but not remote sites. ipconfig shows a valid IP with the wrong subnet mask or default gateway for that VLAN.",
    reason: "Incorrect IP configuration (wrong mask, gateway, or DNS) on the client or from DHCP options.",
  },
  "418": {
    scenario: "Windows displays a duplicate IP address error shortly after a static IP was assigned. Another device already uses that address on the LAN.",
    reason: "Duplicate IP address—static overlap with DHCP pool or two DHCP servers handing the same address.",
  },
  "419": {
    scenario: "You plan to assign 10.0.0.45 statically; before applying it, ping to 10.0.0.45 already gets replies from an unknown host.",
    reason: "Another device already owns that IP—locate it via ARP/MAC table before assigning the static address.",
  },
  "420": {
    scenario: "Multiple backup jobs and video streams hit the same uplink at once; latency spikes and files stall even though no single link shows 'down'.",
    reason: "Congestion and contention—aggregate traffic exceeds link capacity and buffers overflow.",
  },
  "421": {
    scenario: "Storage and application teams blame the network, but monitors show one undersized WAN link at 95% while servers wait on disk I/O. End-user apps still feel 'slow network.'",
    reason: "A bottleneck elsewhere (slow link, CPU, or disk)—not always more bandwidth; find the limiting component.",
  },
  "422": {
    scenario: "Management reports 'we pay for gigabit' but file transfers never exceed 200 Mbps end-to-end because a remote site still uses a 100 Mbps handoff on the path.",
    reason: "Throughput is capped by the slowest link on the path—bandwidth rating does not equal end-to-end throughput.",
  },
  "423": {
    scenario: "Voice calls over the WAN sound fine in the morning but lag badly after lunch when traffic grows; echo and delay increase with hop count.",
    reason: "High latency—excessive delay crossing routers and long paths; optimize routing or move services closer.",
  },
  "424": {
    scenario: "VoIP calls break up and TCP apps retransmit constantly during peak hours. Packet captures show gaps and checksum failures on a busy link.",
    reason: "Packet loss from congestion, outages, or corruption—lost frames force retransmits and hurt real-time apps.",
  },
  "425": {
    scenario: "Video conferences stutter even when bandwidth meters look fine; audio cuts in and out because packets arrive at uneven intervals.",
    reason: "Jitter—variable delay between packets—hurts VoIP and streaming even if average bandwidth is enough.",
  },
  "426": {
    scenario: "Wi-Fi is slow in an office tower; analysis shows a neighboring business on channel 8 overlapping both channel 6 and 11 access points on 2.4 GHz.",
    reason: "Wireless interference and channel overlap—non-overlapping channels (1/6/11) or moving to 5/6 GHz reduces contention.",
  },
  "427": {
    scenario: "Users at the far end of a warehouse aisle cannot associate reliably; signal bars drop with distance from the AP and throughput falls off sharply.",
    reason: "Wireless signal degradation (attenuation) with distance—add APs, antennas, or reduce co-ax loss.",
  },
  "428": {
    scenario: "A site survey shows strong signal at the office core but dead zones in hallways and the loading dock where users cannot connect at all.",
    reason: "Insufficient wireless coverage—need more or better-placed APs based on heat maps/site survey.",
  },
  "429": {
    scenario: "Clients on corporate Wi-Fi keep getting kicked off without user action; packet captures show floods of disassociation frames from an unknown source.",
    reason: "Client disassociation attack (or exploit of legacy management frames) forcing stations off the BSS.",
  },
  "430": {
    scenario: "Users roaming between APs with the same SSID are dropped and forced to re-enter credentials when they move from the lobby AP to the floor AP.",
    reason: "Roaming misconfiguration—inconsistent security or settings between APs sharing the SSID.",
  },
};