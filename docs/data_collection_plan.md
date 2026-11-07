 # AuthPilot Data Collection & Engineering Plan

**Version:** 1.0 (Week 1 Foundation)  
**Status:** Active  
**Author:** AuthPilot Senior Data Engineering Team  

---

## 1. Objectives

1. **Zero-PHI Compliance:** Procure strictly open public datasets and generate synthetic clinical cases grounded in real medical policies.
2. **Deterministic Ground Truth:** Ground every prior-authorization case in explicit coverage policies (CMS NCDs/LCDs and commercial payer bulletins) rather than subjective LLM opinions.
3. **Reproducibility & Lineage:** Maintain complete provenance from public download to tokenized chunk and structured ML feature.
4. **Balanced Evaluation Corpus:** Design a structured benchmark covering all 6 critical prior authorization determination scenarios.

---

## 2. Data Tiers & Lifecycle

```
[ Tier 0: Public Portals & CMS ]
             ↓ (Automated Download / Ingestion Scripts)
[ Tier 1: data/raw/ ]
   ├── cms/ (Aggregated PUF tables, code taxonomies)
   └── payer_policies/ (12 Verified Coverage Policies: CMS, Aetna, Cigna, UHC, Humana)
             ↓ (Text Extraction, Section Normalization)
[ Tier 2: data/interim/ ]
   ├── extracted_policy_text/ (Structured JSON with section & page demarcation)
   ├── normalized_codes/ (HCPCS & ICD-10 subsets)
   └── parsed_claims/ (Standardized tabular aggregates)
             ↓ (Semantic Chunking, Case Synthesis, Feature Extraction)
[ Tier 3: data/processed/ ]
   ├── policy_chunks/ (Criterion-tagged chunks for vector store)
   ├── clinical_cases/ (30 Policy-grounded synthetic cases)
   ├── authorization_cases/ (End-to-end authorization payloads)
   ├── classifier_features/ (Tabular ML feature matrix)
   └── evaluation_cases/ (Standardized benchmark for 3-arm study)
```

---

## 3. Policy Scope & Target Procedures

To ensure breadth across clinical specialties, the initial collection focuses on 12 high-volume, high-scrutiny prior authorization procedures across 5 major payers:

1. **Lumbar Spinal Fusion (CPT 22612 / 22630)** — Spine Surgery (CMS LCD L34330, Aetna CPB 0016, Cigna CP 0132, UHC CDG.033.42)
2. **Total Knee Arthroplasty (CPT 27447)** — Orthopedics (CMS NCD 150.9, Cigna CP 0268)
3. **Adalimumab / Humira for Rheumatoid Arthritis & Crohn's (HCPCS J0135)** — Specialty Biologics (Aetna CPB 0315, Cigna CP 0064)
4. **Infliximab / Remicade (HCPCS J1745)** — Gastroenterology / Rheumatology (UHC CDG.061.27)
5. **Continuous Glucose Monitors (HCPCS K0553 / K0554)** — Endocrinology (CMS LCD L33822, Aetna CPB 0670)
6. **Lumbar Spine MRI without Contrast (CPT 72148)** — Diagnostic Imaging (CMS LCD L35450, Aetna CPB 0236)
7. **Bariatric Surgery (CPT 43644 - Roux-en-Y)** — Metabolic Surgery (CMS NCD 100.1, UHC CDG.022.38)
8. **Hyperbaric Oxygen Therapy (HCPCS G0277)** — Wound Care (CMS NCD 20.29, Humana MCP-114)
9. **Spinal Cord Stimulation (CPT 63650 / 63685)** — Interventional Pain (Humana MCP-089)
10. **Polysomnography / Sleep Studies (CPT 95810 / 95811)** — Sleep Medicine (CMS LCD L34040, Cigna CP 0517)
11. **Cataract Extraction with IOL (CPT 66984)** — Ophthalmology (CMS LCD L34764, Aetna CPB 0244)
12. **Knee Arthroscopy with Meniscectomy (CPT 29881)** — Sports Medicine / Orthopedics (UHC CDG.047.33)

---

## 4. Collection Scripts & Automation

All collection and processing routines are organized into dedicated, deterministic Python scripts:

- `scripts/collect/download_cms_data.py`: Downloads and prepares public CMS prior authorization aggregates and code reference crosswalks.
- `scripts/collect/download_policies.py`: Fetches and archives authoritative policy text files and documents.
- `scripts/preprocessing/extract_policy_text.py`: Converts raw policy documents into structured, section-demarcated JSON files.
- `scripts/preprocessing/chunk_policies.py`: Generates chunk records annotated with `criterion_type` metadata.
- `scripts/synthetic/generate_pilot_cases.py`: Constructs 30 policy-grounded clinical cases with structured features and verified ground-truth labels.
- `scripts/validation/validate_data.py`: Executes comprehensive data quality and schema compliance checks.

---

## 5. Provenance & Auditability Safeguards

1. **Cryptographic Checksums:** Every raw file is hashed (SHA-256) upon download and logged in `data/metadata/dataset_registry.csv`.
2. **Collection Audit Trail:** Ingestions and transformations append to `data/metadata/collection_log.md`.
3. **Policy-to-Case Lineage:** Every clinical case contains explicit references (`policy_id`, `relevant_sections`, `exact_criteria_spans`).
