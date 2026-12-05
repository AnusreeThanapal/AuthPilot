import pytest
from orchestration.workflow import workflow_graph
from schemas.models import AuthPilotState

def test_graph_runs_end_to_end_with_mock_llm():
    initial_state: AuthPilotState = {
        "case_id": "CASE_TEST_GRAPH_01",
        "run_id": "RUN_001",
        "documents": [
            {
                "id": "DOC_TEST_01",
                "raw_text": "PATIENT NAME: Rajesh Sharma\nDiagnosis: Severe Osteoarthritis right knee KL-4.\nProcedure: Total Knee Arthroplasty SB040.\nPrior treatment: 7 months physiotherapy."
            }
        ],
        "errors": [],
        "retries": 0,
        "trace": []
    }
    
    final_output = workflow_graph.invoke(initial_state)
    
    # Assertions on pipeline state
    assert final_output["clinical_facts"] is not None
    assert final_output["clinical_facts"]["procedure"]["code"] == "SB040"
    
    assert len(final_output["retrieved_clauses"]) > 0
    assert final_output["retrieved_clauses"][0]["jurisdiction"] == "IN"
    
    assert len(final_output["coverage_assessment"]) >= 2
    assert final_output["prediction"]["score"] >= 0.7
    
    assert final_output["draft"] is not None
    assert len(final_output["draft"]["clinical_justification"]) > 0
    
    assert final_output["verification_report"]["is_fully_grounded"] is True
    
    # Assert trace execution order
    nodes_executed = [t["node"] for t in final_output["trace"]]
    assert nodes_executed == [
        "intake", "clinical_extractor", "policy_reader",
        "coverage_assessor", "predictor_and_gaps", "drafter",
        "verifier", "human_review", "finalize"
    ]

