from sqlalchemy import Column, String, Boolean, Date, Float, Integer, DateTime, JSON
from app.database import Base

# 1. Policies & Criteria
class PolicyModel(Base):
    __tablename__ = "policies"
    id = Column(String, primary_key=True, index=True)
    source = Column(String, nullable=False)
    country = Column(String, nullable=False)
    jurisdiction = Column(String, nullable=True)
    payer_type = Column(String, nullable=False)
    scheme_type = Column(String, nullable=False)
    policy_id = Column(String, nullable=False)
    effective_date = Column(Date, nullable=False)
    raw_text = Column(String, nullable=False)

class PolicyCriterionModel(Base):
    __tablename__ = "policy_criteria"
    id = Column(String, primary_key=True, index=True)
    policy_id = Column(String, nullable=False)
    description = Column(String, nullable=False)
    criterion_type = Column(String, nullable=False)
    is_exclusion = Column(Boolean, default=False)

class PolicyEvidenceModel(Base):
    __tablename__ = "policy_evidence"
    id = Column(String, primary_key=True, index=True)
    criterion_id = Column(String, nullable=False)
    required_document_type = Column(String, nullable=False)

# 2. Clinical Data
class ClinicalCaseModel(Base):
    __tablename__ = "clinical_cases"
    id = Column(String, primary_key=True, index=True)
    patient_id = Column(String, nullable=False)
    country = Column(String, nullable=False)
    jurisdiction = Column(String, nullable=True)
    payer_type = Column(String, nullable=False)
    scheme_type = Column(String, nullable=False)
    is_synthetic = Column(Boolean, nullable=False)

class ClinicalEvidenceModel(Base):
    __tablename__ = "clinical_evidence"
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False)
    evidence_type = Column(String, nullable=False)
    extracted_text = Column(String, nullable=False)
    source_document_path = Column(String, nullable=True)

# 3. Transactions
class AuthorizationRequestModel(Base):
    __tablename__ = "authorization_requests"
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False)
    policy_id = Column(String, nullable=False)
    procedure_codes = Column(JSON, nullable=False)
    status = Column(String, nullable=False)

class ClaimModel(Base):
    __tablename__ = "claims"
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False)
    authorization_id = Column(String, nullable=True)
    billed_amount = Column(Float, nullable=False)

# 4. Reasoning & Verification
class EligibilityAssessmentModel(Base):
    __tablename__ = "eligibility_assessments"
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False)
    criterion_id = Column(String, nullable=False)
    status = Column(String, nullable=False)
    supporting_evidence_ids = Column(JSON, nullable=False)

class DraftAuthorizationModel(Base):
    __tablename__ = "draft_authorizations"
    id = Column(String, primary_key=True, index=True)
    request_id = Column(String, nullable=False)
    draft_rationale = Column(String, nullable=False)
    recommended_status = Column(String, nullable=False)

class VerificationResultModel(Base):
    __tablename__ = "verification_results"
    id = Column(String, primary_key=True, index=True)
    draft_id = Column(String, nullable=False)
    is_grounded = Column(Boolean, nullable=False)
    hallucination_detected = Column(Boolean, nullable=False)
    feedback = Column(String, nullable=True)

# 5. Machine Learning
class ClassifierFeaturesModel(Base):
    __tablename__ = "classifier_features"
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False)
    transaction_type = Column(String, nullable=False)
    policy_match_count = Column(Integer, nullable=False)
    exclusion_flags = Column(Integer, nullable=False)
    waiting_period_flags = Column(Integer, nullable=False)

class ApprovalPredictionModel(Base):
    __tablename__ = "approval_predictions"
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False)
    probability_score = Column(Float, nullable=False)
    predicted_status = Column(String, nullable=False)

# 6. Operations
class HumanReviewCaseModel(Base):
    __tablename__ = "human_review_cases"
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False)
    reason_for_review = Column(String, nullable=False)
    reviewer_notes = Column(String, nullable=True)

class AuditEventModel(Base):
    __tablename__ = "audit_events"
    id = Column(String, primary_key=True, index=True)
    entity_type = Column(String, nullable=False)
    entity_id = Column(String, nullable=False)
    event_type = Column(String, nullable=False)
    timestamp = Column(DateTime, nullable=False)
