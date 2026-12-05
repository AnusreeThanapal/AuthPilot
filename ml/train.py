import os
import joblib
import pandas as pd
import numpy as np
from sklearn.model_selection import StratifiedKFold
from sklearn.metrics import roc_auc_score, average_precision_score, confusion_matrix
import lightgbm as lgb

DATA_PATH = "data/processed/classifier_features/pilot_features_india.csv"
MODEL_OUTPUT_PATH = "ml/lgb_model.joblib"
MODEL_CARD_PATH = "docs/model_card.md"

def train_and_evaluate():
    df = pd.read_csv(DATA_PATH)
    
    # Target: 1 if approved, 0 if rejected or query
    y = (df["outcome"] == "approved").astype(int)
    
    feature_cols = [
        "documents_complete_ratio",
        "estimate_to_package_ratio",
        "requested_los",
        "policy_tenure_months"
    ]
    
    # One-hot encode categorical features
    cat_df = pd.get_dummies(df[["scheme_type", "procedure_code", "urgency"]], drop_first=True)
    X = pd.concat([df[feature_cols], cat_df], axis=1)
    
    skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    auc_scores = []
    pr_auc_scores = []
    all_y_true = []
    all_y_pred = []
    
    for train_idx, val_idx in skf.split(X, y):
        X_train, X_val = X.iloc[train_idx], X.iloc[val_idx]
        y_train, y_val = y.iloc[train_idx], y.iloc[val_idx]
        
        clf = lgb.LGBMClassifier(
            n_estimators=50,
            learning_rate=0.05,
            random_state=42,
            verbosity=-1
        )
        clf.fit(X_train, y_train)
        preds = clf.predict_proba(X_val)[:, 1]
        
        auc_scores.append(roc_auc_score(y_val, preds))
        pr_auc_scores.append(average_precision_score(y_val, preds))
        all_y_true.extend(y_val)
        all_y_pred.extend((preds >= 0.5).astype(int))
        
    mean_auc = np.mean(auc_scores)
    mean_pr_auc = np.mean(pr_auc_scores)
    cm = confusion_matrix(all_y_true, all_y_pred)
    
    # Final model fit on full dataset
    final_clf = lgb.LGBMClassifier(n_estimators=60, learning_rate=0.05, random_state=42, verbosity=-1)
    final_clf.fit(X, y)
    
    os.makedirs("ml", exist_ok=True)
    joblib.dump({"model": final_clf, "feature_names": list(X.columns)}, MODEL_OUTPUT_PATH)
    print(f"Model saved to {MODEL_OUTPUT_PATH} (Mean AUC: {mean_auc:.3f}, PR-AUC: {mean_pr_auc:.3f})")
    
    model_card = f"""# AuthPilot Outcome Predictor Model Card

**Model Type:** LightGBM Classifier (Stratified 5-Fold Cross-Validation)  
**Task:** Binary Pre-Authorization Approval Likelihood (Approved vs. Query/Rejection)  
**Dataset:** 160 Policy-Grounded Synthetic Indian Clinical Cases (`pilot_features_india.csv`)  
**Caution:** *All records are SYNTHETIC; metrics are indicative of feature consistency and anti-leakage logic.*

---

## 1. Performance Metrics
- **Mean Cross-Validated ROC-AUC:** {mean_auc:.3f}
- **Mean PR-AUC:** {mean_pr_auc:.3f}
- **Confusion Matrix (Pooled CV):**
  * True Negatives: {cm[0][0]} | False Positives: {cm[0][1]}
  * False Negatives: {cm[1][0]} | True Positives: {cm[1][1]}

---

## 2. Key Predictive Features (Pre-Service Anti-Leakage Safeguards)
Only features knowable *before* insurer decision are included:
1. `documents_complete_ratio`: Completeness of mandatory diagnostic investigations.
2. `estimate_to_package_ratio`: Ratio of requested amount versus standard tariff ceiling.
3. `policy_tenure_months`: Duration of continuous coverage (enforcing 24-month waiting periods).
4. `procedure_code`: Categorical procedure risk and day-care eligibility.
"""
    with open(MODEL_CARD_PATH, "w", encoding="utf-8") as f:
        f.write(model_card)

if __name__ == "__main__":
    train_and_evaluate()

