import json
import pytest
from schemas.models import Case

def test_all_india_cases_validate_against_schema():
    with open("data/processed/cases_india.jsonl", "r", encoding="utf-8") as f:
        lines = f.readlines()
        
    assert len(lines) >= 150, "Expected at least 150 India cases"
    
    for idx, line in enumerate(lines):
        data = json.loads(line)
        assert data.get("synthetic") is True, f"Record {idx} missing synthetic=True"
        # Validate against Pydantic Case model
        case_obj = Case(**data)
        assert case_obj.id.startswith("CASE_IND_")
        assert case_obj.procedure_code in ["SB040", "SE020A", "SC012", "SN001", "SG022"]

