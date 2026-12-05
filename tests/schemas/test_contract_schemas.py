import pytest
from datetime import datetime
from pydantic import ValidationError
from schemas.models import (
    Case, ClinicalFacts, ClinicalDiagnosis, ClinicalProcedure, SourceSpan,
    PolicyClauseCitation, CoverageCriterionResult, CriterionStatusEnum,
    ApprovalPrediction, GapItem, DraftSentence, DraftRequest, VerificationReport,
    ReviewDecision, ReviewActionEnum, AuditEvent, AdmissionTypeEnum
)

def test_case_validation():
    # Valid Case
    case = Case(
        id="CASE_TEST_001",
        patient_reference="PAT-IND-8821",
        insurer_or_scheme="PM-JAY",
        scheme_type="PM_JAY",
        procedure_name="Total Knee Replacement",
        procedure_code="SB040",
        admission_type=AdmissionTypeEnum.PLANNED,
        requested_amount=80000.0,
        synthetic=True
    )
    assert case.id == "CASE_TEST_001"
    assert case.admission_type == "planned"

    # Invalid Case (missing mandatory fields)
    with pytest.raises(ValidationError):
        Case(id="INVALID_CASE")

def test_clinical_facts_with_source_span():
    span = SourceSpan(
        document_id="DOC_001",
        page_number=1,
        text_snippet="Left knee severe osteoarthritis with KL grade 4 degeneration",
        start_char=10,
        end_char=75
    )
    facts = ClinicalFacts(
        diagnosis=ClinicalDiagnosis(name="Osteoarthritis", icd10_code="M17.1", source_span=span),
        procedure=ClinicalProcedure(name="Total Knee Replacement", code="SB040", source_span=span),
        urgency="planned",
        comorbidities=["Hypertension", "Type 2 Diabetes"],
        investigations=["Knee X-ray AP/Lat: KL-4", "CBC normal"],
        conservative_treatment_history="Supervised physiotherapy 6 months without relief"
    )
    assert facts.diagnosis.icd10_code == "M17.1"
    assert facts.diagnosis.source_span.page_number == 1

def test_draft_request_and_citations():
    citation = PolicyClauseCitation(
        clause_id="PMJAY_SB040_CHK_001",
        source_id="PMJAY_HBP_2022",
        issuer="NHA",
        title="PM-JAY HBP Orthopaedics",
        section="SB040 TKR Guidelines",
        page=68,
        text="Requires KL-3 or 4 on radiograph and 3-6 months conservative therapy",
        jurisdiction="IN"
    )
    draft = DraftRequest(
        case_id="CASE_TEST_001",
        title="Pre-Authorization Request - Total Knee Replacement",
        summary_sentences=[
            DraftSentence(
                sentence="Patient PAT-IND-8821 requires unilateral total knee replacement for advanced osteoarthritis.",
                citation_ids=["DOC_001_SPAN_1"]
            )
        ],
        clinical_justification=[
            DraftSentence(
                sentence="Radiograph demonstrates KL Grade 4 tri-compartmental degeneration meeting policy criteria.",
                citation_ids=["PMJAY_SB040_CHK_001"]
            )
        ]
    )
    assert len(draft.clinical_justification) == 1
    assert "PMJAY_SB040_CHK_001" in draft.clinical_justification[0].citation_ids

def test_review_decision_action():
    decision = ReviewDecision(
        action=ReviewActionEnum.APPROVE,
        reviewer_id="REV_DR_SHARMA",
        comments="Clinically and policy grounded."
    )
    assert decision.action == "approve"
    assert decision.reviewer_id == "REV_DR_SHARMA"

