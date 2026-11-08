from datetime import datetime, date
from enum import Enum
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field, model_validator
from typing_extensions import TypedDict

# --- Enums ---

class StatusEnum(str, Enum):
    SATISFIED = "SATISFIED"
    NOT_SATISFIED = "NOT_SATISFIED"
    UNKNOWN = "UNKNOWN"

class CriterionStatusEnum(str, Enum):
    MET = "met"
    NOT_MET = "not_met"
    UNKNOWN = "unknown"

class ReviewActionEnum(str, Enum):
    APPROVE = "approve"
    EDIT = "edit"
    REJECT = "reject"

class CaseStatusEnum(str, Enum):
    DRAFT = "draft"
    PROCESSING = "processing"
    AWAITING_REVIEW = "awaiting_review"
    APPROVED = "approved"
    REJECTED = "rejected"

class AdmissionTypeEnum(str, Enum):
    PLANNED = "planned"
    EMERGENCY = "emergency"
    DAY_CARE = "day_care"

class TransactionTypeEnum(str, Enum):
    PRE_AUTHORIZATION = "PRE_AUTHORIZATION"
    CASHLESS_AUTHORIZATION = "CASHLESS_AUTHORIZATION"
    CLAIM_SUBMISSION = "CLAIM_SUBMISSION"
    CLAIM_ADJUDICATION = "CLAIM_ADJUDICATION"
    REIMBURSEMENT = "REIMBURSEMENT"
    COVERAGE_DETERMINATION = "COVERAGE_DETERMINATION"

# --- Week 1 Compatibility Models ---

class Policy(BaseModel):
    id: str
    source: str
    country: str
    jurisdiction: Optional[str] = None
    payer_type: str
    scheme_type: str
    policy_id: str
    effective_date: date
    raw_text: str

class PolicyCriterion(BaseModel):
    id: str
    policy_id: str
    description: str
    criterion_type: str
    is_exclusion: bool = False

class PolicyEvidence(BaseModel):
    id: str
    criterion_id: str
    required_document_type: str

class ClinicalCase(BaseModel):
    id: str
    patient_id: str
    country: str
    jurisdiction: Optional[str] = None
    payer_type: str
    scheme_type: str
    is_synthetic: bool

    @model_validator(mode="after")
    def enforce_synthetic(self):
        if not self.is_synthetic:
            raise ValueError("All cases must be synthetic.")
        return self

class ClinicalEvidence(BaseModel):
    id: str
    case_id: str
    evidence_type: str
    extracted_text: str
    source_document_path: Optional[str] = None

class EligibilityAssessment(BaseModel):
    id: str
    case_id: str
    criterion_id: str
    status: StatusEnum
    reasoning: Optional[str] = "Evaluated against policy criterion"
    supporting_evidence_ids: List[str] = Field(default_factory=list)

    @model_validator(mode="after")
    def validate_satisfied_has_evidence(self):
        if self.status == StatusEnum.SATISFIED and not self.supporting_evidence_ids:
            raise ValueError("SATISFIED status requires supporting_evidence_ids")
        return self

class ClassifierFeatures(BaseModel):
    id: str
    case_id: str
    transaction_type: TransactionTypeEnum
    policy_match_count: int
    evidence_token_count: int
    missing_critical_evidence_flag: bool

class AuthorizationRequest(BaseModel):
    id: str
    case_id: str
    transaction_type: TransactionTypeEnum
    request_payload: Dict[str, Any]

class Claim(BaseModel):
    id: str
    case_id: str
    claim_amount: float

class DraftAuthorization(BaseModel):
    id: str
    case_id: str
    draft_text: str

class VerificationResult(BaseModel):
    id: str
    case_id: str
    is_verified: bool

class HumanReviewCase(BaseModel):
    id: str
    case_id: str
    reviewer_notes: Optional[str] = None

# --- Core Production Models ---

class SourceSpan(BaseModel):
    document_id: str
    page_number: int
    text_snippet: str
    start_char: Optional[int] = None
    end_char: Optional[int] = None

class ClinicalDiagnosis(BaseModel):
    name: str
    icd10_code: Optional[str] = None
    source_span: Optional[SourceSpan] = None

