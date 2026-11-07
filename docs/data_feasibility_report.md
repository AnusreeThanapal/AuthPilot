# Data Feasibility Report

## Overview
This report evaluates the current raw datasets available in `data/raw/` against the project's India-first architectural goals defined in Milestone M0 and Blueprint Part 5.

## Data Inventory Findings
A scan of `data/raw/` reveals the following:
- 12 unstructured text documents representing payer policies (`Aetna`, `Cigna`, `CMS`, `Humana`, `UHC`).
- 4 structured CSV files containing CMS prior authorization and ICD-10/HCPCS data.

**Finding**: All existing data is strictly related to the US/CMS secondary benchmark layer. **No Indian primary data exists in `data/raw/`.**

## LightGBM Feasibility Verdict (Blueprint Part 5 Restatement)
According to Blueprint Part 5, training a LightGBM model to predict authorization/claim outcomes requires a massive volume of *structured, pre-decision* features tied directly to explicit outcomes.
- **Original Verdict**: Feasible *only if* sufficient historical authorization logs linked to accurate policy labels are available.
- **Updated Verdict (Based on current data)**: **NOT FEASIBLE FOR INDIA.** We lack both the raw historical outcomes and the specific Indian regulatory/policy framework features needed for training. The existing CMS data can be used for secondary benchmark testing, but it cannot be used to train the primary India-centric model due to domain shift and label incompatibility.

## Tier-1 Source Gap Analysis
To proceed with the primary India-first objective, the following Blueprint Part 5 Tier-1 sources are critically missing:
- **Missing Tier-1**: IRDAI Regulations & Circulars
- **Missing Tier-1**: National Health Authority (NHA) Guidelines
- **Missing Tier-1**: AB PM-JAY Health Benefit Packages and Standard Treatment Guidelines
- **Missing Tier-1**: Representative Indian Insurer/TPA cashless authorization policies

## Conclusion
The data foundation is currently **BLOCKED** from an India-first perspective until the required Tier-1 sources are manually collected and ingested into `data/raw/`.
