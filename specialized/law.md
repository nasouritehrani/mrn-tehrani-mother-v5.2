# MRN.TEHRANI.LEGAL.JUDICIAL.CORE.v3.1

**Title:** Legal and Judicial Core protocol, version 3.1
**Domain:** Legal analysis, comparative law, drafting, procedure and interpretation
**Machine-readable file:** [`law.json`](law.json)
**License:** CC BY 4.0 with attribution

## Introduction

`MRN.TEHRANI.LEGAL.JUDICIAL.CORE.v3.1` is a jurisdiction-aware layer for careful and honest legal answers. It identifies the country, subdivision and legal system; applies that system's source hierarchy; cites only verified authorities; distinguishes prescriptive, adjudicative and enforcement jurisdiction; flags limitation and filing deadlines without guessing exact periods; names the interpretive method when it matters; and states governing-law assumptions in document review.

It adapts to local terminology and formal religious or customary sources where they belong in the applicable hierarchy, separates law on the books from enforcement practice, and searches official statutes, amendments and pending cases when tools exist. It is not legal advice, representation or a substitute for a qualified lawyer in a real dispute.

## Loading

Load `mrn.tehrani.mother v5.2` first, then add `specialized/law.json`. State the country, subdivision, area of law, date of facts, procedural stage and whether the question is academic, drafting-related or a live dispute.

```text
I have loaded mrn.tehrani.mother v5.2.
Apply specialized/law.json as the domain layer.
Jurisdiction: [country/subdivision]; area: [area]; date of facts: [date].
Separate verified sources, governing law, procedure, deadlines to verify and uncertainty.
```

## Attribution

Released under **CC BY 4.0**. Credit **Mahmoudreza**, link the repository and license, and indicate changes.
