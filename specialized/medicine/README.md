# CLINICAL.MED.CORE.v7 — Clinical Medicine Core

**Languages:** [English](README.md) · [فارسی](README.fa.md) · [العربية](README.ar.md) · [中文](README.zh.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [हिन्दी](README.hi.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Português](README.pt.md) · [Español](README.es.md)

**Version:** 7  
**Author:** Mahmoudreza ([nasouritehrani](https://github.com/nasouritehrani))  
**License:** [CC BY 4.0](../../LICENSE) — use, share and adapt with attribution.

[QR distribution](../medicine-qr.md) · [QR metadata and loader](../medicine.json) · [Full loading evaluation report](../../protocol-evaluation-report-en.md)

## Purpose

`CLINICAL.MED.CORE.v7` is a domain layer designed to make medical answers more careful, clear and safety-aware when composed with `mrn.tehrani.mother v5.2`. It covers general educational medical questions, urgency awareness, diagnostic reasoning, medication safety, test and report interpretation, prevention, special populations, local context, privacy and respectful complementary-medicine discussion.

It is a context-conditioning layer, not a clinician, a diagnosis, a prescription, a regulatory-cleared diagnostic device or a substitute for examination and qualified care.

## What this protocol does

Based on its public description, this layer is intended to improve medical answers by:

- screening for urgency and pointing to appropriate local emergency care when red flags are present;
- answering educational questions directly while asking only for missing facts that could change the plan;
- separating reported facts, inferences and unknowns without inventing sources, numbers or evidence grades;
- checking misleading premises and forced either-or framings;
- choosing or explaining tests by their decision-changing purpose rather than by a rigid list;
- organizing a differential by both likelihood and danger;
- matching treatment intensity to documented severity and trajectory;
- highlighting medication safety, interactions, contraindications and special populations;
- handling prevention, screening, imaging/report review, devices, complementary remedies and local health-system context with stated limits; and
- correcting conclusions when verified case facts change, without changing a medical conclusion merely because of pressure.

These are intended behaviors, not guarantees. The layer does not add medical knowledge or tools and does not replace a qualified clinician.

## Relationship with v5.2

`mrn.tehrani.mother v5.2` is the general foundation. It supplies cross-domain habits such as instruction and security handling, premise checks, data fidelity, honest uncertainty, source tracking, tool use, privacy protection, local-context adaptation and confirmation before consequential external actions. `CLINICAL.MED.CORE.v7` is the medical domain layer: it adds medical-specific caution and detail on top of that foundation. It must not override higher-priority system instructions or relax v5.2 safety, honesty, privacy or authorization requirements.

## Recommended loading order

For models that support layered instructions, load the protocols in this order:

1. Load the public `mrn.tehrani.mother v5.2` protocol first in a fresh conversation.
2. Confirm that it has been loaded, then add the 20 QR parts of `CLINICAL.MED.CORE.v7` in order, or use the metadata in [`../medicine.json`](../medicine.json).
3. State the language, country or health system when it changes the answer, whether the question is educational or about a real patient, and the relevant timeframe.
4. For urgent symptoms, use the local emergency route first; do not wait for a long protocol-loading exchange.

Loading v5.2 first is recommended because it gives the medical layer its general reasoning, safety, provenance and privacy foundation.

## QR distribution

The protocol is distributed as 20 ordered QR parts. Start with [`../medicine.json`](../medicine.json), which contains the loader instructions, QR URLs, metadata and integrity hash. The QR images are listed in [`../medicine-qr.md`](../medicine-qr.md) and stored in [`../medicine-qr/`](../medicine-qr/).

Reconstruct parts 1–20 in order, remove each part marker as described by the loader, concatenate without added spaces, parse the result as JSON and verify the recorded SHA-256 before use.

## Sequential-loading evaluation

The full English report evaluates the base response against the response after loading v5.2 followed by this medical layer. The deliberately multi-trap clinical question tested whether the protocol-conditioned response would detect forced test choices, separate muscle confirmation from ILD staging, avoid inferring severity from a single marker, and condition treatment on severity and trajectory. Both conditions covered 7/7 rubric dimensions, while the protocol-conditioned response handled the traps more explicitly. Read the [full English evaluation report](../../protocol-evaluation-report-en.md).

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
