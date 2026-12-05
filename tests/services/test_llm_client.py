import pytest
from services.llm_client import get_llm_client, MockLLM, AzureOpenAILLM, BedrockLLM
from app.settings import settings

def test_mock_llm_deterministic_schema_compliance():
    client = MockLLM()
    facts_str = client.generate("clinical extraction", schema_name="ClinicalFacts")
    assert "M17.1" in facts_str
    assert "SB040" in facts_str

    draft_str = client.generate("drafter request", schema_name="DraftRequest")
    assert "PMJAY_HBP_2022_01_CHK_005" in draft_str

def test_provider_fallback_when_credentials_missing(monkeypatch):
    monkeypatch.setattr(settings, "llm_provider", "azure")
    monkeypatch.setattr(settings, "azure_openai_api_key", None)
    
    client = get_llm_client()
    assert isinstance(client, AzureOpenAILLM)
    # Generates with graceful fallback to MockLLM
    result = client.generate("clinical extraction", schema_name="ClinicalFacts")
    assert "M17.1" in result

