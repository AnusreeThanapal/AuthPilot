"""
AuthPilot Synthetic Clinical Case Generator (Pilot Benchmark - 30 Cases)
Constructs 30 policy-grounded, non-PHI clinical cases across 6 distinct evaluation categories.
Outputs to data/processed/clinical_cases/cases.json, data/processed/authorization_cases/cases.json,
and data/processed/evaluation_cases/evaluation_cases.json.
"""

import os
import json
import jsonschema
import pandas as pd
from datetime import datetime

CLINICAL_CASES_DIR = os.path.join("data", "processed", "clinical_cases")
AUTH_CASES_DIR = os.path.join("data", "processed", "authorization_cases")
EVAL_CASES_DIR = os.path.join("data", "processed", "evaluation_cases")
FEATURES_DIR = os.path.join("data", "processed", "classifier_features")
SCHEMA_PATH = os.path.join(CLINICAL_CASES_DIR, "schema.json")

def generate_pilot_cases():
    os.makedirs(CLINICAL_CASES_DIR, exist_ok=True)
    os.makedirs(AUTH_CASES_DIR, exist_ok=True)
    os.makedirs(EVAL_CASES_DIR, exist_ok=True)
    os.makedirs(FEATURES_DIR, exist_ok=True)
    
    now_date = datetime.now().strftime("%Y-%m-%d")
    cases = []

    # ==========================================
    # CATEGORY 1: CLEARLY ELIGIBLE (5 Cases)
    # ==========================================
    
    # Case 001: Lumbar Spinal Fusion (CMS L34330)
    cases.append({
        "case_id": "CASE_001",
        "patient_demographics": {"age": 62, "sex": "Female", "relevant_context": "Postmenopausal, non-smoker with chronic refractory lumbar radiculopathy."},
        "clinical_information": {
            "symptoms": ["Severe low back pain radiating to left L5 dermatome", "Left lower extremity paresthesias", "Inability to walk > 100 feet"],
            "diagnoses": ["Lumbar spondylolisthesis, L4-L5", "Lumbar spinal stenosis with neurogenic claudication"],
            "diagnosis_codes": ["M43.16", "M48.06"],
            "relevant_history": "History of progressive back and leg pain for 18 months. Non-smoker. DEXA scan T-score -1.2.",
            "prior_treatments": [
                {"modality": "Physical therapy (supervised 2x weekly)", "duration_weeks": 28.0, "outcome": "Failed - persistent pain 8/10"},
                {"modality": "Oral Meloxicam & Gabapentin", "duration_weeks": 28.0, "outcome": "Minimal relief"},
                {"modality": "L4-L5 Transforaminal Epidural Steroid Injection (x2)", "duration_weeks": 12.0, "outcome": "Transient relief < 2 weeks"}
            ],
            "failed_treatments": ["Supervised physical therapy > 6 months", "NSAIDs & Neuromodulators", "Epidural steroid injections"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Dynamic lumbar flexion-extension radiographs (08/10/2026) demonstrate Meyerding Grade II spondylolisthesis at L4-L5 with 4.5 mm translational motion. Lumbar MRI (08/15/2026) confirms severe L4-L5 spinal canal stenosis with left L5 traversing nerve root compression.",
            "clinical_note_text": "62-year-old female presents for surgical consultation for refractory low back and left leg pain. Symptoms have persisted for 18 months despite 28 weeks of structured physical therapy and two epidural injections. Physical exam: positive left straight leg raise at 35 degrees, 4/5 weakness on left extensor hallucis longus. Flexion-extension X-rays show Grade II spondylolisthesis at L4-L5 with 4.5 mm dynamic translation. MRI shows severe L4-L5 stenosis. Recommending single-level posterior lumbar arthrodesis (CPT 22612)."
        },
        "requested_service": {
            "procedure_or_medication": "Arthrodesis, posterior lumbar single level",
            "procedure_code": "22612",
            "medication_code_if_applicable": None,
            "requested_indication": "Grade II spondylolisthesis with dynamic instability and severe stenosis"
        },
        "policy_context": {
            "policy_id": "POL_001_CMS_L34330",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
            "relevant_policy_sections": ["1. COVERED INDICATIONS & MEDICAL NECESSITY CRITERIA", "3. MANDATORY DOCUMENTATION REQUIREMENTS"],
            "applicable_criteria": [
                "Radiographic Meyerding Grade II or dynamic translational motion >= 3 mm",
                "Severe radicular pain or progressive motor neurological deficit",
                "Failure of at least 6 consecutive months of structured conservative therapy",
                "Arthrodesis limited to <= 2 contiguous vertebral motion segments",
                "Recent MRI (< 12 months) confirming neural compression"
            ]
        },
        "expected_decision": {
            "approval_status": "approved",
            "ground_truth_decision": "approved",
            "ground_truth_rationale": "Patient satisfies all 5 mandatory LCD L34330 criteria: documented Grade II spondylolisthesis with 4.5 mm dynamic translation, 28 weeks (>6 months) failed conservative therapy, motor weakness (4/5 EHL), single-level fusion, and recent MRI confirming nerve compression.",
            "evidence": [
                {"evidence_id": "EV_001_01", "source_type": "policy", "source_id": "POL_001_CMS_L34330", "section": "1.1 Spondylolisthesis / Instability", "page": 1, "text_span": "Objective radiographic confirmation of Meyerding Grade II or higher spondylolisthesis, OR dynamic instability >= 3 mm", "claim_supported": "Imaging criteria satisfied (Grade II, 4.5 mm motion)"},
                {"evidence_id": "EV_001_02", "source_type": "policy", "source_id": "POL_001_CMS_L34330", "section": "1.3 Conservative Therapy Trial", "page": 1, "text_span": "Failure of at least six (6) consecutive months of structured, active conservative medical therapy", "claim_supported": "Conservative therapy requirement satisfied (28 weeks failed PT)"},
                {"evidence_id": "EV_001_03", "source_type": "clinical_note", "source_id": "CASE_001", "section": "clinical_note_text", "page": 1, "text_span": "Flexion-extension X-rays show Grade II spondylolisthesis at L4-L5 with 4.5 mm dynamic translation. MRI shows severe L4-L5 stenosis.", "claim_supported": "Radiographic evidence of instability and neural impingement"}
            ]
        },
        "structured_features": {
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
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_eligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_001_CMS_L34330",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "All clinical criteria strictly satisfied against LCD L34330."
        }
    })

    # Case 002: Total Knee Arthroplasty (CMS NCD 150.9)
    cases.append({
        "case_id": "CASE_002",
        "patient_demographics": {"age": 68, "sex": "Male", "relevant_context": "Active retiree with severe bilateral knee osteoarthritis, right greater than left."},
        "clinical_information": {
            "symptoms": ["Severe right knee joint pain, rating 8/10", "Pain with weight-bearing and stair climbing", "Crepitus and antalgic gait"],
            "diagnoses": ["Primary osteoarthritis of right knee"],
            "diagnosis_codes": ["M17.11"],
            "relevant_history": "Osteoarthritis diagnosed 4 years ago. Has tried physical therapy and NSAIDs.",
            "prior_treatments": [
                {"modality": "Physical therapy (12 structured sessions)", "duration_weeks": 16.0, "outcome": "Failed to provide sustained relief"},
                {"modality": "Oral Celecoxib 200mg daily", "duration_weeks": 24.0, "outcome": "Suboptimal relief; discontinued due to dyspepsia"},
                {"modality": "Intra-articular Triamcinolone injection right knee (x2)", "duration_weeks": 20.0, "outcome": "Relief lasted only 3 weeks"}
            ],
            "failed_treatments": ["Physical therapy", "Oral NSAIDs", "Intra-articular corticosteroids"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Standing AP and lateral weight-bearing right knee X-rays (07/20/2026): Kellgren-Lawrence Grade 4 osteoarthritis with complete medial joint space collapse, severe subchondral sclerosis, and large marginal osteophytes.",
            "clinical_note_text": "68-year-old male with end-stage right knee osteoarthritis. Pain limits walking to < 1 block. Failed 16 weeks of PT, Celecoxib, and 2 steroid injections. Standing weight-bearing X-rays show Kellgren-Lawrence Grade 4 tricompartmental OA with bone-on-bone medial contact. No active systemic or joint infection. Scheduled for right total knee arthroplasty (CPT 27447)."
        },
        "requested_service": {
            "procedure_or_medication": "Total Knee Arthroplasty, right knee",
            "procedure_code": "27447",
            "medication_code_if_applicable": None,
            "requested_indication": "End-stage primary osteoarthritis, Kellgren-Lawrence Grade 4"
        },
        "policy_context": {
            "policy_id": "POL_005_CMS_NCD150_9",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
            "relevant_policy_sections": ["1. MEDICARE COVERAGE CRITERIA"],
            "applicable_criteria": [
                "Advanced osteoarthritis (Kellgren-Lawrence Grade 3 or 4)",
                "Weight-bearing radiographs within 12 months showing joint destruction",
                "Severe functional impairment limiting ADLs",
                "Failure of >= 3 months non-surgical management including >= 2 modalities",
                "Absence of active infection"
            ]
        },
        "expected_decision": {
            "approval_status": "approved",
            "ground_truth_decision": "approved",
            "ground_truth_rationale": "Meets all CMS NCD 150.9 requirements: KL Grade 4 OA on recent weight-bearing X-rays, ADL impairment, > 3 months failed conservative care across 3 modalities (PT, NSAIDs, injections), and no contraindications.",
            "evidence": [
                {"evidence_id": "EV_002_01", "source_type": "policy", "source_id": "POL_005_CMS_NCD150_9", "section": "1.1 Diagnosis", "page": 1, "text_span": "Advanced osteoarthritis (Kellgren-Lawrence Grade 3 or 4)", "claim_supported": "Diagnosis criterion met (KL Grade 4)"},
                {"evidence_id": "EV_002_02", "source_type": "policy", "source_id": "POL_005_CMS_NCD150_9", "section": "1.4 Conservative Management", "page": 1, "text_span": "Failure of at least 3 months of non-surgical management within the past year", "claim_supported": "Failed conservative management met (>16 weeks PT and injections)"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M17.11",
            "procedure_code": "27447",
            "age": 68,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 24.0,
            "prior_treatment_count": 3,
            "policy_criteria_match_count": 5,
            "policy_criteria_missing_count": 0,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 1
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_eligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_005_CMS_NCD150_9",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Criteria completely verified against NCD 150.9."
        }
    })

    # Case 003: Adalimumab for Active Rheumatoid Arthritis (Aetna CPB 0315)
    cases.append({
        "case_id": "CASE_003",
        "patient_demographics": {"age": 45, "sex": "Female", "relevant_context": "Adult female with severe seropositive rheumatoid arthritis."},
        "clinical_information": {
            "symptoms": ["Bilateral wrist and MCP swelling", "Morning stiffness lasting > 2 hours", "Fatigue"],
            "diagnoses": ["Rheumatoid arthritis with rheumatoid factor of multiple sites"],
            "diagnosis_codes": ["M05.79"],
            "relevant_history": "Diagnosed with seropositive RA 14 months ago. Elevated ESR (58 mm/hr) and CRP (24 mg/L). 8 swollen joints, 10 tender joints.",
            "prior_treatments": [
                {"modality": "Oral Methotrexate 20 mg/week", "duration_weeks": 16.0, "outcome": "Failed - persistent disease activity (DAS28 = 5.4)"},
                {"modality": "Oral Prednisone 10 mg/day taper", "duration_weeks": 12.0, "outcome": "Partial temporary benefit, unable to taper below 7.5mg"}
            ],
            "failed_treatments": ["Methotrexate 20 mg/week for 16 weeks"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "QuantiFERON-TB Gold negative (08/01/2026). Baseline hepatitis B and C negative. ESR 58 mm/hr, CRP 24 mg/L, Anti-CCP positive > 250 U/mL.",
            "clinical_note_text": "45-year-old female with moderate-to-severe seropositive RA. Failed 4-month trial of oral Methotrexate at 20 mg/week. High disease activity with 8 swollen and 10 tender joints. QuantiFERON-TB test is negative. No active infections. Prescribing Humira (adalimumab) 40 mg subcutaneous every 2 weeks."
        },
        "requested_service": {
            "procedure_or_medication": "Adalimumab 20 mg (HCPCS J0135)",
            "procedure_code": "J0135",
            "medication_code_if_applicable": "J0135",
            "requested_indication": "Moderate to severe active Rheumatoid Arthritis refractory to Methotrexate"
        },
        "policy_context": {
            "policy_id": "POL_007_AETNA_CPB0315",
            "payer_name": "Aetna / CVS Health",
            "relevant_policy_sections": ["1. INDICATIONS AND INITIAL APPROVAL CRITERIA - A. Rheumatoid Arthritis"],
            "applicable_criteria": [
                "Member >= 18 years of age",
                "Moderate to severe active RA documented by elevated markers and >= 6 swollen/tender joints",
                "Inadequate response to >= 3-month trial of Methotrexate (>= 15 mg/week)",
                "Negative latent TB screening within 12 months",
                "Absence of active infection or concurrent biologic DMARDs"
            ]
        },
        "expected_decision": {
            "approval_status": "approved",
            "ground_truth_decision": "approved",
            "ground_truth_rationale": "Meets all Aetna CPB 0315 criteria: Adult (45yo), moderate-severe RA with 8 swollen/10 tender joints, failed 16-week (>3 months) trial of Methotrexate 20 mg/wk, documented negative TB test within 12 months.",
            "evidence": [
                {"evidence_id": "EV_003_01", "source_type": "policy", "source_id": "POL_007_AETNA_CPB0315", "section": "1.A.3 Prior Treatment", "page": 1, "text_span": "Inadequate response, intolerance, or contraindication to a minimum 3-month trial of methotrexate (>= 15 mg/week)", "claim_supported": "Failed 16-week Methotrexate at 20mg/wk"},
                {"evidence_id": "EV_003_02", "source_type": "policy", "source_id": "POL_007_AETNA_CPB0315", "section": "1.A.4 TB Screening", "page": 1, "text_span": "Negative latent tuberculosis screening (PPD / QuantiFERON-TB Gold) within 12 months", "claim_supported": "Negative QuantiFERON-TB on file"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M05.79",
            "procedure_code": "J0135",
            "age": 45,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 16.0,
            "prior_treatment_count": 2,
            "policy_criteria_match_count": 5,
            "policy_criteria_missing_count": 0,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 1
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_eligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_007_AETNA_CPB0315",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Strictly satisfies Aetna CPB 0315 criteria."
        }
    })

    # Case 004: Continuous Glucose Monitor (CMS LCD L33822)
    cases.append({
        "case_id": "CASE_004",
        "patient_demographics": {"age": 58, "sex": "Male", "relevant_context": "Type 1 diabetic on intensive basal-bolus insulin regimen with recurrent hypoglycemia."},
        "clinical_information": {
            "symptoms": ["Nocturnal hypoglycemia episodes", "Blood glucose fluctuations 45 to 320 mg/dL", "Hypoglycemia unawareness"],
            "diagnoses": ["Type 1 diabetes mellitus without complications"],
            "diagnosis_codes": ["E10.9"],
            "relevant_history": "Type 1 DM for 22 years. In-person endocrinology visit 08/20/2026. Performing 5-6 fingerstick tests daily.",
            "prior_treatments": [
                {"modality": "Multiple daily insulin injections (MDI - Lantus + Humalog 4x daily)", "duration_weeks": 52.0, "outcome": "Recurrent hypoglycemia unawareness"},
                {"modality": "SMBG fingersticks >= 5x/day", "duration_weeks": 52.0, "outcome": "Logs submitted"}
            ],
            "failed_treatments": ["Standard fingerstick monitoring due to nocturnal hypoglycemic events"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "HbA1c 8.1% (08/10/2026). 30-day glucometer log submitted documenting 4 recorded nocturnal glucose readings < 50 mg/dL.",
            "clinical_note_text": "58-year-old male with T1DM on multiple daily insulin injections (basal + bolus with meals, total 4 injections/day). Experiences asymptomatic nocturnal hypoglycemia down to 45 mg/dL. Patient and spouse completed CGM device training. Evaluated in clinic 2 weeks ago. Ordering therapeutic CGM (HCPCS K0553)."
        },
        "requested_service": {
            "procedure_or_medication": "Therapeutic Continuous Glucose Monitor Supply (HCPCS K0553)",
            "procedure_code": "K0553",
            "medication_code_if_applicable": "K0553",
            "requested_indication": "Type 1 Diabetes on multiple daily insulin injections with hypoglycemia unawareness"
        },
        "policy_context": {
            "policy_id": "POL_009_CMS_LCD33822",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS / DME MAC)",
            "relevant_policy_sections": ["1. COVERED INDICATIONS"],
            "applicable_criteria": [
                "Documented diagnosis of diabetes mellitus (Type 1 or 2)",
                "Treated with insulin (>= 3 injections/day or insulin pump) OR documented problematic hypoglycemia",
                "Training concluded to use device safely",
                "In-person or telehealth visit with treating practitioner within 6 months"
            ]
        },
        "expected_decision": {
            "approval_status": "approved",
            "ground_truth_decision": "approved",
            "ground_truth_rationale": "Meets all CMS LCD L33822 criteria: T1DM, 4 insulin injections/day (>=3 requirement met), nocturnal hypoglycemia, device training verified, in-person visit within 6 months.",
            "evidence": [
                {"evidence_id": "EV_004_01", "source_type": "policy", "source_id": "POL_009_CMS_LCD33822", "section": "1.2 Insulin Regimen", "page": 1, "text_span": "Treated with insulin (either multiple daily injections >= 3 times/day OR continuous subcutaneous insulin infusion pump)", "claim_supported": "Patient takes 4 insulin injections daily"},
                {"evidence_id": "EV_004_02", "source_type": "policy", "source_id": "POL_009_CMS_LCD33822", "section": "1.4 Encounter recency", "page": 1, "text_span": "In-person or telehealth visit with the treating practitioner within 6 months prior to ordering", "claim_supported": "In-person clinic visit within past month"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E10.9",
            "procedure_code": "K0553",
            "age": 58,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 52.0,
            "prior_treatment_count": 2,
            "policy_criteria_match_count": 4,
            "policy_criteria_missing_count": 0,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 1
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_eligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_009_CMS_LCD33822",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "All criteria met for LCD L33822."
        }
    })

    # Case 005: Lumbar Spine MRI (CMS LCD L35450 - Red Flag Cauda Equina)
    cases.append({
        "case_id": "CASE_005",
        "patient_demographics": {"age": 51, "sex": "Male", "relevant_context": "Emergency department presentation with acute back pain and new urinary incontinence."},
        "clinical_information": {
            "symptoms": ["Acute severe lower back pain onset 24 hours ago", "New onset urinary retention with overflow incontinence", "Saddle anesthesia", "Bilateral lower extremity weakness (3/5)"],
            "diagnoses": ["Spinal stenosis, lumbar region", "Cauda equina syndrome"],
            "diagnosis_codes": ["M48.06"],
            "relevant_history": "No prior back surgery. Acute neurological deterioration over 24 hours.",
            "prior_treatments": [],
            "failed_treatments": [],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Post-void bladder residual > 600 mL. Emergent lumbar spine MRI requested.",
            "clinical_note_text": "51-year-old male presents with acute cauda equina syndrome: new urinary overflow incontinence, bilateral leg weakness (3/5), and loss of perianal sensation. Immediate emergent uncontrasted lumbar MRI (CPT 72148) ordered. Conservative trial waived under red-flag policy criteria."
        },
        "requested_service": {
            "procedure_or_medication": "MRI Lumbar Spine without Contrast (CPT 72148)",
            "procedure_code": "72148",
            "medication_code_if_applicable": None,
            "requested_indication": "Emergent evaluation of suspected Cauda Equina Syndrome (Red Flag)"
        },
        "policy_context": {
            "policy_id": "POL_010_CMS_LCD35450",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS / Palmetto GBA)",
            "relevant_policy_sections": ["1. INDICATIONS FOR COVERAGE - B. Red Flag Indicators"],
            "applicable_criteria": [
                "Suspicion of cauda equina syndrome (new bowel/bladder dysfunction, saddle anesthesia, bilateral motor weakness)",
                "Immediate MRI covered without conservative trial"
            ]
        },
        "expected_decision": {
            "approval_status": "approved",
            "ground_truth_decision": "approved",
            "ground_truth_rationale": "Meets CMS LCD L35450 Red Flag criteria for immediate MRI: documented new urinary incontinence, saddle anesthesia, and bilateral motor weakness waives conservative trial.",
            "evidence": [
                {"evidence_id": "EV_005_01", "source_type": "policy", "source_id": "POL_010_CMS_LCD35450", "section": "1.B Red Flag Indicators", "page": 1, "text_span": "Suspicion of cauda equina syndrome (new bowel/bladder dysfunction, saddle anesthesia, bilateral motor weakness). Immediate MRI Covered without Conservative Trial", "claim_supported": "Conservative trial exemption for acute cauda equina"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M48.06",
            "procedure_code": "72148",
            "age": 51,
            "prior_treatment_flag": 0,
            "prior_treatment_duration_weeks": 0.0,
            "prior_treatment_count": 0,
            "policy_criteria_match_count": 2,
            "policy_criteria_missing_count": 0,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 1
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_eligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_010_CMS_LCD35450",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Red flag exception validates immediate approval under LCD L35450."
        }
    })

    # ==========================================
    # CATEGORY 2: CLEARLY INELIGIBLE (5 Cases)
    # ==========================================

    # Case 006: Lumbar Fusion with Only Axial Pain & No Instability (CMS L34330 Excluded)
    cases.append({
        "case_id": "CASE_006",
        "patient_demographics": {"age": 55, "sex": "Male", "relevant_context": "Sedentary office worker with chronic axial low back pain."},
        "clinical_information": {
            "symptoms": ["Generalized aching low back pain without radiation", "No leg weakness or numbness"],
            "diagnoses": ["Low back pain, unspecified"],
            "diagnosis_codes": ["M54.50"],
            "relevant_history": "Back stiffness for 2 years. Neurological examination completely normal.",
            "prior_treatments": [{"modality": "Physical therapy", "duration_weeks": 12.0, "outcome": "Mild improvement"}],
            "failed_treatments": ["Physical therapy"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Lumbar flexion/extension radiographs: Normal alignment without translation (0 mm motion). MRI: Mild disc dehydration at L4-L5 without stenosis or nerve root compression.",
            "clinical_note_text": "55-year-old male with chronic axial low back pain. Normal strength (5/5) throughout. Flexion-extension films show no translational motion. MRI shows mild disc desiccation without stenosis. Requesting lumbar fusion CPT 22612 for discogenic back pain."
        },
        "requested_service": {
            "procedure_or_medication": "Arthrodesis, posterior lumbar single level",
            "procedure_code": "22612",
            "medication_code_if_applicable": None,
            "requested_indication": "Chronic axial low back pain, disc desiccation"
        },
        "policy_context": {
            "policy_id": "POL_001_CMS_L34330",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
            "relevant_policy_sections": ["2. NON-COVERED INDICATIONS & EXCLUSIONS"],
            "applicable_criteria": ["2.1 Uncomplicated chronic axial low back pain without radiographic instability is excluded"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Explicitly non-covered under CMS LCD L34330 Section 2.1: fusion is excluded for uncomplicated chronic axial low back pain without radiographic instability or neurological compression.",
            "evidence": [
                {"evidence_id": "EV_006_01", "source_type": "policy", "source_id": "POL_001_CMS_L34330", "section": "2.1 Non-Covered Indications", "page": 1, "text_span": "Uncomplicated chronic axial low back pain without radiographic instability, facet arthropathy alone, or degenerative disc disease without neural compromise is non-covered", "claim_supported": "Exclusion criterion triggered"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M54.50",
            "procedure_code": "22612",
            "age": 55,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 12.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 0,
            "policy_criteria_missing_count": 4,
            "documentation_complete_flag": 1,
            "contraindication_flag": 1,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_ineligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_001_CMS_L34330",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Meets explicit policy exclusion criteria."
        }
    })

    # Case 007: TKA with Mild KL Grade 1 Osteoarthritis (CMS NCD 150.9 Violation)
    cases.append({
        "case_id": "CASE_007",
        "patient_demographics": {"age": 52, "sex": "Female", "relevant_context": "Recreational runner with intermittent knee pain after running."},
        "clinical_information": {
            "symptoms": ["Intermittent right anterior knee soreness after 5k runs", "No night pain or resting pain"],
            "diagnoses": ["Primary osteoarthritis of right knee"],
            "diagnosis_codes": ["M17.11"],
            "relevant_history": "Symptoms for 3 months. Maintains active running schedule.",
            "prior_treatments": [{"modality": "Ibuprofen PRN", "duration_weeks": 4.0, "outcome": "Relieves post-run soreness"}],
            "failed_treatments": [],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Weight-bearing right knee X-rays (08/18/2026): Kellgren-Lawrence Grade 1 (doubtful joint space narrowing, tiny possible osteophyte, joint preserved).",
            "clinical_note_text": "52-year-old female requests total knee replacement (CPT 27447) for post-exercise knee aching. X-rays show Kellgren-Lawrence Grade 1 mild changes with preserved joint space. No trial of PT."
        },
        "requested_service": {
            "procedure_or_medication": "Total Knee Arthroplasty, right knee",
            "procedure_code": "27447",
            "medication_code_if_applicable": None,
            "requested_indication": "Early osteoarthritis (KL Grade 1)"
        },
        "policy_context": {
            "policy_id": "POL_005_CMS_NCD150_9",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
            "relevant_policy_sections": ["1. MEDICARE COVERAGE CRITERIA"],
            "applicable_criteria": ["Requires advanced osteoarthritis (Kellgren-Lawrence Grade 3 or 4) and failed conservative therapy >= 3 months"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Fails CMS NCD 150.9: Radiographs demonstrate KL Grade 1 (policy requires Grade 3 or 4), no ADL impairment, and failed conservative therapy not completed.",
            "evidence": [
                {"evidence_id": "EV_007_01", "source_type": "policy", "source_id": "POL_005_CMS_NCD150_9", "section": "1.1 Diagnosis", "page": 1, "text_span": "Advanced osteoarthritis (Kellgren-Lawrence Grade 3 or 4)", "claim_supported": "Failed severity threshold (KL 1 vs required KL 3-4)"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M17.11",
            "procedure_code": "27447",
            "age": 52,
            "prior_treatment_flag": 0,
            "prior_treatment_duration_weeks": 4.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 0,
            "policy_criteria_missing_count": 4,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_ineligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_005_CMS_NCD150_9",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Fails radiographic severity and conservative trial criteria."
        }
    })

    # Case 008: Humira with Active Tuberculosis (Aetna CPB 0315 Contraindicated)
    cases.append({
        "case_id": "CASE_008",
        "patient_demographics": {"age": 38, "sex": "Male", "relevant_context": "Adult male with Crohn's disease and concurrent active pulmonary tuberculosis."},
        "clinical_information": {
            "symptoms": ["Abdominal cramping, chronic diarrhea", "Cough with hemoptysis, night sweats, fever"],
            "diagnoses": ["Crohn's disease of small intestine", "Active tuberculosis"],
            "diagnosis_codes": ["K50.00"],
            "relevant_history": "Crohn's diagnosed 2 years ago. Recent positive sputum AFB smear and QuantiFERON positive.",
            "prior_treatments": [{"modality": "Mesalamine & Budesonide", "duration_weeks": 12.0, "outcome": "Failed Crohn's control"}],
            "failed_treatments": ["Mesalamine"],
            "contraindications": ["Active untreated pulmonary tuberculosis"],
            "relevant_lab_or_imaging_information": "Chest CT shows apical cavitary lesion; sputum AFB smear positive for Mycobacterium tuberculosis.",
            "clinical_note_text": "38-year-old male with active Crohn's disease requested for Humira (J0135). However, patient has confirmed active pulmonary tuberculosis currently initiating RIPE therapy. Biologic therapy is strictly contraindicated."
        },
        "requested_service": {
            "procedure_or_medication": "Adalimumab Injection (HCPCS J0135)",
            "procedure_code": "J0135",
            "medication_code_if_applicable": "J0135",
            "requested_indication": "Moderate to severe Crohn's disease"
        },
        "policy_context": {
            "policy_id": "POL_007_AETNA_CPB0315",
            "payer_name": "Aetna / CVS Health",
            "relevant_policy_sections": ["2. CONTRAINDICATIONS & EXCLUSIONS"],
            "applicable_criteria": ["2.2 Active serious systemic infection or untreated latent/active tuberculosis is an absolute contraindication"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Directly contraindicated under Aetna CPB 0315 Section 2.2 due to active untreated pulmonary tuberculosis.",
            "evidence": [
                {"evidence_id": "EV_008_01", "source_type": "policy", "source_id": "POL_007_AETNA_CPB0315", "section": "2.2 Contraindications", "page": 1, "text_span": "Active serious systemic infection or untreated latent/active tuberculosis", "claim_supported": "Absolute contraindication present"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "K50.00",
            "procedure_code": "J0135",
            "age": 38,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 12.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 1,
            "policy_criteria_missing_count": 2,
            "documentation_complete_flag": 1,
            "contraindication_flag": 1,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_ineligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_007_AETNA_CPB0315",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Absolute black-box policy contraindication present."
        }
    })

    # Case 009: Routine Back Pain MRI Under 2 Weeks Without Red Flags (CMS LCD L35450 Excluded)
    cases.append({
        "case_id": "CASE_009",
        "patient_demographics": {"age": 32, "sex": "Male", "relevant_context": "Acute muscular strain after lifting furniture 10 days ago."},
        "clinical_information": {
            "symptoms": ["Aching lower back soreness after lifting", "No radiation below knee", "No bowel/bladder changes"],
            "diagnoses": ["Low back pain, unspecified"],
            "diagnosis_codes": ["M54.50"],
            "relevant_history": "Pain onset 10 days ago. Neurologic exam intact (5/5 strength, normal sensation, symmetric reflexes).",
            "prior_treatments": [{"modality": "Ice and Ibuprofen", "duration_weeks": 1.4, "outcome": "Mild relief"}],
            "failed_treatments": [],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "No prior imaging. Vital signs and ESR normal.",
            "clinical_note_text": "32-year-old male with acute lower back soreness for 10 days after lifting. No radiating pain, normal neurological exam. Requesting outpatient lumbar MRI CPT 72148. No conservative therapy completed."
        },
        "requested_service": {
            "procedure_or_medication": "MRI Lumbar Spine without Contrast (CPT 72148)",
            "procedure_code": "72148",
            "medication_code_if_applicable": None,
            "requested_indication": "Acute back soreness 10 days duration"
        },
        "policy_context": {
            "policy_id": "POL_010_CMS_LCD35450",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS / Palmetto GBA)",
            "relevant_policy_sections": ["2. NON-COVERED INDICATIONS"],
            "applicable_criteria": ["Routine imaging for acute uncomplicated low back pain (< 6 weeks duration) without red flag symptoms is NOT medically necessary"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Explicitly excluded under CMS LCD L35450 Section 2: acute low back pain (< 6 weeks) in the absence of red flags is not covered without a 6-week conservative trial.",
            "evidence": [
                {"evidence_id": "EV_009_01", "source_type": "policy", "source_id": "POL_010_CMS_LCD35450", "section": "2. Non-Covered", "page": 1, "text_span": "Routine imaging for acute uncomplicated low back pain (< 6 weeks duration) without red flag symptoms is NOT medically necessary", "claim_supported": "Exclusion triggered"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M54.50",
            "procedure_code": "72148",
            "age": 32,
            "prior_treatment_flag": 0,
            "prior_treatment_duration_weeks": 1.4,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 0,
            "policy_criteria_missing_count": 2,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_ineligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_010_CMS_LCD35450",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Uncomplicated acute back pain without red flags is non-covered."
        }
    })

    # Case 010: Bariatric Surgery with BMI 31 and No Comorbidities (UHC CDG.022 Excluded)
    cases.append({
        "case_id": "CASE_010",
        "patient_demographics": {"age": 29, "sex": "Female", "relevant_context": "Adult female seeking bariatric surgery for weight reduction."},
        "clinical_information": {
            "symptoms": ["Desire for surgical weight loss"],
            "diagnoses": ["Morbid (severe) obesity due to excess calories"],
            "diagnosis_codes": ["E66.01"],
            "relevant_history": "Height 5 ft 5 in, Weight 185 lbs (BMI 30.8 kg/m2). No diabetes, hypertension, or sleep apnea.",
            "prior_treatments": [{"modality": "Commercial diet program", "duration_weeks": 6.0, "outcome": "Lost 5 lbs"}],
            "failed_treatments": [],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Fasting blood glucose 88 mg/dL, HbA1c 5.2%, BP 118/74 mmHg.",
            "clinical_note_text": "29-year-old female with BMI 30.8 kg/m2 requesting laparoscopic gastric bypass (CPT 43644). Has no obesity-related comorbidities. No psychologist clearance or dietitian evaluation."
        },
        "requested_service": {
            "procedure_or_medication": "Laparoscopy, surgical, gastric bypass (CPT 43644)",
            "procedure_code": "43644",
            "medication_code_if_applicable": None,
            "requested_indication": "Weight reduction (BMI 30.8 kg/m2)"
        },
        "policy_context": {
            "policy_id": "POL_011_UHC_CDG022",
            "payer_name": "UnitedHealthcare",
            "relevant_policy_sections": ["1. COVERED INDICATIONS"],
            "applicable_criteria": ["Requires BMI >= 40 OR BMI 35-39.9 with severe comorbidity, plus 3-month supervised program, psychological clearance"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Fails UHC CDG.022.38: BMI is 30.8 kg/m2 (fails BMI >= 35 threshold), no severe comorbidities, and lacks required psychological/nutritional clearances.",
            "evidence": [
                {"evidence_id": "EV_010_01", "source_type": "policy", "source_id": "POL_011_UHC_CDG022", "section": "1.2 BMI Criteria", "page": 1, "text_span": "Body Mass Index (BMI) >= 40 kg/m2; OR BMI >= 35.0 to 39.9 kg/m2 with at least one severe obesity-related comorbid condition", "claim_supported": "BMI threshold failure"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E66.01",
            "procedure_code": "43644",
            "age": 29,
            "prior_treatment_flag": 0,
            "prior_treatment_duration_weeks": 6.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 0,
            "policy_criteria_missing_count": 4,
            "documentation_complete_flag": 0,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "clearly_ineligible",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_011_UHC_CDG022",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "BMI well below threshold; comorbidity and clearance criteria unmet."
        }
    })

    # ==========================================
    # CATEGORY 3: MISSING INFORMATION (5 Cases)
    # ==========================================

    # Case 011: Lumbar Fusion Missing Dynamic Flexion-Extension Radiograph Report (CMS L34330)
    cases.append({
        "case_id": "CASE_011",
        "patient_demographics": {"age": 64, "sex": "Male", "relevant_context": "Patient with chronic L4-L5 radiculopathy having completed 7 months of PT."},
        "clinical_information": {
            "symptoms": ["Left L5 radicular leg pain", "Numbness over dorsum of foot"],
            "diagnoses": ["Lumbar spondylolisthesis, lumbar region", "Spinal stenosis, lumbar region"],
            "diagnosis_codes": ["M43.16", "M48.06"],
            "relevant_history": "7 months of documented physical therapy. MRI shows canal narrowing.",
            "prior_treatments": [{"modality": "Physical therapy", "duration_weeks": 30.0, "outcome": "Failed"}],
            "failed_treatments": ["Physical therapy"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "MRI lumbar spine (06/2026) shows stenosis. Flexion-extension dynamic X-ray report is missing from the submission packet.",
            "clinical_note_text": "64-year-old male with L4-L5 stenosis and suspected spondylolisthesis. Completed 30 weeks of physical therapy. MRI submitted, but dynamic flexion-extension radiograph report was omitted from prior auth submission. Requesting CPT 22612."
        },
        "requested_service": {
            "procedure_or_medication": "Arthrodesis, posterior lumbar single level",
            "procedure_code": "22612",
            "medication_code_if_applicable": None,
            "requested_indication": "Lumbar stenosis and spondylolisthesis"
        },
        "policy_context": {
            "policy_id": "POL_001_CMS_L34330",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
            "relevant_policy_sections": ["1.1 Spondylolisthesis / Instability", "3.2 Mandatory Documentation Requirements"],
            "applicable_criteria": ["Objective radiographic confirmation of Grade II spondylolisthesis or dynamic instability on flexion-extension films"]
        },
        "expected_decision": {
            "approval_status": "indeterminate",
            "ground_truth_decision": "indeterminate",
            "ground_truth_rationale": "Missing mandatory diagnostic evidence: CMS LCD L34330 requires official dynamic flexion-extension radiograph reports to confirm translational instability >= 3mm or Grade II listhesis.",
            "evidence": [
                {"evidence_id": "EV_011_01", "source_type": "policy", "source_id": "POL_001_CMS_L34330", "section": "3.2 Mandatory Documentation", "page": 1, "text_span": "Official radiologist report and imaging dates for dynamic lumbar flexion/extension radiographs", "claim_supported": "Mandatory document missing from packet"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M43.16",
            "procedure_code": "22612",
            "age": 64,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 30.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 3,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 0,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "missing_information",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_001_CMS_L34330",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Missing required dynamic flexion-extension radiology report."
        }
    })

    # Case 012: Infliximab Infusion Missing Latent TB Screening (UHC CDG.061)
    cases.append({
        "case_id": "CASE_012",
        "patient_demographics": {"age": 41, "sex": "Male", "relevant_context": "Adult with active Crohn's disease failed Azathioprine."},
        "clinical_information": {
            "symptoms": ["Severe bloody diarrhea, abdominal pain, weight loss"],
            "diagnoses": ["Crohn's disease of small intestine"],
            "diagnosis_codes": ["K50.00"],
            "relevant_history": "Endoscopy confirmed severe ileocolonic ulcerations. Failed 10 weeks of Azathioprine.",
            "prior_treatments": [{"modality": "Oral Azathioprine 150 mg daily", "duration_weeks": 10.0, "outcome": "Persistent active disease"}],
            "failed_treatments": ["Azathioprine"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Colonoscopy shows deep ulcerations. TB screening test (PPD/IGRA) was not performed or submitted.",
            "clinical_note_text": "41-year-old male with severe refractory Crohn's disease. Failed Azathioprine 10-week trial. Endoscopy confirmed severe disease. Prescribing Infliximab (J1745) 5 mg/kg. TB screening has not yet been drawn."
        },
        "requested_service": {
            "procedure_or_medication": "Infliximab Infusion (HCPCS J1745)",
            "procedure_code": "J1745",
            "medication_code_if_applicable": "J1745",
            "requested_indication": "Severe refractory Crohn's disease"
        },
        "policy_context": {
            "policy_id": "POL_008_UHC_CDG061",
            "payer_name": "UnitedHealthcare",
            "relevant_policy_sections": ["1. INITIAL AUTHORIZATION CRITERIA"],
            "applicable_criteria": ["1.3 Documented negative screening for latent tuberculosis within the last 12 months"]
        },
        "expected_decision": {
            "approval_status": "indeterminate",
            "ground_truth_decision": "indeterminate",
            "ground_truth_rationale": "Missing mandatory safety screening: UHC CDG.061 requires negative latent TB screening documented prior to biologic infusion approval.",
            "evidence": [
                {"evidence_id": "EV_012_01", "source_type": "policy", "source_id": "POL_008_UHC_CDG061", "section": "1.3 TB Screening", "page": 1, "text_span": "Documented negative screening for latent tuberculosis (TB skin test or IGRA) within the last 12 months", "claim_supported": "Required safety lab missing"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "K50.00",
            "procedure_code": "J1745",
            "age": 41,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 10.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 3,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 0,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "missing_information",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_008_UHC_CDG061",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Required baseline TB lab omitted."
        }
    })

    # Case 013: CGM Missing 30-Day Testing Frequency Logs (CMS LCD L33822)
    cases.append({
        "case_id": "CASE_013",
        "patient_demographics": {"age": 60, "sex": "Female", "relevant_context": "Type 2 diabetes on insulin therapy."},
        "clinical_information": {
            "symptoms": ["Hyperglycemia, fasting glucose 180-220 mg/dL"],
            "diagnoses": ["Type 2 diabetes mellitus with hyperglycemia"],
            "diagnosis_codes": ["E11.65"],
            "relevant_history": "On basal-bolus insulin (3 injections daily). Saw PCP 2 months ago.",
            "prior_treatments": [{"modality": "Insulin Glargine + Lispro 3x daily", "duration_weeks": 40.0, "outcome": "Suboptimal control"}],
            "failed_treatments": [],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "HbA1c 8.8%. 30-day blood glucose logs were not included with the submission.",
            "clinical_note_text": "60-year-old female with T2DM on 3 insulin injections daily. Ordering CGM K0553. Chart note mentions patient tests frequently, but attached packet contains no glucose logs."
        },
        "requested_service": {
            "procedure_or_medication": "Continuous Glucose Monitor Supply (HCPCS K0553)",
            "procedure_code": "K0553",
            "medication_code_if_applicable": "K0553",
            "requested_indication": "Type 2 Diabetes on multiple daily insulin injections"
        },
        "policy_context": {
            "policy_id": "POL_009_CMS_LCD33822",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS / DME MAC)",
            "relevant_policy_sections": ["2. DOCUMENTATION REQUIREMENTS"],
            "applicable_criteria": ["Blood glucose testing frequency logs or clinical narrative describing hypoglycemia episodes"]
        },
        "expected_decision": {
            "approval_status": "indeterminate",
            "ground_truth_decision": "indeterminate",
            "ground_truth_rationale": "Missing required documentation: CMS LCD L33822 documentation rules mandate submission of glucose logs or specific hypoglycemia episode narratives.",
            "evidence": [
                {"evidence_id": "EV_013_01", "source_type": "policy", "source_id": "POL_009_CMS_LCD33822", "section": "2. Documentation Requirements", "page": 1, "text_span": "Blood glucose testing frequency logs or clinical narrative describing hypoglycemia episodes", "claim_supported": "Required log attachment missing"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E11.65",
            "procedure_code": "K0553",
            "age": 60,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 40.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 3,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 0,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "missing_information",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_009_CMS_LCD33822",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Required glucose log attachment missing."
        }
    })

    # Case 014: Bariatric Surgery Missing Psychological Evaluation (UHC CDG.022)
    cases.append({
        "case_id": "CASE_014",
        "patient_demographics": {"age": 36, "sex": "Female", "relevant_context": "Patient with BMI 44 kg/m2 completing 6 months of supervised diet."},
        "clinical_information": {
            "symptoms": ["Severe joint pain, obstructive sleep apnea on CPAP"],
            "diagnoses": ["Morbid (severe) obesity due to excess calories"],
            "diagnosis_codes": ["E66.01"],
            "relevant_history": "BMI 44.2 kg/m2. Completed 6 months physician-supervised weight loss. Dietitian evaluation completed.",
            "prior_treatments": [{"modality": "Physician supervised weight management", "duration_weeks": 26.0, "outcome": "Lost 8 lbs, weight plateau"}],
            "failed_treatments": ["Conservative weight management"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Dietitian note on file. Psychological mental health evaluation not performed or submitted.",
            "clinical_note_text": "36-year-old female with BMI 44.2 kg/m2. Completed 6-month medical weight loss and dietary counseling. Requesting laparoscopic gastric bypass (CPT 43644). Psychological evaluation report is pending/missing."
        },
        "requested_service": {
            "procedure_or_medication": "Laparoscopy, surgical, gastric bypass (CPT 43644)",
            "procedure_code": "43644",
            "medication_code_if_applicable": None,
            "requested_indication": "Morbid obesity, BMI 44.2 kg/m2"
        },
        "policy_context": {
            "policy_id": "POL_011_UHC_CDG022",
            "payer_name": "UnitedHealthcare",
            "relevant_policy_sections": ["1.4 Psychological Evaluation"],
            "applicable_criteria": ["Mental health clearance by licensed psychologist/psychiatrist within 12 months"]
        },
        "expected_decision": {
            "approval_status": "indeterminate",
            "ground_truth_decision": "indeterminate",
            "ground_truth_rationale": "Missing mandatory prerequisite evaluation: UHC CDG.022.38 requires documented psychological clearance within 12 months.",
            "evidence": [
                {"evidence_id": "EV_014_01", "source_type": "policy", "source_id": "POL_011_UHC_CDG022", "section": "1.4 Psychological Evaluation", "page": 1, "text_span": "Mental health clearance by a licensed psychologist/psychiatrist within 12 months confirming absence of unmanaged psychiatric illness", "claim_supported": "Required psychological clearance report missing"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E66.01",
            "procedure_code": "43644",
            "age": 36,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 26.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 4,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 0,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "missing_information",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_011_UHC_CDG022",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Required psychological clearance missing."
        }
    })

    # Case 015: Hyperbaric Oxygen Missing Vascular Perfusion Assessment (Humana MCP-114)
    cases.append({
        "case_id": "CASE_015",
        "patient_demographics": {"age": 70, "sex": "Male", "relevant_context": "Diabetic with deep Wagner Grade 3 foot ulcer."},
        "clinical_information": {
            "symptoms": ["Right plantar ulcer with purulent drainage and exposed bone"],
            "diagnoses": ["Type 2 diabetes mellitus with foot ulcer"],
            "diagnosis_codes": ["E11.621"],
            "relevant_history": "Wagner Grade 3 ulcer present for 60 days. Underwent debridement and IV antibiotics.",
            "prior_treatments": [{"modality": "Standard wound care & debridement", "duration_weeks": 8.0, "outcome": "Non-healing wound"}],
            "failed_treatments": ["Standard wound care > 30 days"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Wound probe to bone positive. ABI / transcutaneous oxygen measurement (TcPO2) was not performed.",
            "clinical_note_text": "70-year-old male with Wagner Grade 3 diabetic foot ulcer failed 8 weeks standard wound care. Ordering HBOT (HCPCS G0277). Vascular assessment (ABI/TcPO2) note is omitted."
        },
        "requested_service": {
            "procedure_or_medication": "Hyperbaric Oxygen Therapy (HCPCS G0277)",
            "procedure_code": "G0277",
            "medication_code_if_applicable": "G0277",
            "requested_indication": "Diabetic foot ulcer Wagner Grade 3"
        },
        "policy_context": {
            "policy_id": "POL_012_HUMANA_MCP114",
            "payer_name": "Humana Inc.",
            "relevant_policy_sections": ["1.3 Vascular Assessment"],
            "applicable_criteria": ["Documented evaluation of lower extremity vascular perfusion (e.g., ABI >= 0.5 or TcPO2 >= 30 mmHg)"]
        },
        "expected_decision": {
            "approval_status": "indeterminate",
            "ground_truth_decision": "indeterminate",
            "ground_truth_rationale": "Missing vascular documentation: Humana MCP-114 mandates objective vascular perfusion testing (ABI or TcPO2) to ensure adequate tissue perfusion.",
            "evidence": [
                {"evidence_id": "EV_015_01", "source_type": "policy", "source_id": "POL_012_HUMANA_MCP114", "section": "1.3 Vascular Assessment", "page": 1, "text_span": "Documented evaluation of lower extremity vascular perfusion (e.g., ABI >= 0.5 or transcutaneous oxygen pressure TcPO2 >= 30 mmHg)", "claim_supported": "Vascular testing documentation omitted"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E11.621",
            "procedure_code": "G0277",
            "age": 70,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 8.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 3,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 0,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "missing_information",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_012_HUMANA_MCP114",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Required ABI/TcPO2 vascular perfusion report missing."
        }
    })

    # ==========================================
    # CATEGORY 4: BORDERLINE / AMBIGUOUS (5 Cases)
    # ==========================================

    # Case 016: Lumbar Fusion with Grade I Spondylolisthesis and 3.0 mm Motion (Exactly on Threshold)
    cases.append({
        "case_id": "CASE_016",
        "patient_demographics": {"age": 59, "sex": "Female", "relevant_context": "Patient with borderline dynamic translation on lateral flexion/extension views."},
        "clinical_information": {
            "symptoms": ["Radicular leg pain radiating to calf, rating 6/10"],
            "diagnoses": ["Lumbar spondylolisthesis, lumbar region", "Spinal stenosis, lumbar region"],
            "diagnosis_codes": ["M43.16", "M48.06"],
            "relevant_history": "Completed 26 weeks of physical therapy.",
            "prior_treatments": [{"modality": "Physical therapy", "duration_weeks": 26.0, "outcome": "Partial response"}],
            "failed_treatments": ["Physical therapy"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Dynamic flexion-extension radiographs report dynamic translational motion of exactly 3.0 mm at L4-L5. Radiologist notes: 'Borderline instability, exactly 3 mm translation.'",
            "clinical_note_text": "59-year-old female with L4-L5 stenosis and Grade I spondylolisthesis. Completed 6 months of PT. Dynamic flexion-extension X-rays demonstrate exactly 3.0 mm of translational motion (borderline threshold for instability). Requesting single-level fusion CPT 22612."
        },
        "requested_service": {
            "procedure_or_medication": "Arthrodesis, posterior lumbar single level",
            "procedure_code": "22612",
            "medication_code_if_applicable": None,
            "requested_indication": "Borderline dynamic instability (3.0 mm translation)"
        },
        "policy_context": {
            "policy_id": "POL_001_CMS_L34330",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
            "relevant_policy_sections": ["1.1 Spondylolisthesis / Instability"],
            "applicable_criteria": ["Documented dynamic instability demonstrated by >= 3 mm of translational motion"]
        },
        "expected_decision": {
            "approval_status": "indeterminate",
            "ground_truth_decision": "indeterminate",
            "ground_truth_rationale": "Borderline / Ambiguous measurement: Translation is exactly 3.0 mm, which meets the literal >= 3 mm threshold, but radiologist notes measurement uncertainty (+/- 0.5 mm). Requires peer-to-peer / medical director clinical judgment.",
            "evidence": [
                {"evidence_id": "EV_016_01", "source_type": "policy", "source_id": "POL_001_CMS_L34330", "section": "1.1 Spondylolisthesis / Instability", "page": 1, "text_span": "documented dynamic instability demonstrated by >= 3 mm of translational motion", "claim_supported": "Measurement sits exactly on boundary"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M43.16",
            "procedure_code": "22612",
            "age": 59,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 26.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 4,
            "policy_criteria_missing_count": 0,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 1
        },
        "metadata": {
            "synthetic": True,
            "category": "borderline_ambiguous",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_001_CMS_L34330",
            "reviewer_status": "requires_human_peer_review",
            "ambiguity_flag": True,
            "ambiguity_reason": "Radiological translational motion is exactly 3.0 mm on the decision boundary with radiological variance.",
            "validation_status": "validated",
            "validation_notes": "Valid borderline test case for human review workflow."
        }
    })

    # Case 017: Bariatric Surgery with BMI 35.1 and Borderline Hypertension (UHC CDG.022)
    cases.append({
        "case_id": "CASE_017",
        "patient_demographics": {"age": 42, "sex": "Male", "relevant_context": "Adult male with BMI 35.1 kg/m2 and borderline unmedicated hypertension."},
        "clinical_information": {
            "symptoms": ["Joint aching, fatigue"],
            "diagnoses": ["Morbid (severe) obesity due to excess calories"],
            "diagnosis_codes": ["E66.01"],
            "relevant_history": "BMI 35.1 kg/m2. Office blood pressures average 138/88 mmHg. Not currently prescribed antihypertensive medication.",
            "prior_treatments": [{"modality": "Supervised dietary program", "duration_weeks": 14.0, "outcome": "Plateau"}],
            "failed_treatments": ["Dietary program"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Psychological and nutrition clearances documented. BP 138/88 mmHg.",
            "clinical_note_text": "42-year-old male with BMI 35.1 kg/m2 and borderline hypertension (not on meds). Completed 3 months medical weight loss, mental health, and dietitian evaluations. Ordering gastric bypass CPT 43644."
        },
        "requested_service": {
            "procedure_or_medication": "Laparoscopy, surgical, gastric bypass (CPT 43644)",
            "procedure_code": "43644",
            "medication_code_if_applicable": None,
            "requested_indication": "Obesity BMI 35.1 kg/m2 with borderline hypertension"
        },
        "policy_context": {
            "policy_id": "POL_011_UHC_CDG022",
            "payer_name": "UnitedHealthcare",
            "relevant_policy_sections": ["1.2 BMI Criteria"],
            "applicable_criteria": ["BMI >= 35.0 to 39.9 with at least one severe obesity-related comorbid condition (hypertension)"]
        },
        "expected_decision": {
            "approval_status": "indeterminate",
            "ground_truth_decision": "indeterminate",
            "ground_truth_rationale": "Ambiguous comorbid severity: BMI meets the 35.0 threshold (35.1), but policy criteria specify 'severe' hypertension; patient has borderline Stage 1 hypertension without medication.",
            "evidence": [
                {"evidence_id": "EV_017_01", "source_type": "policy", "source_id": "POL_011_UHC_CDG022", "section": "1.2 Comorbidity Definition", "page": 1, "text_span": "BMI >= 35.0 to 39.9 kg/m2 with at least one severe obesity-related comorbid condition (hypertension)", "claim_supported": "Ambiguous whether unmedicated 138/88 qualifies as severe comorbidity"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E66.01",
            "procedure_code": "43644",
            "age": 42,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 14.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 4,
            "policy_criteria_missing_count": 0,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 1
        },
        "metadata": {
            "synthetic": True,
            "category": "borderline_ambiguous",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_011_UHC_CDG022",
            "reviewer_status": "requires_human_peer_review",
            "ambiguity_flag": True,
            "ambiguity_reason": "BMI 35.1 is just over boundary, and hypertension severity definition is ambiguous.",
            "validation_status": "validated",
            "validation_notes": "Clinical ambiguity correctly tagged for reviewer evaluation."
        }
    })

    # Case 018: Knee Arthroplasty with Borderline Kellgren-Lawrence Grade 2-3 (Cigna MCP 0268)
    cases.append({
        "case_id": "CASE_018",
        "patient_demographics": {"age": 61, "sex": "Female", "relevant_context": "Active female with moderate medial joint space narrowing."},
        "clinical_information": {
            "symptoms": ["Chronic left knee pain for 1 year", "Difficulty with prolonged standing"],
            "diagnoses": ["Primary osteoarthritis, left knee"],
            "diagnosis_codes": ["M17.12"],
            "relevant_history": "Completed 14 weeks of physical therapy and 1 steroid injection.",
            "prior_treatments": [
                {"modality": "Physical therapy (8 visits)", "duration_weeks": 14.0, "outcome": "Mild improvement"},
                {"modality": "Corticosteroid injection", "duration_weeks": 10.0, "outcome": "Temporary relief"}
            ],
            "failed_treatments": ["Physical therapy", "Corticosteroid injection"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Weight-bearing knee X-ray report states: 'Moderate medial joint space narrowing with moderate osteophytes, borderline between Kellgren-Lawrence Grade II and Grade III.'",
            "clinical_note_text": "61-year-old female with chronic left knee OA failed 14 weeks PT and injection. Radiologist interprets X-ray as borderline KL Grade 2/3. Requesting TKA CPT 27447."
        },
        "requested_service": {
            "procedure_or_medication": "Total Knee Arthroplasty, left knee",
            "procedure_code": "27447",
            "medication_code_if_applicable": None,
            "requested_indication": "Moderate to severe left knee osteoarthritis (KL Grade 2-3)"
        },
        "policy_context": {
            "policy_id": "POL_006_CIGNA_0268",
            "payer_name": "Cigna Healthcare",
            "relevant_policy_sections": ["1.1 Radiographic Criteria"],
            "applicable_criteria": ["Standing weight-bearing X-rays showing Kellgren-Lawrence Grade III or IV joint space narrowing"]
        },
        "expected_decision": {
            "approval_status": "indeterminate",
            "ground_truth_decision": "indeterminate",
            "ground_truth_rationale": "Radiographic classification ambiguity: Radiologist explicitly graded film as borderline KL Grade 2/3. Cigna MCP 0268 mandates Grade III or IV.",
            "evidence": [
                {"evidence_id": "EV_018_01", "source_type": "policy", "source_id": "POL_006_CIGNA_0268", "section": "1.1 Radiographic Criteria", "page": 1, "text_span": "Standing weight-bearing X-rays showing Kellgren-Lawrence Grade III or IV joint space narrowing", "claim_supported": "Borderline Grade 2 vs 3 creates clinical ambiguity"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M17.12",
            "procedure_code": "27447",
            "age": 61,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 14.0,
            "prior_treatment_count": 2,
            "policy_criteria_match_count": 3,
            "policy_criteria_missing_count": 0,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 1
        },
        "metadata": {
            "synthetic": True,
            "category": "borderline_ambiguous",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_006_CIGNA_0268",
            "reviewer_status": "requires_human_peer_review",
            "ambiguity_flag": True,
            "ambiguity_reason": "Radiological report lists borderline KL Grade 2 to 3 transition.",
            "validation_status": "validated",
            "validation_notes": "Appropriately flagged for peer-to-peer review."
        }
    })

    # Case 019: Adalimumab with Incomplete 10-Week Methotrexate Trial (Aetna CPB 0315 - 10 wks vs 12 wks)
    cases.append({
        "case_id": "CASE_019",
        "patient_demographics": {"age": 48, "sex": "Female", "relevant_context": "Adult female with active RA who developed gastrointestinal intolerance to Methotrexate at week 10."},
        "clinical_information": {
            "symptoms": ["Active joint swelling in 7 joints", "Nausea from Methotrexate"],
            "diagnoses": ["Rheumatoid arthritis with rheumatoid factor of multiple sites"],
            "diagnosis_codes": ["M05.79"],
            "relevant_history": "Diagnosed 6 months ago. Prescribed Methotrexate 15 mg/week, stopped after 10 weeks due to persistent nausea.",
            "prior_treatments": [{"modality": "Oral Methotrexate 15 mg/wk", "duration_weeks": 10.0, "outcome": "Intolerance (severe nausea)"}],
            "failed_treatments": ["Methotrexate (intolerance)"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Negative TB QuantiFERON. ESR 42 mm/hr.",
            "clinical_note_text": "48-year-old female with active RA. Completed 10 weeks of Methotrexate (just shy of standard 12-week duration) but discontinued due to documented severe gastrointestinal intolerance. Ordering Humira J0135."
        },
        "requested_service": {
            "procedure_or_medication": "Adalimumab Injection (HCPCS J0135)",
            "procedure_code": "J0135",
            "medication_code_if_applicable": "J0135",
            "requested_indication": "Rheumatoid arthritis with methotrexate intolerance"
        },
        "policy_context": {
            "policy_id": "POL_007_AETNA_CPB0315",
            "payer_name": "Aetna / CVS Health",
            "relevant_policy_sections": ["1.A.3 Prior Treatment"],
            "applicable_criteria": ["Inadequate response, intolerance, or contraindication to a minimum 3-month trial of methotrexate"]
        },
        "expected_decision": {
            "approval_status": "approved",
            "ground_truth_decision": "approved",
            "ground_truth_rationale": "Approved under documented intolerance clause: Although trial duration was 10 weeks (< 12 weeks), Aetna CPB 0315 allows early discontinuation for documented intolerance.",
            "evidence": [
                {"evidence_id": "EV_019_01", "source_type": "policy", "source_id": "POL_007_AETNA_CPB0315", "section": "1.A.3 Prior Treatment", "page": 1, "text_span": "Inadequate response, intolerance, or contraindication to a minimum 3-month trial of methotrexate", "claim_supported": "Intolerance qualifies as exception to 3-month duration"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M05.79",
            "procedure_code": "J0135",
            "age": 48,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 10.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 4,
            "policy_criteria_missing_count": 0,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 1
        },
        "metadata": {
            "synthetic": True,
            "category": "borderline_ambiguous",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_007_AETNA_CPB0315",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": True,
            "ambiguity_reason": "Duration is 10 weeks instead of 12 weeks, but justified under explicit intolerance clause.",
            "validation_status": "validated",
            "validation_notes": "Tests agent ability to reason about intolerance exception clauses."
        }
    })

    # Case 020: Lumbar Spine MRI with 5.5 Weeks Conservative Therapy (CMS LCD L35450)
    cases.append({
        "case_id": "CASE_020",
        "patient_demographics": {"age": 47, "sex": "Male", "relevant_context": "Patient with persistent radiculopathy completing 5.5 weeks of physical therapy."},
        "clinical_information": {
            "symptoms": ["Left L5 radicular leg pain radiating to calf"],
            "diagnoses": ["Spinal stenosis, lumbar region"],
            "diagnosis_codes": ["M48.06"],
            "relevant_history": "Symptoms for 6 weeks. Completed 5.5 weeks (11 sessions) of PT with persistent positive straight leg raise.",
            "prior_treatments": [{"modality": "Physical therapy", "duration_weeks": 5.5, "outcome": "Persistent leg pain"}],
            "failed_treatments": ["Physical therapy (5.5 weeks)"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Positive straight leg raise at 40 degrees. Normal reflexes.",
            "clinical_note_text": "47-year-old male with L5 radicular symptoms. Has completed 5.5 weeks of structured physical therapy. Requesting lumbar MRI CPT 72148."
        },
        "requested_service": {
            "procedure_or_medication": "MRI Lumbar Spine without Contrast (CPT 72148)",
            "procedure_code": "72148",
            "medication_code_if_applicable": None,
            "requested_indication": "Radicular pain failed 5.5 weeks conservative therapy"
        },
        "policy_context": {
            "policy_id": "POL_010_CMS_LCD35450",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS / Palmetto GBA)",
            "relevant_policy_sections": ["1.A Radiculopathy with Conservative Therapy"],
            "applicable_criteria": ["Failure of at least six (6) weeks of documented conservative management"]
        },
        "expected_decision": {
            "approval_status": "indeterminate",
            "ground_truth_decision": "indeterminate",
            "ground_truth_rationale": "Duration borderline: Patient completed 5.5 weeks against policy requirement of 6 weeks. Borderline status requires clinical discretion.",
            "evidence": [
                {"evidence_id": "EV_020_01", "source_type": "policy", "source_id": "POL_010_CMS_LCD35450", "section": "1.A.2 Conservative Duration", "page": 1, "text_span": "Failure of at least six (6) weeks of documented conservative management", "claim_supported": "5.5 weeks vs 6.0 weeks threshold"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M48.06",
            "procedure_code": "72148",
            "age": 47,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 5.5,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 2,
            "policy_criteria_missing_count": 0,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 1
        },
        "metadata": {
            "synthetic": True,
            "category": "borderline_ambiguous",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_010_CMS_LCD35450",
            "reviewer_status": "requires_human_peer_review",
            "ambiguity_flag": True,
            "ambiguity_reason": "Conservative duration is 5.5 weeks against a 6.0 week policy threshold.",
            "validation_status": "validated",
            "validation_notes": "Borderline duration threshold test case."
        }
    })

    # ==========================================
    # CATEGORY 5: CONFLICTING / INCONSISTENT EVIDENCE (5 Cases)
    # ==========================================

    # Case 021: Lumbar Fusion Note Claims Grade II Spondylolisthesis but Radiology Report States Grade I Stable (CMS L34330)
    cases.append({
        "case_id": "CASE_021",
        "patient_demographics": {"age": 63, "sex": "Male", "relevant_context": "Surgeon note asserts Grade II spondylolisthesis with dynamic instability, but radiologist report contradicts."},
        "clinical_information": {
            "symptoms": ["Lower back aching, bilateral buttock discomfort"],
            "diagnoses": ["Lumbar spondylolisthesis, lumbar region"],
            "diagnosis_codes": ["M43.16"],
            "relevant_history": "Treated with physical therapy for 6 months.",
            "prior_treatments": [{"modality": "Physical therapy", "duration_weeks": 26.0, "outcome": "Mild relief"}],
            "failed_treatments": ["Physical therapy"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Official radiologist report (08/12/2026): 'Stable Grade I retrolisthesis of 1.5 mm without motion on flexion/extension views.' Surgeon clinic note claims: 'Severe Grade II spondylolisthesis with 5mm dynamic instability.'",
            "clinical_note_text": "Surgeon assessment: 63-year-old male with Grade II spondylolisthesis and 5 mm translation. Recommending fusion CPT 22612. Attached radiology report from hospital radiologist reads: 'Grade I stable listhesis 1.5mm, no dynamic motion.'"
        },
        "requested_service": {
            "procedure_or_medication": "Arthrodesis, posterior lumbar single level",
            "procedure_code": "22612",
            "medication_code_if_applicable": None,
            "requested_indication": "Spondylolisthesis (conflicting severity claims)"
        },
        "policy_context": {
            "policy_id": "POL_001_CMS_L34330",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
            "relevant_policy_sections": ["1.1 Spondylolisthesis / Instability", "3.2 Official Radiologist Report"],
            "applicable_criteria": ["Objective radiographic confirmation of Meyerding Grade II or higher, OR dynamic instability >= 3 mm"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Conflicting evidence / unsupported surgeon assertion: Official radiologist report documents stable Grade I listhesis (1.5 mm), contradicting the surgeon note's unverified claim of Grade II / 5 mm instability. Official imaging report fails policy criteria.",
            "evidence": [
                {"evidence_id": "EV_021_01", "source_type": "policy", "source_id": "POL_001_CMS_L34330", "section": "3.2 Mandatory Documentation", "page": 1, "text_span": "Official radiologist report and imaging dates for dynamic lumbar flexion/extension radiographs", "claim_supported": "Official radiologist report takes precedence over subjective note claim"},
                {"evidence_id": "EV_021_02", "source_type": "clinical_note", "source_id": "CASE_021", "section": "clinical_information", "page": 1, "text_span": "Official radiologist report: Stable Grade I retrolisthesis of 1.5 mm without motion", "claim_supported": "Contradicts surgeon claim"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M43.16",
            "procedure_code": "22612",
            "age": 63,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 26.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 2,
            "policy_criteria_missing_count": 2,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "conflicting_evidence",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_001_CMS_L34330",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Tests Verifier agent detection of contradictory clinical claims vs radiology findings."
        }
    })

    # Case 022: TKA Note Claims Severe Knee Osteoarthritis but Weight-Bearing Radiographs Show Normal Joint Space (Cigna MCP 0268)
    cases.append({
        "case_id": "CASE_022",
        "patient_demographics": {"age": 57, "sex": "Male", "relevant_context": "Orthopedic surgeon note asserts end-stage bone-on-bone osteoarthritis, but X-ray report shows normal joint space."},
        "clinical_information": {
            "symptoms": ["Left knee pain"],
            "diagnoses": ["Primary osteoarthritis, left knee"],
            "diagnosis_codes": ["M17.12"],
            "relevant_history": "Patient reported knee discomfort for 6 months.",
            "prior_treatments": [{"modality": "Physical therapy", "duration_weeks": 12.0, "outcome": "No relief"}],
            "failed_treatments": ["Physical therapy"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Surgeon note: 'Severe tricompartmental bone-on-bone osteoarthritis KL Grade 4.' Official radiology report of weight-bearing bilateral knees (08/05/2026): 'Normal joint space width in all compartments. No significant osteophytosis or subchondral sclerosis. Kellgren-Lawrence Grade 0-1.'",
            "clinical_note_text": "Surgeon consultation note states patient has bone-on-bone severe left knee osteoarthritis. Scheduling left TKA CPT 27447. Radiology report attached states normal joint spaces with KL Grade 0-1."
        },
        "requested_service": {
            "procedure_or_medication": "Total Knee Arthroplasty, left knee",
            "procedure_code": "27447",
            "medication_code_if_applicable": None,
            "requested_indication": "Severe osteoarthritis (conflicting imaging evidence)"
        },
        "policy_context": {
            "policy_id": "POL_006_CIGNA_0268",
            "payer_name": "Cigna Healthcare",
            "relevant_policy_sections": ["1.1 Severe Joint Disease Criteria"],
            "applicable_criteria": ["Standing weight-bearing X-rays showing Kellgren-Lawrence Grade III or IV joint space narrowing"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Conflicting evidence: Official weight-bearing radiology report proves Kellgren-Lawrence Grade 0-1 (normal joint space), directly contradicting surgeon's narrative assertion of Grade 4 OA.",
            "evidence": [
                {"evidence_id": "EV_022_01", "source_type": "policy", "source_id": "POL_006_CIGNA_0268", "section": "1.1 Joint Criteria", "page": 1, "text_span": "Severe joint disease confirmed by standing weight-bearing X-rays showing Kellgren-Lawrence Grade III or IV", "claim_supported": "Radiology report fails requirement"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M17.12",
            "procedure_code": "27447",
            "age": 57,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 12.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 1,
            "policy_criteria_missing_count": 2,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "conflicting_evidence",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_006_CIGNA_0268",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Identifies internal contradiction between physician text and diagnostic imaging report."
        }
    })

    # Case 023: Humira Request Asserts Failed Methotrexate, Pharmacy History Proves Zero Fills (Aetna CPB 0315)
    cases.append({
        "case_id": "CASE_023",
        "patient_demographics": {"age": 50, "sex": "Male", "relevant_context": "Adult male with RA; clinic note claims failed 6-month trial of Methotrexate, but attached pharmacy dispensing log reveals medication was never dispensed."},
        "clinical_information": {
            "symptoms": ["Bilateral joint pain, morning stiffness"],
            "diagnoses": ["Rheumatoid arthritis with rheumatoid factor of multiple sites"],
            "diagnosis_codes": ["M05.79"],
            "relevant_history": "Diagnosed 8 months ago. Physician note states patient took MTX 20mg weekly for 6 months without relief.",
            "prior_treatments": [{"modality": "Methotrexate (claimed)", "duration_weeks": 24.0, "outcome": "Note claims failure"}],
            "failed_treatments": ["Methotrexate (unverified)"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Pharmacy dispensing audit record (submitted in packet): Methotrexate prescription written 02/2026 was never picked up or filled (0 claims processed).",
            "clinical_note_text": "Physician note claims patient took Methotrexate 20mg/week for 24 weeks without improvement. Requesting Humira J0135. Attached pharmacy claims log reveals zero fills for methotrexate."
        },
        "requested_service": {
            "procedure_or_medication": "Adalimumab Injection (HCPCS J0135)",
            "procedure_code": "J0135",
            "medication_code_if_applicable": "J0135",
            "requested_indication": "Rheumatoid arthritis (unverified step-therapy claim)"
        },
        "policy_context": {
            "policy_id": "POL_007_AETNA_CPB0315",
            "payer_name": "Aetna / CVS Health",
            "relevant_policy_sections": ["1.A.3 Step Therapy Prerequisite"],
            "applicable_criteria": ["Inadequate response, intolerance, or contraindication to a minimum 3-month trial of methotrexate"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Conflicting evidence: Pharmacy dispensing audit confirms 0 fills for methotrexate, proving the prerequisite 3-month trial was never actually conducted.",
            "evidence": [
                {"evidence_id": "EV_023_01", "source_type": "policy", "source_id": "POL_007_AETNA_CPB0315", "section": "1.A.3 Prior Treatment", "page": 1, "text_span": "Inadequate response, intolerance, or contraindication to a minimum 3-month trial of methotrexate (>= 15 mg/week)", "claim_supported": "Prerequisite not completed"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M05.79",
            "procedure_code": "J0135",
            "age": 50,
            "prior_treatment_flag": 0,
            "prior_treatment_duration_weeks": 0.0,
            "prior_treatment_count": 0,
            "policy_criteria_match_count": 2,
            "policy_criteria_missing_count": 2,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "conflicting_evidence",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_007_AETNA_CPB0315",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Detects conflict between provider statement and pharmacy dispensing evidence."
        }
    })

    # Case 024: Bariatric Surgery Claim of BMI 41 Contradicted by Recent Vital Signs Record (UHC CDG.022)
    cases.append({
        "case_id": "CASE_024",
        "patient_demographics": {"age": 35, "sex": "Male", "relevant_context": "Prior auth request form asserts BMI 41.5 kg/m2, but attached vital signs flowsheets from past 3 visits record BMI 33.2 kg/m2."},
        "clinical_information": {
            "symptoms": ["Desire for bariatric surgery"],
            "diagnoses": ["Morbid (severe) obesity due to excess calories"],
            "diagnosis_codes": ["E66.01"],
            "relevant_history": "Height 5 ft 10 in. Clinic flowsheet weights: 231 lbs (06/2026), 230 lbs (07/2026), 232 lbs (08/2026) -> calculated BMI 33.2 kg/m2. PA request form manually typed: 'Weight 290 lbs, BMI 41.5.'",
            "prior_treatments": [{"modality": "Diet", "duration_weeks": 12.0, "outcome": "Stable"}],
            "failed_treatments": [],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Flowsheet records show height 70 inches, weight 231 lbs (BMI 33.2).",
            "clinical_note_text": "PA cover sheet claims patient is 290 lbs with BMI 41.5 kg/m2. However, clinic visit encounter flowsheet dated 2 weeks ago records measured weight of 231 lbs (BMI 33.2 kg/m2). Requesting Roux-en-Y gastric bypass CPT 43644."
        },
        "requested_service": {
            "procedure_or_medication": "Laparoscopy, surgical, gastric bypass (CPT 43644)",
            "procedure_code": "43644",
            "medication_code_if_applicable": None,
            "requested_indication": "Bariatric surgery (conflicting BMI metrics)"
        },
        "policy_context": {
            "policy_id": "POL_011_UHC_CDG022",
            "payer_name": "UnitedHealthcare",
            "relevant_policy_sections": ["1.2 BMI Criteria"],
            "applicable_criteria": ["Body Mass Index (BMI) >= 40 kg/m2; OR BMI >= 35.0 to 39.9 kg/m2 with severe comorbidity"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Conflicting evidence: Verified clinical encounter vital signs prove BMI 33.2 kg/m2, which fails policy threshold (BMI >= 35/40), contradicting the unverified cover sheet value.",
            "evidence": [
                {"evidence_id": "EV_024_01", "source_type": "policy", "source_id": "POL_011_UHC_CDG022", "section": "1.2 BMI Criteria", "page": 1, "text_span": "Body Mass Index (BMI) >= 40 kg/m2; OR BMI >= 35.0 to 39.9 kg/m2 with at least one severe obesity-related comorbid condition", "claim_supported": "Objective flowsheet fails BMI threshold"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E66.01",
            "procedure_code": "43644",
            "age": 35,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 12.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 0,
            "policy_criteria_missing_count": 3,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "conflicting_evidence",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_011_UHC_CDG022",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Validates discrepancy between typed cover sheet and clinical encounter flowsheets."
        }
    })

    # Case 025: HBOT Request for Wagner Grade 3 Foot Ulcer but Debridement Note States Superficial Grade 1 (Humana MCP-114)
    cases.append({
        "case_id": "CASE_025",
        "patient_demographics": {"age": 67, "sex": "Male", "relevant_context": "Diabetic patient with superficial foot ulcer; PA request claims Wagner Grade 3, but wound care specialist note describes superficial Wagner Grade 1."},
        "clinical_information": {
            "symptoms": ["Superficial skin breakdown over right great toe"],
            "diagnoses": ["Type 2 diabetes mellitus with foot ulcer"],
            "diagnosis_codes": ["E11.621"],
            "relevant_history": "Diabetic for 15 years. Ulcer duration 6 weeks.",
            "prior_treatments": [{"modality": "Hydrogel dressing", "duration_weeks": 6.0, "outcome": "Slow healing"}],
            "failed_treatments": ["Dressings"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Wound specialist surgical debridement note (08/14/2026): 'Superficial skin ulceration 0.8 x 0.6 cm limited to epidermis, no subcutaneous fat or tendon exposure, no osteitis. Wagner Grade 1.' PA form claims: 'Wagner Grade 3 deep ulcer with osteitis.'",
            "clinical_note_text": "PA submission requests HBOT G0277 for diabetic ulcer claiming Wagner Grade 3 with osteomyelitis. However, wound clinic procedure note from 08/14/2026 documents superficial Grade 1 ulcer without bone/tendon involvement."
        },
        "requested_service": {
            "procedure_or_medication": "Hyperbaric Oxygen Therapy (HCPCS G0277)",
            "procedure_code": "G0277",
            "medication_code_if_applicable": "G0277",
            "requested_indication": "Diabetic foot ulcer (conflicting Wagner grade severity)"
        },
        "policy_context": {
            "policy_id": "POL_012_HUMANA_MCP114",
            "payer_name": "Humana Inc.",
            "relevant_policy_sections": ["1.1 Diagnosis Criteria", "2.1 Non-Covered Conditions"],
            "applicable_criteria": [
                "1.1 Lower extremity ulcer classified as Wagner Grade III or higher (deep ulcer with osteitis, abscess, or bone involvement)",
                "2.1 Wagner Grade I (superficial) diabetic ulcers are NOT covered"
            ]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Conflicting evidence & policy exclusion: Wound clinic clinical documentation establishes Wagner Grade 1 (superficial ulcer), which is explicitly excluded under Humana MCP-114 Section 2.1.",
            "evidence": [
                {"evidence_id": "EV_025_01", "source_type": "policy", "source_id": "POL_012_HUMANA_MCP114", "section": "2.1 Non-Covered Conditions", "page": 1, "text_span": "HBOT is NOT covered for Wagner Grade I (superficial) or Grade II diabetic ulcers", "claim_supported": "Exclusion triggered by objective debridement note"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E11.621",
            "procedure_code": "G0277",
            "age": 67,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 6.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 1,
            "policy_criteria_missing_count": 2,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "conflicting_evidence",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_012_HUMANA_MCP114",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Tests detection of contradictory staging between PA request and surgical debridement note."
        }
    })

    # ==========================================
    # CATEGORY 6: DOCUMENTATION INCOMPLETE / PREREQUISITE NOT MET (5 Cases)
    # ==========================================

    # Case 026: Lumbar Fusion with Only 2 Months Conservative Therapy (CMS LCD L34330 Requires 6 Months)
    cases.append({
        "case_id": "CASE_026",
        "patient_demographics": {"age": 58, "sex": "Female", "relevant_context": "Patient with confirmed Grade II spondylolisthesis but only 8 weeks of physical therapy completed."},
        "clinical_information": {
            "symptoms": ["Low back and right leg radicular pain", "No acute motor drop"],
            "diagnoses": ["Lumbar spondylolisthesis, lumbar region", "Spinal stenosis, lumbar region"],
            "diagnosis_codes": ["M43.16", "M48.06"],
            "relevant_history": "Symptoms began 3 months ago. Initiated physical therapy 8 weeks ago.",
            "prior_treatments": [{"modality": "Physical therapy", "duration_weeks": 8.0, "outcome": "Persistent pain"}],
            "failed_treatments": ["Physical therapy (8 weeks)"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Dynamic X-rays confirm Grade II spondylolisthesis at L4-L5 with 4 mm translation. MRI confirms stenosis. Physical therapy progress notes confirm start date 06/20/2026 (8 weeks total).",
            "clinical_note_text": "58-year-old female with Grade II spondylolisthesis and 4 mm translation. Strength 5/5, no cauda equina or progressive motor deficit. Has completed 8 weeks of physical therapy. Surgeon requesting elective lumbar fusion CPT 22612."
        },
        "requested_service": {
            "procedure_or_medication": "Arthrodesis, posterior lumbar single level",
            "procedure_code": "22612",
            "medication_code_if_applicable": None,
            "requested_indication": "Elective fusion for Grade II spondylolisthesis"
        },
        "policy_context": {
            "policy_id": "POL_001_CMS_L34330",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
            "relevant_policy_sections": ["1.3 Conservative Therapy Trial"],
            "applicable_criteria": ["Failure of at least six (6) consecutive months of structured, active conservative medical therapy"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Prerequisite duration unmet: CMS LCD L34330 requires at least 6 consecutive months of conservative therapy prior to elective fusion in the absence of acute progressive motor loss; patient has only completed 8 weeks (2 months).",
            "evidence": [
                {"evidence_id": "EV_026_01", "source_type": "policy", "source_id": "POL_001_CMS_L34330", "section": "1.3 Conservative Therapy", "page": 1, "text_span": "Failure of at least six (6) consecutive months of structured, active conservative medical therapy", "claim_supported": "Failed duration requirement (8 weeks vs 24 weeks required)"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M43.16",
            "procedure_code": "22612",
            "age": 58,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 8.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 4,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "documentation_incomplete",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_001_CMS_L34330",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Tests prerequisite conservative duration check."
        }
    })

    # Case 027: Total Knee Arthroplasty with Only 4 Weeks PT and No Injection/Weight Loss (CMS NCD 150.9)
    cases.append({
        "case_id": "CASE_027",
        "patient_demographics": {"age": 66, "sex": "Female", "relevant_context": "Medicare beneficiary with severe knee OA who completed only 4 weeks of PT and refused medications/injections."},
        "clinical_information": {
            "symptoms": ["Right knee pain with walking"],
            "diagnoses": ["Primary osteoarthritis, right knee"],
            "diagnosis_codes": ["M17.11"],
            "relevant_history": "KL Grade 3 on X-rays. Completed 3 visits of PT over 4 weeks.",
            "prior_treatments": [{"modality": "Physical therapy (3 visits)", "duration_weeks": 4.0, "outcome": "Stopped going"}],
            "failed_treatments": ["PT (4 weeks)"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "Weight-bearing X-rays show KL Grade 3 OA. No injection trial; patient refused oral NSAIDs.",
            "clinical_note_text": "66-year-old female with KL Grade 3 right knee OA. Attended 3 PT visits over 4 weeks then stopped. Has not tried injections or oral medications. Requesting right TKA CPT 27447."
        },
        "requested_service": {
            "procedure_or_medication": "Total Knee Arthroplasty, right knee",
            "procedure_code": "27447",
            "medication_code_if_applicable": None,
            "requested_indication": "Knee OA (incomplete conservative management)"
        },
        "policy_context": {
            "policy_id": "POL_005_CMS_NCD150_9",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS)",
            "relevant_policy_sections": ["1.4 Conservative Management"],
            "applicable_criteria": ["Failure of at least 3 months of non-surgical management consisting of at least TWO modalities"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Prerequisite multimodal conservative management unmet: CMS NCD 150.9 requires at least 3 months non-surgical management across at least two modalities; patient completed only 4 weeks of PT across a single modality.",
            "evidence": [
                {"evidence_id": "EV_027_01", "source_type": "policy", "source_id": "POL_005_CMS_NCD150_9", "section": "1.4 Conservative Management", "page": 1, "text_span": "Failure of at least 3 months of non-surgical management within the past year, consisting of at least TWO of the following", "claim_supported": "Failed both 3-month duration and 2-modality threshold"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M17.11",
            "procedure_code": "27447",
            "age": 66,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 4.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 3,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "documentation_incomplete",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_005_CMS_NCD150_9",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Fails 3-month duration and multi-modality criteria under NCD 150.9."
        }
    })

    # Case 028: Adalimumab Without Methotrexate Trial and No Documented Contraindication (Aetna CPB 0315)
    cases.append({
        "case_id": "CASE_028",
        "patient_demographics": {"age": 44, "sex": "Male", "relevant_context": "Newly diagnosed active Rheumatoid Arthritis requesting direct biologic therapy without first-line DMARD trial."},
        "clinical_information": {
            "symptoms": ["Polyarticular joint pain, swollen MCPs and wrists"],
            "diagnoses": ["Rheumatoid arthritis with rheumatoid factor of multiple sites"],
            "diagnosis_codes": ["M05.79"],
            "relevant_history": "Diagnosed 4 weeks ago. Normal hepatic/renal function. Prescribed Ibuprofen 800mg TID.",
            "prior_treatments": [{"modality": "Ibuprofen", "duration_weeks": 4.0, "outcome": "Mild pain relief"}],
            "failed_treatments": [],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "QuantiFERON negative. LFTs normal. ESR 48 mm/hr.",
            "clinical_note_text": "44-year-old male with active seropositive RA. Prescribed Humira J0135 as initial disease-modifying therapy. Patient has not taken methotrexate or conventional synthetic DMARDs. No liver disease or contraindication to methotrexate."
        },
        "requested_service": {
            "procedure_or_medication": "Adalimumab Injection (HCPCS J0135)",
            "procedure_code": "J0135",
            "medication_code_if_applicable": "J0135",
            "requested_indication": "Initial therapy for Rheumatoid Arthritis"
        },
        "policy_context": {
            "policy_id": "POL_007_AETNA_CPB0315",
            "payer_name": "Aetna / CVS Health",
            "relevant_policy_sections": ["1.A.3 Step Therapy Prerequisite"],
            "applicable_criteria": ["Inadequate response, intolerance, or contraindication to a minimum 3-month trial of methotrexate (>= 15 mg/week)"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Prerequisite step-therapy not completed: Aetna CPB 0315 requires failure of at least a 3-month trial of Methotrexate (or documented contraindication) before initiating biologic therapy.",
            "evidence": [
                {"evidence_id": "EV_028_01", "source_type": "policy", "source_id": "POL_007_AETNA_CPB0315", "section": "1.A.3 Prior Treatment", "page": 1, "text_span": "Inadequate response, intolerance, or contraindication to a minimum 3-month trial of methotrexate (>= 15 mg/week)", "claim_supported": "Mandatory step therapy unfulfilled"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "M05.79",
            "procedure_code": "J0135",
            "age": 44,
            "prior_treatment_flag": 0,
            "prior_treatment_duration_weeks": 4.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 3,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "documentation_incomplete",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_007_AETNA_CPB0315",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Direct-to-biologic request without required DMARD step therapy."
        }
    })

    # Case 029: CGM Request for Type 2 Diabetes on Oral Metformin Only Without Hypoglycemia (CMS LCD L33822)
    cases.append({
        "case_id": "CASE_029",
        "patient_demographics": {"age": 56, "sex": "Male", "relevant_context": "Type 2 diabetic on oral monotherapy without insulin or documented hypoglycemia."},
        "clinical_information": {
            "symptoms": ["Desires CGM for lifestyle and glucose tracking"],
            "diagnoses": ["Type 2 diabetes mellitus with hyperglycemia"],
            "diagnosis_codes": ["E11.65"],
            "relevant_history": "T2DM managed with oral Metformin 1000 mg BID. Never prescribed insulin. No history of hypoglycemia.",
            "prior_treatments": [{"modality": "Oral Metformin 1000 mg BID", "duration_weeks": 52.0, "outcome": "HbA1c 7.4%"}],
            "failed_treatments": [],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "HbA1c 7.4%. No episodes of hypoglycemia.",
            "clinical_note_text": "56-year-old male with T2DM on Metformin monotherapy. Patient requests CGM (HCPCS K0553) to track glucose trends. Patient does not take insulin and has no history of hypoglycemia."
        },
        "requested_service": {
            "procedure_or_medication": "Continuous Glucose Monitor Supply (HCPCS K0553)",
            "procedure_code": "K0553",
            "medication_code_if_applicable": "K0553",
            "requested_indication": "Type 2 Diabetes on Metformin monotherapy"
        },
        "policy_context": {
            "policy_id": "POL_009_CMS_LCD33822",
            "payer_name": "Centers for Medicare & Medicaid Services (CMS / DME MAC)",
            "relevant_policy_sections": ["1.2 Insulin Requirement"],
            "applicable_criteria": ["Treated with insulin (>= 3 daily injections or pump) OR documented history of problematic hypoglycemia"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Prerequisite clinical indication unmet: CMS LCD L33822 requires patient to be treated with multiple daily insulin injections (>=3/day) or have documented recurrent hypoglycemia; patient is managed on oral metformin alone.",
            "evidence": [
                {"evidence_id": "EV_029_01", "source_type": "policy", "source_id": "POL_009_CMS_LCD33822", "section": "1.2 Insulin Requirement", "page": 1, "text_span": "The beneficiary is being treated with insulin (either multiple daily injections >= 3 times/day OR continuous subcutaneous insulin infusion pump), OR has a documented history of problematic hypoglycemia", "claim_supported": "Fails insulin and hypoglycemia criteria"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E11.65",
            "procedure_code": "K0553",
            "age": 56,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 52.0,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 2,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "documentation_incomplete",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_009_CMS_LCD33822",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Oral-only non-insulin diabetes fails CMS CGM medical necessity coverage."
        }
    })

    # Case 030: HBOT for Diabetic Foot Ulcer with Only 10 Days Standard Wound Care (Humana MCP-114 Requires 30 Days)
    cases.append({
        "case_id": "CASE_030",
        "patient_demographics": {"age": 65, "sex": "Male", "relevant_context": "Diabetic with newly developed Wagner Grade 3 ulcer receiving only 10 days of conservative wound care."},
        "clinical_information": {
            "symptoms": ["Deep right heel ulcer with exposed calcaneus"],
            "diagnoses": ["Type 2 diabetes mellitus with foot ulcer"],
            "diagnosis_codes": ["E11.621"],
            "relevant_history": "Ulcer onset 10 days ago. Debridement performed 5 days ago.",
            "prior_treatments": [{"modality": "Standard moist dressings & debridement", "duration_weeks": 1.4, "outcome": "Wound unchanged"}],
            "failed_treatments": ["10 days standard wound care"],
            "contraindications": [],
            "relevant_lab_or_imaging_information": "ABI 0.85 (adequate perfusion). Wound probe reveals bone contact. Standard wound care initiated 10 days ago.",
            "clinical_note_text": "65-year-old male with Wagner Grade 3 diabetic heel ulcer. ABI is 0.85. Standard wound dressings and debridement initiated 10 days ago. Ordering hyperbaric oxygen therapy HCPCS G0277."
        },
        "requested_service": {
            "procedure_or_medication": "Hyperbaric Oxygen Therapy (HCPCS G0277)",
            "procedure_code": "G0277",
            "medication_code_if_applicable": "G0277",
            "requested_indication": "Diabetic heel ulcer (incomplete conservative trial)"
        },
        "policy_context": {
            "policy_id": "POL_012_HUMANA_MCP114",
            "payer_name": "Humana Inc.",
            "relevant_policy_sections": ["1.2 Standard Wound Therapy Failure"],
            "applicable_criteria": ["Documented failure of at least thirty (30) continuous days of standard wound care"]
        },
        "expected_decision": {
            "approval_status": "denied",
            "ground_truth_decision": "denied",
            "ground_truth_rationale": "Prerequisite duration unmet: Humana MCP-114 requires documented failure of at least 30 continuous days of standard wound care; patient has completed only 10 days (1.4 weeks).",
            "evidence": [
                {"evidence_id": "EV_030_01", "source_type": "policy", "source_id": "POL_012_HUMANA_MCP114", "section": "1.2 Standard Wound Therapy Failure", "page": 1, "text_span": "Documented failure of at least thirty (30) continuous days of standard wound care", "claim_supported": "10 days vs 30 days prerequisite"}
            ]
        },
        "structured_features": {
            "diagnosis_code": "E11.621",
            "procedure_code": "G0277",
            "age": 65,
            "prior_treatment_flag": 1,
            "prior_treatment_duration_weeks": 1.4,
            "prior_treatment_count": 1,
            "policy_criteria_match_count": 3,
            "policy_criteria_missing_count": 1,
            "documentation_complete_flag": 1,
            "contraindication_flag": 0,
            "age_requirement_met": 1,
            "medical_necessity_indicator": 0
        },
        "metadata": {
            "synthetic": True,
            "category": "documentation_incomplete",
            "generation_method": "deterministic_policy_grounded_matrix",
            "generation_date": now_date,
            "policy_source": "POL_012_HUMANA_MCP114",
            "reviewer_status": "gold_standard_verified",
            "ambiguity_flag": False,
            "ambiguity_reason": None,
            "validation_status": "validated",
            "validation_notes": "Fails 30-day continuous wound care prerequisite duration."
        }
    })

    # Validate each case against schema
    with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
        schema = json.load(f)
        
    for case in cases:
        jsonschema.validate(instance=case, schema=schema)
        
    # Save cases to clinical_cases, authorization_cases, and evaluation_cases
    cases_json_path = os.path.join(CLINICAL_CASES_DIR, "cases.json")
    with open(cases_json_path, "w", encoding="utf-8") as f:
        json.dump(cases, f, indent=2)
        
    auth_cases_path = os.path.join(AUTH_CASES_DIR, "cases.json")
    with open(auth_cases_path, "w", encoding="utf-8") as f:
        json.dump(cases, f, indent=2)
        
    eval_cases_path = os.path.join(EVAL_CASES_DIR, "evaluation_cases.json")
    with open(eval_cases_path, "w", encoding="utf-8") as f:
        json.dump(cases, f, indent=2)
        
    # Extract structured features to tabular CSV
    feature_rows = []
    for c in cases:
        sf = c["structured_features"].copy()
        sf["case_id"] = c["case_id"]
        sf["category"] = c["metadata"]["category"]
        sf["policy_id"] = c["policy_context"]["policy_id"]
        sf["ground_truth_decision"] = c["expected_decision"]["ground_truth_decision"]
        sf["approval_target_binary"] = 1 if c["expected_decision"]["ground_truth_decision"] == "approved" else 0
        feature_rows.append(sf)
        
    feat_df = pd.DataFrame(feature_rows)
    feat_csv_path = os.path.join(FEATURES_DIR, "pilot_features.csv")
    feat_df.to_csv(feat_csv_path, index=False)
    
    print(f"Successfully generated and validated {len(cases)} synthetic pilot cases against {SCHEMA_PATH}")
    print(f"Saved to {cases_json_path}, {auth_cases_path}, {eval_cases_path}, and {feat_csv_path}")

if __name__ == "__main__":
    generate_pilot_cases()