class ClinicalProcedure(BaseModel):
    name: str
    code: Optional[str] = None
    source_span: Optional[SourceSpan] = None

class ClinicalFacts(BaseModel):
    diagnosis: ClinicalDiagnosis
    procedure: ClinicalProcedure
    urgency: str = Field(description="planned | urgent | emergency")
    comorbidities: List[str] = Field(default_factory=list)
    investigations: List[str] = Field(default_factory=list)
    conservative_treatment_history: Optional[str] = None
    source_spans: List[SourceSpan] = Field(default_factory=list)

class PolicyClauseCitation(BaseModel):
    clause_id: str
    source_id: str
    issuer: str
    title: str
    section: str
    page: int
    text: str
    jurisdiction: str = "IN"

class CoverageCriterionResult(BaseModel):
    criterion_name: str
    status: CriterionStatusEnum
    reason: str
    clause_citation: Optional[PolicyClauseCitation] = None

class ApprovalPrediction(BaseModel):
    id: Optional[str] = None
    case_id: Optional[str] = None
    probability_score: Optional[float] = Field(default=None, ge=0.0, le=1.0)
    predicted_status: Optional[str] = None
    score: float = Field(default=0.85, ge=0.0, le=1.0, description="Approval likelihood between 0.0 and 1.0")
    top_factors: List[str] = Field(default_factory=list)
    model_version: str = "rules_v1"

class GapItem(BaseModel):
    id: str
    category: str = Field(description="missing_document | missing_clinical_justification | policy_waiting_period")
    description: str
    impact: str = Field(description="high | medium | low")
    action_required: str

class DraftSentence(BaseModel):
    sentence: str
    citation_ids: List[str] = Field(default_factory=list, description="IDs of supporting facts or policy clauses")
    is_verified: bool = True

class DraftRequest(BaseModel):
    case_id: str
    title: str
    summary_sentences: List[DraftSentence] = Field(default_factory=list)
    clinical_justification: List[DraftSentence] = Field(default_factory=list)
    policy_alignment_notes: List[DraftSentence] = Field(default_factory=list)
    total_estimated_amount: Optional[float] = None

class VerificationWarning(BaseModel):
    sentence: str
    issue: str
    severity: str = "warning"

class VerificationReport(BaseModel):
    is_fully_grounded: bool
    unsupported_sentences: List[VerificationWarning] = Field(default_factory=list)
    hallucination_score: float = 0.0
    consistency_passed: bool = True
    audit_notes: str = ""

class ReviewDecision(BaseModel):
    action: ReviewActionEnum
    reviewer_id: str
    comments: Optional[str] = None
    edited_draft: Optional[DraftRequest] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class Case(BaseModel):
    id: str
    patient_reference: str
    insurer_or_scheme: str
    scheme_type: str = Field(default="COMMERCIAL", description="COMMERCIAL | PM_JAY | STATE_SCHEME")
    procedure_name: str
    procedure_code: Optional[str] = None
    admission_type: AdmissionTypeEnum = AdmissionTypeEnum.PLANNED
    requested_amount: float = 0.0
    status: CaseStatusEnum = CaseStatusEnum.DRAFT
    created_at: datetime = Field(default_factory=datetime.utcnow)
    synthetic: bool = False

class AuditEvent(BaseModel):
    id: str
    case_id: str
    run_id: Optional[str] = None
    event_type: str
    actor: str
    details: Dict[str, Any] = Field(default_factory=dict)
    timestamp: datetime = Field(default_factory=datetime.utcnow)

# --- LangGraph State Contract ---

class AuthPilotState(TypedDict, total=False):
    case_id: str
    run_id: str
    documents: List[Dict[str, Any]]
    clinical_facts: Optional[Dict[str, Any]]
    retrieved_clauses: List[Dict[str, Any]]
    coverage_assessment: List[Dict[str, Any]]
    prediction: Optional[Dict[str, Any]]
    gaps: List[Dict[str, Any]]
    draft: Optional[Dict[str, Any]]
    verification_report: Optional[Dict[str, Any]]
    review: Optional[Dict[str, Any]]
    errors: List[str]
    retries: int
    trace: List[Dict[str, Any]]
