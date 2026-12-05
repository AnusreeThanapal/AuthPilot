import uuid
from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, Query, status
from sqlalchemy.orm import Session
from app.database import get_db, Base, engine
from app.models import CaseModel, DocumentModel, DraftModel, AuditLogModel
from schemas.models import Case, DraftRequest, PolicyClauseCitation, CaseStatusEnum
from retrieval.search import retriever
from services.deid import deidentifier
from services.audit import record_audit_event
from services.ingestion import extract_pdf_pages, extract_txt_pages

router = APIRouter(prefix="/api/v1", tags=["core"])

# 1. Cases Endpoints

@router.post("/cases", response_model=Case, status_code=status.HTTP_201_CREATED)
def create_case(case_in: Case, db: Session = Depends(get_db)):
    existing = db.query(CaseModel).filter(CaseModel.id == case_in.id).first()
    if existing:
        raise HTTPException(status_code=400, detail={"code": "DUPLICATE_CASE", "message": f"Case {case_in.id} already exists."})
    
    db_case = CaseModel(
        id=case_in.id,
        patient_reference=case_in.patient_reference,
        insurer_or_scheme=case_in.insurer_or_scheme,
        scheme_type=case_in.scheme_type,
        procedure_name=case_in.procedure_name,
        procedure_code=case_in.procedure_code,
        admission_type=case_in.admission_type.value,
        requested_amount=case_in.requested_amount,
        status=case_in.status.value,
        synthetic=case_in.synthetic,
        created_at=case_in.created_at
    )
    db.add(db_case)
    db.commit()
    
    record_audit_event(
        case_id=case_in.id,
        event_type="CASE_CREATED",
        actor="system",
        details={"patient_ref": case_in.patient_reference, "procedure": case_in.procedure_name}
    )
    return case_in

@router.get("/cases", response_model=List[Case])
def list_cases(
    status_filter: Optional[str] = Query(None, alias="status"),
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    q = db.query(CaseModel)
    if status_filter:
        q = q.filter(CaseModel.status == status_filter)
    if search:
        search_fmt = f"%{search}%"
        q = q.filter((CaseModel.patient_reference.ilike(search_fmt)) | (CaseModel.procedure_name.ilike(search_fmt)))
    
    db_cases = q.order_by(CaseModel.created_at.desc()).all()
    return [
        Case(
            id=c.id,
            patient_reference=c.patient_reference,
            insurer_or_scheme=c.insurer_or_scheme,
            scheme_type=c.scheme_type,
            procedure_name=c.procedure_name,
            procedure_code=c.procedure_code,
            admission_type=c.admission_type,
            requested_amount=c.requested_amount,
            status=c.status,
            created_at=c.created_at,
            synthetic=c.synthetic
        )
        for c in db_cases
    ]

@router.get("/cases/{id}", response_model=Case)
def get_case(id: str, db: Session = Depends(get_db)):
    c = db.query(CaseModel).filter(CaseModel.id == id).first()
    if not c:
        raise HTTPException(status_code=404, detail={"code": "CASE_NOT_FOUND", "message": f"Case {id} not found."})
    return Case(
        id=c.id,
        patient_reference=c.patient_reference,
        insurer_or_scheme=c.insurer_or_scheme,
        scheme_type=c.scheme_type,
        procedure_name=c.procedure_name,
        procedure_code=c.procedure_code,
        admission_type=c.admission_type,
        requested_amount=c.requested_amount,
        status=c.status,
        created_at=c.created_at,
        synthetic=c.synthetic
    )

# 2. Document Upload & De-Identification

@router.post("/cases/{id}/documents", status_code=status.HTTP_201_CREATED)
async def upload_document(
    id: str,
    file: UploadFile = File(...),
    document_type: str = Form("clinical_summary"),
    db: Session = Depends(get_db)
):
    case = db.query(CaseModel).filter(CaseModel.id == id).first()
    if not case:
        raise HTTPException(status_code=404, detail={"code": "CASE_NOT_FOUND", "message": f"Case {id} not found."})
        
    content_bytes = await file.read()
    raw_text = content_bytes.decode("utf-8", errors="ignore")
    
    # Run de-identification service
    deidentified_text, mapping = deidentifier.deidentify(raw_text)
    
    doc_id = f"DOC_{uuid.uuid4().hex[:8]}"
    db_doc = DocumentModel(
        id=doc_id,
        case_id=id,
        filename=file.filename,
        document_type=document_type,
        raw_text=raw_text,
        deidentified_text=deidentified_text,
        page_count=1
    )
    db.add(db_doc)
    db.commit()
    
    record_audit_event(
        case_id=id,
        event_type="DOCUMENT_UPLOADED",
        actor="provider",
        details={"doc_id": doc_id, "filename": file.filename, "masked_tokens_count": len(mapping)}
    )
    
    return {
        "id": doc_id,
        "case_id": id,
        "filename": file.filename,
        "document_type": document_type,
        "page_count": 1,
        "deidentified_length": len(deidentified_text),
        "masked_entities_count": len(mapping)
    }

@router.get("/cases/{id}/documents")
def list_case_documents(id: str, db: Session = Depends(get_db)):
    docs = db.query(DocumentModel).filter(DocumentModel.case_id == id).all()
    return [
        {
            "id": d.id,
            "filename": d.filename,
            "document_type": d.document_type,
            "page_count": d.page_count,
            "created_at": d.created_at
        }
        for d in docs
    ]

# 3. Draft & Policy Search

@router.get("/cases/{id}/draft")
def get_case_draft(id: str, db: Session = Depends(get_db)):
    draft_record = db.query(DraftModel).filter(DraftModel.case_id == id).order_by(DraftModel.version.desc()).first()
    if not draft_record:
        raise HTTPException(status_code=404, detail={"code": "DRAFT_NOT_FOUND", "message": f"No draft exists for case {id}."})
    return draft_record.draft_json

@router.put("/cases/{id}/draft")
def update_case_draft(id: str, draft: DraftRequest, db: Session = Depends(get_db)):
    draft_record = db.query(DraftModel).filter(DraftModel.case_id == id).order_by(DraftModel.version.desc()).first()
    new_version = (draft_record.version + 1) if draft_record else 1
    
    new_draft = DraftModel(
        id=f"DRF_{uuid.uuid4().hex[:8]}",
        case_id=id,
        draft_json=draft.model_dump(),
        version=new_version,
        is_final=False
    )
    db.add(new_draft)
    db.commit()
    
    record_audit_event(
        case_id=id,
        event_type="DRAFT_UPDATED_BY_HUMAN",
        actor="clinician_reviewer",
        details={"version": new_version}
    )
    return draft

@router.get("/policies/search")
def search_policies(
    query: str,
    jurisdiction: str = "IN",
    k: int = 5
):
    results = retriever.search(query=query, filters={"jurisdiction": jurisdiction}, k=k)
    return [r["citation"].model_dump() for r in results]

@router.get("/policies/{chunk_id}")
def get_policy_chunk(chunk_id: str):
    matches = [c for c in retriever.chunks if c.get("chunk_id") == chunk_id]
    if not matches:
        raise HTTPException(status_code=404, detail={"code": "CHUNK_NOT_FOUND", "message": f"Policy chunk {chunk_id} not found."})
    return matches[0]

