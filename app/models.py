from sqlalchemy import Column, String, Boolean, Float, Integer, DateTime, JSON, Text
from datetime import datetime
from app.database import Base

class CaseModel(Base):
    __tablename__ = "cases"
    
    id = Column(String, primary_key=True, index=True)
    patient_reference = Column(String, nullable=False, index=True)
    insurer_or_scheme = Column(String, nullable=False)
    scheme_type = Column(String, default="COMMERCIAL")
    procedure_name = Column(String, nullable=False)
    procedure_code = Column(String, nullable=True)
    admission_type = Column(String, default="planned")
    requested_amount = Column(Float, default=0.0)
    status = Column(String, default="draft")
    created_at = Column(DateTime, default=datetime.utcnow)
    synthetic = Column(Boolean, default=False)

class DocumentModel(Base):
    __tablename__ = "documents"
    
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False, index=True)
    filename = Column(String, nullable=False)
    document_type = Column(String, default="clinical_note")
    raw_text = Column(Text, nullable=True)
    deidentified_text = Column(Text, nullable=True)
    page_count = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)

class ExtractionModel(Base):
    __tablename__ = "extractions"
    
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False, index=True)
    facts_json = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class AssessmentModel(Base):
    __tablename__ = "assessments"
    
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False, index=True)
    coverage_results = Column(JSON, nullable=False)
    gaps_json = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class PredictionModel(Base):
    __tablename__ = "predictions"
    
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False, index=True)
    score = Column(Float, nullable=False)
    top_factors = Column(JSON, nullable=False)
    model_version = Column(String, default="rules_v1")
    created_at = Column(DateTime, default=datetime.utcnow)

class DraftModel(Base):
    __tablename__ = "drafts"
    
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False, index=True)
    draft_json = Column(JSON, nullable=False)
    version = Column(Integer, default=1)
    is_final = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class ReviewModel(Base):
    __tablename__ = "reviews"
    
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False, index=True)
    reviewer_id = Column(String, nullable=False)
    action = Column(String, nullable=False)
    comments = Column(Text, nullable=True)
    edited_draft_json = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class RunModel(Base):
    __tablename__ = "runs"
    
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False, index=True)
    status = Column(String, default="started")
    idempotency_key = Column(String, nullable=True, index=True)
    state_snapshot = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class RunEventModel(Base):
    __tablename__ = "run_events"
    
    id = Column(String, primary_key=True, index=True)
    run_id = Column(String, nullable=False, index=True)
    event_type = Column(String, nullable=False)
    payload = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class AuditLogModel(Base):
    __tablename__ = "audit_log"
    
    id = Column(String, primary_key=True, index=True)
    case_id = Column(String, nullable=False, index=True)
    run_id = Column(String, nullable=True)
    event_type = Column(String, nullable=False)
    actor = Column(String, nullable=False)
    details = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
