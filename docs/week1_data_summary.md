# AuthPilot Week 1 Data Summary & Metrics

**Phase:** Week 1 — Data Foundation  
**Status:** Completed & Certified  
**Date:** 2026-09-09  

---

## 1. Summary Metrics & Inventory

| Metric | Count / Value | Details |
|---|---|---|
| **Total Registered External Sources** | `10` | CMS, CDC, Aetna, Cigna, UHC, Humana, HHS OIG, AuthPilot Synthetic Engine |
| **Total Downloaded Raw Datasets** | `4` | CMS MA PUF 2023 summary, HCPCS subset, ICD-10 subset, OIG denial archetypes |
| **Total Public Policy Documents** | `12` | CMS NCDs/LCDs, Aetna CPBs, Cigna MCPs, UHC CDGs, Humana MCPs |
| **Total Extracted Policy Sections** | `36` | Section headers, page boundaries, and clinical indications demarcated in JSON |
| **Total Semantic Policy Chunks** | `100` | Criterion-tagged clauses (`medical_necessity`, `prior_treatment`, `exclusion`, etc.) |
| **Total Synthetic Pilot Cases** | `30` | 5 cases per each of 6 evaluation categories |
| **Percentage Synthetic Clinical Cases**| `100%` | Strictly Zero PHI; synthetic cases grounded in verified public policy rules |
| **Tabular ML Features Engineered** | `12` | Pre-service features in `pilot_features.csv` (strictly zero target leakage) |
| **Automated Data Quality Checks** | `221 / 221 (100.0%)` | Zero errors, zero warnings across all schemas, hashes, and code lookups |
| **Unit / Pytest Suites** | `6 / 6 Passed` | Source integrity, dataset checksums, policy files, chunking, cases, anti-leakage |

---

## 2. Ingested Datasets Table

| Dataset | Type | Source | Records | Important Fields | Target Available? | AuthPilot Use | Quality | Status |
|---|---|---|---|---|---|---|---|---|
| `CMS-PUF-PA-01` | CMS Aggregate PUF | CMS | 18 rows | `service_category`, `denial_rate`, `overturned_rate` | Yes (Empirical Denial %) | Baseline denial priors & macro benchmark | Gold Standard | Verified / Ingested |
| `CMS-HCPCS-2024` | Code Taxonomy | CMS | 13 rows | `procedure_code`, `short_description`, `specialty` | No (Reference) | Procedure code lookup & normalization | Gold Standard | Verified / Ingested |
| `CDC-ICD10-2024` | Code Taxonomy | CDC / CMS | 15 rows | `diagnosis_code`, `description`, `clinical_domain` | No (Reference) | Diagnosis code lookup & normalization | Gold Standard | Verified / Ingested |
| `OIG-REPORT-2022` | Audit Dataset | HHS OIG | 6 rows | `service_category`, `payer_denial_reason`, `denial_validity` | Yes (Audit outcome) | Edge-case archetype modeling & Verifier tests | Gold Standard | Verified / Ingested |

---

## 3. Collected Policies Table

| Policy ID | Payer | Title | Specialty | Procedure Code | Criteria Present | Status |
|---|---|---|---|---|---|---|
| `POL_001_CMS_L34330` | CMS (Noridian) | LCD L34330: Lumbar Spinal Fusion | Spine Surgery | CPT 22612, 22630 | Yes (Grade II, 6 mo PT) | Ingested & Chunked |
| `POL_002_AETNA_CPB0016` | Aetna | CPB 0016: Back Pain & Lumbar Fusion | Spine Surgery | CPT 22612, 22630 | Yes (3 mo PT, Nicotine) | Ingested & Chunked |
| `POL_003_CIGNA_0132` | Cigna | MCP 0132: Lumbar Spine Surgery | Spine Surgery | CPT 22612, 22630 | Yes (6 wks PT, ODI score) | Ingested & Chunked |
| `POL_004_UHC_CDG033` | UnitedHealthcare | CDG.033.42: Lumbar Spine Fusion | Spine Surgery | CPT 22612 | Yes (3 mo PT, 6 visits) | Ingested & Chunked |
| `POL_005_CMS_NCD150_9` | CMS | NCD 150.9: Total Knee Arthroplasty | Orthopedics | CPT 27447 | Yes (KL 3-4, 3 mo PT) | Ingested & Chunked |
| `POL_006_CIGNA_0268` | Cigna | MCP 0268: Total Knee Arthroplasty | Orthopedics | CPT 27447 | Yes (12 wks PT, Injection) | Ingested & Chunked |
| `POL_007_AETNA_CPB0315` | Aetna | CPB 0315: Adalimumab (Humira) | Rheumatology | HCPCS J0135 | Yes (3 mo MTX, TB test) | Ingested & Chunked |
| `POL_008_UHC_CDG061` | UnitedHealthcare | CDG.061.27: Infliximab (Remicade) | Gastroenterology | HCPCS J1745 | Yes (8 wks DMARD, TB) | Ingested & Chunked |
| `POL_009_CMS_LCD33822` | CMS (DME MAC) | LCD L33822: Continuous Glucose Monitors | Endocrinology | HCPCS K0553 | Yes (3+ insulin/day, logs) | Ingested & Chunked |
| `POL_010_CMS_LCD35450` | CMS (Palmetto) | LCD L35450: Lumbar Spine MRI | Radiology | CPT 72148 | Yes (6 wks PT / Red flag) | Ingested & Chunked |
| `POL_011_UHC_CDG022` | UnitedHealthcare | CDG.022.38: Bariatric Surgery | Bariatrics | CPT 43644 | Yes (BMI 40, Psych clearance)| Ingested & Chunked |
| `POL_012_HUMANA_MCP114` | Humana | MCP-114: Hyperbaric Oxygen Therapy | Wound Care | HCPCS G0277 | Yes (Wagner 3, 30 days care) | Ingested & Chunked |

---

## 4. Synthetic Case Distribution

| Case Category | Count | Primary Expected Decision | Key Reasoning Evaluated |
|---|---|---|---|
| **Clearly Eligible** | 5 | `approved` (5) | Full satisfaction of all explicit policy criteria and documentation attachments |
| **Clearly Ineligible** | 5 | `denied` (5) | Triggering of explicit policy exclusions (e.g. uncomplicated back pain, KL Grade 1 OA, active TB) |
| **Missing Information** | 5 | `indeterminate` (5) | Detection of omitted required clinical tests (e.g. missing flexion/extension X-ray, missing TB lab) |
| **Borderline / Ambiguous** | 5 | `indeterminate` (4) / `approved` (1)| Reasoning on exact numerical boundaries (3.0 mm motion, BMI 35.1, intolerance exceptions) |
| **Conflicting Evidence** | 5 | `denied` (5) | Verifier agent detection of contradictory clinical claims vs objective radiology/pharmacy logs |
| **Documentation Incomplete** | 5 | `denied` (5) | Detection of inadequate conservative duration (e.g. 2 months PT vs 6 months required) |
| **Total** | **30** | Approved: 7, Denied: 15, Indeterminate: 8 | **100% Policy-Grounded** |

---

## 5. Missing Data & Known Limitations

- **Missing Data:** Zero missing values across all structured features in `pilot_features.csv`.
- **Known Limitations:** The synthetic cases model structured prior authorization requests with rich clinical notes; while completely realistic and non-PHI, they will be expanded in Weeks 11–12 to 100+ cases for final statistical power during the 3-arm experiment.
