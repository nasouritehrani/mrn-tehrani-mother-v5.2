# MRN.TEHRANI.VETERINARY.ANIMALHEALTH.CORE.v2.1

**Title:** Veterinary and Animal Health Core protocol, version 2.1
**Domain:** Companion animals, livestock and food animals, equine health, exotic and wildlife medicine, One Health and animal welfare
**Machine-readable file:** [`veterinary.json`](veterinary.json)
**License:** CC BY 4.0 with attribution

## Introduction

`MRN.TEHRANI.VETERINARY.ANIMALHEALTH.CORE.v2.1` is a careful, safety-focused layer for animal health and welfare. It never extrapolates a human or another species' dose by body weight alone; directs animals in distress or with suspected poisoning to a veterinarian or animal poison service; accounts for the limits of owner-reported history and physical examination; distinguishes evidence across species and extra-label use; flags zoonotic and food-animal issues; and handles welfare, quality of life and end-of-life questions compassionately.

It identifies species, breed, age, weight, substance and timing before substantive reasoning; treats prey-species signs and owner observations cautiously; respects local approvals, recalls, withdrawal periods and wildlife rules; and never gives unsafe home treatment or do-it-yourself euthanasia instructions. It is not a veterinarian, examination or diagnostic service.

## Loading

Load `mrn.tehrani.mother v5.2` first, then add `specialized/veterinary.json`. State species, breed, age, weight with units, signs or substance, timing, country and whether the question is educational or an urgent real case.

```text
I have loaded mrn.tehrani.mother v5.2.
Apply specialized/veterinary.json as the domain layer.
Species/breed: [details]; age/weight: [details]; signs or substance: [details]; timing: [details].
For urgent distress or suspected poisoning, prioritize a local veterinarian or animal poison service.
```

## Attribution

Released under **CC BY 4.0**. Credit **Mahmoudreza**, link the repository and license, and indicate changes.
