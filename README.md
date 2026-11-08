# AuthPilot — India-First Cashless Prior-Authorization Copilot

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Tests](https://img.shields.io/badge/pytest-passing-brightgreen.svg)]()
[![IRDAI-Ready](https://img.shields.io/badge/IRDAI-1--Hour_Mandate-teal.svg)]()

AuthPilot is an India-first agentic AI system for hospital pre-authorization desks to prepare, verify, and submit cashless pre-authorization dossiers for Indian health insurers, Third-Party Administrators (TPAs), and the **Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)**.

---

## 1. System Architecture

```mermaid
flowchart TD
    subgraph Ingestion & DeID
        A[Clinical Document / EHR] --> B[De-identification Service]
        B -->|Mask Aadhaar, Phone, PII| C[Intake Node]
    end

    subgraph Agentic Orchestration [LangGraph]
        C --> D[Clinical Extractor]
        D -->|ClinicalFacts| E[Policy Reader]
        E -->|Retrieved Clauses| F[Coverage Assessor]
        F --> G[Predictor & Gap Finder]
        G --> H[Drafter]
        H --> I[Verifier]
        I -->|Zero Hallucinations Check| J{Human Review}
    end

    subgraph Finalization & Export
        J -->|Approve / Edit| K[Final Package]
        K --> L[Audit Trail & FHIR Claim]
    end

    E -.-> R[(BM25 Hybrid Policy Store)]
```

---

## 2. 5-Command Quickstart

```bash
# 1. Clone repository and navigate
git clone https://github.com/your-org/AuthPilot.git && cd AuthPilot

# 2. Setup virtual environment & dependencies
python -m venv venv && .\venv\Scripts\activate
pip install -r requirements.txt

# 3. Run all tests (all green)
pytest -x -q

# 4. Start the FastAPI backend
uvicorn app.main:app --reload --port 8000

# 5. Start the React frontend
cd frontend && npm install && npm run dev
```

---

## 3. Key Design Principles & Guardrails

* **Zero Fabrication Guarantee:** The drafter agent operates under strict schema enforcement where every statement in the clinical justification must reference valid citation IDs (`PolicyClauseCitation` or verified clinical spans). The Verifier node rejects ungrounded claims.
* **Human-in-the-Loop:** LangGraph enforces a human review interrupt before any pre-authorization dossier is approved or exported.
* **Privacy & Non-PHI:** Automated de-identification masks Aadhaar numbers, 10-digit mobile numbers, and patient names before sending text to the LLM.
* **API Documentation:** The REST specification is defined in [docs/api_contract.md](docs/api_contract.md).
* **Model Card:** Performance metrics and anti-leakage feature specifications are detailed in [docs/model_card.md](docs/model_card.md).
