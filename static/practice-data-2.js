window.PRACTICE_TEST_2 = {
  "format": 1,
  "title": "Network+ Practice Test 2",
  "source": "Test 2 Results.docx",
  "count": 90,
  "questions": [
    {
      "id": 1,
      "stem": "Which frequency band would be most suitable for the telecommunications company to use for new high speed wireless network in urban areas?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "6GHz"
        },
        {
          "id": "B",
          "text": "5GHz"
        },
        {
          "id": "C",
          "text": "60GHz"
        },
        {
          "id": "D",
          "text": "2.4GHz"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 2,
      "explanation": "**A. 6GHz** is correct. The 6Ghz band provides additional spectrum capacity with less interference, making it ideal for high-speed wireless networks in urban areas. 2.4 GHz is commonly used but prone to congestion and interference in urban environments due to widespread usage by various devices like microwaves and Bluetooth devices. 5 GHz offers faster speeds and less congestion compared to 2.4GHz, but it may still face interference in densely populated urban areas. While capable of extremely high data rates, 60 GHz is more suitable for short-range applications like indoor Wi-Fi due to limited penetration capabilities and susceptibility to atmospheric absorption."
    },
    {
      "id": 2,
      "stem": "Which of the following types of remote access technologies should NOT be used in a network due to its lack of security?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "SSH"
        },
        {
          "id": "B",
          "text": "RDP"
        },
        {
          "id": "C",
          "text": "VPN"
        },
        {
          "id": "D",
          "text": "Telnet"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 4,
      "explanation": "**D. Telnet** is correct. Telnet should not be used in a network due to its weak security posture. It transmits all data in plaintext, including usernames, passwords, commands, and data files, without encryption making it highly vulnerable to interception by anyone with access to a network sniffer. RDP (Remote Desktop Protocol) is designed to provide encrypted data transfer between a client and a remote system, offering a secure graphical remote access experience. While RDP has had specific vulnerabilities it is not inherently insecure by design the way Telnet is. A VPN creates an encrypted tunnel between a client and a remote network, protecting data in transit from interception. VPNs are specifically designed with security as a core feature, making them a standard and recommended tool for secure remote access. SSH (Secure Shell) was specifically developed as a secure replacement for Telnet, encrypting all data transmitted between the client and server, including credentials and commands. It directly addresses the security weaknesses that make Telnet unsuitable for use."
    },
    {
      "id": 3,
      "stem": "Which of the following best describes the purpose of using static routing in a network environment?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.1",
      "choices": [
        {
          "id": "A",
          "text": "To manually configure network routes that don't change unless manually updated by the network administrator."
        },
        {
          "id": "B",
          "text": "To enhance network security by automatically rejecting routes from unknown sources."
        },
        {
          "id": "C",
          "text": "To reduce the overhead on network devices by allowing them to automatically discover the best path to a destination."
        },
        {
          "id": "D",
          "text": "To dynamically update routing tables based on network traffic and topology changes."
        }
      ],
      "answer": "A",
      "difficulty": "easy",
      "chapter": 2,
      "explanation": "**A. To manually configure network routes that don't change unless manually updated by the network administrator.** is correct. Static routing involves manually configuring network routes. These routes remain unchanged unless an administrator updates them, providing a simple and reliable method for directing traffic through a network, especially in small or highly predictable environments. Dynamic routing, rather than static routing, reduces overhead by automatically discovering the best path to a destination. Dynamic routing protocols, not static routing, update routing tables based on network traffic and topology changes. Static routing does not enhance network security by rejecting routes from unknown sources."
    },
    {
      "id": 4,
      "stem": "You are using a VoIP conferencing solution to conduct meetings. Some people on the call say it sounds like you are speeding up and slowing down randomly. People in the room with you say you are speaking at the same rate. Which of the following best describes what is happening to the VoIP call?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.4",
      "choices": [
        {
          "id": "A",
          "text": "Throughput"
        },
        {
          "id": "B",
          "text": "Jitter"
        },
        {
          "id": "C",
          "text": "Bandwidth"
        },
        {
          "id": "D",
          "text": "Latency"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**B. Jitter** is correct. Jitter is a network condition that occurs when a time delay in the sending of data packets over a network connection occurs. Jitter is a big problem for any real-time applications you may be supporting on your networks, like video conferences, voice-over IP, and virtual desktop infrastructure clients. Basically, a jitter is simply a variation in the delay of the packets, and this can cause some strange side effects, especially for voice and video calls. If you have ever been in a video conference where someone was speaking and then their voice started speeding up for 5 or 10 seconds, then returned to normal speed, you have been on the receiving end of their network’s jitter. Latency is the measure of time that it takes for data to reach its destination across a network. Usually, we measure network latency as the round-trip time from a workstation to the distant end and back. Throughput is an actual measure of how much data is successfully transferred from the source to a destination. Bandwidth is the maximum rate of data transfer across a given network. Now, bandwidth is more of a theoretical concept that measures how much data could be transferred from a source to a destination under ideal conditions. Therefore, we often measure throughput, instead of bandwidth, to monitor our network performance."
    },
    {
      "id": 5,
      "stem": "Which of the following DNS records maps a domain name to the proper IPv4 address for the server?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "AAAA"
        },
        {
          "id": "B",
          "text": "MX"
        },
        {
          "id": "C",
          "text": "A"
        },
        {
          "id": "D",
          "text": "SOA"
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 3,
      "explanation": "**C. A** is correct. An A record associates your domain name with an IPv4 address. An AAAA record associates your domain name with an IPv6 address. An MX record is used for outgoing (SMTP) and incoming (POP3/IMAP) traffic. A Start of Authority (SOA) resource record indicates which Domain Name Server (DNS) is the best source of information for the specified domain."
    },
    {
      "id": 6,
      "stem": "Which of the following authentication mechanisms uses RFID to grant access to a locked room?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.3",
      "choices": [
        {
          "id": "A",
          "text": "Biometric reader"
        },
        {
          "id": "B",
          "text": "Proximity badge"
        },
        {
          "id": "C",
          "text": "CCTV"
        },
        {
          "id": "D",
          "text": "Access control vestibule"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 4,
      "explanation": "**B. Proximity badge** is correct. A proximity badge embeds an RFID chip into the card or badge. When an authorized user swipes their card or badge over the reader, it sends an RF signal that uniquely identifies the card's holder or badge. While some of the other options presented could be used for authentication (such as biometrics), these options do not use an RFID as stated in the requirements."
    },
    {
      "id": 7,
      "stem": "Which of the following technologies will allow warehouse workers to scan packages as the packages enter the warehouse using a sensor that can reach a distance of up to 30cm (1ft)?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "RFID"
        },
        {
          "id": "B",
          "text": "Wi-Fi"
        },
        {
          "id": "C",
          "text": "NFC"
        },
        {
          "id": "D",
          "text": "Bluetooth"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 2,
      "explanation": "**A. RFID** is correct. Radio-frequency identification (RFID) uses electromagnetic fields to automatically identify and track tags attached to objects. The warehouse could utilize RFID to allow for the accurate scanning of items using radio frequency tracking tags and sending data of up to 2 KB to a sensor at rapid speeds. Bluetooth is a short-range wireless technology standard that is used for exchanging data between fixed and mobile devices over short distances using UHF radio waves in the ISM bands, from 2.402 GHz to 2.48 GHz and building personal area networks. Bluetooth would not allow the worker to have full coverage throughout the warehouse due to the short distance requirement between a transmitter and receiver. Near-Field Communication (NFC) is a set of communication protocols for communication between two electronic devices over a distance of 4 cm or less. NFC offers a low-speed connection with a simple setup that can be used to bootstrap more capable wireless connections. Wi-Fi is a family of wireless network protocols, based on the IEEE 802.11 family of standards, which are commonly used for local area networking of devices and Internet access, allowing nearby digital devices to exchange data by radio waves. Wi-Fi can provide high speeds and cover a maximum distance of up to 150 meters."
    },
    {
      "id": 8,
      "stem": "You have been asked to connect three 802.11a devices to an 802.11g access point configured with WEP. The devices are within 20 feet of the access point, but they still cannot associate with the access point. Which of the following is the MOST likely cause of the devices not associating with the WAP?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "Signal loss"
        },
        {
          "id": "B",
          "text": "Frequency mismatch"
        },
        {
          "id": "C",
          "text": "Interference"
        },
        {
          "id": "D",
          "text": "Mismatched encryption"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**B. Frequency mismatch** is correct. 802.11a operates in the 5 GHz band, while 802.11g operates in the 2.4 GHz band. Therefore, 802.11a devices will be unable to communicate with 802.11b or 802.11g access points. Wireless networks utilize three different frequency bands: 2.4 GHz, 5 GHz, and 6 GHz. The 2.4 GHz frequency band is used by 802.11b, 802.11g, and 802.11n. The 5 GHz frequency band is used by 802.11a, 802.11n, 802.11ac, and 802.11ax. The 6 GHz frequency band is used by Wi-Fi 6E under the 802.11ax standard."
    },
    {
      "id": 9,
      "stem": "The corporate network uses a centralized server to manage credentials for all of its network devices. What type of server is MOST likely being used in this configuration?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "Kerberos"
        },
        {
          "id": "B",
          "text": "DNS"
        },
        {
          "id": "C",
          "text": "FTP"
        },
        {
          "id": "D",
          "text": "RADIUS"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 4,
      "explanation": "**D. RADIUS** is correct. RADIUS is used to manage credentials for network devices centrally. Remote Authentication Dial-In User Service is a networking protocol that provides centralized authentication, authorization, and accounting management for users who connect and use a network service. TACACS+ is an older username and login system that uses authentication to determine access, while RADIUS combines authorization AND authentication. For this question, either RADIUS or TACACS would be an acceptable answer. DNS is used to map domain names to IP addresses.  FTP is used for large file transfers. Kerberos is an authentication system."
    },
    {
      "id": 10,
      "stem": "It the context of STP (Spanning Tree Protocol) what are blocking, listening, learning, and forwarding?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.3",
      "choices": [
        {
          "id": "A",
          "text": "Local VLAN assignments"
        },
        {
          "id": "B",
          "text": "Port roles"
        },
        {
          "id": "C",
          "text": "IP addresses"
        },
        {
          "id": "D",
          "text": "MAC addresses"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 5,
      "explanation": "**B. Port roles** is correct. STP defines several port roles including blocking, listening, learning, and forwarding. MAC addresses are used for frame forwarding and learning but not directly related to STP port roles. VLAN assignment determines which VLANs are allowed on a port but doesn't directly affect STP port roles.IP addressing operates at the network layer while STP operates at the data link layer."
    },
    {
      "id": 11,
      "stem": "A network technician determines that two dynamically assigned workstations have duplicate IP addresses. What command should the technician use to correct this issue?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "ipconfig /release | ipconfig /renew"
        },
        {
          "id": "B",
          "text": "ipconfig /dhcp"
        },
        {
          "id": "C",
          "text": "ipconfig /all"
        },
        {
          "id": "D",
          "text": "ipconfig /renew"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**A. ipconfig /release | ipconfig /renew** is correct. The first thing to do is release the IP address using the command ipconfig /release. Next, the technician should dynamically assign another IP address using the command ipconfig /renew. These commands could be each entered individually or combined using the pipe (|) syntax as shown in this question. The ipconfig /all option would be used to display the assigned IP addresses, it would not correct this issue. The ipconfig /renew option would be used to renew the DHCP lease and not request a new IP address."
    },
    {
      "id": 12,
      "stem": "Which of the following best describes the significance of managing software licensing within an organization's network?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "To maintain security of the network infrastructure and its devices"
        },
        {
          "id": "B",
          "text": "To provide a steady, uninterrupted power supply to all recorded network devices"
        },
        {
          "id": "C",
          "text": "To ensure legal use of software and avoid penalties for non-compliance"
        },
        {
          "id": "D",
          "text": "To facilitate remote access for users working offsite and ensure they are given the same software as on-site employees"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**C. To ensure legal use of software and avoid penalties for non-compliance** is correct. Managing software licensing is significant for ensuring the legal use of software and avoiding penalties for non-compliance with licensing agreements, which is vital for legal and financial aspects of business operations. Facilitating remote access pertains to network access and management methods, not software licensing. All employees would be included in the count, not just remote employees. Uninterrupted power supply concerns hardware support and infrastructure resilience, not software licensing. Security of network infrastructure relates to protecting hardware assets, not managing software licenses."
    },
    {
      "id": 13,
      "stem": "For short-distance data transmission in local networks, which fiber optic type is MOST commonly used?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.5",
      "choices": [
        {
          "id": "A",
          "text": "Single Mode"
        },
        {
          "id": "B",
          "text": "Coaxial"
        },
        {
          "id": "C",
          "text": "Multi Mode"
        },
        {
          "id": "D",
          "text": "Twisted Pair"
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**C. Multi Mode** is correct. Multi Mode Fiber is suitable for short-distance transmissions in local networks, providing a cost-effective solution with a larger core for efficient signal propagation. Single Mode Fiber is designed for long-distance transmissions and has a smaller core, making it less suitable for short-distance local network applications. Coaxial cables are versatile but not the standard choice for short-distance data transmission in local networks using fiber optics. Twisted pair cables are commonly used for short-distance networking, but this question specifically addresses fiber optic types."
    },
    {
      "id": 14,
      "stem": "You are troubleshooting a T1 connection that is experiencing connectivity issues. You have verified that the network router’s configuration, the cable connection between the router and the T1's CSU/DSU, but the T1 remains down. Which of the following tools should you use to test the interface on the CSU/DSU?",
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
          "text": "Light meter"
        },
        {
          "id": "C",
          "text": "Cable tester"
        },
        {
          "id": "D",
          "text": "Loopback adapter"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**D. Loopback adapter** is correct. A T1 connection is a copper-based connection. A loopback adapter is a plug that is used to test the physical port or interface on a network device. You will need to insert the loopback adapter into the interface on the CSU/DSU and conduct a self-test of the device by looping back the transmit path to the receive path and the receive path to the transmit path. A loopback adapter can also be used to test the T1 line by allowing the ISP to conduct a remote diagnosis of the connection between their central office and your demarcation point to ensure it is working properly. A fiber light meter, also known as an optical power meter, is used to measure the power in an optical signal over a fiber optic cable. A cable tester is used to verify the electrical connections in a twisted pair or coaxial cable. A cable tester is used to test a cable, not the interface itself. A tone generator is used with a toner probe to accurately identify the location of a cable pair or conductor within a wiring bundle, cross-connection point, or at the remote end. A tone generator is not used to test an interface."
    },
    {
      "id": 15,
      "stem": "Which of the following policies or plans would dictate how an organization would respond to an unplanned outage of their primary internet connection?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "Incident response plan"
        },
        {
          "id": "B",
          "text": "Disaster recovery plan"
        },
        {
          "id": "C",
          "text": "Business continuity plan"
        },
        {
          "id": "D",
          "text": "System life cycle plan"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**C. Business continuity plan** is correct. A business continuity plan is a document that outlines how a business will continue operating during an unplanned disruption in service. A business continuity plan is more comprehensive than a disaster recovery plan and contains contingencies for business processes, assets, your human capital and business partners, and essentially every other aspect of the business that might be affected. A disaster recovery plan is a documented, structured approach that documents how an organization can quickly resume work after an unplanned incident. These unplanned incidents include things like natural disasters, power outages, cyber attacks, and other disruptive events. An incident response plan contains a set of instructions to help our network and system administrators detect, respond to, and recover from network security incidents. These types of plans address issues like cybercrime, data loss, and service outages that threaten daily work. System life cycle plans, also known as life cycle planning, describes the approach to maintaining an asset from creation to disposal. In the information technology world, we normally have a 5-phase lifecycle that is used for all of our systems and networks: Planning, Design, Transition, Operations, and Retirement."
    },
    {
      "id": 16,
      "stem": "You want to ensure that only one person can enter or leave the server room at a time. Which of the following physical security devices would BEST help you meet this requirement?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.3",
      "choices": [
        {
          "id": "A",
          "text": "Cipher lock"
        },
        {
          "id": "B",
          "text": "Thumbprint reader"
        },
        {
          "id": "C",
          "text": "Access control vestibule"
        },
        {
          "id": "D",
          "text": "Video monitoring"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 4,
      "explanation": "**C. Access control vestibule** is correct. An access control vestibule or mantrap allows you to enter one door and wait for it to close before entering another door. Video monitoring is a passive security feature, so it won't prevent two people from entering at once. The thumbprint reader or cipher lock will ensure that only an authorized user can open the door, but it won't prevent someone from piggybacking and entering with them."
    },
    {
      "id": 17,
      "stem": "Which cloud characteristic allows multiple users to share the same physical resources while maintaining isolation and security between them?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.3",
      "choices": [
        {
          "id": "A",
          "text": "Redundancy"
        },
        {
          "id": "B",
          "text": "Elasticity"
        },
        {
          "id": "C",
          "text": "Scalability"
        },
        {
          "id": "D",
          "text": "Multi-tenancy"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**D. Multi-tenancy** is correct. Multi-tenancy allows multiple users to share the same physical resources while maintaining isolation and security between them. Scalability refers to the ability of a system to handle increasing workload by adding resources, not specifically addressing resource sharing among users. Redundancy ensures high availability and fault tolerance but does not directly relate to the sharing of resources among multiple users. Elasticity refers to the ability to automatically adjust resources based on demand but does not necessarily involve resource sharing among multiple users."
    },
    {
      "id": 18,
      "stem": "You need to replace a failed router with the same model router. You find a replacement router in the closet and notice it was purchased 13 months ago, the same time as the failed router. You install the router and attempt to enable HTTPS in the configuration to allow for secure remote access. What should you do to enable HTTPS access for this router?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.3",
      "choices": [
        {
          "id": "A",
          "text": "Update the firmware"
        },
        {
          "id": "B",
          "text": "Perform a factory reset"
        },
        {
          "id": "C",
          "text": "Reboot the router"
        },
        {
          "id": "D",
          "text": "Enable HTTP instead"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**A. Update the firmware** is correct. Since the replacement router has been sitting in inventory for 13 months, it is likely running an older, out-of-date firmware version that never received subsequent updates. Firmware updates often introduce both security patches and new features, and it's possible the HTTPS management feature either didn't exist or wasn't functional in the router's original firmware version. Updating the firmware would bring the router up to date and likely resolve the issue, allowing HTTPS to be properly enabled for remote access. A factory reset would restore the router to its original default configuration, but it would not update the firmware itself. If the firmware is outdated and lacks proper HTTPS support, a factory reset alone would not resolve the underlying issue. While using HTTP instead might allow remote access to the router's configuration interface, HTTP transmits data in plaintext without encryption, making it vulnerable to interception This would resolve the immediate access problem but at the cost of security, making it a poor recommendation compared to fixing the root cause. Simply rebooting the router only restarts its current running processes and configuration; it does nothing to change or update the firmware version. If the firmware itself lacks proper HTTPS support, a reboot would not enable the missing functionality."
    },
    {
      "id": 19,
      "stem": "What is the primary distinction between trusted and untrusted networks in the context of network security?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.3",
      "choices": [
        {
          "id": "A",
          "text": "Trusted networks require additional authentication for access, while untrusted networks allow unrestricted access to all users."
        },
        {
          "id": "B",
          "text": "Trusted networks are external networks with which the company shares sensitive data, whereas untrusted networks are internal networks used for daily operations."
        },
        {
          "id": "C",
          "text": "Trusted networks are considered safe and are generally inside the company’s firewall, whereas untrusted networks are outside and not subject to the company’s security policies."
        },
        {
          "id": "D",
          "text": "Trusted networks use encryption for all data transmissions, while untrusted networks transmit data in plain text."
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 4,
      "explanation": "**C. Trusted networks are considered safe and are generally inside the company’s firewall, whereas untrusted networks are outside and not subject to the company’s security policies.** is correct. Trusted networks are considered safe and are generally inside the company’s firewall, whereas untrusted networks are outside and not directly controlled by the company’s security policies. The concept of trusted vs. untrusted networks is fundamental in network security, distinguishing between the internal, more secure areas of a network (trusted) and the external, potentially less secure areas (untrusted). The key distinction does not revolve around additional authentication for access, but rather the assumed level of security and control. The classification of networks as trusted or untrusted is not based on the sharing of sensitive data but on their location relative to the company's security measures, like a firewall, for example. The use of encryption is not the primary factor distinguishing trusted from untrusted networks. Encryption can be employed in both types of networks for securing data transmissions."
    },
    {
      "id": 20,
      "stem": "Which networking approach seamlessly integrates IPv4 and IPv6, ensuring backward compatibility while facilitating the transition to the newer protocol?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.8",
      "choices": [
        {
          "id": "A",
          "text": "NAT Transversal"
        },
        {
          "id": "B",
          "text": "Dual Stack"
        },
        {
          "id": "C",
          "text": "Stateless Address Autoconfiguration"
        },
        {
          "id": "D",
          "text": "Tunneling"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**B. Dual Stack** is correct. Dual Stack enables devices to run both IPv4 and IPv6 simultaneously, allowing for interoperability and gradual migration to IPv6. NAT traversal focuses on IPv4 address translation and doesn't address IPv6 integration. Tunneling encapsulates IPv6 packets within IPv4 packets for transmission over IPv4 networks but doesn't provide native IPv6 support. SLAAC is an IPv6 address assignment method but doesn't inherently support IPv4 integration."
    },
    {
      "id": 21,
      "stem": "Which of the following layers within software-defined networking determines how to route a data packet on the network?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.8",
      "choices": [
        {
          "id": "A",
          "text": "Control layer"
        },
        {
          "id": "B",
          "text": "Application layer"
        },
        {
          "id": "C",
          "text": "Infrastructure layer"
        },
        {
          "id": "D",
          "text": "Management plane"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**A. Control layer** is correct. The control layer uses the information from applications to decide how to route a data packet on the network and to make decisions about how traffic should be prioritized, how it should be secured, and where it should be forwarded to. The application layer focuses on the communication resource requests or information about the network. The infrastructure layer contains the physical networking devices that receive information from the control layer about where to move the data and then perform those movements. The management plane is used to monitor traffic conditions, the status of the network, and allows network administrators to oversee the network and gain insight into its operations."
    },
    {
      "id": 22,
      "stem": "Why would a person choose WPA3 over WPA2?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "WPA3 is compatible with a wider range of devices."
        },
        {
          "id": "B",
          "text": "WPA3 offers faster connection speeds."
        },
        {
          "id": "C",
          "text": "WPA3 provides stronger encryption and security."
        },
        {
          "id": "D",
          "text": "WPA3 has been around longer and is more established."
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 2,
      "explanation": "**C. WPA3 provides stronger encryption and security.** is correct. WPA3 offers improved encryption and security features compared to WPA2, making it a better choice for protecting sensitive data. Connection speeds are not significantly affected by the choice between WPA2 and WPA3. Compatibility is not a significant factor in choosing between WPA2 and WPA3. WPA3 is a newer standard and may not yet be as widely adopted as WPA2, but its improved security features make it a better choice despite its relative newness."
    },
    {
      "id": 23,
      "stem": "What is the most efficient CIDR notation for the department's subnet, which requires 13 devices?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "/28"
        },
        {
          "id": "B",
          "text": "/30"
        },
        {
          "id": "C",
          "text": "/25"
        },
        {
          "id": "D",
          "text": "/29"
        }
      ],
      "answer": "A",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**A. /28** is correct. Since the department needs 13 devices plus a network ID and broadcast IP, it will require 15 IP addresses. The smallest subnet that can fit 15 IPs is a /28 (16 IPs). A /28 will borrow 4 host bits and assign those to the network portion of the subnet mask. This would create a subnet with 2^4 available host IP addresses, or 16 total IP addresses. Of the 16 IP addresses, there are 14 available for clients to use, one for the network ID, and one for the broadcast address."
    },
    {
      "id": 24,
      "stem": "Which of the following policies or plans dictates which type of virtual private network connections an organization's employees can use?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "Password policy"
        },
        {
          "id": "B",
          "text": "Acceptable use policy"
        },
        {
          "id": "C",
          "text": "Data loss prevention policy"
        },
        {
          "id": "D",
          "text": "Remote access policy"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**D. Remote access policy** is correct. A remote access policy is a document which outlines and defines acceptable methods of remotely connecting to the internal network. A password policy is a set of rules created to improve computer security by motivating users to create dependable, secure passwords and then store and utilize them properly. This document promotes strong passwords by specifying a minimum password length, complexity requirements, requiring periodic password changes, and placing limits on the reuse of passwords. An acceptable use policy (AUP) is a set of rules applied by the owner, creator, or administrator of a network, website, or service, that restrict the ways in which the network, website, or system may be used and sets guidelines as to how it should be used. A data loss prevention policy is a document that defines how organizations can share and protect data. It guides how data can be used in decision-making without it being exposed to anyone who should not have access to it. The goal of a data loss prevention policy is to minimize accidental or malicious data loss."
    },
    {
      "id": 25,
      "stem": "You are configuring a point-to-point link between two routers and have been assigned an IP of 77.81.12.14/30. What is the broadcast address associated with this IP assignment?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "77.81.12.13"
        },
        {
          "id": "B",
          "text": "77.81.12.15"
        },
        {
          "id": "C",
          "text": "77.81.12.12"
        },
        {
          "id": "D",
          "text": "77.81.12.14"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**B. 77.81.12.15** is correct. In classless subnets using variable-length subnet mask (VLSM), the broadcast address is the last IP address associated within an assigned range. In this example, the CIDR notation is /30, so each subnet will contain 4 IP addresses. Since the IP address provided is 77.81.12.14/30, the network ID is 77.81.12.12/30, the first router is 77.81.12.13/30, the second router is 77.81.12.14/30, and the broadcast address is 77.81.12.15/30."
    },
    {
      "id": 26,
      "stem": "You're setting up a new Ethernet network in an office building. After completing the cabling installation, you find that some computers are unable to connect to the network. Upon inspection, you discover that some RJ45 connectors are not crimped correctly, causing intermittent connectivity issues. What is the  likely cause of the issue due to this inadequate crimping?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "Cable jacket damage"
        },
        {
          "id": "B",
          "text": "Improper termination"
        },
        {
          "id": "C",
          "text": "Crosstalk interference"
        },
        {
          "id": "D",
          "text": "Cable length mismatch"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**B. Improper termination** is correct. Incorrect crimping of RJ45 connectors, can result in poor connectivity or intermittent connection issues due to an improper termination. Cable jacket damage refers to physical harm to the outer covering of the Ethernet cable, which can expose the internal wires to environmental factors. A cable length mismatch happens when cables of different lengths are used within a network, causing signal degradation and performance issues. Crosstalk occurs when signals on one wire interfere with signals on adjacent wires, typically due to poor cable shielding or proximity."
    },
    {
      "id": 27,
      "stem": "If a switch has multiple paths to reach the root bridge, what state does the spanning tree protocol place on the switchport with the LEAST desirable path?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.2",
      "choices": [
        {
          "id": "A",
          "text": "Forwarding"
        },
        {
          "id": "B",
          "text": "Listening"
        },
        {
          "id": "C",
          "text": "Learning"
        },
        {
          "id": "D",
          "text": "Blocking"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 2,
      "explanation": "**D. Blocking** is correct. The spanning tree protocol supports four different states on any given switchport. The switchport will go into a blocking state when it receives a BPDU that indicates there is a better path to the root bridge and the switchport itself is not a root port or designated port. If the switchport is a root port or designated port, it will then move to a listening state. During the listening state, the switchport will discard any frames it receives. When the switchport is in a learning state, it will listen for and process BPDUs it receives and updates its MAC address table. During a listening state, the switchport will not forward any of the frames to others. A switchport in a forwarding state will process BPDUs, update its MAC table, and forward the BPDUs to other switchports. This process will ensure that switching loops are prevented in a network."
    },
    {
      "id": 28,
      "stem": "Which of the following is considered a classless routing protocol?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.1",
      "choices": [
        {
          "id": "A",
          "text": "IGRP"
        },
        {
          "id": "B",
          "text": "RIPv1"
        },
        {
          "id": "C",
          "text": "OSPF"
        },
        {
          "id": "D",
          "text": "STP"
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 2,
      "explanation": "**C. OSPF** is correct. OSPF (Open Shortest Path First) is a classless routing protocol, meaning it includes subnet mask information when exchanging routing tables or updates. This allows OSPF to support VLSM (Variable Length Subnet Masking) and more efficient use of IP address space, since routers can determine exact network boundaries rather than relying on default classful boundaries. IGRP (Interior Gateway Routing Protocol) is a classful routing protocol, meaning it does not include subnet mask information in its routing updates. It relies on default classful network boundaries, making it incompatible with VLSM.  RIPv1 (Routing Information Protocol version 1) is also a classful routing protocol and does not exchange subnet mask information in its updates. This limitation was addressed in RIPv2, which added classless support. STP (Spanning Tree Protocol) is not a routing protocol. It's a Layer 2 protocol used on switches and bridges to prevent network loops when redundant paths exist."
    },
    {
      "id": 29,
      "stem": "Which of the following standards sets requirements for handling credit card data to ensure secure payment transactions?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "ISO 27001"
        },
        {
          "id": "B",
          "text": "HIPAA"
        },
        {
          "id": "C",
          "text": "PCI DSS"
        },
        {
          "id": "D",
          "text": "GDPR"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 4,
      "explanation": "**C. PCI DSS** is correct. PCI DSS (Payment Card Industry Data Security Standard) specifically focuses on safeguarding credit card data during processing, transmission, and storage. While ISO 27001 addresses general information security management, HIPAA regulates the protection of personal health information, and GDPR pertains to data privacy for individuals in the European Union. Only PCI DSS mandates comprehensive security measures tailored to the payment card industry, making it the correct choice for ensuring secure handling of credit card data in payment transactions."
    },
    {
      "id": 30,
      "stem": "Which of the following network devices is used to separate broadcast domains?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.2",
      "choices": [
        {
          "id": "A",
          "text": "Bridge"
        },
        {
          "id": "B",
          "text": "Hub"
        },
        {
          "id": "C",
          "text": "Media converter"
        },
        {
          "id": "D",
          "text": "Multilayer switch"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**D. Multilayer switch** is correct. A multilayer switch combines the features of a switch and a router into a single device. A router is networking hardware that connects computer networks and forwards data packets between those networks. A router operates at the network layer (Layer 3) of the OSI model and makes routing decisions based upon IP addresses. Each switchport on a router is a separate collision domain and a separate broadcast domain. A switch is networking hardware that connects devices on a computer network by using packet switching to receive and forward data to the destination device. A switch operates at the data link layer (Layer 2) of the OSI model and makes switching decisions based upon MAC addresses. Each switchport on a switch is a separate collision domain, but all switchports are in a common broadcast domain. A bridge is networking hardware that forwards traffic between network segments at the data link layer (Layer 2) of the OSI model using MAC addresses. Each switchport on a bridge is a separate collision domain, but all switchports are in a common broadcast domain. A media converter is a networking device that transparently converts Ethernet or other communication protocols from one cable type to another type, such as from copper to fiber or twisted pair to coaxial. A media converter operates at the physical layer (Layer 1) of the OSI model."
    },
    {
      "id": 31,
      "stem": "You are setting up a new office network and need to connect a series of devices that support Gigabit Ethernet speeds. Which of the following cable types is LEAST suitable for the network?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "Cat6"
        },
        {
          "id": "B",
          "text": "Cat5"
        },
        {
          "id": "C",
          "text": "Cat5e"
        },
        {
          "id": "D",
          "text": "Cat6a"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**B. Cat5** is correct. Cat5 cables are the least suitable for supporting Gigabit Ethernet speeds due to their limited bandwidth capabilities compared to the others listed. While they can technically support Gigabit speeds under certain conditions, their performance is not as reliable or consistent as Cat5e, Cat6, or Cat6a cables, which are designed to handle higher speeds and have better crosstalk protection."
    },
    {
      "id": 32,
      "stem": "During the troubleshooting process, a technician has confirmed their theory about the cause of a network slowdown was incorrect. What should the technician do next?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.1",
      "choices": [
        {
          "id": "A",
          "text": "Revisit the problem identification phase to gather more information."
        },
        {
          "id": "B",
          "text": "Establish a new theory or escalate based on the situation."
        },
        {
          "id": "C",
          "text": "Immediately escalate the issue to a higher-level team"
        },
        {
          "id": "D",
          "text": "Implement preventive measures to avoid future slowdowns."
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**B. Establish a new theory or escalate based on the situation.** is correct. When a theory is not confirmed, the next step is to establish a new theory of probable cause or escalate the issue, depending on the complexity of the problem and the technician's level of expertise. Revisiting the problem identification phase to gather more information is not the immediate next step after a theory is disproven; this likely has been done adequately at the start. Immediate escalation without first attempting to establish a new theory may not always be necessary and can overburden higher-level teams. Implementing preventive measures is premature at this stage, as the cause of the problem has not yet been identified and resolved."
    },
    {
      "id": 33,
      "stem": "You need to remotely connect to a Linux server about 50 miles away. The server has VNC installed, but it isn't configured to provide an encrypted connection. Which of the following should you use to secure the VNC connection to the remote server?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.5",
      "choices": [
        {
          "id": "A",
          "text": "WPA2"
        },
        {
          "id": "B",
          "text": "HTTPS"
        },
        {
          "id": "C",
          "text": "SSH in tunnel mode"
        },
        {
          "id": "D",
          "text": "RDP"
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**C. SSH in tunnel mode** is correct. Since you want to use the existing VNC server to make the connection and it is unencrypted, you should tunnel the VNC protocol through a secure SSH connection to encrypt it. While an SSH client connects to a Secure Shell server, which allows you to run terminal commands as if you were sitting in front of another computer, it can also allow you to “tunnel” any port or protocol between your local system and a remote SSH server through its own encryption process. This allows you to add a layer of encryption and security to an unsecured protocol or application, like VNC."
    },
    {
      "id": 34,
      "stem": "What best describes why temperature maintenance is important when it comes to a physical network installation?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.4",
      "choices": [
        {
          "id": "A",
          "text": "It improves network speed and efficiency"
        },
        {
          "id": "B",
          "text": "It ensures the comfort of technicians during installation"
        },
        {
          "id": "C",
          "text": "It prevents damage to equipment"
        },
        {
          "id": "D",
          "text": "It reduces energy costs"
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 2,
      "explanation": "**C. It prevents damage to equipment** is correct. Fluctuations in temperature can cause hardware to malfunction or fail, affecting network performance and availability. Technician comfort is convenient, but is not a primary concern in actual network device installations. While energy costs may be affected, the primary concern is equipment protection. While temperature can affect network performance, which is certainly an added benefit, it primarily impacts hardware reliability rather than speed and efficiency."
    },
    {
      "id": 35,
      "stem": "You are improving the cable management and fault isolation capabilities in the company's server room. Which of the following should you choose to make sure that the connections between the servers and the network infrastructure are both easily accessible and identifiable for quick troubleshooting?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.4",
      "choices": [
        {
          "id": "A",
          "text": "Use color-coded cables for different network segments."
        },
        {
          "id": "B",
          "text": "Deploy a VLAN to segment the network traffic."
        },
        {
          "id": "C",
          "text": "Configure a subnet mask to divide the IP address space."
        },
        {
          "id": "D",
          "text": "Install a patch panel for centralized cable management."
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**D. Install a patch panel for centralized cable management.** is correct. Installing a patch panel is the most effective solution for centralized cable management. Patch panels allow for easy access and identification of cable connections, which facilitates quick troubleshooting and fault isolation in a server room environment. Using color-coded cables can aid in identifying different network segments but does not provide a centralized management solution for all the cables. Configuring a subnet mask is a method to divide the IP address space into smaller subnetworks but does not address physical cable management or fault isolation. Deploying a VLAN would help segment network traffic but would not assist with physical cable management and fault isolation."
    },
    {
      "id": 36,
      "stem": "You are at a coffee shop and want to connect to their Wi-Fi network. Upon connecting, you are redirected to a webpage where you need to enter your credentials or accept the terms and conditions before gaining full internet access. What technology or feature is being used in this scenario?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "MAC Filtering"
        },
        {
          "id": "B",
          "text": "WEP Encryption"
        },
        {
          "id": "C",
          "text": "SSID Broadcasting"
        },
        {
          "id": "D",
          "text": "Captive Portal"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**D. Captive Portal** is correct. A Captive Portal is used in this scenario to control access to the Wi-Fi network. It redirects users to a login page or terms and conditions acceptance page before providing full internet access. MAC Filtering involves controlling access based on device MAC addresses, WEP Encryption is a security protocol, and SSID Broadcasting relates to the visibility of the network name. None of these directly involve the redirection and authentication process seen in a Captive Portal setup."
    },
    {
      "id": 37,
      "stem": "Which of the following wireless characteristic does channel bonding improve?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "Encryption strength"
        },
        {
          "id": "B",
          "text": "Signal strength"
        },
        {
          "id": "C",
          "text": "Connection speed"
        },
        {
          "id": "D",
          "text": "Coverage area"
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 2,
      "explanation": "**C. Connection speed** is correct. Channel bonding is a practice commonly used in IEEE 802.11 implementations in which two adjacent channels within a given frequency band are combined to increase throughput between two or more wireless devices. Signal strength only refers to the maximum transmitted power by an antenna. Coverage area is the geographic area with adequate signal strength around a single antenna or wireless network. Encryption strength is a measure of the number of bits in the key used to encrypt data in an algorithm."
    },
    {
      "id": 38,
      "stem": "The administrator modifies a rule on the firewall, and now all the FTP users cannot access the server any longer. What action would have prevented this from occurring?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "Providing notification of change to users"
        },
        {
          "id": "B",
          "text": "Submitting a change request"
        },
        {
          "id": "C",
          "text": "Scheduling a maintenance window"
        },
        {
          "id": "D",
          "text": "Documenting the changes"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**B. Submitting a change request** is correct. A change request should be submitted through the change management process prior to any changes being made. Change management is a systematic approach to dealing with the transition or transformation of an organization's goals, processes, or technologies. Once the change request has been submitted and approved, a maintenance window can be scheduled, the users can be notified, and the changes can be made and documented.  However, the first thing that must be done is to create and submit the change request."
    },
    {
      "id": 39,
      "stem": "Which of the following is a document used in cyber forensics that lists everywhere that the evidence has been?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "Warrant"
        },
        {
          "id": "B",
          "text": "Forensic report"
        },
        {
          "id": "C",
          "text": "Legal document"
        },
        {
          "id": "D",
          "text": "Chain of custody"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 3,
      "explanation": "**D. Chain of custody** is correct. Chain of custody refers to documentation that identifies all changes in the control, handling, possession, ownership, or custody of a piece of evidence. Maintaining the chain of custody is important during an incident response."
    },
    {
      "id": 40,
      "stem": "Which of the following features does SNMPv3 provide to enhance security compared to earlier versions?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.2",
      "choices": [
        {
          "id": "A",
          "text": "Faster query responses"
        },
        {
          "id": "B",
          "text": "VLAN configuration support"
        },
        {
          "id": "C",
          "text": "Enhanced device discovery protocols"
        },
        {
          "id": "D",
          "text": "Authentication and encryption"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 3,
      "explanation": "**D. Authentication and encryption** is correct. Authentication and encryption are core features of SNMPv3, ensuring secure communication between devices by protecting data integrity and confidentiality. Enhanced device discovery protocols are not specific to SNMPv3 and relate more to other network management tools. VLAN configuration support is unrelated to SNMP, as VLANs are configured using protocols like VLAN Trunking Protocol (VTP). Faster query responses are not a focus of SNMPv3, as its improvements center around security rather than performance."
    },
    {
      "id": 41,
      "stem": "Which of the following network devices is used to separate broadcast domains?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.2",
      "choices": [
        {
          "id": "A",
          "text": "Hub"
        },
        {
          "id": "B",
          "text": "Switch"
        },
        {
          "id": "C",
          "text": "Bridge"
        },
        {
          "id": "D",
          "text": "Router"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**D. Router** is correct. A router is networking hardware that connects computer networks and forwards data packets between those networks. A router operates at the network layer (Layer 3) of the OSI model and makes routing decisions based upon IP addresses. Each switchport on a router is a separate collision domain and a separate broadcast domain. A hub is a network hardware device for connecting multiple Ethernet devices together and making them act as a single network segment. A hub operates at the physical layer (Layer 1) of the OSI model. All devices connected by a hub are in a single collision domain and a single broadcast domain, therefore they must use half-duplex for communication and CSMA/CD. A switch is networking hardware that connects devices on a computer network by using packet switching to receive and forward data to the destination device. A switch operates at the data link layer (Layer 2) of the OSI model and makes switching decisions based upon MAC addresses. Each switchport on a switch is a separate collision domain, but all switchports are in a common broadcast domain. A bridge is networking hardware that forwards traffic between network segments at the data link layer (Layer 2) of the OSI model using MAC addresses. Each switchport on a bridge is a separate collision domain, but all switchports are in a common broadcast domain."
    },
    {
      "id": 42,
      "stem": "In a small office, multiple internal devices need internet access. The network administrator wants to conserve public IP addresses. Which technique would be most appropriate for this scenario?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.1",
      "choices": [
        {
          "id": "A",
          "text": "Proxy ARP"
        },
        {
          "id": "B",
          "text": "Static NAT"
        },
        {
          "id": "C",
          "text": "Port Address Translation (PAT)"
        },
        {
          "id": "D",
          "text": "Dynamic NAT"
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**C. Port Address Translation (PAT)** is correct. In a small office scenario, PAT (or NAT overload) allows multiple internal devices to share a single public IP address while using unique port numbers, conserving public IP addresses. Static NAT maps a private IP address to a fixed public IP address, suitable for specific one-to-one mappings. Dynamic NAT maps multiple private IP addresses to a pool of public IP addresses, but may not conserve addresses as effectively as PAT. Proxy ARP involves a technique where a device answers ARP requests on behalf of another device, unrelated to NAT or conserving public IP addresses."
    },
    {
      "id": 43,
      "stem": "Which of the following policies or plans provides the framework for how an organization will react to a malware infection within their network?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "Incident response plan"
        },
        {
          "id": "B",
          "text": "Acceptable use policy"
        },
        {
          "id": "C",
          "text": "Bring your own device policy"
        },
        {
          "id": "D",
          "text": "System life cycle plan"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**A. Incident response plan** is correct. An incident response plan contains a set of instructions to help our network and system administrators detect, respond to, and recover from network security incidents. These types of plans address issues like cybercrime, data loss, and service outages that threaten daily work. System life cycle plans, also known as life cycle planning, describes the approach to maintaining an asset from creation to disposal. In the information technology world, we normally have a 5-phase lifecycle that is used for all of our systems and networks: Planning, Design, Transition, Operations, and Retirement. An acceptable use policy (AUP) is a set of rules applied by the owner, creator, or administrator of a network, website, or service, that restrict the ways in which the network, website, or system may be used and sets guidelines as to how it should be used. A bring your own device (BYOD) policy allows, and sometimes encourages, employees to access enterprise networks and systems using personal mobile devices such as smartphones, tablets, and laptops."
    },
    {
      "id": 44,
      "stem": "Which of the following best illustrates the most suitable use case for a Software-Defined Wide Area Network (SD-WAN)?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.8",
      "choices": [
        {
          "id": "A",
          "text": "A local café offering free Wi-Fi to customers with occasional connectivity needs."
        },
        {
          "id": "B",
          "text": "A multinational corporation with branch offices worldwide requiring centralized network management."
        },
        {
          "id": "C",
          "text": "A small office/home office setting with a single location."
        },
        {
          "id": "D",
          "text": "A home network with limited devices and internet usage."
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 1,
      "explanation": "**B. A multinational corporation with branch offices worldwide requiring centralized network management.** is correct. SD-WAN is ideal for large organizations with distributed branches, offering centralized control, enhanced security, and optimized performance over geographically dispersed networks. SD-WAN's benefits are underutilized in small, single-location setups. SD-WAN is overkill for home networks with limited complexity. SD-WAN is unnecessary and also would be underutilized for a small-scale public Wi-Fi setup like a local café."
    },
    {
      "id": 45,
      "stem": "Which of the following levels would a debugging condition generate?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.2",
      "choices": [
        {
          "id": "A",
          "text": "7"
        },
        {
          "id": "B",
          "text": "1"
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
      "explanation": "**A. 7** is correct. The severity levels range from zero to seven, with zero being the most severe and seven being the least severe. Level 0 is used for an emergency and is considered the most severe condition because the system has become unstable. Level 1 is used for an alert condition and means that there is a condition that should be corrected immediately. Level 2 is used for a critical condition, and it means that there is a failure in the system’s primary application and it requires immediate attention. Level 3 is used for an error condition, and it means that something is happening to the system that is preventing the proper function. Level 4 is used for warning conditions and it may indicate that an error will occur if action is not taken soon. Level 5 is used for notice conditions and it means that the events are unusual, but they are not error conditions. Level 6 is used for information conditions and it is a normal operational message that requires no action. Level 7 is used for debugging conditions and is just information that is useful to developers as they are debugging their networks and applications."
    },
    {
      "id": 46,
      "stem": "Which of the following tools could be used to identify the location of the break a single-mode fiber cable?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "Tone generator"
        },
        {
          "id": "B",
          "text": "Light meter"
        },
        {
          "id": "C",
          "text": "OTDR"
        },
        {
          "id": "D",
          "text": "Media converter"
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 5,
      "explanation": "**C. OTDR** is correct. An Optical Time Domain Reflectometer (OTDR) is used by organizations to certify the performance of new fiber optics links and detect problems with existing fiber links. An OTDR can identify if a fiber cable is broken and provide an approximate location for the break in meters or feet. A fiber light meter, also known as an optical power meter, is used to measure the power in an optical signal over a fiber optic cable. A fiber light meter could be used to test if the cable is broken, but it would not be able to determine where the break in the fiber cable is located. A tone generator is used with a toner probe to accurately identify the location of a cable pair or conductor within a wiring bundle, cross-connection point, or at the remote end. A tone generator is used with copper cables, not fiber optic cables. A media converter is a layer 1 networking device that connects two different media types, such as a copper twisted pair cable and a fiber optic cable."
    },
    {
      "id": 47,
      "stem": "For a network operations manager, why is tracking warranty support for network hardware crucial?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "To make sure devices are protected and help manage user access permissions and roles within the network"
        },
        {
          "id": "B",
          "text": "To ensure network traffic is monitored appropriately and detect potential security threats"
        },
        {
          "id": "C",
          "text": "To track the support lifecycle and replacement schedules for hardware"
        },
        {
          "id": "D",
          "text": "To ensure that software packages on network devices are kept up-to-date"
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 3,
      "explanation": "**C. To track the support lifecycle and replacement schedules for hardware** is correct. Tracking warranty support for network hardware is crucial to understand the support lifecycle and plan for the replacement or upgrade of hardware components before the end of their warranty period, ensuring operational continuity and financial planning. Managing device and user access permissions is related to security and access control, not warranty tracking. Monitoring network traffic for security threats involves security operations, not warranty support management. Keeping software up-to-date is part of software management, not directly related to hardware warranty support."
    },
    {
      "id": 48,
      "stem": "Which protocol is used for the synchronization of clocks between different computer systems over a packet-switched, variable-latency data network?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "TFTP"
        },
        {
          "id": "B",
          "text": "DNS"
        },
        {
          "id": "C",
          "text": "DHCP"
        },
        {
          "id": "D",
          "text": "NTP"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**D. NTP** is correct. NTP is a networking protocol that is used for the synchronization of clocks between different computer systems that communicate over a packet-switched, variable-latency data network. TCP/IP networks are packet-switched networks, so NTP is used for the synchronization of time across IP-connected servers. Trivial File Transfer Protocol (TFTP) uses port 69 and is a simple lockstep File Transfer Protocol which allows a client to get a file from or put a file onto a remote host. The Dynamic Host Configuration Protocol (DHCP) uses port 67 and is a network management protocol used on Internet Protocol (IP) networks for automatically assigning IP addresses and other communication parameters to devices connected to the network using a client-server architecture. The Domain Name System (DNS) uses port 53 and is a hierarchical and decentralized naming system for computers, services, or other resources connected to the Internet or a private network."
    },
    {
      "id": 49,
      "stem": "You have noticed frequent delays and incomplete transmissions in which data packets fail to reach their destination entirely. These issues occur sporadically throughout the day, leading to interruptions in communication. What phenomenon is occurring?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.4",
      "choices": [
        {
          "id": "A",
          "text": "Network Interference"
        },
        {
          "id": "B",
          "text": "Packet Loss"
        },
        {
          "id": "C",
          "text": "Jitter"
        },
        {
          "id": "D",
          "text": "Latency"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**B. Packet Loss** is correct. Packet Loss occurs when data packets fail to reach their intended destination, leading to delays and incomplete transmissions. Network Interference can disrupt wireless signals and reduce performance, but it doesn’t directly describe the failure of data packets to arrive. Jitter affects the timing of packet arrivals but doesn’t result in lost packets, and Latency refers to transmission delays but not packet loss itself."
    },
    {
      "id": 50,
      "stem": "Which type of wireless network utilizes the 2.4 GHz or 5 GHz frequency bands and reaches speeds of 108 Mbps to 600 Mbps?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "",
      "choices": [
        {
          "id": "A",
          "text": "802.11n"
        },
        {
          "id": "B",
          "text": "802.11b"
        },
        {
          "id": "C",
          "text": "802.11a"
        },
        {
          "id": "D",
          "text": "802.11g"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 2,
      "explanation": "**A. 802.11n** is correct. The 802.11n standard supports operation on either the 2.4 GHz or 5 GHz frequency band, offering flexibility depending on range and interference needs. It achieves speeds ranging from 108 Mbps to 600 Mbps, largely thanks to features like MIMO (Multiple Input, Multiple Output) technology, which uses multiple antennas to boost throughput and reliability. Additionally, 802.11n is backward compatible with Wireless A, B, and G, allowing it to interoperate with older wireless devices. 802.11b operates only on the 2.4 GHz band and has a much lower maximum speed of 11 Mbps. 802.11g also operates only on the 2.4 GHz band and only supports speeds up to 54 Mbps. 802.11ac operates primarily on the 5 GHz band (not both 2.4 GHz and 5 GHz) and supports speeds well beyond 600 Mbps. 802.11a operates only on the 5 GHz band and supports a maximum speed of 54 Mbps."
    },
    {
      "id": 51,
      "stem": "You are optimizing the network's performance by ensuring that the most efficient routes are chosen by the routing protocols. You notice the routing protocol for a particular destination is not selecting the shortest path available. What should be adjusted to ensure the routing protocol selects the most efficient route?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.1",
      "choices": [
        {
          "id": "A",
          "text": "He should alter the administrative distance to prioritize one routing protocol's routes over another."
        },
        {
          "id": "B",
          "text": "Stanley has to configure the access control lists (ACLs) to direct traffic through the preferred path."
        },
        {
          "id": "C",
          "text": "He needs to adjust the metric value to influence the routing protocol's path selection towards the most efficient route."
        },
        {
          "id": "D",
          "text": "He must change the prefix length to make a route appear more specific to the routing protocol."
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**C. He needs to adjust the metric value to influence the routing protocol's path selection towards the most efficient route.** is correct. The metric is a value used by routing protocols to determine the best path to a destination. By adjusting the metric value, You can influence the routing protocol's decision-making process to favor the most efficient route. Administrative distance affects the preference of routes from different routing protocols, not the efficiency of route selection within a routing protocol. ACLs control traffic flow based on policies and do not directly influence routing protocol decisions regarding path efficiency. Prefix length affects the specificity of routes but does not directly influence the efficiency of the selected route."
    },
    {
      "id": 52,
      "stem": "Which of the following policies or plans would dictate how an organization would respond to a fire that left their office building unusable for the next 3 months?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "Business continuity plan"
        },
        {
          "id": "B",
          "text": "System life cycle plan"
        },
        {
          "id": "C",
          "text": "Disaster recovery plan"
        },
        {
          "id": "D",
          "text": "Incident response plan"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**C. Disaster recovery plan** is correct. A disaster recovery plan is a documented, structured approach that documents how an organization can quickly resume work after an unplanned incident. These unplanned incidents include things like natural disasters, power outages, cyber attacks, and other disruptive events. A business continuity plan is a document that outlines how a business will continue operating during an unplanned disruption in service. A business continuity plan is more comprehensive than a disaster recovery plan and contains contingencies for business processes, assets, your human capital and business partners, and essentially every other aspect of the business that might be affected. An incident response plan contains a set of instructions to help our network and system administrators detect, respond to, and recover from network security incidents. These types of plans address issues like cybercrime, data loss, and service outages that threaten daily work. System life cycle plans, also known as life cycle planning, describes the approach to maintaining an asset from creation to disposal. In the information technology world, we normally have a 5-phase lifecycle that is used for all of our systems and networks: Planning, Design, Transition, Operations, and Retirement."
    },
    {
      "id": 53,
      "stem": "A NAC service has discovered a virus on a client's laptop. Where should the laptop be placed so it can be remediated?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.3",
      "choices": [
        {
          "id": "A",
          "text": "Honeypot"
        },
        {
          "id": "B",
          "text": "DMZ subnet"
        },
        {
          "id": "C",
          "text": "Quarantine network"
        },
        {
          "id": "D",
          "text": "Botnet"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 4,
      "explanation": "**C. Quarantine network** is correct. Network Access Control (NAC) is an approach to computer security that attempts to unify endpoint security technology (such as antivirus, host intrusion prevention, and vulnerability assessment), the user or system authentication, and network security enforcement. When NAC detects an issue with a client, it places them in a quarantine network until the device can be remediated to meet the entry requirements for the given network. A honeypot is a computer security mechanism set to detect, deflect, or, in some manner, counteract attempts at unauthorized use of information systems. A botnet is a collection of internet-connected devices infected by malware that allow hackers to control them. A DMZ or demilitarized zone is a physical or logical subnetwork that contains and exposes an organization's external-facing services to an untrusted, usually larger, network such as the Internet."
    },
    {
      "id": 54,
      "stem": "A network technician is configuring an access port on a switch to connect to a new VoIP phone. The phone is designed to access the voice VLAN 150, and the connected computer through the phone will access the data VLAN 100. To support this setup, the technician has configured the port as follows:Switchport mode accessSwitchport access VLAN 100Switchport voice VLAN 150However, after connecting the phone and the computer, the computer is unable to access network resources. Which of the following is the MOST likely cause of this issue?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.2",
      "choices": [
        {
          "id": "A",
          "text": "The switch port is not trunked properly."
        },
        {
          "id": "B",
          "text": "The phone is not compatible with the switch's VLAN configuration."
        },
        {
          "id": "C",
          "text": "The native VLAN is mismatched on the switch port."
        },
        {
          "id": "D",
          "text": "VLAN 100 is not configured on the switch."
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**C. The native VLAN is mismatched on the switch port.** is correct. The native VLAN mismatch on the access port is the most likely cause of the issue. The native VLAN is used for untagged traffic on a trunk port. However, when a VoIP phone is connected to an access port configured with a voice VLAN, the phone's traffic is tagged with the voice VLAN ID, and the computer's traffic is untagged. If the native VLAN is not correctly set to match the VLAN intended for untagged traffic (VLAN 100 in this scenario), the computer will not be able to communicate on the network. Trunking is not required on an access port that is specifically configured for a single computer and a VoIP phone. The scenario implies VLAN 100 is already configured on the switch, as it's being used for the access VLAN. The compatibility of the phone with the switch's VLAN configuration is not questioned, as the issue lies with the VLAN configuration, not the device compatibility."
    },
    {
      "id": 55,
      "stem": "Which of the following states can you expect a port on a network switch to be in if it is inactive because it is not in the \"best path\" to the root bridge?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.3",
      "choices": [
        {
          "id": "A",
          "text": "Standby"
        },
        {
          "id": "B",
          "text": "Blocking"
        },
        {
          "id": "C",
          "text": "Listening"
        },
        {
          "id": "D",
          "text": "Idle"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**B. Blocking** is correct. In the Spanning Tree Protocol (STP), a port that is inactive because it was not chosen as part of the \"best path\" is most likely in the blocking state. In this state, the port does not forward traffic but listens for Bridge Protocol Data Units (BPDUs) to monitor the network and prevent loops. While the listening state is transitional, and neither idle nor standby are valid STP states, the blocking state is specifically designed to keep redundant paths inactive unless needed."
    },
    {
      "id": 56,
      "stem": "Which DHCP feature allows for additional configuration settings to DHCP clients, such as the address of a DNS server or the domain name?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "Scope"
        },
        {
          "id": "B",
          "text": "Relay/IP Helper"
        },
        {
          "id": "C",
          "text": "Options"
        },
        {
          "id": "D",
          "text": "Reservations"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 3,
      "explanation": "**C. Options** is correct. DHCP Options allow for the inclusion of additional configuration settings, such as DNS server addresses, domain names, gateway addresses, and more, in DHCP messages sent to clients. Reservations are used to assign specific IP addresses to devices based on their MAC addresses and do not pertain to providing additional configuration settings. Scope defines a range of IP addresses available for dynamic assignment and does not directly involve including additional settings in DHCP messages. DHCP Relay/IP Helper facilitates the forwarding of DHCP requests across subnets but does not relate to including extra configuration settings in DHCP messages."
    },
    {
      "id": 57,
      "stem": "A disgruntled employee executes an attack on the company network. Layer 2 traffic destined for the gateway is now being redirected to the employee’s computer. What type of attack is this an example of?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.2",
      "choices": [
        {
          "id": "A",
          "text": "IP spoofing"
        },
        {
          "id": "B",
          "text": "Evil twin"
        },
        {
          "id": "C",
          "text": "Reflective DNS"
        },
        {
          "id": "D",
          "text": "ARP spoofing"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**D. ARP spoofing** is correct. ARP spoofing is a type of attack in which a malicious actor sends falsified ARP (Address Resolution Protocol) messages over a local area network. This results in the linking of an attacker's MAC address with the IP address of a legitimate computer, server, or gateway on the network. A reflective DNS attack is a two-step attack used in DDoS attacks. The attacker sends a large number of requests to one or more legitimate DNS servers while using a spoofed source IP of the targeted victim. The DNS server then replies to the spoofed IP and unknowingly floods the targeted victim with responses to DNS requests that it never sent. An evil twin is a rogue wireless access point that masquerades as a legitimate Wi-Fi access point so that an attacker can gather personal or corporate information without the end-user's knowledge. IP spoofing is the creation of Internet Protocol (IP) packets which have a modified source address in order to either hide the identity of the sender, to impersonate another computer system, or both."
    },
    {
      "id": 58,
      "stem": "Which of the following protocols is MOST often used to compromise email passwords using a network sniffer?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.4",
      "choices": [
        {
          "id": "A",
          "text": "DNS"
        },
        {
          "id": "B",
          "text": "TFTP"
        },
        {
          "id": "C",
          "text": "HTTP"
        },
        {
          "id": "D",
          "text": "SSL"
        }
      ],
      "answer": "C",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**C. HTTP** is correct. HTTP is an unsecured protocol that transmits information, including login credentials, in plaintext without encryption. If a person signed into a webmail service over HTTP instead of the encrypted HTTPS, a network sniffer on a shared wireless network could easily intercept and read his username and password as they traveled across the network. SSL and its successor, TLS, are protocols used to encrypt data in transit, forming the basis for HTTPS. This would have improved the security and likely prevented the email compromise. TFTP (Trivial File Transfer Protocol) is a simplified, connectionless file transfer protocol typically used for tasks like transferring configuration files to network devices or during PXE boot processes.  DNS (Domain Name System) is responsible for resolving domain names into IP addresses. While DNS traffic can be exploited in other types of attacks like DNS spoofing or cache poisoning, it does not handle or transmit email login credentials. Neither TFTP or DNS would have allowed the intercepting the password in this scenario."
    },
    {
      "id": 59,
      "stem": "Which of the following tools would you use to observe the frequency as it is transmitted or received?",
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
          "text": "Spectrum analyzer"
        },
        {
          "id": "C",
          "text": "Time-domain reflectometer"
        },
        {
          "id": "D",
          "text": "WiFi analyzer"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**B. Spectrum analyzer** is correct. A spectrum analyzer is used to measure the magnitude of an input signal's frequency. A WiFi analyzer is used to gather information about the available wireless networks, troubleshoot wireless networking issues, ensure optimal router placement, and identify existing coverage areas. A tone generator is used with a toner probe to accurately identify the location of a cable pair or conductor within a wiring bundle, cross-connection point, or at the remote end. A tone generator is used with copper cables, not fiber optic cables. A time-domain reflectometer (TDR) is used to determine the characteristics of electrical lines by observing reflected waveforms to characterize and locate faults in copper cables."
    },
    {
      "id": 60,
      "stem": "Which form factor is typically associated with a single-channel data link in networking equipment?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.5",
      "choices": [
        {
          "id": "A",
          "text": "QSFP+"
        },
        {
          "id": "B",
          "text": "M.2"
        },
        {
          "id": "C",
          "text": "USB"
        },
        {
          "id": "D",
          "text": "SFP"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**D. SFP** is correct. SFP (Small Form Factor Pluggable) is typically associated with a single-channel data link. It is commonly used for 1 Gbps Ethernet connections and supports a single channel for data transmission. QSFP+ is designed for higher-speed connections, making it unsuitable for a single-channel data link. M.2 is a form factor used for various applications, but it is not specifically associated with networking equipment for single-channel data links. USB is a versatile interface for connecting various devices, but it is not a form factor associated with single-channel data links."
    },
    {
      "id": 61,
      "stem": "An administrator is upgrading the switches in the server room to support 10 Gbps of throughput. The switch will need to take advantage of the existing Cat 6a lines that run to each server. Which of the following Ethernet standards should be used to meet this requirement?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.5",
      "choices": [
        {
          "id": "A",
          "text": "10GBaseFX"
        },
        {
          "id": "B",
          "text": "10GBaseSW"
        },
        {
          "id": "C",
          "text": "10GBaseT"
        },
        {
          "id": "D",
          "text": "10GBaseSR"
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 1,
      "explanation": "**C. 10GBaseT** is correct. Cat 6a can reach speeds of 10 Gbps over 10GBaseT cables. The other cables listed are all fiber cables and are not compatible with the existing Cat 6a twisted pair cabling."
    },
    {
      "id": 62,
      "stem": "A company has experienced a cyberattack aimed at intercepting web traffic to steal sensitive information, it involved a technique that corrupts the DNS cache of a server to redirect users to malicious websites. Which of the following is the most likely to have been used?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.2",
      "choices": [
        {
          "id": "A",
          "text": "ARP spoofing"
        },
        {
          "id": "B",
          "text": "DNS spoofing"
        },
        {
          "id": "C",
          "text": "SSL stripping"
        },
        {
          "id": "D",
          "text": "DNS poisoning"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**D. DNS poisoning** is correct. DNS poisoning involves corrupting the DNS cache to redirect users to malicious websites, making it a potent technique for intercepting web traffic and stealing sensitive information. ARP spoofing targets the local network to redirect traffic, not DNS servers to manipulate website redirection. SSL stripping downgrades HTTPS connections to HTTP but does not involve manipulating DNS cache for website redirection. While similar to DNS poisoning, DNS spoofing typically involves creating fake DNS records rather than corrupting the DNS cache."
    },
    {
      "id": 63,
      "stem": "Martin is setting up a Wi-Fi network in his backyard, which is quite large and extends in one direction. Which type of antenna would be the MOST suitable for Martin's needs?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.3",
      "choices": [
        {
          "id": "A",
          "text": "Parabolic"
        },
        {
          "id": "B",
          "text": "Yagi-Uda"
        },
        {
          "id": "C",
          "text": "Directional"
        },
        {
          "id": "D",
          "text": "Omnidirectional"
        }
      ],
      "answer": "C",
      "difficulty": "medium",
      "chapter": 2,
      "explanation": "**C. Directional** is correct. Directional antennas focus signals in a specific direction, making them ideal for providing coverage in a specific area like Martin's backyard that extends in one direction. Omnidirectional antennas radiate signals in all directions, which may not provide sufficient coverage in Martin's backyard, especially if it extends predominantly in one direction and/or being very large. While Yagi-Uda antennas are directional, they may not provide the focused coverage needed for Martin's backyard if it extends predominantly in one direction. Parabolic antennas are highly directional and typically used for long-distance point-to-point communication rather than providing coverage in a specific area like Martin's backyard."
    },
    {
      "id": 64,
      "stem": "Which of the following network devices is used to separate collision domains?",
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
          "text": "Hub"
        },
        {
          "id": "C",
          "text": "Access point"
        },
        {
          "id": "D",
          "text": "Bridge"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**D. Bridge** is correct. A bridge is networking hardware that forwards traffic between network segments at the data link layer (Layer 2) of the OSI model using MAC addresses. Each switchport on a bridge is a separate collision domain, but all switchports are in a common broadcast domain. A hub is a network hardware device for connecting multiple Ethernet devices together and making them act as a single network segment. A hub operates at the physical layer (Layer 1) of the OSI model. All devices connected by a hub are in a single collision domain and a single broadcast domain, therefore they must use half-duplex for communication and CSMA/CD. A wireless access point is a networking device that allows other Wi-Fi devices to connect to a wired network. A wireless access point operates at the physical layer (Layer 1) of the OSI model to extend the wired network into the wireless domain. A media converter is a networking device that transparently converts Ethernet or other communication protocols from one cable type to another type, such as from copper to fiber or twisted pair to coaxial. A media converter operates at the physical layer (Layer 1) of the OSI model."
    },
    {
      "id": 65,
      "stem": "What is the correct CIDR notation for a departmental subnet which requires 32 devices?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "/26"
        },
        {
          "id": "B",
          "text": "/25"
        },
        {
          "id": "C",
          "text": "/29"
        },
        {
          "id": "D",
          "text": "/28"
        }
      ],
      "answer": "A",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**A. /26** is correct. Since the Finance department needs 32 devices plus a network ID and broadcast IP, it will require 34 IP addresses. The smallest subnet that can fit 34 IPs is a /26 (64 IPs). A /26 will borrow 2 host bits and assign those to the network portion of the subnet mask. This would create a subnet with 2^6 available host IP addresses, or 64 total IP addresses. Of the 64 IP addresses, there are 62 available for clients to use, one for the network ID, and one for the broadcast address."
    },
    {
      "id": 66,
      "stem": "Which command will allow you to verify the MAC addresses have been learned by a switch?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "show ip interface"
        },
        {
          "id": "B",
          "text": "show arp"
        },
        {
          "id": "C",
          "text": "show interface"
        },
        {
          "id": "D",
          "text": "show mac-address-table"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 5,
      "explanation": "**D. show mac-address-table** is correct. The show mac-address-table command displays the MAC address table on a switch, which is useful for troubleshooting connectivity issues by verifying which MAC addresses are learned by the switch and their associated ports. The show interface command provides detailed information about the switch's interfaces. The show ip interface command shows IP-related information for interfaces. The show arp command displays the ARP table, which maps IP addresses to MAC addresses, but does not show the learned MAC addresses on the switch's ports."
    },
    {
      "id": 67,
      "stem": "A network administrator is troubleshooting connectivity issues in a large Cisco-based enterprise network. Which protocol should they use to obtain information about neighboring devices, including their device type, interface capabilities, and management IP addresses?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "STP"
        },
        {
          "id": "B",
          "text": "LLDP"
        },
        {
          "id": "C",
          "text": "SNMP"
        },
        {
          "id": "D",
          "text": "CDP"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**D. CDP** is correct. CDP (Cisco Discovery Protocol) is a proprietary protocol developed by Cisco that allows network devices to share information about their directly connected neighbors. It provides valuable information such as the device type, interface capabilities, and management IP addresses, which can assist in troubleshooting connectivity issues effectively. While LLDP (Link Layer Discovery Protocol) also serves a similar purpose and is a standardized alternative to CDP, the question specifies the use of Cisco products. STP (Spanning Tree Protocol) and SNMP (Simple Network Management Protocol) are not designed for discovering neighboring devices and obtaining detailed information about them."
    },
    {
      "id": 68,
      "stem": "A small law office has a network with three switches (8 ports), one hub (4 ports), and one router (2 ports). Switch 1 (switch port 8) is connected to an interface port (FastEthernet0/0) on the router. Switch 2 (switch port 8) and switch 3 (switch port 8) are connected to Switch 1 (switch ports 1 and 2). The hub has three computers plugged into it on ports 1, 2, and 3. The fourth port on the hub is connected to the router's other interface port (FastEthernet0/1). Based on the configuration described here, how many broadcast domains are there within this network?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "2"
        },
        {
          "id": "B",
          "text": "28"
        },
        {
          "id": "C",
          "text": "5"
        },
        {
          "id": "D",
          "text": "16"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 1,
      "explanation": "**A. 2** is correct. A broadcast domain is a logical division of a computer network in which all nodes can reach each other by broadcast at the data link layer. A broadcast domain can be within the same LAN segment, or it can be bridged to other LAN segments. Routers break up broadcast domains. Therefore there are two broadcast domains in this network - one for each side of the router (the three switches make up one broadcast domain, and the hub makes up the second broadcast domain)."
    },
    {
      "id": 69,
      "stem": "Which of the following remote access tools is a command-line terminal emulation program operating on port 23?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.4",
      "choices": [
        {
          "id": "A",
          "text": "VNC"
        },
        {
          "id": "B",
          "text": "RDP"
        },
        {
          "id": "C",
          "text": "SSH"
        },
        {
          "id": "D",
          "text": "Telnet"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**D. Telnet** is correct. Telnet is a TCP/IP application protocol supporting remote command-line administration of a host (terminal emulation). Telnet is unauthenticated, which means it sends data such as the username and password in plain text. For this reason, it should not be used, and SSH should be used instead. Telnet runs over TCP port 23. Virtual Network Computing (VNC) is a cross-platform screen sharing system that was created to remotely control another computer from a distance by a remote user from a secondary device as though they were sitting right in front of it. Secure Shell (SSH) uses port 22 to securely create communication sessions over the Internet for remote access to a server or system. Remote Desktop Protocol (RDP) uses port 3389 and is a proprietary protocol developed by Microsoft which provides a user with a graphical interface to connect to another computer over a network connection."
    },
    {
      "id": 70,
      "stem": "A network administrator is configuring a VLAN across multiple switches. The administrator wants to configure the VLAN once and have that configuration propagate to all of the network switches. Which of the following should the administrator do?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.2",
      "choices": [
        {
          "id": "A",
          "text": "Configure the switches to utilize VTP"
        },
        {
          "id": "B",
          "text": "Configure the switches to utilize STP"
        },
        {
          "id": "C",
          "text": "Configure the switches to utilize IGRP"
        },
        {
          "id": "D",
          "text": "Implement port bonding on the switches"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 2,
      "explanation": "**A. Configure the switches to utilize VTP** is correct. VLAN Trunking Protocol (VTP) shares VLAN information to all switches in a network. VTP enables you to configure the VLAN on a VTP server for centralized configuration and management. When you make a change to the VLAN configuration on a VTP server, the change is propagated to all switches in the VTP domain. The Spanning Tree Protocol (STP) is a network protocol that builds a loop-free logical topology for Ethernet networks to prevent bridge loops and the broadcast storms that result from them. STP is defined in the IEEE 802.1d standard. Port bonding, or link aggregation, is used to combine multiple physical interfaces into a single logical bonded interface for additional bandwidth or redundancy. Interior Gateway Routing Protocol (IGRP) is a distance vector interior gateway protocol (IGP) is used by routers to exchange routing data within an autonomous system. STP, port bonding, and IGRP are not used to share VLAN configuration information on a network."
    },
    {
      "id": 71,
      "stem": "What metric does OSPF use for route selection?",
      "domain": 2,
      "domain_title": "Network Implementation",
      "objective": "2.1",
      "choices": [
        {
          "id": "A",
          "text": "Load"
        },
        {
          "id": "B",
          "text": "Cost"
        },
        {
          "id": "C",
          "text": "Bandwidth"
        },
        {
          "id": "D",
          "text": "Hop count"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 2,
      "explanation": "**B. Cost** is correct. OSPF uses cost as its metric for route selection, which is calculated based on the bandwidth of the links. The lower the cost, the more preferred the route. This allows OSPF to select the most efficient path based on the link speeds. While OSPF's cost metric is influenced by bandwidth, \"bandwidth\" itself is not the metric OSPF uses directly. \"Load\" is not a metric used by OSPF for route selection; it primarily relies on cost, which is derived from link bandwidth. \"Hop count\" is the metric used by RIP, not OSPF."
    },
    {
      "id": 72,
      "stem": "What is the most efficient CIDR notation for a department's subnet that has 11 devices?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.7",
      "choices": [
        {
          "id": "A",
          "text": "/28"
        },
        {
          "id": "B",
          "text": "/25"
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
      "answer": "A",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**A. /28** is correct. Since the Marketing department has 11 devices plus a network ID and broadcast IP, it will require 13 IP addresses. The smallest subnet that can fit 13 IPs is a /28 (16 IPs). A /28 will borrow 4 host bits and assign those to the network portion of the subnet mask. This would create a subnet with 2^4 available host IP addresses, or 16 total IP addresses. Of the 16 IP addresses, there are 14 available for clients to use, one for the network ID, and one for the broadcast address."
    },
    {
      "id": 73,
      "stem": "You are working as a network technician and need to create several Cat 7 network cables to run between different computers and the network jacks on the wall. The connections between the switch, the patch panel, and the wall jacks have already been installed and tested. Which of the following tools would NOT be necessary to complete this task?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "Punchdown tool"
        },
        {
          "id": "B",
          "text": "Cable tester"
        },
        {
          "id": "C",
          "text": "Cable crimper"
        },
        {
          "id": "D",
          "text": "Wire stripper"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**A. Punchdown tool** is correct. A punchdown tool is used to connect a network cable (such as Cat 7) to a patch panel, 110-block, or the inside portion of a wall jack, therefore it is not needed for this task. A wire stripper is used to remove the outer plastic shielding from the Cat 5e cable so that you can reach the inner wiring pairs. The cable tester is used to verify the electrical connections in a twisted pair or coaxial cable. A cable crimper is used to join the internal wires of a twisted pair cable with metallic pins houses inside a plastic connector, such as an RJ-45 connector."
    },
    {
      "id": 74,
      "stem": "Which of the following tools is used to identify why an 802.11g network is intermittently dropping network traffic?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "Tone generator and probe"
        },
        {
          "id": "B",
          "text": "WiFi analyzer"
        },
        {
          "id": "C",
          "text": "Multimeter"
        },
        {
          "id": "D",
          "text": "Cable tester"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**B. WiFi analyzer** is correct. A WiFi analyzer can determine the wireless network's signal strength, the frequencies in use, and any possible radio frequency interference. Based on the issue described in the question, the network may have dead zones that could be fixed by adding additional access points to increase the network's wireless coverage. Another possible issue could be radio frequency interference from other devices, which a WiFi analyzer could help identify."
    },
    {
      "id": 75,
      "stem": "What port number does SMTP TLS utilize?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.4",
      "choices": [
        {
          "id": "A",
          "text": "993"
        },
        {
          "id": "B",
          "text": "587"
        },
        {
          "id": "C",
          "text": "995"
        },
        {
          "id": "D",
          "text": "25"
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**B. 587** is correct. The Simple Mail Transfer Protocol (SMTP) TLS uses port 587 and is an internet standard communication protocol for electronic mail transmission. The Simple Mail Transfer Protocol (SMTP) uses port 25 and is an internet standard communication protocol for electronic mail transmission. Post Office Protocol version 3 over SSL (POP3 over SSL) uses port 995 and is an application-layer Internet standard protocol used by e-mail clients to retrieve e-mail from a mail server that operates using an SSL or TLS encrypted tunnel. Internet Message Access Protocol (IMAP) over SSL uses port 993 and is an Internet standard protocol used by email clients to retrieve email messages from a mail server over a TCP/IP connection."
    },
    {
      "id": 76,
      "stem": "Which command can allow you to find the layer 3 hops to a remote destination?",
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
          "text": "traceroute"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 5,
      "explanation": "**D. traceroute** is correct. Traceroute will determine every hop between the host and the destination using ICMP. Traceroute is used for Linux and UNIX systems. Tracert is used for Windows systems. The traceroute command will issue a series of pings from the host to the destination, incrementing the time to live (TTL) by one each time. As each packet passes through a router or firewall, the TTL is decreased by one. If the TTL for a packet reaches zero, it will send an error message back to the host. By doing this, the host can map out each hop in the network from the host to the destination. The netstat command is used to display the network statistics. The nslookup command is used to display and troubleshoot DNS records. The ping command is used to test the end to end connectivity between a host and a destination. The netstat, nslookup, and ping commands cannot be used to find the layer 3 hops to a remote destination."
    },
    {
      "id": 77,
      "stem": "In a newly expanded network segment, users report intermittent network connectivity issues. The network team discovers that some network devices occasionally lose connections to shared resources. What should be checked FIRST to identify the cause of these connectivity issues?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.3",
      "choices": [
        {
          "id": "A",
          "text": "Potential Duplicate IP addresses"
        },
        {
          "id": "B",
          "text": "Switch port configuration"
        },
        {
          "id": "C",
          "text": "Power over Ethernet (PoE) settings"
        },
        {
          "id": "D",
          "text": "Speed and duplex settings"
        }
      ],
      "answer": "A",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**A. Potential Duplicate IP addresses** is correct. Duplicate IP addresses can cause intermittent connectivity issues as the network might route traffic unpredictably between the devices sharing the same IP. Speed and duplex settings and PoE settings can cause issues but are less likely to result in intermittent connectivity. Switch port configuration could restrict access but would typically either allow or block connectivity consistently, not intermittently."
    },
    {
      "id": 78,
      "stem": "Which step in the troubleshooting methodology involves identifying changes made to the network configuration before the issue arose?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.1",
      "choices": [
        {
          "id": "A",
          "text": "Establish a theory of probable cause"
        },
        {
          "id": "B",
          "text": "Implement the solution or escalate as necessary"
        },
        {
          "id": "C",
          "text": "Document findings, actions, and outcomes"
        },
        {
          "id": "D",
          "text": "Test the theory to determine the cause"
        }
      ],
      "answer": "A",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**A. Establish a theory of probable cause** is correct. Establishing a theory of probable cause involves gathering information from the user and identifying any changes made to the network configuration before the issue occurred. This is crucial as it helps narrow down potential causes and directs further troubleshooting efforts effectively. The other options are part of the subsequent steps: once a probable cause is identified, it's tested to confirm it's the actual cause, then a solution is implemented or escalated if necessary, and finally, findings, actions, and outcomes are documented."
    },
    {
      "id": 79,
      "stem": "Which type of DNS record specifies a host and port to use for a instant messaging services?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.4",
      "choices": [
        {
          "id": "A",
          "text": "SRV"
        },
        {
          "id": "B",
          "text": "TXT"
        },
        {
          "id": "C",
          "text": "PTR"
        },
        {
          "id": "D",
          "text": "SOA"
        }
      ],
      "answer": "A",
      "difficulty": "easy",
      "chapter": 3,
      "explanation": "**A. SRV** is correct. A DNS service (SRV) record specifies a host and port for specific services such as voice over IP (VoIP), instant messaging, and others. PTR records are used for the Reverse DNS (Domain Name System) lookup. Using the IP address, you can get the associated domain/hostname. An A record should exist for every PTR record. A Start of Authority (SOA) resource record indicates which Domain Name Server (DNS) is the best source of information for the specified domain. The DNS text (TXT) record lets a domain administrator enter text into the Domain Name Systems. The TXT record was originally intended as a place for human-readable notes. However, now it is also possible to put some machine-readable data into TXT records."
    },
    {
      "id": 80,
      "stem": "You are deploying a 50 Power over Ethernet (PoE) cameras across the corporate campus. After installing and attempting to power up the cameras, you notice that some cameras are not powering on, despite being properly connected to the PoE switch. What is the most likely cause of the issue ?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.2",
      "choices": [
        {
          "id": "A",
          "text": "The cameras require a higher PoE standard than the switch supports."
        },
        {
          "id": "B",
          "text": "The switch is not PoE-capable."
        },
        {
          "id": "C",
          "text": "The Ethernet cables are too long, causing power loss over distance."
        },
        {
          "id": "D",
          "text": "The PoE switch has exceeded its power budget."
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**D. The PoE switch has exceeded its power budget.** is correct. The switch exceeding its power budget means that the total power required by all connected PoE devices exceeds what the switch can supply. This is the most common reason for some devices not powering on in a PoE setup. Power loss over distance can affect PoE, however it does not typically prevent devices from powering on if they are within the supported distance range. If the cameras required a higher PoE standard, this issue would affect all cameras uniformly, not just some. Since some cameras are powering on, it indicates the switch is PoE-capable."
    },
    {
      "id": 81,
      "stem": "You work for a bank interested in moving some of its operations to the cloud, but it is worried about security. You recently discovered an organization called CloudBank that was formed by 15 local banks as a way for them to build a secure cloud-based environment that can be accessed by the 15 member banks. Which cloud model BEST describes the cloud created by CloudBank?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.3",
      "choices": [
        {
          "id": "A",
          "text": "Hybrid cloud"
        },
        {
          "id": "B",
          "text": "Private cloud"
        },
        {
          "id": "C",
          "text": "Community cloud"
        },
        {
          "id": "D",
          "text": "Public cloud"
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 1,
      "explanation": "**C. Community cloud** is correct. Community Cloud is another type of cloud computing in which the cloud setup is shared manually among different organizations that belong to the same community or area. A multi-tenant setup is developed using the cloud among different organizations belonging to a particular community or group with similar computing concerns. For joint business organizations, ventures, research organizations, and tenders, a community cloud is an appropriate solution. Based on the description of 15 member banks coming together to create the CloudBank organization and its cloud computing environment, a community cloud model is most likely described."
    },
    {
      "id": 82,
      "stem": "In which type of non-technical attack does an attacker attempt to trick a user into providing sensitive information?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.2",
      "choices": [
        {
          "id": "A",
          "text": "Bluesnarfing"
        },
        {
          "id": "B",
          "text": "On-path"
        },
        {
          "id": "C",
          "text": "Evil twin"
        },
        {
          "id": "D",
          "text": "Social engineering"
        }
      ],
      "answer": "D",
      "difficulty": "medium",
      "chapter": 4,
      "explanation": "**D. Social engineering** is correct. Social engineering is the art of convincing people to reveal confidential information to the intruder. Bluesnarfing is the unauthorized access of information from a wireless device through a Bluetooth connection. Bluesnarfing is a technical exploit, not one that relies on tricking a user like social engineering would. An on-path attack, formerly known as a man-in-the-middle attack, is a technical method used by attackers to place themselves between a victim's client and a server to intercept or modify communications between the two devices. This is another form of technical attack and it does not rely on tricking a user. An evil twin a rogue wireless access point that masquerades as a legitimate Wi-Fi access point so that an attacker can gather personal or corporate information without the end-user's knowledge. An evil twin is another technical means of attack that could be combined with an on-path attack to collect sensitive information from a victim. The best answer, though, still is a social engineering attack since those manipulate and trick a user into directly providing sensitive information to an attacker."
    },
    {
      "id": 83,
      "stem": "Which tool is most effective for determining the signal strength, channel use, and interference for wireless signals?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "Cable tester"
        },
        {
          "id": "B",
          "text": "WiFi analyzer"
        },
        {
          "id": "C",
          "text": "Multimeter"
        },
        {
          "id": "D",
          "text": "Spectrum analyzer"
        }
      ],
      "answer": "B",
      "difficulty": "medium",
      "chapter": 5,
      "explanation": "**B. WiFi analyzer** is correct. A WiFi analyzer is specifically designed to scan and analyze WiFi networks, providing detailed information on signal strength, channel utilization, and potential interference. Options, such as a multimeter, spectrum analyzer, and cable tester, are not tailored for WiFi signal analysis and would not provide the necessary insights for troubleshooting WiFi connectivity issues in a complex office environment."
    },
    {
      "id": 84,
      "stem": "What is configuration drift in the context of network management?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.8",
      "choices": [
        {
          "id": "A",
          "text": "The automatic synchronization of network configurations across all devices."
        },
        {
          "id": "B",
          "text": "The gradual misalignment of network device configurations from their intended state."
        },
        {
          "id": "C",
          "text": "The process of intentionally modifying network configurations to improve performance."
        },
        {
          "id": "D",
          "text": "The practice of regularly backing up network configurations to prevent data loss."
        }
      ],
      "answer": "B",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**B. The gradual misalignment of network device configurations from their intended state.** is correct. Configuration drift refers to the unintentional and gradual misalignment of network device configurations from their intended state. It occurs when changes are made to network configurations without proper documentation or control, leading to inconsistencies and potential issues. It is not intentional modifications for performance improvement. Automatic synchronization, which is not specifically related to configuration drift. The practice of backing up configurations is important, but not directly related to configuration drift."
    },
    {
      "id": 85,
      "stem": "An unhappy employee has installed a keylogger onto some of the product team's workstations. She captures other employee’s credentials and posts them on the dark web. How would you best classify this threat actor?",
      "domain": 4,
      "domain_title": "Network Security",
      "objective": "4.2",
      "choices": [
        {
          "id": "A",
          "text": "Social engineering"
        },
        {
          "id": "B",
          "text": "Denial-of-service"
        },
        {
          "id": "C",
          "text": "Logic bomb"
        },
        {
          "id": "D",
          "text": "Insider threat"
        }
      ],
      "answer": "D",
      "difficulty": "hard",
      "chapter": 4,
      "explanation": "**D. Insider threat** is correct. The unhappy employee is considered an insider threat in this scenario. An insider threat is a malicious threat to an organization that comes from people within the organization, such as employees, former employees, contractors, or business associates, who have inside information concerning the organization's security practices, data, and computer systems. Regardless of her method of stealing the information, the key to this question resides in the fact that she is an employee of the company doing something malicious which places her into the category of an insider threat. A Logic Bomb is a piece of often malicious code that is intentionally inserted into software that is activated upon the host network only when certain conditions are met. A denial-of-service attack is a cyber-attack in which the perpetrator seeks to make a machine or network resource unavailable to its intended users by temporarily or indefinitely disrupting services of a host connected to the Internet. Social engineering is the art of convincing people to reveal confidential information to the intruder."
    },
    {
      "id": 86,
      "stem": "What is the output of the dig command?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "The physical address of the server hosting \"example.com.\""
        },
        {
          "id": "B",
          "text": "A detailed report of the network's current bandwidth usage."
        },
        {
          "id": "C",
          "text": "A list of all active connections on the network."
        },
        {
          "id": "D",
          "text": "The IP address associated with \"example.com.\""
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 5,
      "explanation": "**D. The IP address associated with \"example.com.\"** is correct. When using the \"dig\" command to query a DNS server for a specific domain, such as \"example.com,\" the expected output is the IP address associated with that domain. This command is used for DNS troubleshooting and provides information on how a domain name resolves to its IP address. A list of all active connections on the network is not related to DNS queries and would not be displayed by the \"dig\" command. The physical address of the server hosting \"example.com\" is not information provided by DNS resolution processes like those performed by the \"dig\" command. A detailed report of the network's current bandwidth usage is unrelated to DNS queries and would not be obtained using the \"dig\" command."
    },
    {
      "id": 87,
      "stem": "Which of the following ports are used to provide secure remote connection sessions over the Internet?",
      "domain": 1,
      "domain_title": "Networking Concepts",
      "objective": "1.4",
      "choices": [
        {
          "id": "A",
          "text": "23"
        },
        {
          "id": "B",
          "text": "80"
        },
        {
          "id": "C",
          "text": "25"
        },
        {
          "id": "D",
          "text": "22"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 1,
      "explanation": "**D. 22** is correct. Secure Shell (SSH) uses port 22 to securely create communication sessions over the Internet for remote access to a server or system. Telnet uses port 23 to provide a bidirectional interactive text-oriented communication facility using a virtual terminal connection, but sends its data in plaintext making it an insecure protocol. The Simple Mail Transfer Protocol (SMTP) uses port 25 and is an internet standard communication protocol for electronic mail transmission. The Hypertext Transfer Protocol (HTTP) uses port 80 and is an application layer protocol for distributed, collaborative, hypermedia information systems using unencrypted data transfer."
    },
    {
      "id": 88,
      "stem": "Mathan has just purchased a domain name and created an A record to bind his domain name to an IP address. Which of the following tools should he use to verify the record was created properly?",
      "domain": 5,
      "domain_title": "Network Troubleshooting",
      "objective": "5.5",
      "choices": [
        {
          "id": "A",
          "text": "ipconfig"
        },
        {
          "id": "B",
          "text": "tcpdump"
        },
        {
          "id": "C",
          "text": "dig"
        },
        {
          "id": "D",
          "text": "arp"
        }
      ],
      "answer": "C",
      "difficulty": "hard",
      "chapter": 5,
      "explanation": "**C. dig** is correct. The dig command is used to query the domain name system (DNS) to obtain information about host addresses, mail exchanges, nameservers, and related information. The arp command is used to view and modify the local address resolution protocol (ARP) cache of a device, which contains recently resolved MAC addresses of IP hosts on the network. The tcpdump tool is a text-based packet capture and analysis tool that can capture packets and display the contents of a packet capture (pcap) file. The ipconfig command is used on Windows devices to display the current TCP/IP network configuration and refresh the DHCP and DNS settings on a given host."
    },
    {
      "id": 89,
      "stem": "A company-wide audit revealed employees are using company laptops and desktops for personal use. To prevent this from occurring, which company document should contain the phrase “Company-owned IT assets are to be used to perform authorized company business only\"?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "3.1",
      "choices": [
        {
          "id": "A",
          "text": "MOU"
        },
        {
          "id": "B",
          "text": "AUP"
        },
        {
          "id": "C",
          "text": "SLA"
        },
        {
          "id": "D",
          "text": "NDA"
        }
      ],
      "answer": "B",
      "difficulty": "hard",
      "chapter": 3,
      "explanation": "**B. AUP** is correct. Acceptable Use Policy dictates what types of actions an employee can or cannot do with company-issued IT equipment. An acceptable use policy (AUP) is a set of rules applied by the owner, creator, or administrator of a network, website, or service, that restrict the ways in which the network, website, or system may be used and sets guidelines as to how it should be used. A memorandum of understanding (MOU) is important because it defines the responsibilities of each party in an agreement, provides the scope and authority of the agreement, clarifies terms, and outlines compliance issues. A non-disclosure agreement (NDA) is a legal contract or part of a contract between at least two parties that outlines confidential material, knowledge, or information that the parties wish to share with one another for certain purposes, but wish to restrict access to. A service level agreement (SLA) is a commitment between a service provider and a client for particular aspects of the service, such as quality, availability, or responsibilities."
    },
    {
      "id": 90,
      "stem": "What benefit does network segmentation provide?",
      "domain": 3,
      "domain_title": "Network Operations",
      "objective": "4.1",
      "choices": [
        {
          "id": "A",
          "text": "Port mirroring"
        },
        {
          "id": "B",
          "text": "Link aggregation"
        },
        {
          "id": "C",
          "text": "High availability through redundancy"
        },
        {
          "id": "D",
          "text": "Security through isolation"
        }
      ],
      "answer": "D",
      "difficulty": "easy",
      "chapter": 4,
      "explanation": "**D. Security through isolation** is correct. Network segmentation in computer networking is the act of splitting a computer network into subnetworks, each being a network segment. Advantages of such splitting are primarily for increasing performance and improving security through isolation. Link aggregation is the combining of multiple network connections in parallel by any of several methods, in order to increase throughput beyond what a single connection could sustain, to provide redundancy in case one of the links should fail, or both. Port mirroring is used on a network switch to send a copy of network packets seen on one switch port to a network monitoring connection on another switch port. Redundancy is an operational requirement of the data center that refers to the duplication of certain components or functions of a system so that if they fail or need to be taken down for maintenance, others can take over while maintaining high availability of your network and systems. Network segmentation, by itself, does not provide link aggregation, port mirroring, or additional redundancy."
    }
  ],
  "review_ids": [
    7,
    9,
    14,
    15,
    23,
    25,
    30,
    32,
    37,
    38,
    41,
    42,
    46,
    53,
    55,
    56,
    59,
    61,
    64,
    67,
    71,
    72,
    77,
    79,
    83,
    86,
    89
  ]
}
