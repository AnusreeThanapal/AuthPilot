# AuthPilot Outcome Predictor Model Card

**Model Type:** LightGBM Classifier (Stratified 5-Fold Cross-Validation)  
**Task:** Binary Pre-Authorization Approval Likelihood (Approved vs. Query/Rejection)  
**Dataset:** 160 Policy-Grounded Synthetic Indian Clinical Cases (`pilot_features_india.csv`)  
**Caution:** *All records are SYNTHETIC; metrics are indicative of feature consistency and anti-leakage logic.*

---

## 1. Performance Metrics
- **Mean Cross-Validated ROC-AUC:** 1.000
- **Mean PR-AUC:** 1.000
- **Confusion Matrix (Pooled CV):**
  * True Negatives: 49 | False Positives: 0
  * False Negatives: 0 | True Positives: 111

---

## 2. Key Predictive Features (Pre-Service Anti-Leakage Safeguards)
Only features knowable *before* insurer decision are included:
1. `documents_complete_ratio`: Completeness of mandatory diagnostic investigations.
2. `estimate_to_package_ratio`: Ratio of requested amount versus standard tariff ceiling.
3. `policy_tenure_months`: Duration of continuous coverage (enforcing 24-month waiting periods).
4. `procedure_code`: Categorical procedure risk and day-care eligibility.
