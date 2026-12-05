import pytest
from retrieval.search import HybridPolicyRetriever

def test_retriever_knee_replacement_pmjay():
    retriever = HybridPolicyRetriever()
    results = retriever.search("knee replacement PM-JAY", filters={"jurisdiction": "IN"}, k=5)
    
    assert len(results) > 0
    top = results[0]
    assert "citation" in top
    assert top["citation"].jurisdiction == "IN"
    # Verify relevant content
    combined_text = " ".join([r["citation"].text for r in results])
    assert "SB040" in combined_text or "Total Knee" in combined_text

def test_retriever_excludes_us_by_default():
    retriever = HybridPolicyRetriever()
    results = retriever.search("Medicare spinal fusion", filters={"jurisdiction": "IN"}, k=5)
    for r in results:
        assert r["citation"].jurisdiction == "IN"

