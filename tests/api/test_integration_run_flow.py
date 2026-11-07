import pytest
import uuid
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_full_prior_auth_lifecycle_integration():
    case_id = f"CASE_INT_DEMO_{uuid.uuid4().hex[:6]}"
    
    # 1. Create Case
    case_data = {
        "id": case_id,
        "patient_reference": "PAT-IND-AIIMS-44",
        "insurer_or_scheme": "Star Health",
        "scheme_type": "COMMERCIAL",
        "procedure_name": "Total Knee Replacement",
        "procedure_code": "SB040",
        "admission_type": "planned",
        "requested_amount": 165000.0,
        "status": "draft",
        "synthetic": True
    }
    create_res = client.post("/api/v1/cases", json=case_data)
    assert create_res.status_code == 201, f"Failed create: {create_res.text}"
    
    # 2. Upload clinical discharge summary
    with open("data/demo_documents/case1_knee_replacement_clinical_summary.txt", "r", encoding="utf-8") as f:
        clinical_text = f.read()
        
    files = {"file": ("case1.txt", clinical_text.encode("utf-8"), "text/plain")}
    data = {"document_type": "clinical_summary"}
    upload_res = client.post(f"/api/v1/cases/{case_id}/documents", files=files, data=data)
    assert upload_res.status_code == 201
    assert upload_res.json()["masked_entities_count"] >= 1
    
    # 3. Start Multi-Agent Run
    run_res = client.post(f"/api/v1/cases/{case_id}/runs")
    assert run_res.status_code == 202
    run_id = run_res.json()["run_id"]
    assert run_res.json()["status"] == "awaiting_review"
    
    # 4. Check Run status snapshot
    status_res = client.get(f"/api/v1/runs/{run_id}")
    assert status_res.status_code == 200
    state_snapshot = status_res.json()["state_snapshot"]
    assert state_snapshot["clinical_facts"]["procedure"]["code"] == "SB040"
    assert state_snapshot["verification_report"]["is_fully_grounded"] is True
    
    # 5. Fetch SSE Stream
    sse_res = client.get(f"/api/v1/runs/{run_id}/events")
    assert sse_res.status_code == 200
    assert "awaiting_review" in sse_res.text
    
    # 6. Resume Run with Human Approval
    decision_payload = {
        "action": "approve",
        "reviewer_id": "DR_SEN_CHIEF_MO",
        "comments": "Approved after reviewing radiographic KL-4 confirmation and 7-month PT history."
    }
    resume_res = client.post(f"/api/v1/runs/{run_id}/resume", json=decision_payload)
    assert resume_res.status_code == 200
    assert resume_res.json()["action"] == "approve"
    
    # 7. Fetch Final Export Package
    export_res = client.get(f"/api/v1/cases/{case_id}/export?format=json")
    assert export_res.status_code == 200
    export_data = export_res.json()
    assert export_data["status"] == "approved"
    assert export_data["draft"] is not None
    
    # Assert every sentence in clinical justification has citation_ids
    for s in export_data["draft"]["clinical_justification"]:
        assert len(s["citation_ids"]) > 0, "All sentences must be policy grounded"
        
    # Assert audit trail includes human review
    audit_events = [a["event"] for a in export_data["audit_trail"]]
    assert "CASE_CREATED" in audit_events
    assert "DOCUMENT_UPLOADED" in audit_events
    assert "RUN_COMPLETED_AWAITING_REVIEW" in audit_events
    assert "HUMAN_REVIEW_APPROVE" in audit_events
