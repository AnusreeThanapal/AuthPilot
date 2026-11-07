from pydantic import BaseModel, Field, model_validator
from typing import List, Optional
from datetime import date, datetime
from enum import Enum

class StatusEnum(str, Enum):
    SATISFIED = "SATISFIED"
    NOT_SATISFIED = "NOT_SATISFIED"
    UNKNOWN = "UNKNOWN"

class TransactionTypeEnum(str, Enum):
    PRE_AUTHORIZATION = "PRE_AUTHORIZATION"
    CASHLESS_AUTHORIZATION = "CASHLESS_AUTHORIZATION"
    CLAIM_SUBMISSION = "CLAIM_SUBMISSION"
    CLAIM_ADJUDICATION = "CLAIM_ADJUDICATION"
    REIMBURSEMENT = "REIMBURSEMENT"
    COVERAGE_DETERMINATION = "COVERAGE_DETERMINATION"

# 1. Policies & Criteria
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

# 2. Clinical Data
class ClinicalCase(BaseModel):
    id: str
    patient_id: str
    country: str
    jurisdiction: Optional[str] = None
    payer_type: str
    scheme_type: str
    is_synthetic: bool

    @model_validator(mode='after')
    def enforce_synthetic(self) -> 'ClinicalCase':
        if not self.is_synthetic:
            raise ValueError("All ClinicalCases must be marked as synthetic per Blueprint Part 8 rules.")
        return self

class ClinicalEvidence(BaseModel):
    id: str
    case_id: str
    evidence_type: str
    extracted_text: str
    source_document_path: Optional[str] = None

# 3. Transactions
class AuthorizationRequest(BaseModel):
    id: str
    case_id: str
    policy_id: str
    procedure_codes: List[str]
    status: str

class Claim(BaseModel):
    id: str
    case_id: str
    authorization_id: Optional[str] = None
    billed_amount: float

# 4. Reasoning & Verification
class EligibilityAssessment(BaseModel):
    id: str
    case_id: str
    criterion_id: str
    status: StatusEnum
    supporting_evidence_ids: List[str] = Field(default_factory=list)

    @model_validator(mode='after')
    def validate_supporting_evidence(self) -> 'EligibilityAssessment':
        if self.status in (StatusEnum.SATISFIED, StatusEnum.NOT_SATISFIED) and not self.supporting_evidence_ids:
            raise ValueError("supporting_evidence_ids must be non-empty when status is SATISFIED or NOT_SATISFIED.")
        return self

class DraftAuthorization(BaseModel):
    id: str
    request_id: str
    draft_rationale: str
    recommended_status: str

class VerificationResult(BaseModel):
    id: str
    draft_id: str
    is_grounded: bool
    hallucination_detected: bool
    feedback: Optional[str] = None

# 5. Machine Learning
class ClassifierFeatures(BaseModel):
    id: str
    case_id: str
    transaction_type: TransactionTypeEnum
    policy_match_count: int
    exclusion_flags: int
    waiting_period_flags: int

class ApprovalPrediction(BaseModel):
    id: str
    case_id: str
    probability_score: float = Field(ge=0.0, le=1.0)
    predicted_status: str

# 6. Operations
class HumanReviewCase(BaseModel):
    id: str
    case_id: str
    reason_for_review: str
    reviewer_notes: Optional[str] = None

class AuditEvent(BaseModel):
    id: str
    entity_type: str
    entity_id: str
    event_type: str
    timestamp: datetime
