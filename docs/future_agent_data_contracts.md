# AuthPilot Future Agent Data Contracts & Interface Specifications

**Version:** 1.0 (Week 1 Architecture Specification)  
**Status:** Canonical Data Interface Definition  
**Target Architecture:** Multi-Agent LangGraph + LightGBM Approval Classifier  

---

## 1. System Architecture Overview

```
[ Provider Prior Auth Request ]
             │
             ├──► [ 1. Policy-Reader Agent ] ────────────┐
             │         (Extracts policy criteria & spans)│
             │                                           ▼
             └──► [ 2. Clinical-Extractor Agent ] ──► [ 3. Eligibility-Reasoner Agent ]
                       (Extracts structured facts)        (Evaluates criteria satisfaction)
                                                                 │
                                                                 ├──► [ 4. LightGBM Classifier ]
                                                                 │         (Approval probability)
                                                                 ▼
                                                       [ 5. Auth-Drafter Agent ]
                                                          (Drafts prior-auth packet)
                                                                 │
                                                                 ▼
                                                       [ 6. Verifier Agent ]
                                                          (Audits evidence citations & claims)
                                                                 │
                                                                 ▼
                                                   [ Final Verified Prior Auth Packet ]
```

---

## 2. Agent Data Contracts

### 1. Policy-Reader Agent
- **Role:** Ingests raw/interim policy documents and retrieves the exact active coverage criteria, exclusions, and documentation prerequisites.
- **Input Data Contract:**
  ```json
  {
    "policy_id": "POL_001_CMS_L34330",
    "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
    "requested_procedure_code": "22612",
    "primary_diagnosis_code": "M43.16"
  }
  ```
- **Output Data Contract:**
  ```json
  {
    "policy_id": "POL_001_CMS_L34330",
    "effective_date": "2024-01-01",
    "coverage_criteria": [
      {
        "criterion_id": "CRIT_01",
        "category": "radiographic_instability",
        "description": "Meyerding Grade II spondylolisthesis OR dynamic translation >= 3 mm",
        "mandatory": true,
        "source_section": "1.1 Spondylolisthesis / Instability",
        "source_span": "Objective radiographic confirmation of Meyerding Grade II or higher..."
      },
      {
        "criterion_id": "CRIT_02",
        "category": "conservative_therapy",
        "description": "Failure of at least 6 consecutive months of structured conservative therapy",
        "mandatory": true,
        "source_section": "1.3 Conservative Therapy Trial",
        "source_span": "Failure of at least six (6) consecutive months..."
      }
    ],
    "exclusions": [
      "Uncomplicated chronic axial low back pain without instability",
      "Active infection"
    ],
    "documentation_requirements": [
      "Dynamic flexion-extension radiograph report",
      "Lumbar MRI/CT report within 12 months",
      "Physical therapy progress notes covering 6 months"
    ]
  }
  ```

---

### 2. Clinical-Extractor Agent
- **Role:** Extracts structured clinical variables, symptom severity, conservative therapy durations, and imaging findings from unstructured physician notes and records.
- **Input Data Contract:**
  ```json
  {
    "case_id": "CASE_001",
    "clinical_note_text": "62-year-old female presents for surgical consultation...",
    "patient_demographics": { "age": 62, "sex": "Female" }
  }
  ```
- **Output Data Contract:**
  ```json
  {
    "case_id": "CASE_001",
    "structured_facts": {
      "age": 62,
      "primary_diagnosis": "M43.16",
      "spondylolisthesis_grade": "Grade II",
      "dynamic_translation_mm": 4.5,
      "conservative_therapy_weeks": 28.0,
      "conservative_modalities": ["Physical Therapy", "NSAIDs", "Epidural Injections"],
      "neurological_deficits": ["4/5 EHL motor weakness", "Positive SLR"],
      "contraindications_found": [],
      "documentation_attachments_present": {
        "flexion_extension_xray_report": true,
        "lumbar_mri_report": true,
        "pt_progress_notes": true
      }
    },
    "evidence_spans": [
      {
        "field": "dynamic_translation_mm",
        "value": 4.5,
        "text_span": "Flexion-extension X-rays show Grade II spondylolisthesis at L4-L5 with 4.5 mm dynamic translation"
      }
    ]
  }
  ```

---

### 3. Eligibility-Reasoner Agent
- **Role:** Compares extracted clinical facts against policy criteria to determine criterion satisfaction, missing facts, and clinical ambiguity.
- **Input Data Contract:**
  - Policy Reader Output (`coverage_criteria`, `exclusions`, `documentation_requirements`)
  - Clinical Extractor Output (`structured_facts`, `evidence_spans`)
