import abc
import json
from typing import Dict, Any, Optional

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

def get_llm_client() -> LLMClient:
    return MockLLM()
