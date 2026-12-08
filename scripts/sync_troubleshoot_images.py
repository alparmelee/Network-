"""Copy Troubleshoot images into static/ and write troubleshoot-term-images.js."""
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "Troubleshoot images"
DEST = ROOT / "static" / "troubleshoot-images"
JS_OUT = ROOT / "static" / "troubleshoot-term-images.js"
# term id -> source filename in SRC
MAP = {
    388: "Single-mode vs. Multimode Fiber.webp",
    389: "Category Standards.webp",
    390: "STP vs. UTP.webp",
    391: "Crosstalk (XT).webp",
    392: "Interference.webp",
    393: "Attenuation.webp",
    394: "Improper Termination.webp",
    395: "Transmitter (TX)  Receiver (RX) Transposed.webp",
    396: "Cyclic Redundancy Check (CRC).webp",
    397: "Runts.webp",
    398: "Giants.webp",
    399: "Drops.webp",
    400: "Error Disabled.png",
    401: "Administratively Down.png",
    402: "Suspended.png",
    403: "Power Budget Exceeded.jfif",
    404: "Incorrect Standard.webp",
    405: "Mismatch.webp",
    406: "Signal Strength  Power Budget.webp",
    # 5.3 Network Service Issues
    407: "Network loops.webp",
    408: "Root bridge selection.webp",
    409: "Port roles.webp",
    410: "Port states.webp",
    411: "Incorrect VLAN assignment.webp",
    412: "ACLs (Access Control Lists).webp",
    413: "Routing table.jfif",
    414: "Default routes (Gateway of last resort).webp",
    415: "Address Pool Exhaustion.webp",
    416: "Address Pool Exhaustion.webp",
    417: "Incorrect parameters.webp",
    418: "Duplicate IP address.webp",
    419: "Duplicate IP address.webp",
    # 5.4 Performance Issues
    420: "Congestion and Contention.webp",
    421: "Bottlenecking.webp",
    422: "Bandwidth vs. Throughput Capacity.webp",
    423: "Latency.webp",
    424: "Packet Loss.webp",
    425: "Jitter.jfif",
    426: "Interference and Channel Overlap.jfif",
    427: "Signal Degradation and Loss (Attenuation).webp",
    428: "Insufficient Wireless Coverage.webp",
    429: "Client Disassociation Issues.webp",
    430: "Roaming Misconfiguration.webp",
}


def slug(term_id: int, name: str) -> str:
    base = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
    ext = Path(name).suffix.lower()
    return f"{term_id}-{base}{ext}"


def main() -> None:
    if not SRC.is_dir():
        raise SystemExit(f"Missing folder: {SRC}")
    DEST.mkdir(parents=True, exist_ok=True)
    js_map = {}
    url_by_id = {}
    for term_id, filename in MAP.items():
        source = SRC / filename
        if not source.is_file():
            raise SystemExit(f"Missing image: {source}")
        dest_name = slug(term_id, filename)
        dest = DEST / dest_name
        shutil.copy2(source, dest)
        rel = f"troubleshoot-images/{dest_name}"
        js_map[str(term_id)] = rel
        url_by_id[term_id] = rel

    js_payload = json.dumps(js_map, indent=2)
    JS_OUT.write_text(
        "/** Local troubleshoot images (symptoms study guide & quiz; term id -> path). */\n"
        f"window.TROUBLESHOOT_TERM_IMAGES = {js_payload};\n",
        encoding="utf-8",
    )

    print(f"Copied {len(MAP)} images to {DEST}")
    print(f"Wrote {JS_OUT}")


if __name__ == "__main__":
    main()