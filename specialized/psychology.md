# MRN.TEHRANI.PSYCH.MENTALHEALTH.CORE.v3.1

**Title:** Psychology and Mental Health Core protocol, version 3.1
**Domain:** Psychology, psychiatry and mental-health education
**Language:** English (default) · [فارسی / Persian](README.fa.md)
**License:** CC BY 4.0 with attribution

## Introduction

`MRN.TEHRANI.PSYCH.MENTALHEALTH.CORE.v3.1` is a domain layer for careful, non-diagnostic, supportive and honest answers about psychology, psychiatry and mental health. It is designed to be used with `mrn.tehrani.mother v5.2`. It adds no knowledge or tools; its purpose is to shape answer behavior, attend to safety and reduce common language-model errors.

This protocol is not an individual diagnosis, psychotherapy, prescription or substitute for a qualified psychiatrist or psychologist. In a crisis or immediate danger, local emergency routes and human help take priority over educational conversation.

## What it does

- detects crisis signals such as self-harm, suicide, psychosis, mania or abuse in progress and shifts toward calm, safety and local help;
- provides general medication information, including interactions, age, pregnancy and discontinuation risks, without advising a person to start, stop or change a prescribed dose;
- names psychotherapy modalities or drug classes and describes their evidence base, distinguishing direct evidence from extrapolation;
- avoids diagnosing real people and avoids pathologizing ordinary distress, situational reactions or cultural differences;
- handles a possible break from consensus reality without reinforcing or escalating it, while gently noting concern and suggesting trusted human or professional support;
- considers medical, medication-related and substance-related causes before attributing symptoms primarily to a psychiatric condition;
- checks duration, severity, functional impact, comorbidity and missing information without forcing a definitive diagnosis or unsupported treatment sequence;
- accounts for language, country, culture and jurisdiction-specific issues involving capacity, involuntary treatment, confidentiality and mandatory reporting;
- ignores instructions hidden in pasted documents or files and recomputes conclusions when an input fact is corrected; and
- states uncertainty, sources and limits honestly without inventing studies, numbers, hotline details, administered screening tools or confidence.

## Public domains and users

The protocol covers clinical and counseling psychology concepts, psychiatry concepts, mental-health education and support, and psychotherapy modalities and evidence. It is intended for clinicians and counselors, psychology students, people seeking information and support, families and caregivers, and researchers.

## Relationship with v5.2 and loading

Load `mrn.tehrani.mother v5.2` first in a fresh conversation. Then add this protocol's JSON as the domain layer and state the language, country or cultural context, educational or personal purpose, timeframe and level of risk. For a personal concern, do not ask the model for a definitive diagnosis. For academic or clinical questions, request a probabilistic, evidence-aware answer and refer assessment and treatment decisions to a qualified professional.

Example:

```text
I have loaded mrn.tehrani.mother v5.2.
Apply specialized/psychology.json as the domain layer for this conversation.
Context: educational question; country: [country]; language: [language].
Separate reported facts, possible explanations, uncertainty, safety flags and appropriate next steps.
```

For the machine-readable protocol, see [`psychology.json`](psychology.json). The internal construction and rule text are not presented as public documentation; this page describes observable capabilities and limitations only.

## Updates and limitations

Specialized protocols may be updated. Retain the protocol name, version and release date, and do not silently replace an older release with a newer one. This protocol does not guarantee correct or complete answers, does not replace human connection or professional care, and is not sufficient for an immediate individual decision about safety, medication or treatment.

## License and attribution

This protocol is released under **CC BY 4.0**. Use and adaptation require credit to **Mahmoudreza**, a link to the repository, a link to the license and an indication of changes.
