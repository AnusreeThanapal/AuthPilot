# AuthPilot LightGBM Classifier Feature Specification

**Version:** 1.0 (Week 1 Feature Architecture)  
**Target Model:** Approval Likelihood Classifier (LightGBM Gradient Boosting)  
**Scope:** Defines structured pre-service input features, data types, missingness strategies, and strict target leakage prevention rules.  

---

## 1. Feature Engineering Philosophy & Anti-Leakage Rules

The Approval Likelihood Classifier predicts whether a prior-authorization submission meets medical necessity standards **prior to payer determination**.

### Strict Anti-Leakage Invariants:
1. **Pre-Service Availability:** Every feature must be obtainable *prior to* or *at the exact moment of* prior-authorization submission.
2. **Exclusion of Post-Decision Artifacts:** Post-hoc reviewer comments, appeal turnaround flags, external audit determinations (e.g. OIG overturned flags), and final claim settlement codes are **strictly forbidden** from the feature store.
3. **No Ground-Truth Derivative Leakage:** Features must not directly encode the target label (`ground_truth_decision` or `approval_target_binary`).

---

## 2. Feature Specification Matrix

| Feature Name | Data Type | Modality | Description | Source | Possible Values | Missing Value Strategy | Available Pre-Decision? | Leakage Risk | Notes |
|---|---|---|---|---|---|---|---|---|---|
| `age` | Integer | Numeric | Patient age in years | Demographics | 0 to 120 | Impute median (default 55) | Yes | None | Captures age-stratified criteria (e.g. adult >= 18 for biologics) |
| `diagnosis_code` | String | Categorical | Primary ICD-10-CM diagnostic code | Clinical encounter | E.g. `M43.16`, `M17.11`, `M05.79` | Category `'MISSING_DX'` | Yes | None | High-cardinality categorical; LightGBM native integer encoding |
| `procedure_code` | String | Categorical | Primary HCPCS/CPT requested service code | PA Request Form | E.g. `22612`, `27447`, `J0135` | Category `'MISSING_PX'` | Yes | None | Identifies procedure complexity and policy tree |
| `prior_treatment_flag` | Integer | Binary | Indicates whether any prior conservative therapy was attempted | Clinical Note / Medication History | `0` (No), `1` (Yes) | Impute `0` | Yes | None | Essential step-therapy indicator |
| `prior_treatment_duration_weeks` | Float | Numeric | Documented duration of conservative therapy in weeks | Physical Therapy / Pharmacy Records | `0.0` to `104.0+` | Impute `0.0` | Yes | None | Critical for threshold checks (e.g. 6 weeks for MRI, 24 weeks for fusion) |
| `prior_treatment_count` | Integer | Numeric | Number of distinct conservative modalities attempted (PT, NSAIDs, injections) | Clinical Records | `0` to `10` | Impute `0` | Yes | None | Quantifies multimodal non-surgical trial |
| `policy_criteria_match_count` | Integer | Numeric | Count of positive policy criteria explicitly satisfied in clinical note | Reasoner / Extractor agent | `0` to `10` | Impute `0` | Yes | Low | Computed by deterministic policy extractor from pre-service note |
| `policy_criteria_missing_count` | Integer | Numeric | Count of mandatory policy criteria unmentioned or omitted in note | Reasoner / Extractor agent | `0` to `10` | Impute `0` | Yes | Low | Direct signal for documentation incompleteness |
| `documentation_complete_flag` | Integer | Binary | Flag indicating all mandatory policy attachments (imaging, labs) are present | PA Submission Packet | `0` (Incomplete), `1` (Complete) | Impute `0` | Yes | None | Strong negative predictor when `0` |
| `contraindication_flag` | Integer | Binary | Flag indicating presence of active black-box contraindication (e.g. active TB) | Clinical Labs / History | `0` (No), `1` (Yes) | Impute `0` | Yes | None | Strong negative override feature |
| `age_requirement_met` | Integer | Binary | Flag indicating patient satisfies policy age thresholds | Demographics + Policy | `0` (Unmet), `1` (Met) | Impute `1` | Yes | None | E.g., >= 18 for adult biologic indications |
| `medical_necessity_indicator` | Integer | Binary | Preliminary rule-based heuristic indicator from clinical fact parsing | Deterministic Rule Matrix | `0` (Unlikely), `1` (Likely) | Impute `0` | Yes | None | Synthesized rule baseline feature |

---

## 3. Forbidden / Target-Leaking Variables

The following variables must **NEVER** be used as inputs to the classifier:
- `approval_status` (Target variable)
- `ground_truth_decision` (Target label)
- `ground_truth_rationale` (Post-decision explanation)
- `payer_denial_reason_code` (Only assigned after denial)
- `appeal_outcome` (Post-service event)
- `reviewer_id` / `reviewer_notes` (Internal payer audit trails)
- `adjudication_timestamp` (Post-submission event)
