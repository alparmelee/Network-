/** Fake CLI outputs for section 5.5 command simulators (client-side only). */
(function () {
  const HOST = "10.0.0.50";
  const GATEWAY = "10.0.0.1";
  const DNS = "10.0.0.2";

  function firstArg(line) {
    const parts = line.trim().split(/\s+/);
    return parts.slice(1).join(" ") || "";
  }

  function helpSoftware() {
    return [
      "Software tools simulator — try:",
      "  ping 8.8.8.8",
      "  tracert 8.8.8.8",
      "  nslookup diontraining.com",
      "  dig diontraining.com",
      "  ipconfig",
      "  ipconfig /all",
      "  arp -a",
      "  netstat -an",
      "  nmap -sV 10.0.0.0/24",
      "  tcpdump -i eth0",
      "Type a command or click an example on the right.",
    ].join("\n");
  }

  function helpDevice() {
    return [
      "Device command simulator — try:",
      "  show mac address-table",
      "  show ip route",
      "  show interfaces",
      "  show running-config",
      "  show arp",
      "  show vlan brief",
      "  show power inline",
      "Type a command or click an example on the right.",
    ].join("\n");
  }

  const SOFTWARE = [
    {
      key: "help",
      test: (line) => /^(help|\?)$/i.test(line.trim()),
      output: () => helpSoftware(),
    },
    {
      key: "ping",
      test: (line) => /^ping(\s|$)/i.test(line),
      example: "ping 8.8.8.8",
      output: (line) => {
        const target = firstArg(line) || "8.8.8.8";
        return [
          `Pinging ${target} with 32 bytes of data:`,
          `Reply from ${target}: bytes=32 time=14ms TTL=117`,
          `Reply from ${target}: bytes=32 time=13ms TTL=117`,
          `Reply from ${target}: bytes=32 time=15ms TTL=117`,
          `Reply from ${target}: bytes=32 time=14ms TTL=117`,
          "",
          `Ping statistics for ${target}:`,
          "    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),",
          "Approximate round trip times in milli-seconds:",
          "    Minimum = 13ms, Maximum = 15ms, Average = 14ms",
        ].join("\n");
      },
    },
    {
      key: "tracert",
      test: (line) => /^(tracert|traceroute)(\s|$)/i.test(line),
      example: "tracert 8.8.8.8",
      output: (line) => {
        const target = firstArg(line) || "8.8.8.8";
        return [
          `Tracing route to ${target} over a maximum of 30 hops:`,
          "",
          "  1    <1 ms    <1 ms    <1 ms  10.0.0.1",
          "  2    12 ms    11 ms    12 ms  198.51.100.1",
          "  3    14 ms    13 ms    14 ms  8.8.8.8",
          "",
          "Trace complete.",
        ].join("\n");
      },
    },
    {
      key: "nslookup",
      test: (line) => /^nslookup(\s|$)/i.test(line),
      example: "nslookup diontraining.com",
      output: (line) => {
        const name = firstArg(line) || "diontraining.com";
        return [
          "Server:  dns.study.local",
          `Address:  ${DNS}`,
          "",
          `Name:    ${name}`,
          "Address:  203.0.113.10",
        ].join("\n");
      },
    },
    {
      key: "dig",
      test: (line) => /^dig(\s|$)/i.test(line),
      example: "dig diontraining.com",
      output: (line) => {
        const name = firstArg(line) || "diontraining.com";
        return [
          `; <<>> DiG 9.18 <<>> ${name}`,
          ";; ANSWER SECTION:",
          `${name}.     300    IN    A    203.0.113.10`,
          "",
          ";; Query time: 12 msec",
        ].join("\n");
      },
    },
    {
      key: "ipconfig",
      test: (line) => /^ipconfig(\s|$)/i.test(line) || /^ifconfig(\s|$)/i.test(line) || /^ip addr(\s|$)/i.test(line),
      example: "ipconfig /all",
      output: (line) => {
        const all = /\/all|addr/i.test(line);
        const base = [
          "Windows IP Configuration",
          "",
          "Ethernet adapter Ethernet0:",
          `   IPv4 Address. . . . . . . . . . . : ${HOST}`,
          "   Subnet Mask . . . . . . . . . . . : 255.255.255.0",
          `   Default Gateway . . . . . . . . . : ${GATEWAY}`,
          `   DNS Servers . . . . . . . . . . . : ${DNS}`,
        ];
        if (!all) return base.join("\n");
        return [
          ...base,
          "   Physical Address. . . . . . . . . : 00-1A-2B-3C-4D-5E",
          "   DHCP Enabled. . . . . . . . . . . : Yes",
          "   Autoconfiguration Enabled . . . . : Yes",
        ].join("\n");
      },
    },
    {
      key: "arp",
      test: (line) => /^arp(\s|$)/i.test(line),
      example: "arp -a",
      output: () =>
        [
          "Interface: 10.0.0.50 --- 0x5",
          "  Internet Address      Physical Address      Type",
          `  ${GATEWAY}           00-aa-00-62-c6-09     dynamic`,
          "  10.0.0.25             00-1b-44-11-3a-b7     dynamic",
          "  10.0.0.30             00-1c-42-90-12-8f     dynamic",
        ].join("\n"),
    },
    {
      key: "netstat",
      test: (line) => /^netstat(\s|$)/i.test(line),
      example: "netstat -an",
      output: () =>
        [
          "Active Connections",
          "",
          "  Proto  Local Address          Foreign Address        State",
          `  TCP    ${HOST}:50412           203.0.113.10:443       ESTABLISHED`,
          `  TCP    ${HOST}:49152           ${DNS}:53              TIME_WAIT`,
          "  UDP    0.0.0.0:5353           *:*",
        ].join("\n"),
    },
    {
      key: "nmap",
      test: (line) => /^nmap(\s|$)/i.test(line),
      example: "nmap -sV 10.0.0.0/24",
      output: () =>
        [
          "Starting Nmap 7.94 ( https://nmap.org )",
          "Nmap scan report for 10.0.0.25",
          "Host is up (0.0020s latency).",
          "PORT    STATE SERVICE  VERSION",
          "22/tcp  open  ssh      OpenSSH 8.9",
          "80/tcp  open  http     nginx 1.24",
          "443/tcp open  ssl/http nginx 1.24",
          "",
          "Nmap done: 256 IP addresses (4 hosts up) scanned in 8.42 seconds",
        ].join("\n"),
    },
    {
      key: "tcpdump",
      test: (line) => /^tcpdump(\s|$)/i.test(line),
      example: "tcpdump -i eth0",
      output: () =>
        [
          "tcpdump: verbose output suppressed, use -v[v]... for full protocol decode",
          "listening on eth0, link-type EN10MB, capture size 262144 bytes",
          `${new Date().toLocaleTimeString()}.123456 IP ${HOST}.50412 > 203.0.113.10.443: Flags [P.], seq 1:120, ack 1`,
          `${new Date().toLocaleTimeString()}.234567 IP 203.0.113.10.443 > ${HOST}.50412: Flags [.], ack 120`,
          "^C",
          "2 packets captured",
        ].join("\n"),
    },
    {
      key: "clear",
      test: (line) => /^clear$/i.test(line.trim()),
      output: () => "",
      clear: true,
    },
  ];

  const DEVICE = [
    {
      key: "help",
      test: (line) => /^(help|\?)$/i.test(line.trim()),
      output: () => helpDevice(),
    },
    {
      key: "show mac-address-table",
      test: (line) => /^show (mac address-table|mac-address-table)/i.test(line),
      example: "show mac address-table",
      output: () =>
        [
          "          Mac Address Table",
          "-------------------------------------------",
          "Vlan    Mac Address       Type        Ports",
          "----    -----------       --------    -----",
          "   1    001a.2b3c.4d5e    DYNAMIC     Gi0/1",
          "   1    001b.4411.3ab7    DYNAMIC     Gi0/2",
          "  10    001c.4290.128f    DYNAMIC     Gi0/3",
          "-------------------------------------------",
        ].join("\n"),
    },
    {
      key: "show route",
      test: (line) => /^show (ip route|route)/i.test(line),
      example: "show ip route",
      output: () =>
        [
          "Codes: C - connected, S - static, O - OSPF",
          "",
          "Gateway of last resort is 10.0.0.1 to network 0.0.0.0",
          "",
          "C    10.0.0.0/24 is directly connected, Vlan1",
          "S    192.168.50.0/24 [1/0] via 10.0.0.1",
          "O    172.16.0.0/16 [110/20] via 10.0.0.1, 00:12:34, Vlan1",
        ].join("\n"),
    },
    {
      key: "show interface",
      test: (line) => /^show (interfaces|interface)/i.test(line),
      example: "show interfaces",
      output: () =>
        [
          "GigabitEthernet0/1 is up, line protocol is up",
          "  Hardware is Gigabit Ethernet, address is 001a.2b3c.4d5e",
          "  Full-duplex, 1000Mb/s, media type is RJ45",
          "  Input errors: 0, CRC: 0, collisions: 0",
          "  Output errors: 0, drops: 0",
        ].join("\n"),
    },
    {
      key: "show config",
      test: (line) => /^show (running-config|config)/i.test(line),
      example: "show running-config",
      output: () =>
        [
          "! Running configuration",
          "hostname SW-Study",
          "vlan 10",
          " name Sales",
          "interface GigabitEthernet0/1",
          " switchport mode access",
          " switchport access vlan 10",
        ].join("\n"),
    },
    {
      key: "show arp",
      test: (line) => /^show arp/i.test(line),
      example: "show arp",
      output: () =>
        [
          "Protocol  Address          Age (min)  Hardware Addr   Type  Interface",
          `Internet  ${GATEWAY}              5   00aa.0062.c609  ARPA  Vlan1`,
          `Internet  ${HOST}                 -   001a.2b3c.4d5e  ARPA  Vlan1`,
        ].join("\n"),
    },
    {
      key: "show vlan",
      test: (line) => /^show vlan/i.test(line),
      example: "show vlan brief",
      output: () =>
        [
          "VLAN Name                             Status    Ports",
          "---- -------------------------------- --------- ---------------",
          "1    default                          active    Gi0/24",
          "10   Sales                            active    Gi0/1, Gi0/2",
          "20   Guest                            active    Gi0/3",
        ].join("\n"),
    },
    {
      key: "show power",
      test: (line) => /^show power/i.test(line),
      example: "show power inline",
      output: () =>
        [
          "Available:370.0(w)  Used:60.5(w)  Remaining:309.5(w)",
          "",
          "Interface Admin  Oper       Power   Device              Class",
          "--------- ------ ---------- ------- ------------------- -----",
          "Gi0/2     auto   on         15.4 W  IP Phone 7960       3",
          "Gi0/3     auto   on         30.0 W  WAP-Study           4",
        ].join("\n"),
    },
    {
      key: "clear",
      test: (line) => /^clear$/i.test(line.trim()),
      output: () => "",
      clear: true,
    },
  ];

  function run(mode, line) {
    const bank = mode === "device" ? DEVICE : SOFTWARE;
    const trimmed = line.trim();
    if (!trimmed) return { key: null, output: "", clear: false };
    for (const entry of bank) {
      if (entry.test(trimmed)) {
        return {
          key: entry.key,
          output: entry.output(trimmed),
          clear: Boolean(entry.clear),
        };
      }
    }
    return {
      key: null,
      output: `Unknown command: ${trimmed}\nType help for examples.`,
      clear: false,
      error: true,
    };
  }

  function examples(mode) {
    const bank = mode === "device" ? DEVICE : SOFTWARE;
    return bank.filter((entry) => entry.example).map((entry) => ({
      key: entry.key,
      example: entry.example,
    }));
  }

  function prompt(mode) {
    return mode === "device" ? "SW-Study#" : "C:\\Users\\Student>";
  }

  function welcome(mode) {
    return mode === "device"
      ? "Cisco IOS simulator (educational). Not connected to real equipment."
      : "Windows/Linux CLI simulator (educational). Commands run locally in your browser.";
  }

  window.COMMAND_SIMULATOR = { run, examples, prompt, welcome };
})();