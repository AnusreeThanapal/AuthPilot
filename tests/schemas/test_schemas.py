import pytest
from pydantic import ValidationError
from schemas.models import (
    ClinicalCase, EligibilityAssessment, StatusEnum,
    ApprovalPrediction, TransactionTypeEnum, ClassifierFeatures,
    Policy, PolicyCriterion, PolicyEvidence, ClinicalEvidence,
    AuthorizationRequest, Claim, DraftAuthorization, VerificationResult,
    HumanReviewCase, AuditEvent
)
from datetime import date, datetime

def test_clinical_case_synthetic_enforcement_valid():
    case = ClinicalCase(
        id="case_1", patient_id="p1", country="India", 
        payer_type="GOVERNMENT_SCHEME", scheme_type="PM_JAY", is_synthetic=True
    )
    assert case.is_synthetic is True

def test_clinical_case_synthetic_enforcement_invalid():
    with pytest.raises(ValidationError):
        ClinicalCase(
            id="case_1", patient_id="p1", country="India", 
            payer_type="GOVERNMENT_SCHEME", scheme_type="PM_JAY", is_synthetic=False
        )

def test_eligibility_assessment_evidence_validation_valid_satisfied():
    assessment = EligibilityAssessment(
        id="assess_1", case_id="case_1", criterion_id="crit_1",
        status=StatusEnum.SATISFIED, supporting_evidence_ids=["ev_1"]
    )
    assert assessment.status == StatusEnum.SATISFIED

def test_eligibility_assessment_evidence_validation_invalid_satisfied():
    with pytest.raises(ValidationError):
        EligibilityAssessment(
            id="assess_1", case_id="case_1", criterion_id="crit_1",
            status=StatusEnum.SATISFIED, supporting_evidence_ids=[]
        )

def test_eligibility_assessment_evidence_validation_valid_unknown():
    assessment = EligibilityAssessment(
        id="assess_1", case_id="case_1", criterion_id="crit_1",
        status=StatusEnum.UNKNOWN, supporting_evidence_ids=[]
    )
    assert assessment.status == StatusEnum.UNKNOWN

def test_approval_prediction_probability_valid():
    prediction = ApprovalPrediction(
        id="pred_1", case_id="case_1", probability_score=0.85, predicted_status="APPROVED"
    )
    assert prediction.probability_score == 0.85

def test_approval_prediction_probability_invalid():
    with pytest.raises(ValidationError):
        ApprovalPrediction(
            id="pred_1", case_id="case_1", probability_score=1.5, predicted_status="APPROVED"
        )

def test_policy_valid():
    policy = Policy(
        id="pol_1", source="IRDAI", country="India", 
        payer_type="REGULATOR", scheme_type="ALL", policy_id="IRDAI_01",
        effective_date=date.today(), raw_text="Rules..."
    )
    assert policy.id == "pol_1"

def test_classifier_features_missing_field():
    with pytest.raises(ValidationError):
        ClassifierFeatures(
            id="cf_1", case_id="case_1", transaction_type=TransactionTypeEnum.PRE_AUTHORIZATION
            # missing policy_match_count etc.
        )
