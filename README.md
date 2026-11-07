# AuthPilot

India-first agentic AI system for policy-grounded health-insurance pre-authorization, cashless authorization, coverage assessment, and claims intelligence.

## Setup Instructions

1. **Environment Setup**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **Pre-commit Hooks**:
   ```bash
   pre-commit install
   ```

3. **Running the Application**:
   ```bash
   uvicorn app.main:app --reload
   ```

## Directory Structure
- `app/`: Core FastAPI application and settings.
- `agents/`: LangGraph agents and prompts.
- `services/`: Business logic and external integrations.
- `retrieval/`: Document retrieval and RAG logic.
- `ml/`: Classifier and traditional ML models.
- `schemas/`: Pydantic/TypeScript data models.
- `policy/`: Policy representation and logic.
- `clinical/`: Clinical reasoning and utilities.
- `verification/`: Output verifier logic.
- `orchestration/`: LangGraph workflows.
- `data/`: Datasets and metadata (raw data is git-ignored).
- `evaluation/`: Metrics and evaluation scripts.
- `configs/`: Configuration files (YAML/JSON).
- `tests/`: Pytest suite.
- `frontend/`: React+TypeScript UI.
- `docs/`: Extensive project documentation. Check `docs/architecture.md` for architecture details.
- `scripts/`: Utility scripts for data collection.
- `notebooks/`: Jupyter notebooks for data exploration.

## Architecture
See [docs/architecture.md](docs/architecture.md) for the frozen reference architecture (Logical, Agent Graph, Storage, and API).
