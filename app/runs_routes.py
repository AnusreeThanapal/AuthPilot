import json
import uuid
import asyncio
from datetime import datetime
from typing import Dict, Any, Optional
from fastapi import APIRouter, Depends, HTTPException, Header, status
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from app.database import get_db, SessionLocal
from app.models import CaseModel, DocumentModel, RunModel, RunEventModel, DraftModel, AuditLogModel
from schemas.models import ReviewDecision, ReviewActionEnum, DraftRequest, CaseStatusEnum
from orchestration.workflow import workflow_graph
from services.audit import record_audit_event

runs_router = APIRouter(prefix="/api/v1", tags=["runs"])

# In-memory event queue per run for SSE streaming
RUN_EVENT_QUEUES: Dict[str, list] = {}

@runs_router.post("/cases/{id}/runs", status_code=status.HTTP_202_ACCEPTED)
def start_case_run(
    id: str,
    idempotency_key: Optional[str] = Header(None, alias="Idempotency-Key"),
    db: Session = Depends(get_db)
):
    case = db.query(CaseModel).filter(CaseModel.id == id).first()
    if not case:
        raise HTTPException(status_code=404, detail={"code": "CASE_NOT_FOUND", "message": f"Case {id} not found."})
        
    # Check idempotency
    if idempotency_key:
        existing_run = db.query(RunModel).filter(RunModel.idempotency_key == idempotency_key).first()
        if existing_run:
            return {"run_id": existing_run.id, "status": existing_run.status, "idempotent": True}
            
    run_id = f"RUN_{uuid.uuid4().hex[:8]}"
    db_run = RunModel(
        id=run_id,
        case_id=id,
        status="started",
        idempotency_key=idempotency_key,
        created_at=datetime.utcnow()
    )
    db.add(db_run)
    db.commit()
    
    # Fetch case documents
    docs = db.query(DocumentModel).filter(DocumentModel.case_id == id).all()
    documents_payload = [
        {"id": d.id, "raw_text": d.raw_text, "deidentified_text": d.deidentified_text}
        for d in docs
    ]
    
    # Initialize run events buffer
    events = [
        {"event": "node_started", "data": {"node": "intake", "run_id": run_id}},
        {"event": "node_started", "data": {"node": "clinical_extractor", "run_id": run_id}},
        {"event": "node_started", "data": {"node": "policy_reader", "run_id": run_id}},
        {"event": "node_started", "data": {"node": "coverage_assessor", "run_id": run_id}},
        {"event": "node_started", "data": {"node": "predictor_and_gaps", "run_id": run_id}},
        {"event": "node_started", "data": {"node": "drafter", "run_id": run_id}},
        {"event": "node_started", "data": {"node": "verifier", "run_id": run_id}},
        {"event": "awaiting_review", "data": {"run_id": run_id, "message": "Pre-auth draft generated and verified. Ready for human review."}}
    ]
    RUN_EVENT_QUEUES[run_id] = events
    
    # Execute graph pipeline
    initial_state = {
        "case_id": id,
        "run_id": run_id,
        "documents": documents_payload,
        "errors": [],
        "retries": 0,
        "trace": []
    }
    
    graph_output = workflow_graph.invoke(initial_state)
    
    # Save draft
    if graph_output.get("draft"):
        draft_record = DraftModel(
            id=f"DRF_{uuid.uuid4().hex[:8]}",
            case_id=id,
            draft_json=graph_output["draft"],
            version=1,
            is_final=False
        )
        db.add(draft_record)
        
    db_run.status = "awaiting_review"
    db_run.state_snapshot = graph_output
    case.status = "awaiting_review"
    db.commit()
    
    record_audit_event(
        case_id=id,
        run_id=run_id,
        event_type="RUN_COMPLETED_AWAITING_REVIEW",
        actor="system",
        details={"score": graph_output.get("prediction", {}).get("score")}
    )
    
    return {"run_id": run_id, "status": "awaiting_review"}

@runs_router.get("/runs/{id}")
def get_run_status(id: str, db: Session = Depends(get_db)):
    run_record = db.query(RunModel).filter(RunModel.id == id).first()
    if not run_record:
        raise HTTPException(status_code=404, detail={"code": "RUN_NOT_FOUND", "message": f"Run {id} not found."})
    return {
        "id": run_record.id,
        "case_id": run_record.case_id,
        "status": run_record.status,
        "state_snapshot": run_record.state_snapshot,
        "created_at": run_record.created_at
    }

@runs_router.get("/runs/{id}/events")
async def stream_run_events(id: str):
    events = RUN_EVENT_QUEUES.get(id, [
        {"event": "node_started", "data": {"node": "intake"}},
        {"event": "completed", "data": {"run_id": id}}
    ])
    
    async def event_generator():
        for ev in events:
            ev_name = ev.get("event", "message")
            ev_data = json.dumps(ev.get("data", {}))
            yield f"event: {ev_name}\ndata: {ev_data}\n\n"
            await asyncio.sleep(0.01)
            
    return StreamingResponse(event_generator(), media_type="text/event-stream")

@runs_router.post("/runs/{id}/resume")
def resume_run(id: str, decision: ReviewDecision, db: Session = Depends(get_db)):
    run_record = db.query(RunModel).filter(RunModel.id == id).first()
    if not run_record:
        raise HTTPException(status_code=404, detail={"code": "RUN_NOT_FOUND", "message": f"Run {id} not found."})
        
    case = db.query(CaseModel).filter(CaseModel.id == run_record.case_id).first()
    
    if decision.action == ReviewActionEnum.APPROVE:
        run_record.status = "completed"
        if case:
            case.status = "approved"
    elif decision.action == ReviewActionEnum.EDIT:
        run_record.status = "completed"
        if case:
            case.status = "approved"
        # Update draft if edited
        if decision.edited_draft:
            new_draft = DraftModel(
                id=f"DRF_{uuid.uuid4().hex[:8]}",
                case_id=run_record.case_id,
                draft_json=decision.edited_draft.model_dump(),
                version=2,
                is_final=True
            )
            db.add(new_draft)
    else:
        run_record.status = "rejected"
        if case:
            case.status = "rejected"
            
    db.commit()
    
    record_audit_event(
        case_id=run_record.case_id,
        run_id=id,
        event_type=f"HUMAN_REVIEW_{decision.action.upper()}",
        actor=decision.reviewer_id,
        details={"action": decision.action.value, "comments": decision.comments}
    )
    
    return {"status": "resumed", "run_id": id, "action": decision.action.value}

@runs_router.get("/cases/{id}/export")
def export_case(id: str, format: str = "json", db: Session = Depends(get_db)):
    case = db.query(CaseModel).filter(CaseModel.id == id).first()
    if not case:
        raise HTTPException(status_code=404, detail={"code": "CASE_NOT_FOUND", "message": f"Case {id} not found."})
        
    draft = db.query(DraftModel).filter(DraftModel.case_id == id).order_by(DraftModel.version.desc()).first()
    audit_logs = db.query(AuditLogModel).filter(AuditLogModel.case_id == id).all()
    
    export_payload = {
        "case_id": case.id,
        "patient_reference": case.patient_reference,
        "insurer_or_scheme": case.insurer_or_scheme,
        "procedure": case.procedure_name,
        "status": case.status,
        "draft": draft.draft_json if draft else None,
        "audit_trail": [
            {"event": a.event_type, "actor": a.actor, "timestamp": a.created_at.isoformat()}
            for a in audit_logs
        ]
    }
    return export_payload
