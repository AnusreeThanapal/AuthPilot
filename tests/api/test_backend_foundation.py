import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.database import SessionLocal
from app.models import AuditLogModel, CaseModel

client = TestClient(app)

def test_openapi_schema_renders():
    response = client.get("/openapi.json")
    assert response.status_code == 200
    assert response.json()["info"]["title"] == "AuthPilot"

def test_create_case_and_upload_document_lifecycle():
    case_id = "CASE_TEST_API_001"
    # 1. Create Case
    payload = {
        "id": case_id,
        "patient_reference": "PAT-DELHI-99",
        "insurer_or_scheme": "Star Health",
        "scheme_type": "COMMERCIAL",
        "procedure_name": "Total Knee Replacement",
        "procedure_code": "SB040",
        "admission_type": "planned",
        "requested_amount": 165000.0,
        "status": "draft",
        "synthetic": True
    }
    res = client.post("/api/v1/cases", json=payload)
    assert res.status_code == 201
    assert res.json()["id"] == case_id

    # 2. Upload Document with PHI (Aadhaar number and phone)
    sample_text = """
    PATIENT NAME: Rajesh Sharma
    Aadhaar Number: 9876 5432 1098
    Phone: 9876543210
    Diagnosis: Severe right knee osteoarthritis KL-4.
    """
    files = {"file": ("summary.txt", sample_text.encode("utf-8"), "text/plain")}
    data = {"document_type": "clinical_summary"}
    upload_res = client.post(f"/api/v1/cases/{case_id}/documents", files=files, data=data)
    assert upload_res.status_code == 201
    assert upload_res.json()["masked_entities_count"] >= 2

    # 3. Verify Audit Log was recorded
    db = SessionLocal()
    audit_entries = db.query(AuditLogModel).filter(AuditLogModel.case_id == case_id).all()
    assert len(audit_entries) >= 2 # CASE_CREATED and DOCUMENT_UPLOADED
    event_types = [a.event_type for a in audit_entries]
    assert "CASE_CREATED" in event_types
    assert "DOCUMENT_UPLOADED" in event_types
    db.close()

def test_policy_search_api():
    res = client.get("/api/v1/policies/search?query=cataract&jurisdiction=IN&k=3")
    assert res.status_code == 200
    data = res.json()
    assert len(data) > 0
    assert data[0]["jurisdiction"] == "IN"
