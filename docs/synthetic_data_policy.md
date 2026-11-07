# AuthPilot Synthetic Data & Non-PHI Governance Policy

**Version:** 1.0 (Week 1 Foundation)  
**Status:** Approved & Enforced  
**Scope:** All clinical cases, case generators, benchmark corpora, and evaluation fixtures.  

---

## 1. Rationale for Synthetic Clinical Data

AuthPilot is an automated prior-authorization research platform designed for multi-agent reasoning, machine learning classification, and verification. Because real clinical medical records and prior-authorization submissions contain **Protected Health Information (PHI)** governed by HIPAA (45 CFR § 164.514) and state privacy regulations, AuthPilot strictly mandates a **Zero-PHI Architecture**.

1. **Privacy Guarantee:** No patient names, dates of birth, social security numbers, medical record numbers (MRNs), or facility identifiers from real individuals exist anywhere in the repository.
2. **Open Science & Reproducibility:** Public researchers and peer reviewers can execute, audit, and benchmark the pipeline without institutional Data Use Agreements (DUAs) or restricted enclaves.
3. **Controlled Experimental Benchmarking:** Real EHR datasets suffer from severe class imbalances and unobserved counterfactuals. Synthetic generation allows precise injection of edge cases (e.g., missing conservative trial, conflicting imaging reports, borderline disc herniations).

---

## 2. Synthetic Case Generation Methodology

Synthetic cases are **not** unconstrained generative stories. Instead, they are generated using a **Policy-Grounded Rule-Matrix Engine**:

```
[ Official Payer Medical Policy (e.g. CMS L34330) ]
                      ↓
[ Explicit Clinical Criteria Decomposition ]
  - Criterion A: Diagnostic threshold (e.g. Grade II Spondylolisthesis)
  - Criterion B: Conservative therapy duration (e.g. >= 6 months)
  - Criterion C: Diagnostic imaging within 12 months (e.g. MRI nerve compression)
  - Criterion D: Absence of active infection / red flag contraindications
                      ↓
[ Systematic Scenario Injection Matrix ]
  - Scenario 1: All Satisfied → Clearly Eligible
  - Scenario 2: Severe Criterion Violation → Clearly Ineligible
  - Scenario 3: Omission of Key Parameter → Missing Information
  - Scenario 4: Value exactly on Threshold → Borderline / Ambiguous
  - Scenario 5: Note states X, Imaging states ¬X → Conflicting Evidence
  - Scenario 6: Duration 4 weeks vs 6 weeks → Documentation Incomplete
                      ↓
[ Deterministic Case Synthesis + Evidence Span Mapping ]
```

---

## 3. Labeling & Ground Truth Derivation

To prevent subjective model bias:
- **Ground Truth Decisions** (`approved`, `denied`, `indeterminate`) are **strictly derived from formal logical conjunctions/disjunctions** of policy criteria against structured case attributes.
- **No LLM Auto-Labeling as Ground Truth:** Unverified LLM completions are never accepted as ground truth labels.
- **Explicit Indeterminacy:** When a case lacks required policy facts or when policy language contains legal ambiguity, `ground_truth_decision` is assigned `indeterminate` and `ambiguity_flag` is set to `true`.

---

## 4. Distinction: Synthetic Data vs Real-World Evidence

| Attribute | Synthetic Clinical Case | Real-World Clinical Record |
|---|---|---|
| **PHI Content** | **0% (Guaranteed Zero PHI)** | High (Requires HIPAA de-identification) |
| **Causality** | Ground truth label directly caused by parameter configuration | Ground truth subject to human reviewer variance & payer policy nuance |
| **Clinical Nuance** | Targeted to explicit prior-auth criteria | Broad, messy, narrative EHR prose |
| **Scientific Utility** | High for algorithmic verification, RAG evaluation, stress testing | High for epidemiological discovery |
| **Interview / Defense Claim** | *"A rigorously structured, policy-grounded benchmark testing agentic reasoning against explicit criteria."* | *"A retrospective observational clinical cohort."* |

---

## 5. Quality Validation & Hallucination Prevention

Every synthetic case undergoes automated validation:
1. **ICD-10-CM / CPT Code Conformance:** All diagnostic and procedure codes are verified against official CMS/CDC catalogs (`cms_hcpcs_pa_subset.csv`, `cdc_icd10cm_pa_subset.csv`).
2. **Internal Consistency Verification:** Clinical note text must contain verbatim string spans matching the structured fields.
3. **Evidence Span Audit:** Policy citations must reference existing `policy_id` and exact clause text.
4. **Schema Compliance:** 100% adherence to `data/processed/clinical_cases/schema.json`.
