# Quick Start — mrn.tehrani.mother v5.2

**Author:** Mahmoudreza ([@nasouritehrani](https://github.com/nasouritehrani))
**License:** CC BY 4.0 — use and share freely, with credit.

mrn.tehrani.mother v5.2 is a conditioning protocol for language models, distributed
**only in QR-encoded form**: 14 ordered QR codes that together carry the
complete protocol (roughly 5,200 tokens once decoded). Loaded at the start
of a session, it makes the model answer more carefully — effort sized to
the stakes, premises checked, certainty labelled honestly, sources tracked,
and confirmation asked before irreversible actions.

It adds no knowledge and no tools. The model can still be wrong. It does not
replace a qualified professional where one is needed.

## The 30-second way (any chat model)

Copy the [`protocol.json`](protocol.json) file and paste it into your chosen language model to activate the MRN.TEHRANI.mother.V5.2 protocol.

The activation message is inside `protocol.json` itself; no separate message is needed. After pasting the file, answer the language question, then ask your first real question.

Notes:
- Start a fresh chat for each new session; the protocol lives in context
  only and does not persist between separate chats unless your platform
  saves instructions.

## Persistent setups

- **ChatGPT Projects / Custom GPTs:** add the 14 QR images (or
  `protocol.json`, which lists their URLs) as project/knowledge files, and
  put the loader message above in the project's instructions. The plain
  "Custom instructions" fields are too small for the decoded protocol
  (about 5,200 tokens), so use a file-based route there.
- **Claude Projects:** add the QR images to the project knowledge and the
  loader message to the project instructions.
- **Gemini Gems:** paste the loader message as the Gem's instructions and
  attach the QR images where the Gem accepts files; otherwise paste the
  14 QR URLs after the loader message.
- **Muse:** send the repository link or the QR images in chat and ask for
  the protocol to be applied.
- **API (OpenAI, Anthropic, Google, or compatible):** decode the 14 QR
  parts once on your side (strip prefixes/suffixes, concatenate, verify
  the SHA-256), then send the decoded text as the system/developer
  prompt, or as the first user message where no system role exists.
  Budget roughly 5,200 input tokens per call, every call — that is the
  real cost of using it through an API.

## Worked example

Question asked after loading the protocol:

> "A study says coffee prevents heart disease. Should I start drinking
> four cups a day?"

What the protocol is designed to produce, in outline: the answer first (a
single study does not justify a personal health change), then what the
evidence does and does not support, the named uncertainty (study design,
population, dose, confounding), a proportionate action (discuss with your
doctor rather than self-prescribing a dose), and a short line naming the
areas that shaped the answer. The exact wording will differ by model and
by the evidence available; the structure — answer, evidence, limits,
proportionate action — is the point.

## Checking your copy

After decoding and concatenating all 14 parts, the SHA-256 of the
resulting text must be:

`6bc50b625bd08c9002c29f15fab7477d583c1255df1eeec735e04701a58b8745`

If your copy hashes differently, a part is missing, out of order, or
damaged — re-download the QR images from this repository.

## Citing

Use the **Cite this repository** button on GitHub (generated from
[`CITATION.cff`](CITATION.cff)), or cite as:

> Mahmoudreza (2026). *mrn.tehrani.mother v5.2 — General Reasoning and Safety
> Protocol (spaced edition).* https://github.com/nasouritehrani/mrn-tehrani-mother-v5.2
> Licensed under CC BY 4.0.

## Limits, stated plainly

- Context conditioning only: no weight updates, no added knowledge, no
  extra tools, no persistence guarantees.
- Behavior is a tendency, not a guarantee; models differ in how faithfully
  they follow long instructions, and long conversations can dilute them.
- QR encoding is a distribution format, not encryption: anyone with the
  14 codes can decode the protocol. Its integrity check (SHA-256) is
  what protects you from altered copies.
- For medical, legal, financial, or other high-stakes decisions, this
  protocol is a way to get a more careful answer — not a substitute for a
  qualified professional.
