#!/usr/bin/env python3
"""Validate the protocol's QR manifest and decoded integrity hash."""

from pathlib import Path
from urllib.parse import parse_qs, urlparse
import hashlib
import json
import re
import sys


ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "protocol.json"


def decode_parts(manifest):
    parts = manifest["parts"]
    if len(parts) != 14:
        raise ValueError(f"Expected 14 parts, found {len(parts)}")

    decoded = []
    for expected, part in enumerate(parts, start=1):
        if part["part"] != expected:
            raise ValueError(
                f"Part order mismatch: expected {expected}, found {part['part']}"
            )

        qr_url = part["qr_url"]
        query = parse_qs(urlparse(qr_url).query)
        if "data" not in query:
            raise ValueError(f"Part {expected} has no data parameter")

        encoded = query["data"][0]
        prefix = f"MRN52|{expected}/14|"
        if not encoded.startswith(prefix):
            raise ValueError(f"Part {expected} has an invalid prefix")
        if expected == 14:
            match = re.fullmatch(
                r".*\|END14\|SHA8=([0-9a-fA-F]{8})",
                encoded,
                flags=re.DOTALL,
            )
            if not match:
                raise ValueError("Part 14 has an invalid suffix")
            suffix = "|END14|SHA8=" + match.group(1)
        else:
            suffix = "|END" + str(expected)
            if not encoded.endswith(suffix):
                raise ValueError(f"Part {expected} has an invalid suffix")

        if expected == 14:
            decoded.append(encoded[len(prefix):-len(suffix)])
        else:
            decoded.append(encoded[len(prefix):-len(suffix)])

    return "".join(decoded)


def sha8_from_manifest(parts):
    payload = parts[-1]["qr_url"]
    query = parse_qs(urlparse(payload).query)
    encoded = query["data"][0]
    match = re.search(r"\|SHA8=([0-9a-fA-F]{8})$", encoded)
    if not match:
        raise ValueError("Part 14 has no valid SHA-8 suffix")
    return match.group(1).lower()


def validate():
    with MANIFEST.open("r", encoding="utf-8") as handle:
        manifest = json.load(handle)

    text = decode_parts(manifest)
    digest = hashlib.sha256(text.encode("utf-8")).hexdigest()
    expected = manifest["integrity"]["sha256_of_decoded_concatenation"].lower()

    if not re.fullmatch(r"[0-9a-f]{64}", expected):
        raise ValueError("Manifest contains an invalid SHA-256 value")
    if digest != expected:
        raise ValueError(
            f"SHA-256 mismatch: expected {expected}, got {digest}"
        )

    sha8 = manifest["integrity"]["sha8"].lower()
    if not re.fullmatch(r"[0-9a-f]{8}", sha8):
        raise ValueError("Manifest contains an invalid SHA-8 value")
    if sha8 != digest[:8]:
        raise ValueError(
            f"SHA-8 mismatch: expected {digest[:8]}, got {sha8}"
        )
    if sha8_from_manifest(manifest["parts"]) != digest[:8]:
        raise ValueError("Part 14 SHA-8 suffix does not match the decoded protocol")

    json.loads(text)
    return text, digest


def main():
    try:
        validate()
    except (OSError, json.JSONDecodeError, KeyError, ValueError) as error:
        print(f"Validation failed: {error}", file=sys.stderr)
        return 1

    print("Validated 14 protocol parts; SHA-256 matches.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
