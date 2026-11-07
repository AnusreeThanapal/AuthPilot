# AuthPilot Data Provenance & Lineage Architecture

**Version:** 1.0 (Week 1 Foundation)  
**Status:** Approved  
**Author:** AuthPilot Senior Data Engineering Team  

---

## 1. End-to-End Data Lineage Architecture

AuthPilot enforces bidirectional traceability: every synthetic case, feature vector, policy chunk, and reasoning step traces directly back to an immutable public source document and registered identifier.

```
+---------------------------------------------------------------------------------------------------+
| 1. EXTERNAL PUBLIC REGISTRY & RAW IMMUTABLE DATA                                                  |
| - data/metadata/source_registry.csv (CMS, Aetna, Cigna, UHC, Humana, CDC, OIG)                    |
| - data/raw/payer_policies/ (12 verified coverage policy documents; SHA-256 registered)            |
| - data/raw/cms/ (CMS MA PUF summary, HCPCS/ICD10 coding subsets, OIG denial archetypes)           |
+---------------------------------------------------------------------------------------------------+
                                                  │
                                                  ▼
+---------------------------------------------------------------------------------------------------+
| 2. INTERIM PARSING & TEXT EXTRACTION                                                              |
| - data/interim/extracted_policy_text/*.json (Section demarcation, page bounds, header/body split) |
+---------------------------------------------------------------------------------------------------+
                                                  │
                                                  ▼
+---------------------------------------------------------------------------------------------------+
| 3. SEMANTIC POLICY CHUNKING                                                                       |
| - data/processed/policy_chunks/policy_chunks.json (110 chunks with criterion_type annotations)   |
|   ↳ Chunks: policy_id -> section_id -> chunk_id -> exact text span                                |
+---------------------------------------------------------------------------------------------------+
                                                  │
                                                  ▼
+---------------------------------------------------------------------------------------------------+
| 4. POLICY-GROUNDED SYNTHETIC CASE GENERATION                                                      |
| - data/processed/clinical_cases/cases.json (30 validated cases across 6 distinct categories)      |
|   ↳ Tracing: case_id -> policy_context.policy_id -> expected_decision.evidence citations          |
+---------------------------------------------------------------------------------------------------+
                                                  │
                      ┌───────────────────────────┴───────────────────────────┐
                      ▼                                                       ▼
+-----------------------------------------------+   +-----------------------------------------------+
| 5A. STRUCTURED ML FEATURE STORE               |   | 5B. STANDARDIZED EVALUATION BENCHMARK         |
| - data/processed/classifier_features/         |   | - data/processed/evaluation_cases/            |
|   pilot_features.csv                          |   |   evaluation_cases.json                       |
|   (Pre-service tabular feature vectors)       |   |   (Benchmark fixtures for 3-arm experiment)   |
+-----------------------------------------------+   +-----------------------------------------------+
```

---

## 2. Granular Case-to-Policy Traceability

Every synthetic case incorporates strict provenance pointers:

```json
{
  "case_id": "CASE_001",
  "policy_context": {
    "policy_id": "POL_001_CMS_L34330",
    "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
    "relevant_policy_sections": [
      "1. COVERED INDICATIONS & MEDICAL NECESSITY CRITERIA",
      "3. MANDATORY DOCUMENTATION REQUIREMENTS"
    ]
  },
  "expected_decision": {
    "ground_truth_decision": "approved",
    "evidence": [
      {
        "evidence_id": "EV_001_01",
        "source_type": "policy",
        "source_id": "POL_001_CMS_L34330",
        "section": "1.1 Spondylolisthesis / Instability",
        "page": 1,
        "text_span": "Objective radiographic confirmation of Meyerding Grade II or higher...",
        "claim_supported": "Imaging criteria satisfied"
      }
    ]
  }
}
```

---

## 3. Cryptographic Integrity & Checksum Verification

All raw assets in `data/raw/` are hashed with SHA-256 and cataloged in `data/metadata/dataset_registry.csv` and `data/metadata/policy_registry.csv`. Automated integrity checks verify that no raw source file has been modified after collection.
