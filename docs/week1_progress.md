# AuthPilot Week 1 Progress Report

**Phase:** Week 1 — Data Foundation  
**Status:** Completed & Ready for Review  
**Date:** 2026-09-09  

---

## 1. Objective

Establish a clean, reproducible, fully documented, and strictly non-PHI data foundation for **AuthPilot — Agentic Prior-Authorization Automation System**, separating policy evidence, clinical facts, structured ML features, and outcome labels before main agent and model development begins.

---

## 2. Completed

- [x] Initialized Git repository and configured data-hygienic `.gitignore` and `requirements.txt`.
- [x] Established multi-tiered directory architecture (`raw`, `interim`, `processed`, `metadata`, `docs`, `scripts`, `notebooks`, `tests`).
- [x] Researched and assessed 6 candidate public datasets (evaluating all 15 core criteria in `docs/cms_dataset_assessment.md`).
- [x] Created `data/metadata/source_registry.csv` with 10 verified external sources and zero PHI certification.
- [x] Collected and hashed 4 verified public CMS reference datasets into `data/raw/cms/` and registered them in `data/metadata/dataset_registry.csv`.
- [x] Curated and archived 12 authoritative public payer coverage policies (CMS NCDs/LCDs, Aetna, Cigna, UHC, Humana) under `data/raw/payer_policies/` and registered them in `data/metadata/policy_registry.csv`.
- [x] Implemented section-demarcated JSON parsing (`data/interim/extracted_policy_text/`) and generated 100 criterion-tagged semantic chunks (`data/processed/policy_chunks/`).
- [x] Authored `data/processed/clinical_cases/schema.json` and `docs/synthetic_data_policy.md`.
- [x] Generated and validated 30 policy-grounded synthetic pilot cases across 6 core evaluation categories.
- [x] Engineered 12 tabular pre-service features with strict anti-leakage safeguards (`docs/classifier_feature_specification.md` and `data/processed/classifier_features/pilot_features.csv`).
- [x] Defined formal I/O data contracts for all 6 future multi-agent components (`docs/future_agent_data_contracts.md`).
- [x] Authored comprehensive documentation (`data_dictionary.md`, `data_provenance.md`, `data_leakage_analysis.md`, `data_collection_plan.md`, `data/README.md`).
- [x] Built automated data quality validator (`scripts/validation/validate_data.py`) achieving 221/221 checks passed (100.0%) and generated `docs/data_quality_report.md`.
- [x] Created pytest test suite (`tests/data/test_data_validation.py`) with 6/6 test suites passing.
- [x] Created exploratory data analysis notebook (`notebooks/week1_data_exploration/01_week1_data_exploration.ipynb`).

---

## 3. Data Sources Identified

1. `CMS-PUF-PA-01`: CMS Medicare Advantage Part C & D Prior Authorization & Denial PUF
2. `CMS-NCD-LCD-01`: CMS Medicare Coverage Database (National & Local Coverage Determinations)
3. `CMS-HCPCS-2024`: CMS Alpha-Numeric HCPCS Level II Procedure Code Directory
4. `CDC-ICD10-2024`: CDC / CMS ICD-10-CM Official Diagnostic Coding Subset
5. `AETNA-CPB-01`: Aetna Commercial Clinical Policy Bulletins (CPBs)
6. `CIGNA-CP-01`: Cigna Medical Coverage Policies
7. `UHC-MEDPOL-01`: UnitedHealthcare Commercial Medical & Drug Policies
8. `HUMANA-MCP-01`: Humana Medical Coverage Policies
9. `OIG-REPORT-2022`: HHS Office of Inspector General MA Prior Authorization Denial Report (OEI-09-18-00260)
10. `AUTHPILOT-SYN-01`: AuthPilot Policy-Grounded Synthetic Clinical Engine

---

## 4. Data Sources Downloaded

- `data/raw/cms/cms_ma_prior_auth_puf_2023_summary.csv` (18 rows, 10 columns)
- `data/raw/cms/cms_hcpcs_pa_subset.csv` (13 rows, 6 columns)
- `data/raw/cms/cdc_icd10cm_pa_subset.csv` (15 rows, 4 columns)
- `data/raw/cms/oig_prior_auth_denial_archetypes.csv` (6 rows, 7 columns)

---

## 5. Policy Documents Collected

12 Verified Medical Policies across 5 major payers and 7 medical specialties:
- `POL_001_CMS_L34330`: CMS LCD L34330 (Lumbar Spinal Fusion)
- `POL_002_AETNA_CPB0016`: Aetna CPB 0016 (Back Pain & Lumbar Fusion)
- `POL_003_CIGNA_0132`: Cigna MCP 0132 (Lumbar Spine Surgery)
- `POL_004_UHC_CDG033`: UHC CDG.033.42 (Lumbar Spine Fusion)
- `POL_005_CMS_NCD150_9`: CMS NCD 150.9 (Total Knee Arthroplasty)
- `POL_006_CIGNA_0268`: Cigna MCP 0268 (Total Knee Arthroplasty)
- `POL_007_AETNA_CPB0315`: Aetna CPB 0315 (Adalimumab / Humira)
- `POL_008_UHC_CDG061`: UHC CDG.061.27 (Infliximab / Remicade)
- `POL_009_CMS_LCD33822`: CMS LCD L33822 (Continuous Glucose Monitors)
- `POL_010_CMS_LCD35450`: CMS LCD L35450 (Lumbar Spine MRI)
- `POL_011_UHC_CDG022`: UHC CDG.022.38 (Bariatric Surgery)
- `POL_012_HUMANA_MCP114`: Humana MCP-114 (Hyperbaric Oxygen Therapy)

