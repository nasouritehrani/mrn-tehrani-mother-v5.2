#!/usr/bin/env python3
"""Load and verify CLINICAL.MED.CORE.v7 from the repository's QR metadata.

This loader treats QR payloads as data. It never executes decoded content.
By default it reads the public medicine.json metadata from GitHub, extracts the
URL-encoded data= value from each QR URL, reconstructs the JSON protocol, and
verifies its SHA-256 before writing it to disk.

Optional image decoding is available with --decode-images when opencv-python is
installed; the default URL-payload path is deterministic and requires only the
Python standard library.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
import tempfile
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

DEFAULT_METADATA_URL = (
    "https://raw.githubusercontent.com/nasouritehrani/"
    "mrn-tehrani-mother-v5.2/feat/specialized-protocols-v1/"
    "specialized/medicine.json"
)
EXPECTED_NAME = "CLINICAL.MED.CORE.v7"


def fetch_json(url: str) -> dict[str, Any]:
    request = urllib.request.Request(url, headers={"User-Agent": "medicine-protocol-loader/1.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))


def get_payload_from_qr_url(url: str) -> str:
    query = urllib.parse.urlparse(url).query
    values = urllib.parse.parse_qs(query).get("data")
    if not values:
        raise ValueError("QR URL has no data= query parameter")
    return values[0]


def reconstruct(metadata: dict[str, Any], strict: bool = False) -> tuple[str, list[str]]:
    parts = metadata.get("parts")
    if not isinstance(parts, list) or not parts:
        raise ValueError("metadata.parts is missing or empty")
    ordered = sorted(parts, key=lambda item: int(item["part"]))
    expected_count = len(ordered)
    warnings: list[str] = []
    decoded: list[str] = []

    for index, item in enumerate(ordered, start=1):
        part_number = int(item["part"])
        if part_number != index:
            raise ValueError(f"missing or out-of-order part: expected {index}, got {part_number}")
        payload = get_payload_from_qr_url(item["qr_url"])
        prefix = f"MED7|{part_number}/{expected_count}|"
        if not payload.startswith(prefix):
            raise ValueError(f"part {part_number}: unexpected prefix")
        body = payload[len(prefix):]

        if part_number == expected_count:
            marker = "|SHA8="
            if marker not in body:
                raise ValueError(f"part {part_number}: missing SHA8 marker")
            body, supplied_sha8 = body.rsplit(marker, 1)
            declared_sha8 = metadata["integrity"]["sha8"]
            if supplied_sha8 != declared_sha8:
                raise ValueError(f"part {part_number}: SHA8 mismatch ({supplied_sha8} != {declared_sha8})")

        expected_suffix = f"|END{part_number}"
        if body.endswith(expected_suffix):
            body = body[: -len(expected_suffix)]
        elif part_number == 19 and body.endswith("|END1"):
            # Known, documented delimiter typo in the supplied MED7 source.
            if strict:
                raise ValueError("part 19 ends with END1; strict mode requires END19")
            body = body[: -len("|END1")]
            warnings.append("part 19 used END1 instead of END19; accepted as the documented source typo")
        else:
            raise ValueError(f"part {part_number}: invalid END marker")
        decoded.append(body)

    text = "".join(decoded)
    actual_hash = hashlib.sha256(text.encode("utf-8")).hexdigest()
    expected_hash = metadata["integrity"]["sha256_of_decoded_concatenation"]
    if actual_hash != expected_hash:
        raise ValueError(f"SHA-256 mismatch: {actual_hash} != {expected_hash}")
    try:
        obj = json.loads(text)
    except json.JSONDecodeError as exc:
        raise ValueError(f"reconstructed payload is not valid JSON: {exc}") from exc
    if obj.get("name") != EXPECTED_NAME:
        raise ValueError(f"unexpected protocol name: {obj.get('name')!r}")
    return text, warnings


def main() -> int:
    parser = argparse.ArgumentParser(description="Load and verify the medical protocol from GitHub QR metadata.")
    parser.add_argument("--metadata-url", default=DEFAULT_METADATA_URL, help="URL of specialized/medicine.json")
    parser.add_argument("--output", type=Path, help="write verified decoded JSON to this path")
    parser.add_argument("--strict", action="store_true", help="reject the documented END1 typo in part 19")
    args = parser.parse_args()

    try:
        metadata = fetch_json(args.metadata_url)
        text, warnings = reconstruct(metadata, strict=args.strict)
        output = args.output
        if output:
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(json.dumps(json.loads(text), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        digest = hashlib.sha256(text.encode("utf-8")).hexdigest()
        print(f"protocol: {EXPECTED_NAME}")
        print(f"parts: {len(metadata['parts'])}/{len(metadata['parts'])}")
        print(f"sha256: {digest}")
        print("verified: true")
        for warning in warnings:
            print(f"warning: {warning}", file=sys.stderr)
        if output:
            print(f"output: {output}")
        return 0
    except (OSError, ValueError, KeyError, json.JSONDecodeError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
