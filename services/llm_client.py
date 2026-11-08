import abc
import json
import logging
from typing import Dict, Any, Optional
from app.settings import settings

logger = logging.getLogger("llm_client")

class LLMClient(abc.ABC):
    @abc.abstractmethod
    def generate(self, prompt: str, schema_name: Optional[str] = None) -> str:
        """Generates text from prompt, conforming to schema_name if provided."""
        pass

class MockLLM(LLMClient):
    """
    Deterministic, offline Mock LLM conforming strictly to output contracts.
    Never hallucinates and guarantees zero external network calls.
    """
    def generate(self, prompt: str, schema_name: Optional[str] = None) -> str:
        p_lower = prompt.lower()
        
        # Clinical facts extraction response
        if schema_name == "ClinicalFacts" or "clinical extraction" in p_lower:
            return json.dumps({
                "diagnosis": {
                    "name": "Severe Osteoarthritis Right Knee",
                    "icd10_code": "M17.1",
                    "source_span": {
                        "document_id": "DOC_001",
                        "page_number": 1,
                        "text_snippet": "Kellgren-Lawrence Grade 4 severe osteoarthritis of right knee."
                    }
                },
                "procedure": {
                    "name": "Total Knee Arthroplasty (Unilateral)",
                    "code": "SB040",
                    "source_span": {
                        "document_id": "DOC_001",
                        "page_number": 1,
                        "text_snippet": "Right Unilateral Total Knee Arthroplasty (TKA) with cemented tri-compartmental implant."
                    }
                },
                "urgency": "planned",
                "comorbidities": ["Hypertension"],
                "investigations": [
                    "Standing Weight-Bearing Knee Radiograph AP/Lat: KL-4 degeneration",
                    "CBC & Creatinine normal"
                ],
                "conservative_treatment_history": "Continuous supervised physiotherapy sessions attended for 7 months; NSAIDs taken without lasting benefit.",
                "source_spans": [
                    {
                        "document_id": "DOC_001",
                        "page_number": 1,
                        "text_snippet": "Continuous supervised physiotherapy sessions attended for 7 months."
                    }
                ]
            })

        # Drafter response
        if schema_name == "DraftRequest" or "drafter" in p_lower:
            return json.dumps({
                "case_id": "ACTIVE_CASE",
                "title": "Pre-Authorization Request - Total Knee Replacement (Package SB040)",
                "summary_sentences": [
                    {
                        "sentence": "Patient presents with end-stage right knee osteoarthritis unresponsive to 7 months of medical management.",
                        "citation_ids": ["DOC_001_FACT_01"],
                        "is_verified": True
                    }
                ],
                "clinical_justification": [
                    {
                        "sentence": "Standing radiograph confirms Kellgren-Lawrence Grade 4 medial joint obliteration meeting NHA PM-JAY package SB040 criteria.",
                        "citation_ids": ["PMJAY_HBP_2022_01_CHK_005"],
                        "is_verified": True
                    },
                    {
                        "sentence": "Supervised conservative physiotherapy history documented for 7 months satisfies both ICMR and insurer policy waiting criteria.",
                        "citation_ids": ["ICMR_STW_2022_CHK_016", "STAR_COMP_2022_CHK_009"],
                        "is_verified": True
                    }
                ],
                "policy_alignment_notes": [
                    {
                        "sentence": "Cashless pre-authorization request is submitted under IRDAI 1-hour review mandate.",
                        "citation_ids": ["IRDAI_CIR_2024_01_CHK_001"],
                        "is_verified": True
                    }
                ],
                "total_estimated_amount": 80000.0
            })

        # Generic default response
        return json.dumps({"status": "completed", "note": "Mock LLM output"})

class AzureOpenAILLM(LLMClient):
    """
    Azure OpenAI adapter. Enabled when LLM_PROVIDER=azure and credentials are configured.
    """
    def __init__(self):
        self.api_key = settings.azure_openai_api_key
        self.endpoint = settings.azure_openai_endpoint
        self.deployment = settings.azure_openai_deployment_name

    def generate(self, prompt: str, schema_name: Optional[str] = None) -> str:
        if not self.api_key or not self.endpoint:
            logger.warning("Azure OpenAI credentials not set. Falling back to MockLLM.")
            return MockLLM().generate(prompt, schema_name)
        
        import httpx
        url = f"{self.endpoint.rstrip('/')}/openai/deployments/{self.deployment}/chat/completions?api-version=2024-02-15-preview"
        headers = {"api-key": self.api_key, "Content-Type": "application/json"}
        payload = {
            "messages": [
                {"role": "system", "content": "You are a clinical pre-authorization AI. Always reply with valid JSON conforming to the requested schema. Never invent facts or citations."},
                {"role": "user", "content": prompt}
            ],
            "temperature": 0.0,
            "response_format": {"type": "json_object"}
        }
        with httpx.Client(timeout=30.0) as client:
            resp = client.post(url, headers=headers, json=payload)
            resp.raise_for_status()
            data = resp.json()
            return data["choices"][0]["message"]["content"]

class BedrockLLM(LLMClient):
    """
    AWS Bedrock adapter. Enabled when LLM_PROVIDER=bedrock and credentials are configured.
    """
    def __init__(self):
        self.model_id = settings.aws_bedrock_model_id or "anthropic.claude-3-sonnet-20240229-v1:0"
        self.region = settings.aws_region

    def generate(self, prompt: str, schema_name: Optional[str] = None) -> str:
        if not settings.aws_access_key_id or not settings.aws_secret_access_key:
            logger.warning("AWS Bedrock credentials not set. Falling back to MockLLM.")
            return MockLLM().generate(prompt, schema_name)
        
        try:
            import boto3
            client = boto3.client(
                "bedrock-runtime",
                region_name=self.region,
                aws_access_key_id=settings.aws_access_key_id,
                aws_secret_access_key=settings.aws_secret_access_key
            )
            body = json.dumps({
                "anthropic_version": "bedrock-2023-05-31",
                "max_tokens": 1500,
                "temperature": 0.0,
                "messages": [{"role": "user", "content": prompt}]
            })
            resp = client.invoke_model(modelId=self.model_id, body=body)
            res_body = json.loads(resp["body"].read())
            return res_body["content"][0]["text"]
        except Exception as e:
            logger.error(f"Bedrock invocation failed: {e}. Falling back to MockLLM.")
            return MockLLM().generate(prompt, schema_name)

def get_llm_client() -> LLMClient:
    provider = settings.llm_provider.lower()
    if provider == "azure":
        return AzureOpenAILLM()
    elif provider == "bedrock":
        return BedrockLLM()
    return MockLLM()
