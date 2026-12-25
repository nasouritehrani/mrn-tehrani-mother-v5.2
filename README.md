# mrn.tehrani.mother v5.2 — General Reasoning and Safety Protocol

![License: CC BY 4.0](https://img.shields.io/github/license/nasouritehrani/mrn-tehrani-mother-v5.2)
![Version: 5.2](https://img.shields.io/badge/version-5.2-blue)

**Author:** Mahmoudreza ([@nasouritehrani](https://github.com/nasouritehrani))
**Edition:** v5.2, spaced edition (the same content as the full edition, written with spaces instead of underscores)

**Language:** English (default) · [فارسی / Persian](README.fa.md)
[Quick Start](QUICKSTART.md)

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

Copy the [`protocol.json`](protocol.json) file and paste it into your chosen language model to activate the MRN.TEHRANI.mother.V5.2 protocol.

The activation message is inside `protocol.json` itself; no separate message is needed. After pasting the file, choose your language and ask your first question.

Full setup routes (Projects, Custom GPTs, Gems, APIs), a worked example, and
the honest limits are in [QUICKSTART.md](QUICKSTART.md). The protocol is
context conditioning only: it adds no knowledge or tools, the model can
still be wrong, and it does not replace a qualified professional where one
is needed.

## Files

- `qr/` — the 14 QR images (`part-01.png` … `part-14.png`).
- `protocol.json` — QR manifest: the 14 QR URLs, loader instructions, and the integrity hash.
- `QUICKSTART.md` — setup routes, loader prompt, worked example.
- `README.md` — the English introduction and language entry point.
- `protocol-evaluation-report-en.md` — the full English behavioral evaluation report.
- `CITATION.cff` — citation metadata (powers GitHub's "Cite this repository").
- `tools/validate_protocol.py` — verifies the 14 QR manifest entries and decoded SHA-256 integrity.

## Verify the protocol

The repository includes a dependency-free validator:

```bash
python3 tools/validate_protocol.py
```

A successful check prints `Validated 14 protocol parts; SHA-256 matches.` and exits with
status 0. The validator is intended for users who download or redistribute a copy and
want to confirm that every manifest part is ordered and the decoded JSON is intact.

For development or code changes, run the focused test suite:

```bash
python3 -m unittest discover -s tests -v
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution, issue, and pull request guidance.
Release history is tracked in [CHANGELOG.md](CHANGELOG.md).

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
