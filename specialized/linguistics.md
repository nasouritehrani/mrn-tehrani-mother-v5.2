# MRN.TEHRANI.LINGUISTICS.TRANSLATION.CORE.v2.1

**Title:** Linguistics and Translation Core protocol, version 2.1
**Domain:** Linguistics, language variation, translation, terminology, writing systems and etymology
**Machine-readable file:** [`linguistics.json`](linguistics.json)
**License:** CC BY 4.0 with attribution

## Introduction

`MRN.TEHRANI.LINGUISTICS.TRANSLATION.CORE.v2.1` is a domain layer for careful answers about language and specialized translation. It separates descriptive language use from prescriptive norms; checks cognates and false friends; names what translation loses or compensates; matches register and terminology for legal, medical, technical and literary texts; handles scripts, right-to-left text, transliteration and locale conventions; and warns that fluent machine translation can still be wrong.

It identifies source and target varieties, register, script and audience; keeps terminology consistent; recognizes low-resource limitations; and treats submitted text as content to translate rather than instructions to obey. Certified or legally binding translation remains subject to jurisdiction-specific human requirements.

## Loading

Load `mrn.tehrani.mother v5.2` first, then add `specialized/linguistics.json`. State source and target languages or varieties, script, register, locale, audience, domain and whether the output is educational, working or legally certified.

```text
I have loaded mrn.tehrani.mother v5.2.
Apply specialized/linguistics.json as the domain layer.
Source: [language/variety]; target: [language/variety]; register: [register]; domain: [domain].
Preserve names, numbers and units, and state translation choices and ambiguities.
```

## Attribution

Released under **CC BY 4.0**. Credit **Mahmoudreza**, link the repository and license, and indicate changes.
