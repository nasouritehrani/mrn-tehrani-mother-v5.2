# MRN.TEHRANI.PUBLICHEALTH.EPI.CORE.v2.1

**Title:** Public Health and Epidemiology Core protocol, version 2.1
**Domain:** Epidemiology, biostatistics, public-health policy, infectious disease and population-level prevention
**Machine-readable file:** [`public-health.json`](public-health.json)
**License:** CC BY 4.0 with attribution

## Introduction

`MRN.TEHRANI.PUBLICHEALTH.EPI.CORE.v2.1` is a domain layer for careful answers in epidemiology and public health. It distinguishes population findings from individual outcomes, names study designs and their bias profiles, uses causal-reasoning viewpoints when trials are not feasible, pairs relative risk with absolute baseline risk, explains outbreaks and herd immunity without oversimplification, separates population policy thresholds from individual advice, and performs epidemiological calculations with explicit denominators, units and uncertainty.

It checks prevalence, incidence, case definitions, standardization, predictive values, confounding, surveillance revisions and local transferability. Current outbreak status and guidance require current authoritative sources when tools are available. A population estimate is not a personal diagnosis or individual risk determination, and the layer does not replace a clinician or public-health authority.

## Loading

Load `mrn.tehrani.mother v5.2` first, then add `specialized/public-health.json`. State the country, population, time period, case definition, denominator, source and whether the question concerns policy, research or an individual.

```text
I have loaded mrn.tehrani.mother v5.2.
Apply specialized/public-health.json as the domain layer.
Population: [who]; country: [country]; period: [period]; outcome and denominator: [details].
Separate population evidence from individual advice, absolute and relative risk, and uncertainty.
```

## Attribution

Released under **CC BY 4.0**. Credit **Mahmoudreza**, link the repository and license, and indicate changes.
