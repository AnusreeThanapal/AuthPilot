import csv
import json
import random
from datetime import datetime

OUTPUT_CASES_PATH = "data/processed/cases_india.jsonl"
OUTPUT_FEATURES_PATH = "data/processed/classifier_features/pilot_features_india.csv"

PROCEDURES = [
    {
        "name": "Total Knee Replacement",
        "code": "SB040",
        "icd10": "M17.1",
        "base_rate": 80000,
        "policy_clause": "PMJAY_HBP_2022_01_CHK_005",
        "waiting_period_clause": "STAR_COMP_2022_CHK_009"
    },
    {
        "name": "Cataract Surgery",
        "code": "SE020A",
        "icd10": "H25.1",
        "base_rate": 10000,
        "policy_clause": "PMJAY_HBP_2022_01_CHK_004",
        "waiting_period_clause": "STAR_COMP_2022_CHK_009"
    },
    {
        "name": "Percutaneous Transluminal Coronary Angioplasty (PTCA)",
        "code": "SC012",
        "icd10": "I21.4",
        "base_rate": 110000,
        "policy_clause": "PMJAY_HBP_2022_01_CHK_006",
        "waiting_period_clause": "HDFC_OPTIMA_2022_CHK_014"
    },
    {
        "name": "Maintenance Hemodialysis",
        "code": "SN001",
        "icd10": "N18.5",
        "base_rate": 18000,
        "policy_clause": "PMJAY_HBP_2022_01_CHK_007",
        "waiting_period_clause": "STAR_COMP_2022_CHK_010"
    },
    {
        "name": "Caesarean Section",
        "code": "SG022",
        "icd10": "O82.0",
        "base_rate": 25000,
        "policy_clause": "PMJAY_HBP_2022_01_CHK_008",
        "waiting_period_clause": "HDFC_OPTIMA_2022_CHK_012"
    }
]

INSURERS = [
    {"name": "PM-JAY", "scheme_type": "PM_JAY"},
    {"name": "Star Health", "scheme_type": "COMMERCIAL"},
    {"name": "HDFC ERGO", "scheme_type": "COMMERCIAL"}
]

URGENCIES = ["planned", "urgent", "emergency"]

def generate_cases(num_cases=160):
    random.seed(42)
    cases = []
    features_rows = []
    
    for i in range(1, num_cases + 1):
        proc = PROCEDURES[(i - 1) % len(PROCEDURES)]
        ins = INSURERS[(i - 1) % len(INSURERS)]
        urgency = "emergency" if proc["code"] in ["SC012", "SG022"] and (i % 2 == 0) else "planned"
        
        # Determine outcome distribution: ~60% approved, ~25% query, ~15% rejected
        rand_val = random.random()
        if rand_val < 0.60:
            outcome = "approved"
            rejection_reason = "None - all clinical and policy criteria satisfied"
            reason_source = proc["policy_clause"]
            documents_complete_ratio = 1.0
            estimate_multiplier = random.uniform(0.95, 1.05)
            policy_tenure_months = random.randint(25, 60)
        elif rand_val < 0.85:
            outcome = "query"
            rejection_reason = "Missing mandatory diagnostic investigations or pre-auth paperwork"
            reason_source = proc["policy_clause"]
            documents_complete_ratio = random.uniform(0.5, 0.8)
            estimate_multiplier = random.uniform(1.10, 1.30)
            policy_tenure_months = random.randint(18, 36)
        else:
            outcome = "rejected"
            if ins["scheme_type"] == "COMMERCIAL" and proc["code"] in ["SB040", "SE020A"]:
                rejection_reason = "Denied under Specific Disease Waiting Period (24 months continuous coverage not met)"
                reason_source = proc["waiting_period_clause"]
                policy_tenure_months = random.randint(3, 20)
            else:
                rejection_reason = "Clinical necessity criteria not substantiated by submitted investigations"
                reason_source = proc["policy_clause"]
                policy_tenure_months = random.randint(25, 48)
            documents_complete_ratio = random.uniform(0.3, 0.6)
            estimate_multiplier = random.uniform(1.35, 1.80)
            
        requested_amount = round(proc["base_rate"] * estimate_multiplier, 2)
        estimate_to_package_ratio = round(requested_amount / proc["base_rate"], 3)
        requested_los = 1 if proc["code"] in ["SE020A", "SN001"] else (3 if proc["code"] == "SG022" else 5)
        
        case_id = f"CASE_IND_{i:04d}"
        patient_ref = f"PAT-IND-{i+1000:05d}"
        
        case = {
            "id": case_id,
            "patient_reference": patient_ref,
            "insurer_or_scheme": ins["name"],
            "scheme_type": ins["scheme_type"],
            "procedure_name": proc["name"],
            "procedure_code": proc["code"],
            "admission_type": urgency,
            "requested_amount": requested_amount,
            "status": "draft",
            "created_at": datetime.utcnow().isoformat(),
            "synthetic": True,
            "outcome": outcome,
            "rejection_reason": rejection_reason,
            "reason_source": reason_source,
            "policy_tenure_months": policy_tenure_months
        }
        cases.append(case)
        
        feature_row = {
            "case_id": case_id,
            "scheme_type": ins["scheme_type"],
            "insurer": ins["name"],
            "procedure": proc["name"],
            "procedure_code": proc["code"],
            "urgency": urgency,
            "documents_complete_ratio": round(documents_complete_ratio, 3),
            "estimate_to_package_ratio": estimate_to_package_ratio,
            "requested_los": requested_los,
            "policy_tenure_months": policy_tenure_months,
            "outcome": outcome,
            "synthetic": "true"
        }
        features_rows.append(feature_row)
        
    with open(OUTPUT_CASES_PATH, "w", encoding="utf-8") as f:
        for c in cases:
            f.write(json.dumps(c) + "\n")
            
    fieldnames = list(features_rows[0].keys())
    with open(OUTPUT_FEATURES_PATH, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(features_rows)
        
    print(f"Wrote {len(cases)} cases to {OUTPUT_CASES_PATH}")
    print(f"Wrote {len(features_rows)} feature rows to {OUTPUT_FEATURES_PATH}")

if __name__ == "__main__":
    generate_cases()