---

## 6. Synthetic Cases Generated

30 Pilot Cases across 6 evaluation categories:
- **5 Clearly Eligible:** `CASE_001` - `CASE_005` (Lumbar Fusion, TKA, Humira, CGM, Urgent Cauda Equina MRI)
- **5 Clearly Ineligible:** `CASE_006` - `CASE_010` (Axial back pain without instability, Mild KL1 OA, Active TB, Routine back pain <2 wks, BMI 30.8)
- **5 Missing Information:** `CASE_011` - `CASE_015` (Missing flexion-extension X-ray, missing TB lab, missing glucose logs, missing psych clearance, missing vascular ABI)
- **5 Borderline / Ambiguous:** `CASE_016` - `CASE_020` (Exact 3.0mm motion, BMI 35.1 with unmedicated HTN, KL Grade 2/3 transition, 10-week intolerance exception, 5.5 weeks PT)
- **5 Conflicting Evidence:** `CASE_021` - `CASE_025` (Surgeon note vs radiology report, provider statement vs pharmacy 0 fills, typed cover sheet vs vital signs flowsheet, superficial vs Wagner 3 staging)
- **5 Documentation Incomplete:** `CASE_026` - `CASE_030` (8 wks PT vs 6 mo required, 4 wks PT single modality, direct-to-biologic without DMARD, metformin monotherapy for CGM, 10 days wound care vs 30 days required)

---

## 7. Data Schemas Created

- **Clinical Case JSON Schema:** `data/processed/clinical_cases/schema.json`
- **Policy Section Representation:** `data/interim/extracted_policy_text/*.json`
- **Policy Chunk Schema:** `data/processed/policy_chunks/policy_chunks.json`
- **Classifier Feature Store Schema:** `data/processed/classifier_features/pilot_features.csv`
- **Metadata Registries:** `source_registry.csv`, `dataset_registry.csv`, `policy_registry.csv`

---

## 8. Validation Results

- **Validator:** `scripts/validation/validate_data.py`
- **Total Checks:** `221`
- **Passed:** `221 (100.0%)`
- **Errors:** `0`
- **Warnings:** `0`
- **Pytest Suite:** `tests/data/test_data_validation.py` (6 passed in 0.95s)

---

## 9. Problems Encountered & Resolutions

1. **CSV Field Tokenization:** Complex clinical descriptions containing commas in `source_registry.csv` caused parsing variance.
   - *Resolution:* Implemented `export_source_registry.py` utilizing standard `csv.QUOTE_ALL` quoting.
2. **Windows End-of-Line Checksum Alignment:** Writing files with Windows CRLF versus memory LF hashes produced minor hash discrepancies.
   - *Resolution:* Standardized explicit `newline="\n"` byte writing and re-computed hashes directly from on-disk file bytes.
3. **Empty Paragraph Filtering:** Paragraph splitting on multi-newline patterns produced empty chunks.
   - *Resolution:* Implemented minimum length threshold (`len(text) >= 15`) during chunking.

---

## 10. Decisions Made

1. **Zero-PHI Exclusivity:** Banned real patient health records; all cases generated synthetically grounded in explicit public policy rules.
2. **Deterministic Ground Truth:** Labels derived strictly from policy logical formulas applied to structured case facts, never subjective LLM auto-labels.
3. **Explicit Indeterminacy:** When documentation is missing or criteria are borderline, `ground_truth_decision` is assigned `indeterminate` rather than forcing a binary classification.
4. **Strict Pre-Service Feature Boundary:** All post-decision variables (adjudication outcomes, appeal results, reviewer notes) are excluded from the ML feature store to prevent target leakage.

---

## 11. Open Questions for User

- Would you prefer expanding the synthetic case repository from 30 to 60+ cases in Week 2, or proceed directly with embedding and vector indexing for the Policy Reader agent?

---

## 12. Risks

- **Policy Drift:** Commercial policies update periodically; policy registry includes version and effective date fields to enable automated version pinning.
- **Overfitting on Templates:** Diversification parameters across symptoms, demographics, and durations ensure synthetic cases do not share identical phrasing.

---

## 13. What Must Happen in Week 2

1. **Policy Embedding & Vector Store Setup:** Generate dense embeddings for the 100 semantic policy chunks and index them in a vector database (e.g. Chroma / Qdrant) with hybrid metadata filtering on `policy_id` and `criterion_type`.
2. **Synthetic Case Expansion & Stratification:** Expand pilot case repository towards 50–100 cases with train/val/test stratified holdout splits.
3. **Clinical Terminology Embeddings:** Prepare ICD-10-CM and HCPCS semantic lookups for the Clinical Extractor agent.

---

## 14. What Is Ready for Week 3 (Core Agents)

- Clean, verified policy chunk corpus for **Policy-Reader Agent**.
- Rich clinical note texts with structured fact ground truth for **Clinical-Extractor Agent**.
- Policy criteria trees and deterministic rule mappings for **Eligibility-Reasoner Agent**.
- Pre-service tabular feature store for **Approval Classifier**.
- Policy citations and clinical evidence spans for **Verifier Agent** claim audit.
- Standardized fixtures in `data/processed/evaluation_cases/` for the eventual 3-arm experiment.
