import json
import hashlib
import unittest
from pathlib import Path
from urllib.parse import parse_qs, urlparse


ROOT = Path(__file__).resolve().parent.parent


class ProtocolManifestTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with (ROOT / "protocol.json").open("r", encoding="utf-8") as handle:
            cls.manifest = json.load(handle)

    def test_manifest_has_fourteen_ordered_parts(self):
        parts = self.manifest["parts"]
        self.assertEqual(len(parts), 14)
        self.assertEqual([item["part"] for item in parts], list(range(1, 15)))

    def test_qr_urls_contain_ordered_payloads(self):
        for part in self.manifest["parts"]:
            number = part["part"]
            query = parse_qs(urlparse(part["qr_url"]).query)
            payload = query["data"][0]
            self.assertTrue(payload.startswith(f"MRN52|{number}/14|"))
            if number == 14:
                self.assertRegex(payload, r"\|END14\|SHA8=[0-9a-fA-F]{8}$")
            else:
                self.assertTrue(payload.endswith(f"|END{number}"))

    def test_decoded_protocol_hash_matches_manifest(self):
        decoded = []
        for part in self.manifest["parts"]:
            number = part["part"]
            query = parse_qs(urlparse(part["qr_url"]).query)
            payload = query["data"][0]
            prefix = f"MRN52|{number}/14|"
            if number == 14:
                suffix = payload[payload.rfind("|END14|"):]
            else:
                suffix = f"|END{number}"
            decoded.append(payload[len(prefix):-len(suffix)])

        text = "".join(decoded)
        digest = hashlib.sha256(text.encode("utf-8")).hexdigest()
        expected = self.manifest["integrity"]["sha256_of_decoded_concatenation"].lower()
        self.assertEqual(digest, expected)
        json.loads(text)

    def test_sha8_matches_sha256_and_manifest(self):
        parts = self.manifest["parts"]
        query = parse_qs(urlparse(parts[-1]["qr_url"]).query)
        payload = query["data"][0]
        suffix = payload[payload.rfind("|SHA8="):]
        sha8 = suffix.split("=", 1)[1]

        decoded = []
        for part in parts:
            number = part["part"]
            query = parse_qs(urlparse(part["qr_url"]).query)
            item = query["data"][0]
            prefix = f"MRN52|{number}/14|"
            item_suffix = "|END14|SHA8=" + sha8 if number == 14 else f"|END{number}"
            decoded.append(item[len(prefix):-len(item_suffix)])

        digest = hashlib.sha256("".join(decoded).encode("utf-8")).hexdigest()
        self.assertEqual(sha8.lower(), digest[:8])
        self.assertEqual(
            sha8.lower(),
            self.manifest["integrity"]["sha8"].lower(),
        )


if __name__ == "__main__":
    unittest.main()
