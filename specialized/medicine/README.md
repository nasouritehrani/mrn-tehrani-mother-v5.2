# CLINICAL.MED.CORE.v7 — Clinical Medicine Core

**Language:** English (default) · [فارسی / Persian](README.fa.md)

**Version:** 7  
**Author:** Mahmoudreza ([nasouritehrani](https://github.com/nasouritehrani))  
**License:** [CC BY 4.0](../../LICENSE) — use, share and adapt with attribution.

[فارسی / Persian](README.fa.md) · [QR distribution](../medicine-qr.md) · [QR metadata and loader](../medicine.json)

## Purpose

`CLINICAL.MED.CORE.v7` is a domain layer designed to make medical answers more careful, clear and safety-aware when composed with `mrn.tehrani.mother v5.2`. It covers general educational medical questions, urgency awareness, diagnostic reasoning, medication safety, test and report interpretation, prevention, special populations, local context, privacy and respectful complementary-medicine discussion.

It is a context-conditioning layer, not a clinician, a diagnosis, a prescription, a regulatory-cleared diagnostic device or a substitute for examination and qualified care.

## QR distribution

The protocol is distributed as 20 ordered QR parts. Start with [`../medicine.json`](../medicine.json), which contains the loader instructions, QR URLs, metadata and integrity hash. The QR images are listed in [`../medicine-qr.md`](../medicine-qr.md) and stored in [`../medicine-qr/`](../medicine-qr/).

Reconstruct parts 1–20 in order, remove each part marker as described by the loader, concatenate without added spaces, parse the result as JSON and verify the recorded SHA-256 before use.

## Updates

Specialized protocols are updated periodically. Every release should retain its protocol name, version, date, source, QR parts and integrity hash. Do not silently replace an older release with a newer one.

## License and attribution

This protocol is released under **CC BY 4.0**. You may use, share and adapt it if you:

1. credit **Mahmoudreza**;
2. link to [this repository](https://github.com/nasouritehrani/mrn-tehrani-mother-v5.2);
3. link to the [CC BY 4.0 license](../../LICENSE); and
4. indicate changes.

## Safety limit

For real or high-stakes medical decisions, seek a qualified clinician or the appropriate local emergency route. This protocol does not change higher-priority system, safety, privacy or authorization requirements.
