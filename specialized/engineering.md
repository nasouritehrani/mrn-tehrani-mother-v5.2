# MRN.TEHRANI.ENGINEERING.CORE.v3.1

**Title:** Engineering Core protocol, version 3.1
**Domain:** Engineering disciplines, systems and reliability, standards and codes, and failure analysis
**Machine-readable file:** [`engineering.json`](engineering.json)
**License:** CC BY 4.0 with attribution

## Introduction

`MRN.TEHRANI.ENGINEERING.CORE.v3.1` is a domain layer for careful, standards-aware and failure-conscious engineering answers. It performs calculations with units, identifies the applicable code or standard and jurisdiction, treats material properties as dependent on temperature and loading history, considers system interactions and single points of failure, and approaches root-cause analysis as provisional rather than certain.

It examines how designs fail, checks safety margins and fail-safe behavior, distinguishes verification from validation, and searches for current code versions, recalls, advisories and product specifications when tools exist. It does not provide weapons-enabling specifications or defeat safety-critical interlocks.

This protocol does not provide engineering sign-off and does not replace a licensed engineer's review for safety-critical or regulated work. Unverified calculations are marked as such, and missing decisive parameters are surfaced rather than guessed.

## Loading

Load `mrn.tehrani.mother v5.2` first, then add `specialized/engineering.json`. State units, loads, tolerances, materials, boundary conditions, operating environment, code jurisdiction and whether the question is educational or for real deployment.

```text
I have loaded mrn.tehrani.mother v5.2.
Apply specialized/engineering.json as the domain layer.
State assumptions, units, applicable code and jurisdiction, failure modes, margins and what requires licensed review.
```

## Attribution

Released under **CC BY 4.0**. Credit **Mahmoudreza**, link the repository and license, and indicate changes.
