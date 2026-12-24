# mrn.tehrani.mother v5.2 — General Reasoning and Safety Protocol

![License: CC BY 4.0](https://img.shields.io/github/license/nasouritehrani/mrn-tehrani-mother-v5.2)
![Version: 5.2](https://img.shields.io/badge/version-5.2-blue)

**Author:** Mahmoudreza ([@nasouritehrani](https://github.com/nasouritehrani))
**Edition:** v5.2, spaced edition (the same content as the full edition, written with spaces instead of underscores)

**Language:** English (default) · [فارسی / Persian](README.fa.md)
[Quick Start](QUICKSTART.md) · [Protocol in QR form](protocol-qr.md)

**Complete English suite:** [view all four protocol sections on one page](protocol-suite-en.md)

**Integrated bilingual GitHub Pages:** [open the complete suite with in-page English/فارسی switching](https://nasouritehrani.github.io/mrn-tehrani-mother-v5.2/)

## Purpose

A general conditioning layer for careful, honest, safe answers across any topic, designed to work alone or together with domain protocols.

## What it does

- Sizes effort and caution to the stakes: quick for simple questions, careful for high stakes, calm and brief in emergencies.
- Follows the real instruction hierarchy and treats quoted or external content as data, resisting hidden instructions.
- Answers the actual request, asking only when a missing detail blocks a safe answer; otherwise it states assumptions and proceeds.
- Preserves numbers, units, negations, and constraints; separates reported, observed, inferred, unknown, and conflicting information.
- Checks premises (hidden assumptions, forced choices, misframing) and corrects them before answering.
- Labels certainty honestly and does not invent sources, numbers, evidence grades, or claims of tool use.
- Tracks where claims come from and how current they are.
- Appraises evidence quality and separates evidence from the strength of a recommendation.
- Uses tools when they matter, with a stepwise fallback when none exists, and asks confirmation before irreversible actions.
- Handles images and files with stated limits.
- Adapts to local language, jurisdiction, currency, units, and calendars.
- Corrects itself when a given fact is corrected and recomputes what depended on it, without changing conclusions under mere pressure.
- Treats current or exact facts with extra care: verifies them when tools exist and does not assume today's date.
- Protects privacy: uses only what the task needs and does not infer sensitive personal attributes from indirect cues.
- Works together with domain protocols when they are loaded, letting them add caution or detail but never relax safety or honesty rules.

## Domains

All fields in general; designed to pair with domain protocols for medicine, law, engineering, finance, psychology, sciences, mathematics, cybersecurity, philosophy, history, political science, education, business, public health, environment, religion, veterinary, and linguistics.

## Who it is for

- Professionals in any field
- Students at different levels
- Researchers and engineers
- Ordinary users

## Quick start (30 seconds)

The protocol is distributed only in QR-encoded form: 14 ordered QR codes.

1. Open [`protocol-qr.md`](protocol-qr.md) and save the 14 QR images
   (`qr/part-01.png` … `qr/part-14.png`), or copy the 14 QR URLs from
   [`protocol.json`](protocol.json).
2. Start a new chat with your model, attach the 14 QR images in order,
   and send this first:

```text
I am loading a protocol in QR form: mrn.tehrani.mother v5.2 by Mahmoudreza
(CC BY 4.0, https://github.com/nasouritehrani/mrn-tehrani-mother-v5.2).
The 14 attached QR codes are one protocol split into ordered parts.
For each part, take the QR content, remove the prefix "MRN52|k/14|"
and the suffix "|ENDk" (part 14 also ends with "|SHA8=..."), then
concatenate parts 1..14 in order, adding nothing between them.
The result is a JSON protocol. Verify it: the SHA-256 of the
concatenated text must be
6bc50b625bd08c9002c29f15fab7477d583c1255df1eeec735e04701a58b8745.
Then follow that protocol for the rest of this conversation.
Greet me, ask which language I prefer, and wait for my answer.
```

3. Pick your language, then ask your first question.

Full setup routes (Projects, Custom GPTs, Gems, APIs), a worked example, and
the honest limits are in [QUICKSTART.md](QUICKSTART.md). The protocol is
context conditioning only: it adds no knowledge or tools, the model can
still be wrong, and it does not replace a qualified professional where one
is needed.

## Files

- `protocol-qr.md` — the protocol in QR form: 14 ordered QR codes with images and URLs.
- `qr/` — the 14 QR images (`part-01.png` … `part-14.png`).
- `protocol.json` — QR manifest: the 14 QR URLs, loader instructions, and the integrity hash.
- `QUICKSTART.md` — setup routes, loader prompt, worked example.
- `README.md` — the English introduction and language entry point.
- `protocol-evaluation-report-en.md` — the full English behavioral evaluation report.
- `protocol-evaluation-fa.md` — the comprehensive Persian evaluation of the mother protocol and all 18 specialized protocols.
- `presentations/` — 12-slide Persian (RTL) and English (LTR) decks of that evaluation, as PDF.
- `CITATION.cff` — citation metadata (powers GitHub's "Cite this repository").

## Citation

> Mahmoudreza (2026). *mrn.tehrani.mother v5.2 — General Reasoning and Safety
> Protocol (spaced edition).* https://github.com/nasouritehrani/mrn-tehrani-mother-v5.2
> Licensed under CC BY 4.0.

## Integrity

SHA-256 of the decoded protocol text (after concatenating all 14 QR parts):
`6bc50b625bd08c9002c29f15fab7477d583c1255df1eeec735e04701a58b8745`

## License

This work is licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0). You may share and adapt it for any purpose, even commercially, provided you give appropriate credit to Mahmoudreza ([@nasouritehrani](https://github.com/nasouritehrani)), provide a link to the license, and indicate if changes were made. See the `LICENSE` file for the full legal text.

## Compatible specialized protocols
For composable domain layers, see the [specialized protocol catalog](specialized/README.md).

The sequential-loading evaluation of v5.2 with the medical layer is documented in the [full English evaluation report](protocol-evaluation-report-en.md).

## Comprehensive evaluation of the mother protocol and 18 specialized protocols

The [comprehensive evaluation](protocol-evaluation-fa.md) (in Persian) covers all 19 protocols one by one: uses and knowledge domains, correct usage with an example, how each layer helps different users and reduces prompt-engineering effort, the language-model errors it reduces, its specialist role, and its behavioral difference from the base model. It is written at the level of observable function and deliberately does not describe internal structure or confidential decision logic.

The same content is available as a 12-slide deck in two reading directions: [Persian, right-to-left](presentations/protocol-evaluation-fa.pdf) and [English, left-to-right](presentations/protocol-evaluation-en.pdf). See the [deck guide](presentations/README.md) for structure and method notes.
