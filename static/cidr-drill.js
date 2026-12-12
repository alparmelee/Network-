/* global window */
(() => {
  const TYPES = [
    { id: "network_id", label: "Network ID from host + prefix" },
    { id: "broadcast", label: "Broadcast address" },
    { id: "first_host", label: "First usable host" },
    { id: "last_host", label: "Last usable host" },
    { id: "usable_hosts", label: "Usable host count" },
    { id: "total_addresses", label: "Total addresses in subnet" },
    { id: "prefix_for_devices", label: "Prefix for N devices (Dion-style)" },
    { id: "mask_dotted", label: "Subnet mask (dotted decimal) for prefix" },
    { id: "prefix_from_mask", label: "CIDR prefix from subnet mask" },
    { id: "host_in_subnet", label: "Is this host in the subnet?" },
    { id: "subnet_count", label: "How many equal subnets?" },
    { id: "subnet_network_index", label: "Network ID of subnet number N" },
    { id: "child_cidr_in_parent", label: "Child CIDR inside a parent block" },
    { id: "valid_gateway", label: "Valid default gateway for a host" },
  ];

  function randInt(rng, min, max) {
    return min + Math.floor(rng() * (max - min + 1));
  }

  function pick(rng, list) {
    return list[randInt(rng, 0, list.length - 1)];
  }

  function ipv4ToInt(ip) {
    const p = ip.split(".").map(Number);
    if (p.length !== 4 || p.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return null;
    return ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
  }

  function intToIpv4(n) {
    const x = n >>> 0;
    return [
      (x >>> 24) & 255,
      (x >>> 16) & 255,
      (x >>> 8) & 255,
      x & 255,
    ].join(".");
  }

  function maskInt(prefix) {
    if (prefix <= 0) return 0;
    if (prefix >= 32) return 0xffffffff;
    return (0xffffffff << (32 - prefix)) >>> 0;
  }

  function networkInt(ipInt, prefix) {
    return (ipInt & maskInt(prefix)) >>> 0;
  }

  function broadcastInt(ipInt, prefix) {
    return (networkInt(ipInt, prefix) | (~maskInt(prefix) >>> 0)) >>> 0;
  }

  function blockSize(prefix) {
    return 2 ** (32 - prefix);
  }

  function usableHostCount(prefix) {
    const total = blockSize(prefix);
    if (prefix === 32) return 0;
    if (prefix === 31) return 2; // exam sometimes treats /31 as 2 point-to-point
    return total - 2;
  }

  function prefixForTotalAddresses(totalNeeded) {
    let hostBits = 0;
    while (2 ** hostBits < totalNeeded) hostBits += 1;
    return 32 - hostBits;
  }

  function prefixForUsableHosts(usable) {
    if (usable <= 0) return 32;
    return prefixForTotalAddresses(usable + 2);
  }

  function prefixForDeviceCount(devices) {
    return prefixForTotalAddresses(devices + 2);
  }

  function maskDotted(prefix) {
    return intToIpv4(maskInt(prefix));
  }

  function prefixFromMaskString(mask) {
    const bits = ipv4ToInt(mask);
    if (bits == null) return null;
    let count = 0;
    let seenZero = false;
    for (let i = 31; i >= 0; i -= 1) {
      const bit = (bits >>> i) & 1;
      if (bit === 1) {
        if (seenZero) return null;
        count += 1;
      } else {
        seenZero = true;
      }
    }
    return count;
  }

  function randomHostInSubnet(rng, prefix, baseNetworkInt) {
    const size = blockSize(prefix);
    const first = baseNetworkInt + (prefix >= 31 ? 0 : 1);
    const last = baseNetworkInt + size - (prefix >= 31 ? 1 : 2);
    if (last < first) return intToIpv4(baseNetworkInt);
    const offset = randInt(rng, first, last);
    return intToIpv4(offset);
  }

  function randomPrivateNetwork(rng, prefix) {
    const kind = randInt(rng, 0, 2);
    let base;
    if (kind === 0) {
      const b = randInt(rng, 0, 255);
      const c = randInt(rng, 0, 255);
      base = ipv4ToInt(`10.${b}.${c}.0`);
    } else if (kind === 1) {
      const b = randInt(rng, 16, 31);
      const c = randInt(rng, 0, 255);
      base = ipv4ToInt(`172.${b}.${c}.0`);
    } else {
      const b = randInt(rng, 0, 255);
      base = ipv4ToInt(`192.168.${b}.0`);
    }
    const aligned = networkInt(base, prefix);
    return { networkInt: aligned, network: intToIpv4(aligned) };
  }

  function randomPrefix(rng, min = 20, max = 30) {
    return randInt(rng, min, max);
  }

  function shuffleChoices(rng, choices, answerId) {
    const copy = [...choices];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    const ids = ["A", "B", "C", "D"];
    let answerKey = "A";
    copy.forEach((c, index) => {
      const id = ids[index];
      if (c._correct) answerKey = id;
      c.id = id;
      delete c._correct;
    });
    return { choices: copy, answer: answerKey };
  }

  function makeChoices(rng, correctText, distractors) {
    const pool = [correctText, ...distractors.filter((d) => d && d !== correctText)];
    const unique = [...new Set(pool)];
    while (unique.length < 4) {
      const nudge = randInt(rng, 1, 4);
      const extra = correctText.replace(/\d+$/, (m) => String(Number(m) + nudge));
      if (!unique.includes(extra)) unique.push(extra);
      else unique.push(`${correctText} (alt)`);
    }
    const trimmed = unique.slice(0, 4);
    const raw = trimmed.map((text, index) => ({
      text,
      _correct: index === 0,
    }));
    return shuffleChoices(rng, raw, "A");
  }

  function ipDistractors(rng, correctIp, prefix, kind) {
    const ip = ipv4ToInt(correctIp);
    const size = blockSize(prefix);
    const net = networkInt(ip, prefix);
    const bcast = broadcastInt(ip, prefix);
    const candidates = [
      intToIpv4(net),
      intToIpv4(bcast),
      intToIpv4(net + 1),
      intToIpv4(bcast - 1),
      intToIpv4(net + size),
      intToIpv4(net - size),
      intToIpv4(net + randInt(rng, 2, Math.max(2, size - 2))),
    ].filter((a) => a !== correctIp);
    return [...new Set(candidates)].slice(0, 3);
  }

  function prefixDistractors(rng, correct) {
    const opts = new Set();
    for (let delta = -3; delta <= 3; delta += 1) {
      const p = correct + delta;
      if (p >= 8 && p <= 30 && p !== correct) opts.add(`/${p}`);
    }
    return [...opts].slice(0, 3);
  }

  const GENERATORS = {
    network_id(rng) {
      const prefix = randomPrefix(rng, 22, 28);
      const { networkInt: netInt, network } = randomPrivateNetwork(rng, prefix);
      const host = randomHostInSubnet(rng, prefix, netInt);
      const correct = network;
      const { choices, answer } = makeChoices(rng, correct, ipDistractors(rng, correct, prefix));
      return {
        type: "network_id",
        stem: `What is the network ID associated with the host located at **${host}/${prefix}**?`,
        choices,
        answer,
        explanation: `Mask the host with the /${prefix} subnet. Block size is ${blockSize(prefix)} addresses. **${correct}/${prefix}** is the network ID; usable hosts are typically ${intToIpv4(netInt + 1)} through ${intToIpv4(broadcastInt(netInt, prefix) - 1)}.`,
        tags: [`/${prefix}`],
      };
    },
    broadcast(rng) {
      const prefix = randomPrefix(rng, 24, 30);
      const { networkInt: netInt } = randomPrivateNetwork(rng, prefix);
      const host = randomHostInSubnet(rng, prefix, netInt);
      const correct = intToIpv4(broadcastInt(ipv4ToInt(host), prefix));
      const { choices, answer } = makeChoices(rng, correct, ipDistractors(rng, correct, prefix));
      return {
        type: "broadcast",
        stem: `What is the broadcast address for the subnet containing **${host}/${prefix}**?`,
        choices,
        answer,
        explanation: `Broadcast is the **last** address in the subnet. For ${host}/${prefix}, broadcast is **${correct}**.`,
        tags: [`/${prefix}`],
      };
    },
    first_host(rng) {
      const prefix = randomPrefix(rng, 23, 29);
      const { networkInt: netInt, network } = randomPrivateNetwork(rng, prefix);
      const host = randomHostInSubnet(rng, prefix, netInt);
      const correct = prefix >= 31 ? intToIpv4(netInt) : intToIpv4(netInt + 1);
      const { choices, answer } = makeChoices(rng, correct, ipDistractors(rng, correct, prefix));
      return {
        type: "first_host",
        stem: `What is the **first usable host** address on the subnet that contains **${host}/${prefix}**? (Classic model: exclude network ID.)`,
        choices,
        answer,
        explanation: `Network ID is **${network}/${prefix}**. First usable host is network ID + 1 → **${correct}**.`,
        tags: [`/${prefix}`],
      };
    },
    last_host(rng) {
      const prefix = randomPrefix(rng, 23, 29);
      const { networkInt: netInt } = randomPrivateNetwork(rng, prefix);
      const host = randomHostInSubnet(rng, prefix, netInt);
      const bcast = broadcastInt(netInt, prefix);
      const correct = prefix >= 31 ? intToIpv4(bcast) : intToIpv4(bcast - 1);
      const { choices, answer } = makeChoices(rng, correct, ipDistractors(rng, correct, prefix));
      return {
        type: "last_host",
        stem: `What is the **last usable host** address on the subnet that contains **${host}/${prefix}**?`,
        choices,
        answer,
        explanation: `Broadcast is ${intToIpv4(bcast)}. Last usable host is one below broadcast → **${correct}**.`,
        tags: [`/${prefix}`],
      };
    },
    usable_hosts(rng) {
      const prefix = randomPrefix(rng, 20, 30);
      const correct = String(usableHostCount(prefix));
      const distractors = [
        String(blockSize(prefix)),
        String(Math.max(0, usableHostCount(prefix + 1))),
        String(Math.max(0, usableHostCount(prefix - 1))),
      ];
      const { choices, answer } = makeChoices(rng, correct, distractors);
      return {
        type: "usable_hosts",
        stem: `How many **usable host** addresses are in a subnet with prefix **/${prefix}**? (Exclude network ID and broadcast.)`,
        choices,
        answer,
        explanation: `/${prefix} → ${blockSize(prefix)} total addresses. Usable = 2^(32−${prefix}) − 2 = **${correct}** (except special /31-/32 cases).`,
        tags: [`/${prefix}`],
      };
    },
    total_addresses(rng) {
      const prefix = randomPrefix(rng, 22, 30);
      const correct = String(blockSize(prefix));
      const distractors = [
        String(usableHostCount(prefix)),
        String(blockSize(prefix + 1)),
        String(blockSize(prefix - 1)),
      ];
      const { choices, answer } = makeChoices(rng, correct, distractors);
      return {
        type: "total_addresses",
        stem: `How many **total** IPv4 addresses (including network ID and broadcast) are in a **/${prefix}** subnet?`,
        choices,
        answer,
        explanation: `Total addresses = 2^(32−${prefix}) = **${correct}**.`,
        tags: [`/${prefix}`],
      };
    },
    prefix_for_devices(rng) {
      const devices = randInt(rng, 3, 45);
      const prefix = prefixForDeviceCount(devices);
      const correct = `/${prefix}`;
      const parentOctet = randInt(rng, 1, 200);
      const story = pick(rng, ["servers", "lab servers", "workstations", "printers", "VoIP phones"]);
      const { choices, answer } = makeChoices(rng, correct, prefixDistractors(rng, prefix));
      return {
        type: "prefix_for_devices",
        stem: `A screened subnet must assign IPv4 addresses to **${devices}** ${story}. Using the classic model (network ID + broadcast reserved), what is the **most efficient** CIDR prefix that fits all ${devices} devices?`,
        choices,
        answer,
        explanation: `${devices} devices need ${devices} host addresses **plus** network ID and broadcast → **${devices + 2}** total addresses. Smallest power of two ≥ ${devices + 2} is ${blockSize(prefix)} → **/${prefix}** (${usableHostCount(prefix)} usable hosts).`,
        tags: [correct],
      };
    },
    mask_dotted(rng) {
      const prefix = randomPrefix(rng, 16, 28);
      const correct = maskDotted(prefix);
      const distractors = prefixDistractors(rng, prefix).map((p) => maskDotted(Number(p.slice(1))));
      const { choices, answer } = makeChoices(rng, correct, distractors);
      return {
        type: "mask_dotted",
        stem: `What is the dotted-decimal subnet mask for **/${prefix}**?`,
        choices,
        answer,
        explanation: `/${prefix} leaves ${32 - prefix} host bits. Subnet mask: **${correct}**.`,
        tags: [`/${prefix}`],
      };
    },
    prefix_from_mask(rng) {
      const prefix = randomPrefix(rng, 18, 28);
      const mask = maskDotted(prefix);
      const correct = `/${prefix}`;
      const { choices, answer } = makeChoices(rng, correct, prefixDistractors(rng, prefix));
      return {
        type: "prefix_from_mask",
        stem: `What CIDR prefix matches subnet mask **${mask}**?`,
        choices,
        answer,
        explanation: `Count contiguous leftmost 1-bits in ${mask} → **/${prefix}**.`,
        tags: [correct],
      };
    },
    host_in_subnet(rng) {
      const prefix = randomPrefix(rng, 24, 27);
      const { networkInt: netInt, network } = randomPrivateNetwork(rng, prefix);
      const inSubnet = randInt(rng, 0, 1) === 1;
      let candidate;
      if (inSubnet) {
        candidate = randomHostInSubnet(rng, prefix, netInt);
      } else {
        const size = blockSize(prefix);
        candidate = intToIpv4(netInt + size + randInt(rng, 1, 10));
      }
      const correct = inSubnet ? "Yes, it is in this subnet" : "No, it is not in this subnet";
      const wrong = inSubnet ? "No, it is not in this subnet" : "Yes, it is in this subnet";
      const { choices, answer } = makeChoices(rng, correct, [wrong, `Only if the mask is /${prefix + 1}`, "Cannot determine"]);
      return {
        type: "host_in_subnet",
        stem: `Is host **${candidate}** located inside network **${network}/${prefix}**?`,
        choices,
        answer,
        explanation: inSubnet
          ? `${candidate} falls between ${intToIpv4(netInt + 1)} and ${intToIpv4(broadcastInt(netInt, prefix) - 1)} in ${network}/${prefix}.`
          : `${candidate} is outside ${network}/${prefix} (network ${network}, broadcast ${intToIpv4(broadcastInt(netInt, prefix))}).`,
        tags: [`/${prefix}`],
      };
    },
    subnet_count(rng) {
      const parent = pick(rng, [16, 20, 22, 24, 26]);
      const child = parent + randInt(rng, 2, Math.min(6, 30 - parent));
      const correct = String(2 ** (child - parent));
      const distractors = [
        String(2 ** (child - parent - 1)),
        String(2 ** (child - parent + 1)),
        String(child - parent),
      ];
      const { choices, answer } = makeChoices(rng, correct, distractors);
      return {
        type: "subnet_count",
        stem: `How many equal-sized subnets can you create by subnetting a **/${parent}** network into **/${child}** subnets?`,
        choices,
        answer,
        explanation: `Borrow ${child - parent} bits → 2^${child - parent} = **${correct}** subnets of /${child}.`,
        tags: [`/${parent}`, `/${child}`],
      };
    },
    subnet_network_index(rng) {
      const parentPrefix = pick(rng, [22, 24, 25]);
      const childPrefix = parentPrefix + randInt(rng, 2, 4);
      const { networkInt: parentNet } = randomPrivateNetwork(rng, parentPrefix);
      const childSize = blockSize(childPrefix);
      const maxIndex = Math.floor(blockSize(parentPrefix) / childSize);
      const index = randInt(rng, 2, Math.min(maxIndex, 6));
      const correct = intToIpv4(parentNet + (index - 1) * childSize);
      const { choices, answer } = makeChoices(
        rng,
        correct,
        [
          intToIpv4(parentNet + index * childSize),
          intToIpv4(parentNet + (index - 2) * childSize),
          intToIpv4(parentNet + childSize),
        ].filter((ip) => ip !== correct),
      );
      return {
        type: "subnet_network_index",
        stem: `A company subnets **${intToIpv4(parentNet)}/${parentPrefix}** into equal **/${childPrefix}** networks numbered 1, 2, 3… What is the network ID of **subnet ${index}**?`,
        choices,
        answer,
        explanation: `Each /${childPrefix} block is ${childSize} addresses. Subnet ${index} starts at parent base + ${(index - 1) * childSize} → **${correct}/${childPrefix}**.`,
        tags: [`/${childPrefix}`],
      };
    },
    child_cidr_in_parent(rng) {
      const devices = randInt(rng, 4, 12);
      const childPrefix = prefixForDeviceCount(devices);
      const parentPrefix = 24;
      const o2 = randInt(rng, 0, 220);
      const parent = `187.15.${o2}.0`;
      const parentNet = ipv4ToInt(parent);
      const childSize = blockSize(childPrefix);
      const slot = randInt(rng, 0, Math.floor(blockSize(parentPrefix) / childSize) - 1);
      const net = intToIpv4(parentNet + slot * childSize);
      const correct = `${net}/${childPrefix}`;
      const distractors = [
        `${net}/${childPrefix - 1}`,
        `${net}/${childPrefix + 1}`,
        `${intToIpv4(parentNet + (slot + 1) * childSize)}/${childPrefix}`,
      ];
      const { choices, answer } = makeChoices(rng, correct, distractors);
      return {
        type: "child_cidr_in_parent",
        stem: `Dion Training has **${parent}/${parentPrefix}** public space. A screened subnet needs **${devices}** servers with the **smallest** address allocation. Which network **including correct CIDR** is appropriate for that subnet?`,
        choices,
        answer,
        explanation: `${devices} servers → ${devices + 2} addresses needed → /${childPrefix} (${blockSize(childPrefix)} addresses, ${usableHostCount(childPrefix)} usable). A valid slice inside ${parent}/${parentPrefix} is **${correct}**.`,
        tags: [`/${childPrefix}`],
      };
    },
    valid_gateway(rng) {
      const prefix = randomPrefix(rng, 24, 27);
      const { networkInt: netInt } = randomPrivateNetwork(rng, prefix);
      const host = randomHostInSubnet(rng, prefix, netInt);
      const bcast = broadcastInt(netInt, prefix);
      const correct = intToIpv4(netInt + 1 + randInt(rng, 0, Math.max(0, bcast - netInt - 3)));
      const distractors = [
        intToIpv4(netInt),
        intToIpv4(bcast),
        intToIpv4(netInt + blockSize(prefix)),
      ];
      const { choices, answer } = makeChoices(rng, correct, distractors);
      return {
        type: "valid_gateway",
        stem: `Host **${host}/${prefix}** needs a default gateway on the same subnet. Which address is a **valid** gateway choice?`,
        choices,
        answer,
        explanation: `Gateway must be a usable host on ${intToIpv4(netInt)}/${prefix}, not network ID (${intToIpv4(netInt)}) or broadcast (${intToIpv4(bcast)}). **${correct}** works.`,
        tags: [`/${prefix}`],
      };
    },
  };

  function defaultRng() {
    return Math.random;
  }

  function generateQuestion(typeId, rng = defaultRng()) {
    const gen = GENERATORS[typeId];
    if (!gen) return null;
    return gen(rng);
  }

  function buildSession(options = {}) {
    const rng = options.rng || defaultRng();
    const perType = Math.max(1, Number(options.perType) || 3);
    const types = options.types && options.types.length
      ? options.types.filter((id) => GENERATORS[id])
      : TYPES.map((t) => t.id);
    const questions = [];
  const seenStems = new Set();
    for (const typeId of types) {
      let attempts = 0;
      let added = 0;
      while (added < perType && attempts < perType * 8) {
        attempts += 1;
        const q = generateQuestion(typeId, rng);
        if (!q || seenStems.has(q.stem)) continue;
        seenStems.add(q.stem);
        questions.push({ ...q, id: questions.length + 1 });
        added += 1;
      }
    }
    if (options.shuffle !== false) {
      for (let i = questions.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rng() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
      }
      questions.forEach((q, index) => { q.id = index + 1; });
    }
    return {
      count: questions.length,
      types,
      perType,
      questions,
    };
  }

  window.CIDR_DRILL = {
    TYPES,
    generateQuestion,
    buildSession,
    // exposed for explanation/debug
    util: {
      ipv4ToInt,
      intToIpv4,
      networkInt,
      broadcastInt,
      usableHostCount,
      blockSize,
      prefixForDeviceCount,
      maskDotted,
    },
  };
})();