- **Output Data Contract:**
  ```json
  {
    "case_id": "CASE_001",
    "criteria_evaluations": [
      {
        "criterion_id": "CRIT_01",
        "status": "satisfied",
        "supporting_fact": "4.5 mm dynamic translation >= 3.0 mm threshold",
        "policy_citation": "LCD L34330 Section 1.1",
        "clinical_citation": "X-ray report 08/10/2026"
      },
      {
        "criterion_id": "CRIT_02",
        "status": "satisfied",
        "supporting_fact": "28.0 weeks conservative therapy >= 24 weeks threshold",
        "policy_citation": "LCD L34330 Section 1.3",
        "clinical_citation": "PT progress notes"
      }
    ],
    "criteria_summary": {
      "total_criteria": 5,
      "satisfied_count": 5,
      "unmet_count": 0,
      "missing_count": 0,
      "contraindication_present": false,
      "ambiguity_flag": false
    },
    "preliminary_determination": "eligible"
  }
  ```

---

### 4. Approval Likelihood Classifier (LightGBM)
- **Role:** Computes statistical probability of approval based on structured tabular features.
- **Input Data Contract:** Tabular vector corresponding to `docs/classifier_feature_specification.md`.
  ```json
  {
    "diagnosis_code": "M43.16",
    "procedure_code": "22612",
    "age": 62,
    "prior_treatment_flag": 1,
    "prior_treatment_duration_weeks": 28.0,
    "prior_treatment_count": 3,
    "policy_criteria_match_count": 5,
    "policy_criteria_missing_count": 0,
    "documentation_complete_flag": 1,
    "contraindication_flag": 0,
    "age_requirement_met": 1,
    "medical_necessity_indicator": 1
  }
  ```
- **Output Data Contract:**
  ```json
  {
    "approval_probability": 0.942,
    "predicted_class": "approved",
    "top_contributing_features": [
      {"feature": "policy_criteria_match_count", "shap_value": 0.42},
      {"feature": "prior_treatment_duration_weeks", "shap_value": 0.31},
      {"feature": "documentation_complete_flag", "shap_value": 0.18}
    ]
  }
  ```

---

### 5. Auth-Drafter Agent
- **Role:** Generates an exhaustive, medically persuasive, and policy-aligned prior-authorization submission letter with inline citations.
- **Input Data Contract:**
  - Reasoner criteria evaluations
  - Extracted clinical facts
  - Classifier score & risk flags
- **Output Data Contract:**
  ```json
  {
    "case_id": "CASE_001",
    "draft_title": "Prior Authorization Request: Posterior Lumbar Arthrodesis (CPT 22612)",
    "draft_narrative": "Dear Medical Reviewer,\n\nWe request prior authorization for single-level posterior lumbar arthrodesis (CPT 22612) for our patient meeting CMS LCD L34330 criteria...",
    "clinical_justification_sections": [
      {
        "heading": "Diagnostic & Radiographic Indication",
        "text": "The patient exhibits Meyerding Grade II spondylolisthesis at L4-L5 with 4.5 mm translational motion [Citation: X-Ray 08/10/2026], satisfying LCD L34330 Section 1.1."
      },
      {
        "heading": "Exhaustion of Conservative Management",
        "text": "The patient completed 28 weeks of supervised physical therapy [Citation: PT Progress Notes], satisfying LCD L34330 Section 1.3."
      }
    ]
  }
  ```

---

### 6. Verifier Agent
- **Role:** Independent audit agent that verifies every sentence and assertion in the draft against source clinical notes and policy text, flagging hallucinations or ungrounded claims.
- **Input Data Contract:**
  - Auth Drafter Output (`draft_narrative`, `clinical_justification_sections`)
  - Ground Truth Policy Documents (`data/processed/policy_chunks/`)
  - Ground Truth Clinical Case (`clinical_note_text`, attachments)
- **Output Data Contract:**
  ```json
  {
    "case_id": "CASE_001",
    "verification_status": "passed",
    "grounded_claims_count": 6,
    "unsupported_claims_count": 0,
    "contradictions_found": 0,
    "audit_findings": [
      {
        "claim": "Patient completed 28 weeks of supervised physical therapy",
        "grounding_source": "clinical_note_text",
        "grounding_status": "verified_exact_match",
        "confidence": 1.0
      },
      {
        "claim": "Meyerding Grade II spondylolisthesis with 4.5 mm translation satisfies LCD L34330 Section 1.1",
        "grounding_source": "POL_001_CMS_L34330",
        "grounding_status": "verified_policy_match",
        "confidence": 1.0
      }
    ],
    "revision_required": false
  }
  ```
