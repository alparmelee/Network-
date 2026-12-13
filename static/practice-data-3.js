window.PRACTICE_TEST_3 = {
  "format": 1,
  "title": "Network+ Practice Test 3",
  "source": "Pratcie Test 3.docx",
  "count": 90,
  "questions": [
    {
      "id": 1,
      "stem": "Your company has decided to allow employees to connect their devices to the corporate wireless network under a new BYOD policy. Which of the following technologies should you implement to separate the corporate network into an administrative network (for corporate-owned devices) and an untrusted network (for employee-owned devices)?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "VLAN"
        },
        {
          "id": "B",
          "text": "WPA2"
        },
        {
          "id": "C",
          "text": "VPN"
        },
        {
          "id": "D",
          "text": "MAC filtering"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**A. VLAN** is correct. A virtual local area network (VLAN) is a type of network segmentation configured in your network switches that prevent communications between different VLANs without using a router. This allows two virtually separated networks to exist on one physical network and separates the two virtual network's data. A virtual private network (VPN) is a remote access capability to connect a trusted device over an untrusted network back to the corporate network. A VPN would not create the desired effect. WPA2 is a type of wireless encryption, but it will not create two different segmented networks on the same physical hardware. MAC filtering is used to allow or deny a device from connecting to a network, but it will not create two network segments, as desired."
    },
    {
      "id": 2,
      "stem": "You are configuring a new connection between two data centers using fiber optics. After setting up the connection, you notice that there's no link light, and the connection is not established. Both ends of the connection are using SFP+ transceivers. Which of the following is the most likely issue?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "The fiber patch panel is not properly labeled."
        },
        {
          "id": "B",
          "text": "The IP addressing scheme for the devices connected at both ends does not match."
        },
        {
          "id": "C",
          "text": "The fiber cables are not compatible with the SFP+ transceivers used."
        },
        {
          "id": "D",
          "text": "There is a mismatch between the transceivers at each end."
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**D. There is a mismatch between the transceivers at each end.** is correct. A mismatch between the transceivers at each end can prevent the link from establishing. Different transceiver types (e.g., multi-mode vs. single-mode, different wavelengths, or speed capabilities) can cause incompatibility issues, leading to no connectivity. Fiber cables must be compatible with the transceivers used, but the scenario explicitly states that SFP+ transceivers are in use, implying that the issue lies not with the cable type but with the transceiver match. Proper labeling of the fiber patch panel is essential for organization and troubleshooting, however it would not directly cause a lack of connectivity as long as the correct fibers are connected between the SFP+ transceivers. The IP addressing scheme is crucial for communication over the network, but it does not affect the physical link establishment between two devices using fiber optics."
    },
    {
      "id": 3,
      "stem": "Barbara's wireless router cannot obtain a DHCP address from an office network jack, but her laptop can. What is the MOST likely cause?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.3",
      "choices": [
        {
          "id": "A",
          "text": "Only allow-listed MAC addresses can connect to the network"
        },
        {
          "id": "B",
          "text": "DHCP requests that originate from access points are blocked"
        },
        {
          "id": "C",
          "text": "The wireless router's MAC address is block-listed by the network"
        },
        {
          "id": "D",
          "text": "DHCP snooping is enabled on the network"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 4,
      "explanation": "**A. Only allow-listed MAC addresses can connect to the network** is correct. Allow-listing specific MAC addresses is a security measure implemented by the administrator to only grant access to a specific user. It avoids a person with malicious intentions to access the corporate network. Since the router has a different MAC address, it is blocked from connecting to the wired network. Allow-listing MAC addresses can be implemented automatically using different forms of port security on a network switch."
    },
    {
      "id": 4,
      "stem": "Which statement best describes the importance of using 802.1Q tagging?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.2",
      "choices": [
        {
          "id": "A",
          "text": "To create a single VLAN that spans multiple switches without needing to tag traffic."
        },
        {
          "id": "B",
          "text": "To bundle several ports together to increase the link's bandwidth and redundancy."
        },
        {
          "id": "C",
          "text": "To allow multiple VLANs to be transported over one physical link between switches."
        },
        {
          "id": "D",
          "text": "To ensure that voice traffic is given priority over data traffic."
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 2,
      "explanation": "**C. To allow multiple VLANs to be transported over one physical link between switches.** is correct. 802.1Q tagging is crucial for VLAN management as it allows traffic from multiple VLANs to be carried over the same physical link while keeping the traffic segregated and properly managed. 802.1Q tagging is specifically for tagging VLAN traffic, not for creating untagged VLANs. 802.1Q tagging's primary purpose is not to prioritize voice over data traffic but to tag VLANs. Link aggregation is related to increasing bandwidth and redundancy through multiple links."
    },
    {
      "id": 5,
      "stem": "A new ransomware attack takes advantage of a vulnerability in the Windows SMB protocol. To protect your network until Microsoft releases a security update, you want to block the port for SMB at your firewall to prevent becoming a victim of this attack. Which of the following ports should you add to your blacklist?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.4",
      "choices": [
        {
          "id": "A",
          "text": "445"
        },
        {
          "id": "B",
          "text": "514"
        },
        {
          "id": "C",
          "text": "123"
        },
        {
          "id": "D",
          "text": "143"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 1,
      "explanation": "**A. 445** is correct. Server Message Block (SMB) uses ports 139 and 445, and is a network file sharing protocol that runs on top of the NetBIOS architecture in Windows environments. When the WannaCry ransomware was spreading rapidly across the internet, you could help protect your organization's network by blocking ports 139 and 445 at your firewall to prevent your machines from getting infected over the internet. Network Time Protocol (NTP) uses port 123 and is a networking protocol for clock synchronization between computer systems over packet-switched, variable-latency data networks. Internet Message Access Protocol (IMAP) uses port 143 and is an Internet standard protocol used by email clients to retrieve email messages from a mail server over a TCP/IP connection. System Logging Protocol (Syslog) uses port 514 and is a way network devices can use a standard message format to communicate with a logging server. It was designed specifically to make it easy to monitor network devices. Devices can use a Syslog agent to send out notification messages under a wide range of specific conditions."
    },
    {
      "id": 6,
      "stem": "A CEO is hesitant to move all of the company's data, which includes sensitive data, to a SaaS solution. What is the most likely reason for the hesitation?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.3",
      "choices": [
        {
          "id": "A",
          "text": "Migrating the data will result in decreased performance in the internal network"
        },
        {
          "id": "B",
          "text": "They will lose full control over our data and resources"
        },
        {
          "id": "C",
          "text": "The SaaS solution is incompatible with the current browser"
        },
        {
          "id": "D",
          "text": "Migrating to a SaaS solution will lead to greater exposure to malware and hackers"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**B. They will lose full control over our data and resources** is correct. Migrating all corporate data to a SaaS solution will result in the loss of full control over the data and its protection. If the company intends to move sensitive data to a cloud-based solution, it should seek out a private cloud solution or a PaaS/IaaS solution instead since it will allow them to retain much more control over their data. There is no evidence that cloud solutions are more exposed than on-premise solutions to malware and hackers. Since the proposal is to migrate information out of the internal network, performance will be likely to improve. There are no incompatibility issues since SaaS solutions are almost always web-based solutions, and therefore compatible with any web browser."
    },
    {
      "id": 7,
      "stem": "You are configuring a wireless network for a client in an area that has dense wireless traffic and strict regulatory oversight on channel usage. What aspect of 802.11h should you prioritize to meet these requirements?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "Fast Roaming capabilities"
        },
        {
          "id": "B",
          "text": "Multiple Input Multiple Output (MIMO) technology"
        },
        {
          "id": "C",
          "text": "Beamforming technology"
        },
        {
          "id": "D",
          "text": "Transmit Power Control"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**D. Transmit Power Control** is correct. Transmit Power Control (TPC) is an important feature of the 802.11h standard that allows devices to adjust their transmitting power levels. This capability is crucial in areas with dense wireless traffic and strict regulatory oversight, as it helps minimize interference with other devices by reducing power to the necessary level for communication. Multiple Input Multiple Output (MIMO) technology increases network capacity and efficiency by using multiple antennas to transmit and receive data. Beamforming technology improves signal directionality and strength between the transmitter and receiver, enhancing network performance. Fast Roaming capabilities allow devices to switch between access points quickly, improving mobility within the network."
    },
    {
      "id": 8,
      "stem": "You are troubleshooting a wireless network connectivity issue on a workstation. The wireless access point is configured to use WPA2 and the workstation is configured to use AES. When you attempt to connect to the network, you receive an error of \"Network security key mismatch\". Which of the following issues would cause this error?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.4",
      "choices": [
        {
          "id": "A",
          "text": "Incorrect passphrase"
        },
        {
          "id": "B",
          "text": "Encryption protocol mismatch"
        },
        {
          "id": "C",
          "text": "Insufficient wireless coverage"
        },
        {
          "id": "D",
          "text": "Wrong SSID"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**A. Incorrect passphrase** is correct. The passphrase in a wireless network serves as the password or network security key. If the incorrect passphrase was entered, you will receive an error such as “Network security key mismatch” and the wireless device will be unable to communicate with the wireless access point. This error can also occur if the encryption protocol is mismatched between the client and wireless access point. Encryption protocols are used to protect WEP, WPA, and WPA2 wireless networks. WEP wireless networks utilize the RC4 encryption protocol. WPA wireless networks utilize the TKIP encryption protocol. WPA2 wireless networks utilize the AES encryption protocol, but they also can support the TKIP encryption protocol, as well. Since the client and the wireless access point are both using AES and WPA2, there is not an encryption protocol mismatch. The received signal strength indication (RSSI) is an estimated measure of the power level that a radio frequency client device is receiving from a wireless access point. If the RSSI is -90dB to -100dB, this indicates an extremely weak connection and insufficient wireless coverage in which the area the device is operating. The service set identifier (SSID) is a natural language name used to identify a wireless network. If you are manually configuring a wireless network and the incorrect SSID is entered, the device will be unable to connect to the network."
    },
    {
      "id": 9,
      "stem": "During an investigation of intermittent network issues, a network technician decides to capture and analyze traffic on a specific network segment. Which tool should they use to capture live traffic for detailed analysis, including protocols, ports, and packet contents?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "nslookup"
        },
        {
          "id": "B",
          "text": "traceroute/tracert"
        },
        {
          "id": "C",
          "text": "ping"
        },
        {
          "id": "D",
          "text": "tcpdump"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**D. tcpdump** is correct. tcpdump is the correct tool for capturing live traffic on a network segment for detailed analysis, as it provides information on protocols, ports, and packet contents. Ping is used to test the ability to reach a host and measure round-trip time, not for capturing or analyzing traffic. nslookup is a command-line tool used for querying the DNS to obtain domain name or IP address mappings. traceroute (Mac/Linux) and tracert (Windows) identifies the path packets take to reach a destination but does not capture or analyze traffic."
    },
    {
      "id": 10,
      "stem": "Which characteristic represents the potential difference between two points in an electrical circuit?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.4",
      "choices": [
        {
          "id": "A",
          "text": "Voltage"
        },
        {
          "id": "B",
          "text": "Power Factor"
        },
        {
          "id": "C",
          "text": "Resistance"
        },
        {
          "id": "D",
          "text": "Current"
        }
      ],
      "answer": "A",
      "difficulty": "easy",
      "chapter": 2,
      "explanation": "**A. Voltage** is correct. Voltage represents the potential difference between two points in an electrical circuit. Power factor relates to the efficiency of power usage, not voltage. Current is the flow of electrical charge, not potential difference. Resistance opposes the flow of current, unrelated to voltage."
    },
    {
      "id": 11,
      "stem": "What is the network ID associated with the host located at 201.58.12.245/28?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "201.58.12.248"
        },
        {
          "id": "B",
          "text": "201.58.12.240"
        },
        {
          "id": "C",
          "text": "201.58.12.232"
        },
        {
          "id": "D",
          "text": "201.58.12.224"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**B. 201.58.12.240** is correct. In classless subnets using variable length subnet mask (VLSM), the network ID is the first IP address associated within an assigned range. In this example, the CIDR notation is /28, so each subnet will contain 16 IP addresses. This means that there are sixteen networks in this class C range beginning at 201.58.12.0 and adding 16 to the last octet to reach the next subnet. Since the IP address provided is 201.58.12.245, it will be in the last subnet which begins at 201.58.12.240/28 network."
    },
    {
      "id": 12,
      "stem": "In a video conferencing application, which IPv4 address class is most appropriate for multicast group communication, where data is intended to be sent to multiple recipients simultaneously?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "Class D"
        },
        {
          "id": "B",
          "text": "Class A"
        },
        {
          "id": "C",
          "text": "Class B"
        },
        {
          "id": "D",
          "text": "Class C"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 1,
      "explanation": "**A. Class D** is correct. Class D addresses are specifically reserved for multicast groups, making them suitable for applications like video conferencing where data needs to be efficiently distributed to multiple recipients simultaneously. Class A addresses are not designated for multicast and are typically used for large networks with numerous hosts. Class B addresses are not specifically designed for multicast but are used for medium to large-sized networks. Class C addresses are not designed for multicast and are commonly used for smaller network segments."
    },
    {
      "id": 13,
      "stem": "You execute the command ‘nmap -p 22,80,443 10.50.30.2’ to check the status of potential services that are running. Based on this scenario, what is the expected output of Barrie's command?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "The version and revision numbers of the services that are running on ports 22, 80, and 443."
        },
        {
          "id": "B",
          "text": "An error message indicating that nmap cannot scan multiple ports simultaneously."
        },
        {
          "id": "C",
          "text": "A list showing the status of ports 22, 80, and 443 on the server."
        },
        {
          "id": "D",
          "text": "A report showing all devices connected to the services along with their MAC addresses."
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**C. A list showing the status of ports 22, 80, and 443 on the server.** is correct. This particular command would display a list showing the status (open/closed/filtered) of ports 22 (SSH), 80 (HTTP), and 443 (HTTPS) on the server. The nmap -p command with specific ports and an IP address scans for the status of the specified ports on a given server, not all devices on the network or their MAC addresses. Nmap can scan multiple ports simultaneously when specified, so it would not return an error for scanning ports 22, 80, and 443 together. The command provided by Barrie does not include the -sV option, which is required for version detection."
    },
    {
      "id": 14,
      "stem": "A network administrator is assigned an approved change request with a change window of 120 minutes. After 90 minutes, the change is stuck on step five of a five-step change. The network manager decides to initiate a rollback. Which describes what the network administrator should do next?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "Return the system back to the original state before the change"
        },
        {
          "id": "B",
          "text": "Return the system to step four since this was the last working step"
        },
        {
          "id": "C",
          "text": "Leave the change as is and inform users of a workaround"
        },
        {
          "id": "D",
          "text": "Request additional time since the change is near completion"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**A. Return the system back to the original state before the change** is correct. By performing a rollback, the administrator will change everything back to the last known good configuration before the change is started. This would involve resetting everything back to how it was before the configuration and installation of the changes were begun in this maintenance window."
    },
    {
      "id": 15,
      "stem": "Which of the following provides accounting, authorization, and authentication via a centralized privileged database, as well as challenge/response and password encryption?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "Multi-factor authentication"
        },
        {
          "id": "B",
          "text": "TACACS+"
        },
        {
          "id": "C",
          "text": "Network access control"
        },
        {
          "id": "D",
          "text": "ISAKMP"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 4,
      "explanation": "**B. TACACS+** is correct. TACACS+ is an AAA (Authentication, Authorization, and Accounting) protocol that provides these three services through a centralized privileged database, commonly used for controlling access to routers, network access points, and other networking devices. TACACS+ allows a remote access server to accept a username and password, then pass that query along to a TACACS+ authentication server for validation, providing both challenge/response authentication and encrypted password handling in the process. ISAKMP (Internet Security Association and Key Management Protocol) is used to establish security associations and cryptographic keys, primarily as part of the IPsec framework for setting up VPN tunnels. It focuses on key exchange and negotiation, not centralized AAA services or challenge/response authentication for network device access. Multi-factor authentication refers to the general security concept of requiring two or more authentication factors (something you know, have, or are) to verify identity. It's a broad authentication concept, not a specific centralized protocol that provides accounting, authorization, and password encryption services. NAC (Network Access Control) enforces security policies by checking a device's compliance (such as updated antivirus or patch levels) before granting network access. While related to access control, it doesn't specifically describe a centralized AAA database protocol with challenge/response authentication and password encryption capabilities like TACACS+."
    },
    {
      "id": 16,
      "stem": "Which of the following errors would be received if an ethernet frame greater than 1518 bytes is received by a switch?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "Encapsulation error"
        },
        {
          "id": "B",
          "text": "Runt"
        },
        {
          "id": "C",
          "text": "Giant"
        },
        {
          "id": "D",
          "text": "CRC error"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**C. Giant** is correct. A giant is any ethernet frame that exceeds the 802.3 frame size of 1518 bytes. A runt is an ethernet frame that is less than 64 bytes in size. Encapsulation is a process by which a lower-layer protocol receives data from a higher-layer protocol and then places the data into the data portion of its frame. Cyclic Redundancy Checksum (CRC) is an error-detecting code commonly used in digital networks and storage devices to detect accidental changes to raw data as it transits the network."
    },
    {
      "id": 17,
      "stem": "Which of the following is a potential security concern when using a cloud service provider that involves multiple customers sharing the same physical hardware?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.3",
      "choices": [
        {
          "id": "A",
          "text": "Metered services"
        },
        {
          "id": "B",
          "text": "Resource Pooling"
        },
        {
          "id": "C",
          "text": "On-Demand"
        },
        {
          "id": "D",
          "text": "Rapid elasticity"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**B. Resource Pooling** is correct. Resource pooling can pose a security concern because multiple customers share the same physical hardware in a cloud environment. This shared infrastructure increases the risk of vulnerabilities, such as improper isolation or side-channel attacks, which could expose sensitive data. Rapid elasticity, metered services, and on-demand are characteristics of cloud computing that enhance functionality but are not directly tied to security risks involving shared hardware."
    },
    {
      "id": 18,
      "stem": "You are running cable between the first, second, and third-floor intermediate distribution frames to connect the edge switches for each floor back to the core switch. You must meet your local government's wiring distribution safety requirements. You will run the cables through a vertical cross-connect between the floors and there are no air ducts near the cross-connect. The cable must support a 10GBaseT network connection for up to 100 meters. Which of the following cables should you select to meet these requirements?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "Riser-rated Cat6a"
        },
        {
          "id": "B",
          "text": "Plenum-rated Cat6a"
        },
        {
          "id": "C",
          "text": "Riser-rated Cat5e"
        },
        {
          "id": "D",
          "text": "Plenum-rated Cat5e"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**A. Riser-rated Cat6a** is correct. Cat 6a can also support 10Gbps for up to 100 meters using 10GBaseT. Cat 5e can only support 1000BaseT (1 Gbps) connections. You must determine if the vertical cross-connect meets the requirements for an air-handling space. If it does, you must use plenum-rated cable. Plenum-rated cable has a special insulation that has low smoke and low flame characteristics. Plenum cable is mandated to be installed in any air handling space, such as the space between a drop ceiling and the standard ceiling. Since this question states there are no air ducts in or near the vertical cross-connects, you should select a riser-rated cable."
    },
    {
      "id": 19,
      "stem": "An attacker uses the nslookup interactive mode to locate information on a Domain Name Service (DNS). What command should they type to request the appropriate records for only the name servers?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "locate type=ns"
        },
        {
          "id": "B",
          "text": "request type=ns"
        },
        {
          "id": "C",
          "text": "transfer type=ns"
        },
        {
          "id": "D",
          "text": "set type=ns"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**D. set type=ns** is correct. The set type=ns command tells nslookup's interactive mode to filter and display only name server (NS) records when querying a domain. The set command is used to change various nslookup options, and specifying type=ns restricts the output specifically to name server information. locate, request, and transfer are not valid nslookup commands."
    },
    {
      "id": 20,
      "stem": "Within the CIA triad, what does the “A” stand for?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "Acceptance"
        },
        {
          "id": "B",
          "text": "Authentication"
        },
        {
          "id": "C",
          "text": "Accessibility"
        },
        {
          "id": "D",
          "text": "Availability"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 4,
      "explanation": "**D. Availability** is correct. Availability, represents the “A”. Along with Confidentiality and Integrity, they are the three fundamental principles of information security represented by the CIA triad. The other options are not a part of this definition."
    },
    {
      "id": 21,
      "stem": "You are setting up a new Smart TV to your home network and it shows the IP address of 169.254.0.24. Which of the following types of IP addresses has the TV been assigned?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "APIPA"
        },
        {
          "id": "B",
          "text": "Public"
        },
        {
          "id": "C",
          "text": "Link-local"
        },
        {
          "id": "D",
          "text": "Private"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**A. APIPA** is correct. Automatic Private IP Addressing (APIPA) is a feature in operating systems (such as Windows) that enables computers to automatically self-configure an IP address and subnet mask when their DHCP server isn't reachable. A private IP address is an IP address reserved for internal use behind a router or other Network Address Translation (NAT) devices, apart from the public. Private IP addresses provide an entirely separate set of addresses that still allow access to a network without taking up a public IP address space. A public IP address is an IP address that is used to access the Internet and can be routed on the Internet, unlike private addresses. A link-local IP is an IPv6 address that is valid only for communications within the network segment or the broadcast domain that the host is connected to."
    },
    {
      "id": 22,
      "stem": "A technician is troubleshooting a newly installed WAP that is sporadically dropping connections to devices on the network. Which of the following should the technician check FIRST during troubleshooting?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.4",
      "choices": [
        {
          "id": "A",
          "text": "WAP SSID"
        },
        {
          "id": "B",
          "text": "WAP placement"
        },
        {
          "id": "C",
          "text": "Encryption type"
        },
        {
          "id": "D",
          "text": "Bandwidth saturation"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**B. WAP placement** is correct. For optimal network performance, the placement of the Wireless Access Point (WAP) guidelines should be taken into consideration to ensure that the building's construction doesn't cause interference with the wireless signals. To determine if adequate coverage and signal strength is being received in the building, you can conduct a wireless site survey. The service set identifier (SSID) is a group of wireless network devices which share a common natural language label, such as a network name. The SSID would not affect the devices and cause sporadic connection drops. Bandwidth saturation is a phenomenon that occurs when all of a circuit's available bandwidth in a given direction is being utilized by a large upload or download which can result in high latency and performance issues. Bandwidth saturation would not cause the wireless connection to drop, though. Encryption type refers to the type of security used on a wireless network, such as WEP, WPA, WPA2, or WPA3. The security type used on a network would not cause sporadic drops of the network connection, though."
    },
    {
      "id": 23,
      "stem": "You want to make your organization's internal communications more secure. To save money, you want to implement a system that provides better authentication without relying on third-party certificate authorities. Which method would be the most suitable?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "Utilizing PKI with self-signed certificates"
        },
        {
          "id": "B",
          "text": "Purchasing enterprise SSL certificates from a trusted CA"
        },
        {
          "id": "C",
          "text": "Implementing a single-factor authentication system"
        },
        {
          "id": "D",
          "text": "Employing IPsec tunnels for data encryption"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**A. Utilizing PKI with self-signed certificates** is correct. PKI with self-signed certificates offers robust authentication and encryption without the need for external CAs, making it cost-effective for you. Purchasing SSL certificates can be expensive and requires reliance on external authorities. Single-factor authentication lacks the robust security of PKI. IPsec tunnels provide encryption but not authentication, unlike PKI."
    },
    {
      "id": 24,
      "stem": "The Security Operations Center is trying to determine if there are any network anomalies currently being observed. Which of the following will they compare the new information to?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.2",
      "choices": [
        {
          "id": "A",
          "text": "NetFlow"
        },
        {
          "id": "B",
          "text": "Baseline"
        },
        {
          "id": "C",
          "text": "Logs"
        },
        {
          "id": "D",
          "text": "Pcap"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**B. Baseline** is correct. While all of the network artifacts, such as logs, pcap files, and NetFlow data, are useful, the general terms for the historical network performance data is a baseline. A baseline may be created from these other types of data, but the baseline is the MOST correct answer based on the question. A baseline is a process for studying the network at regular intervals to ensure that the network is working as designed."
    },
    {
      "id": 25,
      "stem": "A network administrator wants to enhance the security measures for her company's network infrastructure. She wants to only allow certain permissions on system resources in order to limit what that specific system resource can access. Which of the following tools would be MOST effective in ensuring this for her company.",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.2",
      "choices": [
        {
          "id": "A",
          "text": "IDS/IPS"
        },
        {
          "id": "B",
          "text": "ACL"
        },
        {
          "id": "C",
          "text": "VPN"
        },
        {
          "id": "D",
          "text": "Firewall"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**B. ACL** is correct. ACL (Access Control List): ACLs are lists of rules that control access to network resources by filtering traffic based on IP addresses, ports, and protocols. They offer precise control over access rights, making them ideal for this scenario. While partially correct, Firewalls filter traffic based on predetermined rules, but they do not offer granular control over specific network resources with limitations, making them less effective and therefore incorrect for this particular scenario. VPNs encrypt and secure data transmission over public networks but are primarily used for secure remote access rather than controlling access to internal resources IDS/IPS (Intrusion Detection System/Intrusion Prevention System systems monitor network traffic for suspicious activities but don't directly control access to resources."
    },
    {
      "id": 26,
      "stem": "In the three-tier hierarchical model, which tier is in-between the other two and is responsible for providing connectivity as well as facilitating communication between different access layer devices?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.6",
      "choices": [
        {
          "id": "A",
          "text": "Distribution"
        },
        {
          "id": "B",
          "text": "Access"
        },
        {
          "id": "C",
          "text": "Aggregation"
        },
        {
          "id": "D",
          "text": "Core"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 1,
      "explanation": "**A. Distribution** is correct. The distribution tier in the three-tier hierarchical model is responsible for providing connectivity between the access layer and the core layer. It acts as an intermediary layer, facilitating communication between different access layer devices and forwarding traffic to the appropriate destination. The access tier focuses on connecting end-user devices, while the core tier handles high-speed backbone connectivity. The term \"aggregation\" is not typically used to describe a specific tier in this model. Therefore, the distribution tier is the correct choice in this context."
    },
    {
      "id": 27,
      "stem": "Users in one department are experiencing slow network speeds, especially during video conferences. After ruling out hardware failures and confirming that the network infrastructure is properly configured, you suspect the issue may be related to the traffic flow through the network. Which of the following is the most likely problem?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.4",
      "choices": [
        {
          "id": "A",
          "text": "The firewall settings have been misconfigured, inadvertently blocking traffic from the department's subnet."
        },
        {
          "id": "B",
          "text": "DNS resolution times for the department's network segment have dramatically increased, leading to delays in accessing websites."
        },
        {
          "id": "C",
          "text": "There is significant congestion on the network due to an increase in video conferencing traffic during peak hours."
        },
        {
          "id": "D",
          "text": "The switch ports connecting to the department's access points are configured with incorrect VLAN settings, causing routing issues."
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**C. There is significant congestion on the network due to an increase in video conferencing traffic during peak hours.** is correct. Congestion/contention can significantly impact network performance, particularly during peak usage times. The increase in video conferencing traffic, which is bandwidth-intensive, likely contributes to the observed slow network speeds. Addressing congestion usually involves traffic management strategies such as Quality of Service (QoS) or network upgrades to handle higher traffic volumes. Incorrect VLAN settings can cause routing issues but would not typically result in slow network speeds for all users in the department unless it led to traffic being improperly routed or blocked. Misconfigured firewall settings could block or limit traffic; however, if the issue is specifically related to slow speeds rather than outright blocking of services. Increased DNS resolution times can cause delays in accessing websites, but this would not generally affect all network activities, especially non-web-based applications like video conferencing."
    },
    {
      "id": 28,
      "stem": "You are troubleshooting a network connectivity issue on a workstation. The wireless client is configured to use AES and the 802.11ac wireless access point is configured to use WEP to secure the network. Which of the following issues might be experienced as a result of this configuration?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.4",
      "choices": [
        {
          "id": "A",
          "text": "Wrong SSID"
        },
        {
          "id": "B",
          "text": "Encryption protocol mismatch"
        },
        {
          "id": "C",
          "text": "Incorrect passphrase"
        },
        {
          "id": "D",
          "text": "Insufficient wireless coverage"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**B. Encryption protocol mismatch** is correct. Encryption protocols are used to protect WEP, WPA, and WPA2 wireless networks. WEP wireless networks utilize the RC4 encryption protocol. WPA wireless networks utilize the TKIP encryption protocol. WPA2 wireless networks utilize the AES encryption protocol, but they also can support the TKIP encryption protocol, as well. If the wrong encryption protocol is used, the wireless client and the wireless access point will be unable to communicate. The passphrase in a wireless network serves as the password or network security key. If the incorrect passphrase was entered, you will receive an error such as “Network security key mismatch” and the wireless device will be unable to communicate with the wireless access point. The received signal strength indication (RSSI) is an estimated measure of the power level that a radio frequency client device is receiving from a wireless access point. If the RSSI is -90dB to -100dB, this indicates an extremely weak connection and insufficient wireless coverage in which the area the device is operating. The service set identifier (SSID) is a natural language name used to identify a wireless network. If you are manually configuring a wireless network and the incorrect SSID is entered, the device will be unable to connect to the network."
    },
    {
      "id": 29,
      "stem": "Dion Training utilizes a federation authentication model for all of its internal and external services. If an employee needs to access one of the company's web applications from their smartphone, they use a username and password to log in to the main website. They then are transferred and authenticated to all of the other sites and services automatically. Which of the following type of authentication are they using?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "TouchID"
        },
        {
          "id": "B",
          "text": "SSO"
        },
        {
          "id": "C",
          "text": "FaceID"
        },
        {
          "id": "D",
          "text": "MFA"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**B. SSO** is correct. Single Sign-on (SSO) is an authentication technology that allows users to authenticate once and receive authorizations for multiple services. The advantage of single sign-on is that each user does not have to manage multiple user accounts and passwords. The disadvantage is that compromising the account also compromises multiple services."
    },
    {
      "id": 30,
      "stem": "You want to create a subnet that supports a specific number of hosts and ensures that routing protocols can select the most specific path available. What aspect of the network addressing should you focus on to achieve detailed control over routing and address allocation?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.1",
      "choices": [
        {
          "id": "A",
          "text": "Focus on adjusting the administrative distance to control route selection."
        },
        {
          "id": "B",
          "text": "Modify the metric values to define the preferred paths clearly."
        },
        {
          "id": "C",
          "text": "Concentrate on defining the prefix length for subnets to precisely control network and host portions."
        },
        {
          "id": "D",
          "text": "Configure the VLAN IDs to segregate network traffic more efficiently."
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**C. Concentrate on defining the prefix length for subnets to precisely control network and host portions.** is correct. Prefix length determines the division between the network and host portions of an IP address, directly influencing routing specificity and the efficiency of address allocation. Carefully setting the prefix length can achieve detailed control over routing and how IP addresses are allocated within subnets. Administrative distance is used to prioritize routes from different routing protocols and does not directly impact address allocation or routing specificity within a subnet. Metric values are used within the same routing protocol to determine path preference but do not control address allocation or routing specificity. VLAN IDs are used for segmenting network traffic within the same physical network and do not directly influence IP address allocation or route specificity."
    },
    {
      "id": 31,
      "stem": "You are working as a network engineer for a smartphone company that wants to begin offering contactless payment options with their devices. Which of the following technologies should they embed in their handsets to support contactless payments like Apple Pay, Samsung Pay, or Google Pay?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "Wi-Fi"
        },
        {
          "id": "B",
          "text": "NFC"
        },
        {
          "id": "C",
          "text": "RFID"
        },
        {
          "id": "D",
          "text": "Bluetooth"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**B. NFC** is correct. Near-Field Communication (NFC) is a set of communication protocols for communication between two electronic devices over a distance of 4 cm or less. NFC offers a low-speed connection with a simple setup that can be used to bootstrap more-capable wireless connections. NFC is used with payment systems like Apple Pay, Samsung Pay, and Google Pay since it supports two-way communication, unlike RFID which only supports one-way data transfers. Radio-frequency identification (RFID) uses electromagnetic fields to automatically identify and track tags attached to objects. Bluetooth is a short-range wireless technology standard that is used for exchanging data between fixed and mobile devices over short distances using UHF radio waves in the ISM bands, from 2.402 GHz to 2.48 GHz, and building personal area networks. Bluetooth is often used to create peer-to-peer connections between two devices for a distance of up to 10 meters. Wi-Fi is a family of wireless network protocols, based on the IEEE 802.11 family of standards, which are commonly used for local area networking of devices and Internet access, allowing nearby digital devices to exchange data by radio waves. Wi-Fi can provide high speeds and cover a maximum distance of up to 150 meters."
    },
    {
      "id": 32,
      "stem": "You are troubleshooting an issue with the cabling between the workstation and the switch. You have tested the patch cable from the workstation to the wall jack and it is not faulty. You want to check the port on the switch next. Which of the following would BEST help you identify which switch port is associated with the workstation's wall jack?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "Proper labeling"
        },
        {
          "id": "B",
          "text": "Standard procedures"
        },
        {
          "id": "C",
          "text": "Inventory management"
        },
        {
          "id": "D",
          "text": "Network baseline"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**A. Proper labeling** is correct. You should always use proper labeling of your cables, wall jacks, and patch panels to make it easy to locate which switchport is associated with each portion of the cable distribution plant. Ensuring everything is properly labeled will help when you need to troubleshoot a network connection in your interior cable distribution plant. A standard procedure is a set of step-by-step instructions compiled by an organization to help workers carry out routine operations. A baseline is a process for studying the network at regular intervals to ensure that the network is working as designed. Inventory management refers to the process of ordering, storing, and using a company's inventory."
    },
    {
      "id": 33,
      "stem": "As a network engineer is troubleshooting a server that can't communicate with certain IP addresses. Which command would help her determine if the server has established any connections or is listening on specific ports?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "dig"
        },
        {
          "id": "B",
          "text": "netstat"
        },
        {
          "id": "C",
          "text": "ipconfig"
        },
        {
          "id": "D",
          "text": "arp"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**B. netstat** is correct. netstat is useful for displaying network connections (both incoming and outgoing), routing tables, and a number of network interface statistics, making it ideal for checking established connections and listening ports. Dig is a command-line tool for querying DNS name servers for information about host addresses. ipconfig is primarily used on Windows to display the current TCP/IP network configuration values, not for monitoring active connections. The ARP command manipulates or displays the ARP cache entries, which is not directly useful for troubleshooting established network connections or port listening statuses."
    },
    {
      "id": 34,
      "stem": "Users have reported slow access to network resources and applications. You suspect network congestion might be the issue. Which tool should you use to pinpoint the cause of the network congestion?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "Wi-Fi Analyzer"
        },
        {
          "id": "B",
          "text": "Protocol Analyzer"
        },
        {
          "id": "C",
          "text": "Cable Tester"
        },
        {
          "id": "D",
          "text": "Toner"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**B. Protocol Analyzer** is correct. Protocol Analyzers, also known as packet sniffers, can capture, analyze, and interpret network traffic. This enables you to see what types of traffic are consuming the most bandwidth and at what times the congestion occurs, thus identifying the root cause of the performance degradation during peak hours. A Wi-Fi Analyzer is primarily used to analyze wireless networks and would not provide comprehensive data on overall network congestion.  A Toner is used for tracing and identifying cables and would not help in analyzing traffic for congestion.  A Cable Tester is used to test the integrity of network cables."
    },
    {
      "id": 35,
      "stem": "Users report that the network has been operating slowly. You have made some changes to the network to increase its speed and responsiveness, but users say it doesn't feel like it is faster. Which of the following should you use to prove that the current configuration has improved the network's speed?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.2",
      "choices": [
        {
          "id": "A",
          "text": "Present a logical network diagram showing the configuration changes"
        },
        {
          "id": "B",
          "text": "Show the results of a new performance baseline assessment"
        },
        {
          "id": "C",
          "text": "Provide a copy of the approved change request for your configuration changes"
        },
        {
          "id": "D",
          "text": "Present a physical network diagram that shows the changes you made"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**B. Show the results of a new performance baseline assessment** is correct. The only way to prove to your supervisor that the network is actually faster and more responsive is to conduct a new performance baseline and compare it to the results of the baseline that was created before the changes. By comparing the \"current\" speed against the \"previous\" baseline's speed, you can definitely prove if the network is indeed faster due to your configuration changes. A baseline is a process for studying the network at regular intervals to ensure that the network is working as designed."
    },
    {
      "id": 36,
      "stem": "Charlotte and Sam are setting up a Wi-Fi network in their office with multiple physical devices needing internet access. Which network type would be the MOST suitable for their needs?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "VPN"
        },
        {
          "id": "B",
          "text": "Ad Hoc"
        },
        {
          "id": "C",
          "text": "WAN"
        },
        {
          "id": "D",
          "text": "Infrastructure"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**D. Infrastructure** is correct. Infrastructure networks utilize a central access point (such as a Wi-Fi router) to connect multiple devices to the internet, making them ideal for office environments with multiple users. Ad Hoc networks are not suitable for connecting multiple devices to the internet as they lack a central infrastructure and may not provide sufficient coverage. Virtual Private Networks (VPNs) are used for secure remote access to a private network over the internet and are not specifically designed for local network connectivity like setting up an office Wi-Fi network. Wide Area Networks (WANs) connect networks across different geographical locations and are not typically used for local office Wi-Fi networks."
    },
    {
      "id": 37,
      "stem": "What is the network ID associated with the host located at 172.16.200.130/26?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "172.16.200.128"
        },
        {
          "id": "B",
          "text": "172.16.200.127"
        },
        {
          "id": "C",
          "text": "172.16.200.129"
        },
        {
          "id": "D",
          "text": "172.16.200.0"
        }
      ],
      "answer": "A",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**A. 172.16.200.128** is correct. In classless subnets using variable length subnet mask (VLSM), the network ID is the first IP address associated within an assigned range. In this example, the CIDR notation is /26, so each subnet will contain 64 IP addresses. Since the IP address provided is 172.16.200.130, it will be in the 172.16.200.128/26 network."
    },
    {
      "id": 38,
      "stem": "Dion Training is adding a new screened subnet that will host some virtualized lab servers and wants to assign them a small portion of their public Class C IPv4 address space. Dion Training has been assigned a Class C scope of 187.15.3.0/24. There will be a total of 5 servers that will need IP addresses assigned. What is the correct CIDR notation for the new screened subnet in order to accommodate the 5 lab servers while allocating the minimum number of addresses?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "/30"
        },
        {
          "id": "B",
          "text": "/28"
        },
        {
          "id": "C",
          "text": "/29"
        },
        {
          "id": "D",
          "text": "/27"
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 1,
      "explanation": "**C. /29** is correct. To answer this question, you must be able to perform a basic subnetting calculation. First, you need to determine the number of IP addresses that will be needed. In this scenario, you have 5 clients that will each need an IP address, but you also need one IP address for the network and a second IP for the broadcast. This means you need 7 IP addresses total. IP addresses are assigned in multiples of 2 (1, 2, 4, 8, 16, 32, 64, 128, 256). Since we need 7 IP addresses, we need to round up to a block of 8. To symbolize a CIDR block with 8 IP addresses, we would use /29, which is 2^3 = 8."
    },
    {
      "id": 39,
      "stem": "What type of services can allow you to get more storage and more resources added to the cloud as fast as possible?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.3",
      "choices": [
        {
          "id": "A",
          "text": "Measured services"
        },
        {
          "id": "B",
          "text": "Metered services"
        },
        {
          "id": "C",
          "text": "Resource pooling"
        },
        {
          "id": "D",
          "text": "Rapid elasticity"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**D. Rapid elasticity** is correct. Rapid elasticity allows users to automatically request additional storage or other cloud resources on demand. Provisioning happens seamlessly on the client/user side. Rapid elasticity enables a service to scale up quickly without the need to purchase, install, and configure new physical hardware. Traditional on-premises setups usually add storage through physically installing new drives into a server or data center. Resource pooling refers to situations in which a provider serves multiple customers from a shared pool of computing resources (storage, processing, memory, etc.) which can be resources dynamically assigned and reassigned based on demand. Metered services refer to a billing/consumption model where customers pay only for the resources they actually use, similar to a utility bill.  Measured services are closely related to metered services. In measured services, the cloud provider monitors, controls, and reports resource usage. Like metered services, this concerns tracking/reporting usage, not the speed of scaling resources up or down."
    },
    {
      "id": 40,
      "stem": "What is a primary characteristic of “subinterfaces” in networking?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.1",
      "choices": [
        {
          "id": "A",
          "text": "Interfaces reserved for high-speed data transfer"
        },
        {
          "id": "B",
          "text": "Interfaces used for connecting different network segments"
        },
        {
          "id": "C",
          "text": "Separate physical interfaces on a network device into multiple available connections, making it easier to access network resources"
        },
        {
          "id": "D",
          "text": "Virtual interfaces created on a single physical interface to partition it into multiple logical interfaces"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 2,
      "explanation": "**D. Virtual interfaces created on a single physical interface to partition it into multiple logical interfaces** is correct. Subinterfaces allow a single physical interface to be divided into multiple logical interfaces, enabling VLAN segmentation and routing. Subinterfaces are virtual, not physical, interfaces. Subinterfaces can connect different segments, but are not primarily or exclusively used for that purpose. Subinterfaces are not specifically reserved for high-speed data transfer; they are used for logical segmentation."
    },
    {
      "id": 41,
      "stem": "You are setting up a Wi-Fi network for a small office. You need a straightforward solution that does not require an extensive authentication server setup. Which Wi-Fi security method should you choose and why?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "Enterprise, because it offers a higher level of security through the use of an external authentication server."
        },
        {
          "id": "B",
          "text": "Pre-shared key (PSK), because it is simpler to implement and doesn't need an external authentication server."
        },
        {
          "id": "C",
          "text": "Pre-shared key (PSK), because it provides faster connection speeds due to the lack of encryption."
        },
        {
          "id": "D",
          "text": "Enterprise, because it is easier to manage for small networks due to its minimal configuration requirements."
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**B. Pre-shared key (PSK), because it is simpler to implement and doesn't need an external authentication server.** is correct. Pre-shared key (PSK) is the correct choice. PSK is more suitable for small, simple networks as it doesn't require an external authentication server, making it easier and more cost-effective to implement. PSK involves a single password for network access, which, while not as secure as Enterprise solutions, offers sufficient security for many small office environments. Enterprise security provides a higher level of security through the use of an external authentication server, making it more complex and costly for small networks. The primary advantage of PSK is not faster connection speeds due to lack of encryption; both PSK and Enterprise use encryption, but PSK is chosen for its simplicity in smaller settings. Enterprise security requires more in-depth configuration, including an authentication server, which is not typically described as minimal for small networks."
    },
    {
      "id": 42,
      "stem": "What security feature remembers the Layer 2 address first connected to a particular switch port to prevent someone from unplugging a workstation from the switch port and connecting another laptop to that same switch port?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.3",
      "choices": [
        {
          "id": "A",
          "text": "802.1x"
        },
        {
          "id": "B",
          "text": "ACL"
        },
        {
          "id": "C",
          "text": "NAC"
        },
        {
          "id": "D",
          "text": "Port security"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**D. Port security** is correct. Port security, also known as persistent MAC learning or Sticky MAC, is a switch feature that remembers the Layer 2 (MAC) address of the first device connected to a particular switch port, retaining that learned address even if the switch is restarted or the interface goes down and comes back online. Since the port will only allow connectivity for the original, learned MAC address, this directly prevents someone from unplugging an authorized workstation and connecting their own unauthorized laptop to that same switch port. An ACL (Access Control List) filters traffic based on criteria like IP addresses, ports, or protocols to permit or deny traffic flow. It operates at higher layers. NAC (Network Access Control) checks devices for compliance like updated antivirus or OS patches before granting network access. 802.1x is a port-based authentication framework that requires a user or device to authenticate before gaining network access. While it does provide access control at the port level, it works through active authentication credentials rather than passively remembering and restricting a port."
    },
    {
      "id": 43,
      "stem": "Which of the following is used to capture the logs from different devices across the network to correlate different events across multiple servers and clients?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.2",
      "choices": [
        {
          "id": "A",
          "text": "DHCP server"
        },
        {
          "id": "B",
          "text": "DNS server"
        },
        {
          "id": "C",
          "text": "Proxy server"
        },
        {
          "id": "D",
          "text": "Syslog server"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**D. Syslog server** is correct. A Syslog server is used to capture logs from different devices. It allows for the correlation of logs to simplify log review and an analyst's ability to respond to alerts. For example, Syslog messages can be generated by Cisco routers and switches, servers and workstations, and collected in a central database for viewing and analysis. A proxy server is a server application that acts as an intermediary between a client requesting a resource and the server providing that resource. The Domain Name System (DNS) uses port 53 and is a hierarchical and decentralized naming system for computers, services, or other resources connected to the Internet or a private network. The Dynamic Host Configuration Protocol (DHCP) uses port 67 and is a network management protocol used on Internet Protocol (IP) networks for automatically assigning IP addresses and other communication parameters to devices connected to the network using a client-server architecture."
    },
    {
      "id": 44,
      "stem": "Which of the following levels would a warning condition generate?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.2",
      "choices": [
        {
          "id": "A",
          "text": "4"
        },
        {
          "id": "B",
          "text": "2"
        },
        {
          "id": "C",
          "text": "6"
        },
        {
          "id": "D",
          "text": "0"
        }
      ],
      "answer": "A",
      "difficulty": "easy",
      "chapter": 3,
      "explanation": "**A. 4** is correct. The severity levels range from zero to seven, with zero being the most severe and seven being the least severe. Level 0 is used for an emergency and is considered the most severe condition because the system has become unstable. Level 1 is used for an alert condition and means that there is a condition that should be corrected immediately. Level 2 is used for a critical condition, and it means that there is a failure in the system’s primary application and it requires immediate attention. Level 3 is used for an error condition, and it means that something is happening to the system that is preventing the proper function. Level 4 is used for warning conditions and it may indicate that an error will occur if action is not taken soon. Level 5 is used for notice conditions and it means that the events are unusual, but they are not error conditions. Level 6 is used for information conditions and it is a normal operational message that requires no action. Level 7 is used for debugging conditions and is just information that is useful to developers as they are debugging their networks and applications."
    },
    {
      "id": 45,
      "stem": "You are troubleshooting a network connectivity issue on a student's workstation at Dion Training. The wireless access point for the DionTraining network is set to not broadcast its network identifier. The student enters DIONTRAINING as the network name, then attempts to connect to this \"Open\" wireless access point. The student's classmates have all been able to connect successfully to the network, but this workstation fails to successfully connect. Which of the following issues is indicated by this failure to connect?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.4",
      "choices": [
        {
          "id": "A",
          "text": "Wrong SSID"
        },
        {
          "id": "B",
          "text": "Encryption protocol mismatch"
        },
        {
          "id": "C",
          "text": "Incorrect passphrase"
        },
        {
          "id": "D",
          "text": "Insufficient wireless coverage"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**A. Wrong SSID** is correct. The service set identifier (SSID) is a natural language name used to identify a wireless network. If a network is manually configured and the incorrect SSID is entered, the device will be unable to connect to the network. In this scenario, the network name (SSID) is DionTraining, but the student entered DIONTRAINING instead. SSIDs are case sensitive, so DionTraining and DIONTRAINING would be considered two different networks. This indicates the wrong SSID was entered. Encryption protocols are used to protect WEP, WPA, and WPA2 wireless networks. WEP wireless networks utilize the RC4 encryption protocol. WPA wireless networks utilize the TKIP encryption protocol. WPA2 wireless networks utilize the AES encryption protocol, but they also can support the TKIP encryption protocol, as well. The network in this scenario was an \"Open\" network, which indicates it does not require an encryption protocol. If the wrong encryption protocol is used, the wireless client and the wireless access point will be unable to communicate. The passphrase in a wireless network serves as the password or network security key. If the incorrect passphrase was entered, you will receive an error such as “Network security key mismatch” and the wireless device will be unable to communicate with the wireless access point. The received signal strength indication (RSSI) is an estimated measure of the power level that a radio frequency client device is receiving from a wireless access point. If the RSSI is -90dB to -100dB, this indicates an extremely weak connection and insufficient wireless coverage in which the area the device is operating."
    },
    {
      "id": 46,
      "stem": "You want to ensure all internal DNS queries for their domain are resolved with trusted, verified records. For external DNS queries, however, you want the ability to rely on cached records to reduce load times. Which of the following DNS server configuration should be enhanced to achieve these goals?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "Authoritative DNS Server"
        },
        {
          "id": "B",
          "text": "Caching-Only DNS Server"
        },
        {
          "id": "C",
          "text": "Forwarding DNS Server"
        },
        {
          "id": "D",
          "text": "Non-Authoritative DNS Server"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**A. Authoritative DNS Server** is correct. Enhancing the Authoritative DNS Server configuration is essential to achieve trusted DNS resolutions for the domain. Authoritative DNS servers provide the definitive records for the domains they are responsible for, ensuring that all internal DNS queries are resolved with trusted, verified records. This approach directly addresses the concern of ensuring the integrity of DNS resolutions within their network. Caching-Only DNS Servers rely on cached records from other DNS servers and do not store their own authoritative records, which would not meet the requirement for trusted, verified records for their domain. Non-Authoritative DNS Servers provide resolutions based on cached information from authoritative sources. While they reduce load times for external queries, they do not ensure the integrity of DNS resolutions for the domain. Forwarding DNS Servers forward queries to other DNS servers and do not directly resolve queries with their own authoritative records."
    },
    {
      "id": 47,
      "stem": "A client reports that half of the office is unable to access a shared printer on the network. Which of the following should the network technician use to troubleshoot the issue?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "Baseline information"
        },
        {
          "id": "B",
          "text": "Data backups"
        },
        {
          "id": "C",
          "text": "Vendor documentation"
        },
        {
          "id": "D",
          "text": "Network diagrams"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**D. Network diagrams** is correct. Network diagram is a visual representation of a computer network. Understanding all the connections is a fundamental step in network troubleshooting. A baseline is a process for studying the network at regular intervals to ensure that the network is working as designed. This baseline information can be used for anticipating future problems, as well as planning for future growth. Data backups are a copy of the data on your system that you use for recovery in case your original data is lost or corrupted. Vendor documentation is a group of documents supplied by the manufacturer that document the proper usage and configuration of a network device."
    },
    {
      "id": 48,
      "stem": "Your company has been experiencing brownouts which is causing the router to lose power, turn off, and then turn back on. What should you do to solve this problem?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.4",
      "choices": [
        {
          "id": "A",
          "text": "Install a UPS"
        },
        {
          "id": "B",
          "text": "Install a surge protector"
        },
        {
          "id": "C",
          "text": "Install a new electrical outlet"
        },
        {
          "id": "D",
          "text": "Install an upgraded router"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 2,
      "explanation": "**A. Install a UPS** is correct. The best solution would be to install a UPS. Since you are a network technician and not an electrician, you should not install a new electrical circuit. The primary function of UPS is to provide battery backup when the electrical power fails or drops to an unacceptable voltage level. It ensures that your electrical equipment gets a consistent current so damage and device power cycling does not occur."
    },
    {
      "id": 49,
      "stem": "Amber, a network administrator, is configuring a DNS infrastructure for a new branch of their organization. The branch needs to ensure high availability and redundancy for DNS services. Amber decides to implement a mix of primary and secondary DNS servers. Which of the following scenarios best describes the use of these primary and secondary DNS servers?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "The primary DNS server is used for internal network queries, while the secondary DNS server is used exclusively for external queries."
        },
        {
          "id": "B",
          "text": "The primary DNS server stores the original read-write zone records, the secondary DNS server holds a read-only copy of the records and updates them through zone transfers."
        },
        {
          "id": "C",
          "text": "The primary DNS server acts as a caching-only server, while the secondary DNS server handles all dynamic DNS updates."
        },
        {
          "id": "D",
          "text": "The primary and secondary DNS servers operate independently, each serving a different subset of the DNS namespace for load balancing purposes."
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**B. The primary DNS server stores the original read-write zone records, the secondary DNS server holds a read-only copy of the records and updates them through zone transfers.** is correct. In a DNS infrastructure, the primary DNS server holds the original zone records that are editable. Secondary DNS servers hold a read-only copy of the zone data that they receive from the primary server through zone transfers. This setup ensures redundancy and helps in load balancing DNS requests, maintaining high availability even if one server goes down. Secondary DNS servers are not exclusively used for external queries; they serve as backups for the primary DNS server for all types of queries. Primary and secondary DNS servers do not operate independently serving different subsets of the DNS namespace. They work in a hierarchical manner, where the secondary servers are essentially backup copies of the primary server. Primary DNS servers do not act merely as caching-only servers; they store the original zone records. Secondary servers do not handle dynamic DNS updates but instead receive updates through zone transfers."
    },
    {
      "id": 50,
      "stem": "Max, a network technician, just terminated the ends on a new copper cable used between two legacy switches. When he connects the two switches using the cable, they fail to establish a connection. What is MOST likely the issue?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.2",
      "choices": [
        {
          "id": "A",
          "text": "The cable is a straight-through cable"
        },
        {
          "id": "B",
          "text": "The cable is a crossover cable"
        },
        {
          "id": "C",
          "text": "The cable has exceeded bend radius limitations"
        },
        {
          "id": "D",
          "text": "The cable has RJ-11 connectors instead of RJ-45"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**A. The cable is a straight-through cable** is correct. There are two types of cable, Straight-through and Crossover. In this instance, a crossover cable would need to be used to communicate with legacy switches since they won't support MDIX. A medium dependent interface crossover (MDIX) is a version of the medium dependent interface (MDI) enabling a connection between corresponding devices, such as a switch to another switch. If the switch doesn't MDIX, then you must use a crossover cable to connect them. Bend radius cannot be the correct answer to this question since copper cables are being used and not fiber cables. Bend radius is a concern when using fiber cables as it leads to increase reflections and a decrease in signal strength. An RJ-11 connector only has 6 pins and is smaller than an RJ-45 connector. The technician would visually be able to see the difference as the RJ-11 connector would not fit properly in the switchports."
    },
    {
      "id": 51,
      "stem": "The RAID controller on a server failed and was replaced with a different brand. What will be needed after the server has been rebuilt and joined to the domain?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.3",
      "choices": [
        {
          "id": "A",
          "text": "Static IP address"
        },
        {
          "id": "B",
          "text": "Vendor documentation"
        },
        {
          "id": "C",
          "text": "Recent backups"
        },
        {
          "id": "D",
          "text": "Physical network diagram"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**C. Recent backups** is correct. If the RAID controller fails and is replaced with a RAID controller with a different brand, the RAID will break. We would have to rebuild a new RAID disk and access and restore the RAID's most recent backup. While vendor documentation and physical documentation may be helpful, they should have been consulted before the RAID was rebuilt and added to the domain. A RAID is a type of redundant storage that is directly connected to the server using data cables, therefore you do not need an IP address for the RAID itself. If you are using a storage area network (SAN), then you may need an IP address but this is usually assigned using DHCP reservations and not a static IP address."
    },
    {
      "id": 52,
      "stem": "Dion Training has just moved into a new office building and the previous owners never documented which port on the patch panel was connected to the network jacks located in each office. You have been hired to create a wiring diagram to document where all of the cables are connected. Which of the following tools should you use to perform this task?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "Tone generator"
        },
        {
          "id": "B",
          "text": "Time-domain reflectometer"
        },
        {
          "id": "C",
          "text": "Loopback adapter"
        },
        {
          "id": "D",
          "text": "Cable tester"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**A. Tone generator** is correct. A tone generator is used with a toner probe to accurately identify the location of a cable pair or conductor within a wiring bundle, cross-connection point, or at the remote end. A tone generator is used with copper cables, not fiber optic cables. A cable tester is used to verify the electrical connections in a twisted pair or coaxial cable. A time-domain reflectometer (TDR) is used to determine the characteristics of electrical lines by observing reflected waveforms to characterize and locate faults in copper cables. A loopback adapter is a plug that is used to test the physical port or interface on a network device."
    },
    {
      "id": 53,
      "stem": "A network administrator needs to optimize the IP address allocation for a large corporate network by dividing it into smaller, more efficient subnetworks. The administrator has been given the IP address range 192.168.0.0/24 and needs to create four equal subnets. Which subnet mask should be used to achieve this?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "255.255.255.192"
        },
        {
          "id": "B",
          "text": "255.255.255.240"
        },
        {
          "id": "C",
          "text": "255.255.255.128"
        },
        {
          "id": "D",
          "text": "255.255.255.224"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 1,
      "explanation": "**A. 255.255.255.192** is correct. Using 255.255.255.192 (/26) divides the 192.168.0.0/24 network into four equal subnets, each offering 64 IP addresses (62 usable). The 255.255.255.128 (/25) mask creates only two subnets, while 255.255.255.224 (/27) and 255.255.255.240 (/28) produce more subnets than required, resulting in fewer addresses per subnet."
    },
    {
      "id": 54,
      "stem": "In preparing for a network upgrade, Vera as the network engineer, disables a switch port that will be repurposed for connecting a new firewall. After completing the firewall's installation, she notices the device is not connecting to the network. What option of the following, is the MOST likely reason the firewall is not connecting?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "The firewall is not compatible with the switch's current operating system version."
        },
        {
          "id": "B",
          "text": "The switch port is error disabled due to an excessive number of CRC errors."
        },
        {
          "id": "C",
          "text": "The port connecting the firewall to the switch is still administratively down."
        },
        {
          "id": "D",
          "text": "The firewall's MAC address has not been added to the switch's MAC address table."
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**C. The port connecting the firewall to the switch is still administratively down.** is correct. If a port was manually disabled by the engineer and not re-enabled after the installation, it would remain in an \"administratively down\" state, preventing any device connected to it, including the new firewall, from joining the network. Ports can become error disabled due to excessive CRC errors, but this would not be the case if the port had been manually disabled for maintenance or upgrade purposes and not re-enabled. Compatibility issues between the firewall and the switch's operating system might cause configuration or management issues but would not prevent the physical connection from being established. While the switch's MAC address table is essential for directing traffic, the initial connection and link light activation do not require a pre-existing MAC address entry for the device."
    },
    {
      "id": 55,
      "stem": "What ports do FTP and SFTP utilize?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.4",
      "choices": [
        {
          "id": "A",
          "text": "22, 23"
        },
        {
          "id": "B",
          "text": "20, 21"
        },
        {
          "id": "C",
          "text": "21, 23"
        },
        {
          "id": "D",
          "text": "21, 22"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**D. 21, 22** is correct. FTP (File Transfer Protocol) uses ports 20 and 21. SFTP (Secure File Transfer Protocol) uses port 22. Port 23 is used by Telnet. If this were a question on the real exam, you would see a list of ports on one side and a list of protocols on the other, and you would drag and drop each one to match them up. (It might also have 4-6 different pairs to match up.)"
    },
    {
      "id": 56,
      "stem": "A network administrator is troubleshooting a connection issue on a fiber optic link. The connection appears unstable, and the interface counters show a high number of CRC errors. Which of the following is the most likely cause of the issue?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "Signal interference due to cable proximity"
        },
        {
          "id": "B",
          "text": "Incompatible transceiver types at each end"
        },
        {
          "id": "C",
          "text": "Incorrect cable shielding used for installation"
        },
        {
          "id": "D",
          "text": "Insufficient power allocation for connected devices"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**B. Incompatible transceiver types at each end** is correct. Incompatible transceiver types at each end of the link are the most likely cause of CRC (Cyclic Redundancy Check) errors on a fiber optic connection. If single-mode and multimode transceivers are mixed or the wavelengths do not match, data transmission errors occur, resulting in an unstable connection and CRC errors. Signal interference due to cable proximity is not relevant to fiber optics, as they are immune to electromagnetic interference. Incorrect cable shielding applies to copper cables, not fiber optic ones, and insufficient power allocation relates to PoE devices, not CRC errors. These factors point to a transceiver mismatch as the most probable issue."
    },
    {
      "id": 57,
      "stem": "Which networking use case best utilizes VXLAN technology between dispersed data centers?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.8",
      "choices": [
        {
          "id": "A",
          "text": "Video conferencing networks"
        },
        {
          "id": "B",
          "text": "Data Center Interconnect"
        },
        {
          "id": "C",
          "text": "Enterprise branch office connectivity"
        },
        {
          "id": "D",
          "text": "IoT device communication"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**B. Data Center Interconnect** is correct. Data Center Interconnect (DCI) best utilizes VXLAN technology between dispersed data centers. VXLAN enables the creation of virtual Layer 2 networks over Layer 3 infrastructure, making it ideal for extending Layer 2 connectivity between geographically dispersed data centers. Enterprise branch office connectivity, IoT device communication, and Video conferencing network typically involve different networking requirements that may not fully leverage the capabilities of VXLAN technology for DCI purposes."
    },
    {
      "id": 58,
      "stem": "A multinational corporation that has various branch offices and data centers. Recently, network administrators have been tasked with implementing a protocol that facilitates routing between different autonomous systems while maintaining optimal paths for data transmission. Of the following protocols should they use?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.1",
      "choices": [
        {
          "id": "A",
          "text": "ICMP"
        },
        {
          "id": "B",
          "text": "OSPF"
        },
        {
          "id": "C",
          "text": "DHCP"
        },
        {
          "id": "D",
          "text": "BGP"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**D. BGP** is correct. BGP (Border Gateway Protocol) is specifically designed for inter-domain routing between different autonomous systems, making it ideal for connecting branch offices and data centers in a multinational corporation. ICMP (Internet Control Message Protocol) is primarily used for diagnostic purposes and error messaging, not for routing between autonomous systems. OSPF (Open Shortest Path First) is an interior gateway protocol used within a single autonomous system, not for routing between different autonomous systems. DHCP (Dynamic Host Configuration Protocol) is used for dynamically assigning IP addresses to devices on a network and does not perform routing functions like BGP."
    },
    {
      "id": 59,
      "stem": "A network administrator is configuring a new segment of the corporate network that will exclusively use IPv6. The goal is to allow devices to automatically generate their own addresses using a combination of locally available information and router advertisements, without the need for a DHCP server. Which configuration should the administrator implement?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "Set up manual IPv6 address assignment for each device to ensure precise control over the network addressing."
        },
        {
          "id": "B",
          "text": "Implement DHCPv6 with address reservation to automatically assign fixed IPv6 addresses to devices."
        },
        {
          "id": "C",
          "text": "Configure the DHCPv6 server to assign IPv6 addresses to all devices on the network."
        },
        {
          "id": "D",
          "text": "Enable SLAAC on the IPv6 router serving the new network segment."
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**D. Enable SLAAC on the IPv6 router serving the new network segment.** is correct. Enabling Stateless Address Autoconfiguration (SLAAC) on the IPv6 router allows devices on the network to automatically generate their own IPv6 addresses based on the router's advertisements and their interface identifier. This method supports zero-configuration networking, making it ideal for ease of deployment and management in a dynamic environment. Configuring a DHCPv6 server assigns IPv6 addresses to devices but does not allow for the zero-configuration aspect that SLAAC provides. Manual IPv6 address assignment provides precise control but requires significant administrative effort and does not support the automatic, dynamic nature of SLAAC. Implementing DHCPv6 with address reservation offers automatic assignment but lacks the simplicity and self-configuring capability inherent to SLAAC."
    },
    {
      "id": 60,
      "stem": "You notice that traffic meant for a secure VLAN is somehow being accessed from an unsecured VLAN. What is the most likely cause of the traffic you are seeing?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.2",
      "choices": [
        {
          "id": "A",
          "text": "VLAN hopping attack has been launched against the network."
        },
        {
          "id": "B",
          "text": "The firewall is improperly configured, allowing all traffic through."
        },
        {
          "id": "C",
          "text": "The switches are configured with the default VLAN settings."
        },
        {
          "id": "D",
          "text": "The DHCP server is assigning IP addresses from the secure VLAN to devices on the unsecured VLAN."
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 4,
      "explanation": "**A. VLAN hopping attack has been launched against the network.** is correct. VLAN hopping is a network attack technique where an attacker sends packets to a network in a way that they can hop from the unsecured VLAN to the secure VLAN. This typically occurs due to switch misconfigurations like allowing dynamic trunking protocol (DTP) frames from untrusted ports. DHCP misconfigurations can lead to incorrect IP assignments but are unrelated to the issue at hand. Default VLAN settings can lead to various issues, however they do not directly cause VLAN hopping as described. Improper firewall configurations affect network traffic but do not facilitate VLAN hopping."
    },
    {
      "id": 61,
      "stem": "Which factor is considered by all routers when determining the best path for data packets using the route selection process?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.1",
      "choices": [
        {
          "id": "A",
          "text": "The physical distance between the source and destination."
        },
        {
          "id": "B",
          "text": "The number of hops a packet must take to reach its destination."
        },
        {
          "id": "C",
          "text": "The prefix length of the destination network address."
        },
        {
          "id": "D",
          "text": "The bandwidth of the links along the path to the destination."
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 2,
      "explanation": "**C. The prefix length of the destination network address.** is correct. During the route selection process, routers consider the prefix length of destination network addresses, among other factors. A route with a longer prefix length (indicating a more specific match) is preferred over one with a shorter prefix length. This is because more specific routes are more efficient at directing packets to their correct destination. Physical distance is not a direct factor in route selection; metrics such as latency and bandwidth are more significant. While the number of hops is a consideration in some routing protocols (e.g., RIP), it is not the primary factor considered for all types of route selection. Bandwidth is a critical factor in some dynamic routing protocols (e.g., EIGRP) but not the primary factor in route selection across all scenarios, especially when compared to prefix length."
    },
    {
      "id": 62,
      "stem": "You are investigating a connectivity issue with a remote office connected by a fiber optic cable. You use a light meter which shows that there is excessive dB loss. The switch was recently moved to the other side of the room and a new patch cable was installed, but it had been in one place for many years. Which of the following is most likely the reason for the excessive dB loss?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "Dirty connectors"
        },
        {
          "id": "B",
          "text": "Wavelength mismatch"
        },
        {
          "id": "C",
          "text": "Distance limitations"
        },
        {
          "id": "D",
          "text": "Bend radius limitation"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**A. Dirty connectors** is correct. When fiber optic connectors become dirty, signal loss can cause severe problems and performance issues. Something as simple as oil from a technician's hand can render a fiber connector dirty and cause a loss of signal. The technician will need to use appropriate cleaning cloth to clean the dirty connectors and restore the service. Since the switch was only moved to the other side of the room, it is unlikely that it now exceeds the distance limitations for a fiber cable since those are measured in hundreds of meters. The question does not mention that the cable was bent or moved around a corner, therefore it is unlikely to be a bend radius limitation affecting the signal. Fiber optic cables use different wavelengths depending on the type of fiber optic cable being used. Multimode fibers use 850 or 1300 nanometer wavelengths, whereas single-mode fibers use 1550 nanometer wavelengths. It is unlikely that the wrong patch cable was used as most organizations only implement a single type of fiber infrastructure to minimize the number and type of cables needed to support them."
    },
    {
      "id": 63,
      "stem": "Which parameter must be adjusted to enable a jumbo frame on a network device?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.1",
      "choices": [
        {
          "id": "A",
          "text": "Speed"
        },
        {
          "id": "B",
          "text": "MTU"
        },
        {
          "id": "C",
          "text": "TTL"
        },
        {
          "id": "D",
          "text": "Duplex"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**B. MTU** is correct. A jumbo frame is an Ethernet frame with a payload greater than the standard maximum transmission unit (MTU) of 1,500 bytes. Jumbo frames are used on local area networks that support at least 1 Gbps and can be as large as 9,000 bytes. By adjusting the MTU on a given network device's interface, you can enable or prevent jumbo frames from being used in the network. Time to live (TTL) refers to the amount of time or “hops” that a packet is set to exist inside a network before being discarded by a router. Duplex refers to if network devices can listen and transmit at the same time (full-duplex), or if they can only do one or the other (half-duplex). Speed is the bit rate of the circuit and is often measured in multiples of bits per second (bps)."
    },
    {
      "id": 64,
      "stem": "What ports do HTTPS and RDP utilize?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.4",
      "choices": [
        {
          "id": "A",
          "text": "443, 161"
        },
        {
          "id": "B",
          "text": "443, 445"
        },
        {
          "id": "C",
          "text": "443, 3389"
        },
        {
          "id": "D",
          "text": "443, 25"
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**C. 443, 3389** is correct. HTTPS (HyperText Transfer Protocol Secure) uses port 443. RDP (Remote Desktop Protocol) uses port 3389. Port 445 is used by the Server Message Block (SMB) protocol. Port 161 is used by the Simple Network Management Protocol (SNMP). Port 3389 is used by the Remote Desktop Protocol (RDP). Port 25 is used by the Simple Mail Transfer Protocol (SMTP)."
    },
    {
      "id": 65,
      "stem": "A technician has configured AAA on a network device to authenticate users with a RADIUS server. However, the technician is unable to log in using RADIUS credentials but can log in with a local account. Which of the following is the MOST likely cause of the issue?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "The RADIUS shared secret key is incorrect."
        },
        {
          "id": "B",
          "text": "The local firewall is blocking LDAP traffic."
        },
        {
          "id": "C",
          "text": "Group policy changes have not propagated."
        },
        {
          "id": "D",
          "text": "The username is not added to the RADIUS server."
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**A. The RADIUS shared secret key is incorrect.** is correct. The RADIUS shared secret key is used to establish a secure connection between the network device and the RADIUS server. If the shared secret key is mismatched, authentication requests will fail, and the technician will only be able to log in using local credentials. The username not being added to the RADIUS server could be an issue, but it would generate a different error related to user authentication rather than the connection itself. LDAP traffic blocking does not apply in this case, as the question specifies RADIUS is being used for authentication. Group policy changes not propagating is unrelated to RADIUS authentication and does not affect this scenario."
    },
    {
      "id": 66,
      "stem": "Which of the following is a DNS record type?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "TTL"
        },
        {
          "id": "B",
          "text": "PTR"
        },
        {
          "id": "C",
          "text": "LDAP"
        },
        {
          "id": "D",
          "text": "DHCP"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 3,
      "explanation": "**B. PTR** is correct. There are several types of DNS records, including A, AAAA, CNAME, PTR, SVR, and TXT. PTR records are used for the Reverse DNS (Domain Name System) lookup. Using the IP address, you can get the associated domain/hostname. An A record should exist for every PTR record. Time to live (TTL) or hop limit is a mechanism which limits the lifespan or lifetime of data in a computer or network. The Dynamic Host Configuration Protocol (DHCP) is a network management protocol used on Internet Protocol networks for automatically assigning IP addresses and other communication parameters to devices connected to the network using a client-server architecture. The Lightweight Directory Access Protocol (LDAP) is an open, vendor-neutral, industry standard application protocol for accessing and maintaining distributed directory information services over an Internet Protocol network."
    },
    {
      "id": 67,
      "stem": "In a network environment, users report intermittent connectivity problems and sluggish performance. Upon investigation, it's revealed that multiple switches are interconnected without proper spanning tree protocol (STP) configuration. What is the likely cause of the network issues?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.3",
      "choices": [
        {
          "id": "A",
          "text": "Network loop"
        },
        {
          "id": "B",
          "text": "DHCP server failure"
        },
        {
          "id": "C",
          "text": "ARP spoofing attack"
        },
        {
          "id": "D",
          "text": "Bandwidth saturation"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**A. Network loop** is correct. In this scenario, the absence of proper STP configuration allows loops to form in the network, leading to broadcast storms and degraded performance. Network loop best explains the reported network problems, while the other options are less relevant. ARP spoofing attack might disrupt communication but is unrelated to the topology issue described. DHCP server failure would affect address assignment but wouldn't cause network-wide connectivity issues like loops do. Bandwidth saturation could cause issues, but it doesn't involve loops resulting from improper STP configuration."
    },
    {
      "id": 68,
      "stem": "You have been asked to install a media converter that connects a newly installed RG-6 cable to the existing single-mode cable plant. Which type of media converter should you use?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.5",
      "choices": [
        {
          "id": "A",
          "text": "Coaxial to fiber"
        },
        {
          "id": "B",
          "text": "Ethernet to fiber"
        },
        {
          "id": "C",
          "text": "Multimode to single-mode"
        },
        {
          "id": "D",
          "text": "Coaxial to ethernet"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**A. Coaxial to fiber** is correct. A media converter is a Layer 1 device that changes one type of physical network connection to another. In this case, we are converting coaxial (RG-6) cable to fiber-optic (SMF) cable."
    },
    {
      "id": 69,
      "stem": "You have received multiple calls from users reporting that they cannot access websites from their work computers. Which tool should you use to determine if the issue is on the intranet portion of your corporate network or if it is occurring due to a problem with your ISP?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "nslookup"
        },
        {
          "id": "B",
          "text": "netstat"
        },
        {
          "id": "C",
          "text": "ping"
        },
        {
          "id": "D",
          "text": "tracert"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**D. tracert** is correct. Tracert is a command-line utility used to trace an IP packet's path as it moves from its source to its destination. While using ping will tell you if the remote website is reachable or not, it will not tell you where the connection is broken. Tracert performs a series of ICMP echo requests to determine which device in the connection path is not responding appropriately. This will help to identify if the connectivity issue lies within your intranet or is a problem with the ISP's connection. The nslookup tool is used to troubleshoot DNS issues. The netstat tool is used to display network statistics and active connections. The ping tool is used to test an end-to-end connection, but it will not provide any data on the hops found in the connection."
    },
    {
      "id": 70,
      "stem": "Which media access control technology will listen to a cable to ensure there is no traffic being transmitted before sending its traffic and will implement a back-off timer if a collision does occur?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "",
      "choices": [
        {
          "id": "A",
          "text": "Token"
        },
        {
          "id": "B",
          "text": "Demand priority"
        },
        {
          "id": "C",
          "text": "CSMA/CD"
        },
        {
          "id": "D",
          "text": "CSMA/CA"
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**C. CSMA/CD** is correct. CSMA/CD (Carrier Sense Multiple Access with Collision Detection) works by having a device first listen to the network media to confirm no other device is currently transmitting before sending its own signal. If a carrier signal is detected, the device waits until the media is clear. If no carrier is detected, the device may transmit. If two devices sense a clear line and transmit simultaneously, a collision occurs. Both devices detect the collision, immediately stop transmitting, and send out a jamming signal to alert all other devices on the network. The two devices involved in the collision then wait for a random back-off interval (typically a few milliseconds) before attempting to retransmit, reducing the likelihood of another immediate collision. Demand priority is a media access method used in 100VG-AnyLAN networks, where a central hub controls access by polling connected devices and granting transmission permission based on priority levels. Token-based access methods (such as in Token Ring networks) use a special data packet called a \"token\" that circulates around the network; a device may only transmit when it possesses the token. This method avoids collisions entirely by design, rather than detecting and recovering from them like CSMA/CD. CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance) also listens to the media before transmitting, but instead of detecting and recovering from collisions after they occur, it works to avoid collisions in the first place (commonly used in wireless networks, where collision detection is impractical). This is a key distinction from CSMA/CD, which is designed to detect a collision and use a back-off timer only after one has already happened."
    },
    {
      "id": 71,
      "stem": "A company wants to install a new wireless network. The network must be compatible with the 802.11ac protocol to obtain the maximum amount of throughput available. Which of the following frequencies will this wireless network utilize?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "5.0 GHz"
        },
        {
          "id": "B",
          "text": "3.7 GHz"
        },
        {
          "id": "C",
          "text": "6.0 GHz"
        },
        {
          "id": "D",
          "text": "2.4 GHz"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**A. 5.0 GHz** is correct. Wireless networks utilize three different frequency bands: 2.4 GHz, 5 GHz, and 6 GHz. The 2.4 GHz frequency band is used by 802.11b, 802.11g, and 802.11n. The 5 GHz frequency band is used by 802.11a, 802.11n, 802.11ac, and 802.11ax. The 6 GHz frequency band is used by Wi-Fi 6E under the 802.11ax standard."
    },
    {
      "id": 72,
      "stem": "A company is deploying software that will broadcast statistics from each host to a monitoring server for each of the company's five departments. Management is concerned about added network traffic. How should the technician change the network to minimize network traffic?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.2",
      "choices": [
        {
          "id": "A",
          "text": "Add a router and create a separate segment for all the monitored hosts"
        },
        {
          "id": "B",
          "text": "Increase the collision domains to compensate for the added broadcast messages"
        },
        {
          "id": "C",
          "text": "Increase the number of switches on the network to reduce broadcast messages"
        },
        {
          "id": "D",
          "text": "Place each department in a separate VLAN to increase broadcast domains"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**D. Place each department in a separate VLAN to increase broadcast domains** is correct. Placing each of the departments on separate VLANs will help minimize the added network traffic caused by the broadcast messages. A virtual LAN is any broadcast domain that is partitioned and isolated in a computer network at the data link layer. Each VLAN becomes its own broadcast domain and this would minimize the total number of broadcast messages sent to every client on the network. For traffic to enter or leave a VLAN, it must go through a router or a layer 3 switch. A collision domain will not prevent a broadcast message from being sent. Increasing the number of switches will not reduce or increase the number of broadcast messages. To minimize the number of broadcast messages, you need to increase the number of broadcast domains."
    },
    {
      "id": 73,
      "stem": "Sahra connects a pair of switches using redundant links. When she checks the link status of the two ports, one of them is not active. She changes the inactive link to another switchport, but the second link still remains inactive. What MOST likely is causing the second link to become disabled?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.2",
      "choices": [
        {
          "id": "A",
          "text": "Spanning tree"
        },
        {
          "id": "B",
          "text": "SSID mismatch"
        },
        {
          "id": "C",
          "text": "Port mirroring"
        },
        {
          "id": "D",
          "text": "IGRP routing"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**A. Spanning tree** is correct. The Spanning Tree Protocol (STP) is a network protocol that builds a loop-free logical topology for Ethernet networks. The basic function of STP is to prevent bridge loops and the broadcast radiation that results from them. If STP detects a switching loop being created by the redundant connection, it will disable the switchport automatically. The Interior Gateway Routing Protocol (IGRP) is a distance-vector interior gateway protocol developed by Cisco to exchange routing data within an autonomous system. IGRP is used with layer 3 devices (routers) and not layer 2 devices (switches). A service set identifier (SSID) is a group of wireless network devices that share the same natural language label that users see as a network name. An SSID is not used with wired networks. Port mirroring is used on a network switch to send a copy of network packets seen on one switch port to a network monitoring connection on another switch port. Port mirroring is used for security applications, not redundancy."
    },
    {
      "id": 74,
      "stem": "After conducting the test on the CAT 5e cable, you see the following test results:",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "Cable certifier"
        },
        {
          "id": "B",
          "text": "What tool did you use to test the cable and get these results?"
        },
        {
          "id": "C",
          "text": "Multimeter"
        },
        {
          "id": "D",
          "text": "Crimper"
        }
      ],
      "answer": "A",
      "difficulty": "easy",
      "chapter": 5,
      "explanation": "**A. Cable certifier** is correct. A cable certifier is used to test the continuity of a cable and verify that a cable meets its specifications such as the bandwidth, frequency, and length. Cable certifiers can provide a “pass” or “fail” status following the industry standards and can also show detailed information such as “open,” “short,” or the length of the cable. A cable crimper is used to join the internal wires of a twisted pair cable with metallic pins houses inside a plastic connector, such as an RJ-45 connector. A multimeter is a measuring instrument that can measure the voltage, resistance, and amperage of a cable or conduit. A punchdown tool is used to insert wires into insulation displacement connectors on patch panels, keystone modules, or punchdown blocks. A protocol analyzer is used to capture, monitor, and analyze data transmitted over a communication channel. An Optical Time Domain Reflectometer (OTDR) is used by organizations to certify the performance of new fiber optics links and detect problems with existing fiber links."
    },
    {
      "id": 75,
      "stem": "Dion Training is concerned about an attacker gaining access to their network and gaining access to their confidential financial data. What could be implemented to attempt to redirect an attacker to a different server that doesn't contain any real financial data?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "Honeypot"
        },
        {
          "id": "B",
          "text": "Content filter"
        },
        {
          "id": "C",
          "text": "Botnet"
        },
        {
          "id": "D",
          "text": "Screened Subnet"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**A. Honeypot** is correct. A honeypot is a computer security mechanism set to detect, deflect, or in some manner counteract attempts at unauthorized use of information systems. Generally, a honeypot consists of data that appears to be a legitimate part of the site but is actually isolated and monitored and seems to contain information or a resource of value to attackers, who are then tricked into spending their time attacking the honeypot instead of your real servers. A DMZ or demilitarized zone is a physical or logical subnetwork that contains and exposes an organization's external-facing services to an untrusted, usually larger, network such as the Internet. A content filter is a device that screens and/or excludes access to web pages or emails that have been deemed objectionable. A botnet is a collection of internet-connected devices infected by malware that allow hackers to control them."
    },
    {
      "id": 76,
      "stem": "Users report they are experiencing intermittent network connectivity issues on their Ubuntu workstation. Which command will quickly check the workstation's IP address configuration and verify whether it is obtaining the correct IP settings from the DHCP server?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "nslookup"
        },
        {
          "id": "B",
          "text": "netstat"
        },
        {
          "id": "C",
          "text": "ipconfig"
        },
        {
          "id": "D",
          "text": "ifconfig"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**D. ifconfig** is correct. ifconfig (Interface Configuration) is used on Unix-like operating systems, including Linux distributions like Ubuntu, to configure, manage, and query TCP/IP network interface parameters from a command-line interface (CLI). It can display the network configuration, including IP addresses, subnet masks, and default gateway. nslookup (Name Server Lookup) is used to query internet domain name servers to find DNS details, including the IP address of a domain name or the domain name of an IP address. It's not suitable for checking the workstation's IP configuration or verifying DHCP settings. ipconfig is primarily used on Windows operating systems to display all current TCP/IP network configuration values and refresh Dynamic Host Configuration Protocol (DHCP) and Domain Name System (DNS) settings. Some distros have developed aliases to make it work in some cases, however it should not be an expectation as ipconfig is not available by default on Linux-based systems like Ubuntu. netstat (Network Statistics) shows network statistics, routing tables, interface statistics, masquerade connections, multicast memberships, and more, but is not primarily used for checking IP configuration details."
    },
    {
      "id": 77,
      "stem": "A technician has punched down only the middle two pins (pins 4 and 5) on an Ethernet patch panel. Which of the following has the technician cabled this port to be used with?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.5",
      "choices": [
        {
          "id": "A",
          "text": "POTS"
        },
        {
          "id": "B",
          "text": "10BaseT"
        },
        {
          "id": "C",
          "text": "568B"
        },
        {
          "id": "D",
          "text": "568A"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**A. POTS** is correct. POTS is short for plain old telephone service. The technician made a cable for use with a telephone since it only requires two pins (send and receive). 10BaseT requires at least 2 pairs (4 pins) for a connection. TIA/EIA-568A and TIA-EIA-568B are the technical standards for commercial building cabling for telecommunications products and services. They use 4 pairs (8 pins) for each connection."
    },
    {
      "id": 78,
      "stem": "A company needs to implement stronger authentication by adding an authentication factor to its wireless system. The wireless system currently supports WPA-Enterprise, and the backend authentication system supports EAP and TTLS. Which of the following should be implemented?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.3",
      "choices": [
        {
          "id": "A",
          "text": "WPA2 with a complex shared key"
        },
        {
          "id": "B",
          "text": "MAC address filtering with IP filtering"
        },
        {
          "id": "C",
          "text": "802.1x using EAP with MSCHAPv2"
        },
        {
          "id": "D",
          "text": "PKI with user authentication"
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**C. 802.1x using EAP with MSCHAPv2** is correct. 802.1X is the network access control framework that works alongside EAP (Extensible Authentication Protocol). Using EAP-MSCHAPv2 provides a widely supported, password-based authentication method that integrates well with existing backend systems which support EAP and TTLS. This combination strengthens authentication by validating individual user credentials rather than a single shared secret, directly satisfying the requirement to add a stronger authentication factor to the wireless system. MAC and IP filtering rely on identifying devices based on addresses that can be easily spoofed by an attacker. They don’t verify actual user identity through credentials. While PKI (Public Key Infrastructure) with user authentication can be a strong security method, it isn't specifically compatible with EAP and TTLS support on the backend. Since the infrastructure already aligns with EAP-based authentication, implementing 802.1X with EAP-MSCHAPv2 is the more direct, appropriate solution than introducing an entirely separate PKI-based system. Using a shared key, even a complex one, still means all users share the same authentication secret, rather than being individually authenticated."
    },
    {
      "id": 79,
      "stem": "When a DNS resolver cannot find the answer in its cache, it queries another server that can perform the necessary steps to retrieve the definitive answer. What is this process called?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "Secondary lookup"
        },
        {
          "id": "B",
          "text": "Recursive lookup"
        },
        {
          "id": "C",
          "text": "Authoritative lookup"
        },
        {
          "id": "D",
          "text": "Primary lookup"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**B. Recursive lookup** is correct. Recursive lookup refers to the process where a DNS resolver (recursive DNS server) queries other servers on behalf of the client, performing the necessary steps to retrieve the definitive answer from an authoritative source. Secondary lookup is not a standard term in DNS terminology; secondary servers receive their data from primary servers. Primary lookup is not a standard term; primary servers are the original source of data for a domain. Authoritative lookup is not a standard term for describing DNS query processes."
    },
    {
      "id": 80,
      "stem": "Which of the following communication types are used in IPv6 to send a packet to the nearest interface that shares a common address in a routing table?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.4",
      "choices": [
        {
          "id": "A",
          "text": "Multicast"
        },
        {
          "id": "B",
          "text": "Anycast"
        },
        {
          "id": "C",
          "text": "Broadcast"
        },
        {
          "id": "D",
          "text": "Unicast"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**B. Anycast** is correct. An IPv6 anycast address is an address that can be assigned to more than one interface (typically different devices). In other words, multiple devices can have the same anycast address. A packet sent to an anycast address is routed to the “nearest” interface having that address, according to the router’s routing table. Anycast communications are sent to the nearest receiver in a group of receivers with the same IP. Anycast only works with IPv6. Multicasting is a technique used for one-to-many communication over an IP network. Multicast can be used with both IPv4 and IPv6. Broadcast communication has one sender, but it sends the traffic to every device on the network. Broadcast only works with IPv4. Unicast communication only has one sender and one receiver. Unicast works with IPv4 or IPv6."
    },
    {
      "id": 81,
      "stem": "Which of the following type of sites would contain little to no hardware and could take days or weeks to become ready for use during a disaster?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.3",
      "choices": [
        {
          "id": "A",
          "text": "Cold site"
        },
        {
          "id": "B",
          "text": "Warm site"
        },
        {
          "id": "C",
          "text": "Hot site"
        },
        {
          "id": "D",
          "text": "Cloud site"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**A. Cold site** is correct. A cold site is a backup facility with little or no hardware equipment installed. A cold site is essentially an office space with basic utilities such as power, cooling system, air conditioning, and communication equipment, etc. A warm site is a type of facility an organization uses to recover its technology infrastructure when its primary data center goes down. A warm site features an equipped data center but no customer data. A hot site is a real-time replication of an existing network environment. All data generated and stored at the primary site is immediately replicated and backed up at the disaster recovery site. A cloud site is a virtual recovery site that allows you to create a recovery version of your organization’s enterprise network in the cloud. Cloud sites are useful when your disaster recovery plan includes migrating to a telework or remote operations environment."
    },
    {
      "id": 82,
      "stem": "Which of the following terms represents the maximum amount of data, as measured in time, that an organization is willing to lose during an outage?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.3",
      "choices": [
        {
          "id": "A",
          "text": "RTO"
        },
        {
          "id": "B",
          "text": "MTBF"
        },
        {
          "id": "C",
          "text": "MTTR"
        },
        {
          "id": "D",
          "text": "RPO"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**D. RPO** is correct. The recovery point objective (RPO) is the interval of time that might pass during a disruption before the quantity of data lost during that period exceeds the Business Continuity Plan’s maximum allowable threshold or tolerance. The recovery time objective (RTO) is the duration of time and a service level within which a business process must be restored after a disaster in order to avoid unacceptable consequences associated with a break in continuity. The mean time to repair (MTTR) measures the average time it takes to repair a network device when it breaks. The mean time between failures (MTBF) measures the average time between when failures occur on a device."
    },
    {
      "id": 83,
      "stem": "Which of the following is a method that is used to automatically configure IPv6 host addresses?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.8",
      "choices": [
        {
          "id": "A",
          "text": "EIA-568B"
        },
        {
          "id": "B",
          "text": "EUI-64"
        },
        {
          "id": "C",
          "text": "EBCDIC"
        },
        {
          "id": "D",
          "text": "APIPA"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**B. EUI-64** is correct. EUI-64 (Extended Unique Identifier) is a method we can use to automatically configure IPv6 host addresses. An IPv6 device will use the MAC address of its interface to generate a unique 64-bit interface ID. EBCDIC, in full extended binary-coded decimal interchange code, data-encoding system, developed by IBM and used mostly on its computers, that uses a unique eight-bit binary code for each number and alphabetic character as well as punctuation marks and accented letters and nonalphabetic characters. EBCDIC is not used to automatically configure host addresses. Automatic Private IP Addressing (APIPA) is a feature in operating systems (such as Windows) that enables computers to automatically self-configure an IP address and subnet mask when their DHCP server isn't reachable. APIPA is only used in IPv4. EIA-568 is a technical standard for commercial building cabling for telecommunications products and services. It determines the color code wiring scheme used in twisted pair copper cable installations. ."
    },
    {
      "id": 84,
      "stem": "Which of the following commands sends ICMP echo requests to the target server to check if it is reachable and to measure round-trip time?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "nslookup"
        },
        {
          "id": "B",
          "text": "traceroute/tracert"
        },
        {
          "id": "C",
          "text": "tcpdump"
        },
        {
          "id": "D",
          "text": "ping"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**D. ping** is correct. The ping command is the appropriate tool for sending ICMP echo requests to check the reachability of a remote server and to measure the round-trip time. traceroute/Tracert is used to determine the path packets take to reach a destination, not specifically for checking server reach-ability or round-trip time with ICMP echo requests. nslookup is used for querying the Domain Name System (DNS) to obtain domain name or IP address mapping, not for measuring connectivity or round-trip time to a server. tcpdump is a packet analyzer that captures and displays TCP/IP and other packets being transmitted or received over a network to which the computer is attached."
    },
    {
      "id": 85,
      "stem": "Which of the following network devices would be used to receive a signal on one port and then re-transmit the same signal out another port to extend the distance covered by a network?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.2",
      "choices": [
        {
          "id": "A",
          "text": "Media converter"
        },
        {
          "id": "B",
          "text": "IDS"
        },
        {
          "id": "C",
          "text": "Repeater"
        },
        {
          "id": "D",
          "text": "Access point"
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 1,
      "explanation": "**C. Repeater** is correct. A repeater is a networking device that receives a signal and then rebroadcasts it to extend the distance covered by a network. A repeater can operate either as a wired or wireless repeater. A wireless access point is a networking device that allows other Wi-Fi devices to connect to a wired network. A wireless access point operates at the physical layer (Layer 1) of the OSI model to extend the wired network into the wireless domain. A media converter is a networking device that transparently converts Ethernet or other communication protocols from one cable type to another type, such as from copper to fiber or twisted pair to coaxial. A media converter operates at the physical layer (Layer 1) of the OSI model. An Intrusion Detection System (IDS) is a network security/threat prevention technology that examines network traffic flows to detect and alert upon identified threats."
    },
    {
      "id": 86,
      "stem": "Which network connection method allows software applications to interact with network devices for configuration and management purposes?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.5",
      "choices": [
        {
          "id": "A",
          "text": "Console"
        },
        {
          "id": "B",
          "text": "GUI"
        },
        {
          "id": "C",
          "text": "API"
        },
        {
          "id": "D",
          "text": "SSH"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**C. API** is correct. An API (Application Programming Interface) allows software applications to interact with network devices for configuration and management purposes. Through APIs, applications can send requests to devices, retrieve information, and perform various operations programmatically. GUI, or Graphical User Interface, provides visual interaction with a system through icons and windows but does not involve programmatic access for configuration and management. SSH, or Secure Shell, is a network protocol used for secure remote access to systems, typically providing command-line access rather than programmatic interaction. Console refers to direct access to a system's command-line interface, which is also not programmatic in nature."
    },
    {
      "id": 87,
      "stem": "Which of the following network performance metrics is used to represent variable delay experienced by a client when receiving packets from a sender?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.4",
      "choices": [
        {
          "id": "A",
          "text": "Jitter"
        },
        {
          "id": "B",
          "text": "Latency"
        },
        {
          "id": "C",
          "text": "Bandwidth"
        },
        {
          "id": "D",
          "text": "Throughput"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**A. Jitter** is correct. Jitter is a network condition that occurs when a time delay in the sending of data packets over a network connection occurs. Jitter is a big problem for any real-time applications you may be supporting on your networks, like video conferences, voice-over IP, and virtual desktop infrastructure clients. Latency is the measure of time that it takes for data to reach its destination across a network. Usually, we measure network latency as the round-trip time from a workstation to the distant end and back. Throughput is an actual measure of how much data is successfully transferred from the source to a destination. Bandwidth is the maximum rate of data transfer across a given network. Now, bandwidth is more of a theoretical concept that measures how much data could be transferred from a source to a destination under ideal conditions. Therefore, we often measure throughput, instead of bandwidth, to monitor our network performance."
    },
    {
      "id": 88,
      "stem": "Which of the following communication types is used to send a direct request from one host to a server?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.4",
      "choices": [
        {
          "id": "A",
          "text": "Anycast"
        },
        {
          "id": "B",
          "text": "Unicast"
        },
        {
          "id": "C",
          "text": "Multicast"
        },
        {
          "id": "D",
          "text": "Broadcast"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**B. Unicast** is correct. Unicast communication only has one sender and one receiver. Unicast works with IPv4 or IPv6. Broadcast communication has one sender, but it sends the traffic to every device on the network. Broadcast only works with IPv4. Anycast communications are sent to the nearest receiver in a group of receivers with the same IP. Anycast only works with IPv6. Multicasting is a technique used for one-to-many communication over an IP network. Multicast can be used with both IPv4 and IPv6."
    },
    {
      "id": 89,
      "stem": "You are configuring a new switch for a company's expanded office space. The switch needs to handle data efficiently to support both high-speed internet access and VoIP services. The office has a mix of devices, some of which only support Fast Ethernet, while others are capable of Gigabit Ethernet speeds. Which of the following configurations should you apply to the port connecting to a device that only supports Fast Ethernet to ensure optimal performance?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.2",
      "choices": [
        {
          "id": "A",
          "text": "Set the port to full-duplex mode with a speed of 100 Mbps."
        },
        {
          "id": "B",
          "text": "Set the port to auto-negotiate duplex and speed settings."
        },
        {
          "id": "C",
          "text": "Set the port to full-duplex mode with a speed of 10 Mbps."
        },
        {
          "id": "D",
          "text": "Set the port to half-duplex mode with a speed of 1000 Mbps."
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**A. Set the port to full-duplex mode with a speed of 100 Mbps.** is correct. Full-duplex mode allows for simultaneous transmission and reception of data, which is ideal for optimizing performance. A speed of 100 Mbps is appropriate for Fast Ethernet devices, ensuring compatibility and optimal performance. Half-duplex mode at 1000 Mbps is incompatible with Fast Ethernet devices, which can cause performance issues. Auto-negotiation can lead to suboptimal duplex and speed settings if the device has limitations or the negotiation process fails. A speed of 10 Mbps is lower than what Fast Ethernet devices are capable of, likely leading to underutilization of the network's potential bandwidth."
    },
    {
      "id": 90,
      "stem": "Cheryl has configured switch port interfaces. Later, she thinks she may have forgotten to specify the speed on a switch port connected to an end device. If she has forgotten to specify the speed, what is most likely to occur?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.2",
      "choices": [
        {
          "id": "A",
          "text": "The connected device determines the speed of the link, and the switch port passively adapts to it."
        },
        {
          "id": "B",
          "text": "The switch port will default to the lowest possible speed to ensure compatibility with the connected device."
        },
        {
          "id": "C",
          "text": "The switch port and the connected device will negotiate to use the highest common speed."
        },
        {
          "id": "D",
          "text": "The switch port will disable itself until a speed is manually configured."
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**C. The switch port and the connected device will negotiate to use the highest common speed.** is correct. When the speed is not specified on a switch port, the default behavior is for the switch port and the connected device to automatically negotiate and use the highest common speed supported by both. This negotiation is a process that ensures optimal performance while maintaining compatibility between devices. Switch ports do not typically disable themselves when a speed isn't manually configured; they use auto-negotiation to determine the best speed and duplex settings. The negotiation process is mutual; the switch port does not passively adapt to the connected device's speed without attempting to negotiate. The default behavior is not to default to the lowest possible speed but to negotiate the highest common speed between the switch and the connected device."
    }
  ],
  "review_ids": [
    2,
    5,
    6,
    7,
    8,
    17,
    18,
    19,
    23,
    24,
    27,
    29,
    33,
    36,
    40,
    44,
    45,
    49,
    50,
    53,
    55,
    56,
    57,
    58,
    65,
    68,
    70,
    73,
    77,
    84,
    87,
    90
  ]
}
