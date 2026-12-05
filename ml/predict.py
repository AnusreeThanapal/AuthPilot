import os
import joblib
import pandas as pd
from typing import Dict, Any

MODEL_PATH = "ml/lgb_model.joblib"

def predict_approval_likelihood(features: Dict[str, Any]) -> float:
    """
    Predicts approval likelihood using trained LightGBM model,
    or falls back to deterministic rule-based scoring if model artifact is unavailable.
    """
    if os.path.exists(MODEL_PATH):
        try:
            artifact = joblib.load(MODEL_PATH)
            model = artifact["model"]
            feature_names = artifact["feature_names"]
            
            row = {col: 0 for col in feature_names}
            row["documents_complete_ratio"] = features.get("documents_complete_ratio", 1.0)
            row["estimate_to_package_ratio"] = features.get("estimate_to_package_ratio", 1.0)
            row["requested_los"] = features.get("requested_los", 3)
            row["policy_tenure_months"] = features.get("policy_tenure_months", 36)
            
            # Categoricals
            code_col = f"procedure_code_{features.get('procedure_code', '')}"
            if code_col in row:
                row[code_col] = 1
                
            scheme_col = f"scheme_type_{features.get('scheme_type', '')}"
            if scheme_col in row:
                row[scheme_col] = 1
                
            input_df = pd.DataFrame([row])
            prob = model.predict_proba(input_df)[0][1]
            return float(round(prob, 2))
        except Exception:
            pass
            
    # Fallback to rule-based scoring
    doc_ratio = features.get("documents_complete_ratio", 1.0)
    cost_ratio = features.get("estimate_to_package_ratio", 1.0)
    score = min(1.0, max(0.1, doc_ratio * 0.7 + (1.0 / max(1.0, cost_ratio)) * 0.3))
    return float(round(score, 2))

