# AuthPilot Reconnaissance Report

## Current State Summary
The repository is in an early stage (M0), containing primarily data collection artifacts, documentation, and data preprocessing scripts. It lacks the core application code, agentic architecture, and ML pipelines outlined in the target architecture. A `requirements.txt` exists for dependency management. The git repository is initialized on the `master` branch with all files currently untracked (no commits yet). A scan revealed no `TODO` or `FIXME` markers.

## Structure Gap vs. Target

| Directory | Status | Notes |
| --- | --- | --- |
| `app/` | Missing | Target: Core application and API layer |
| `agents/` | Missing | Target: Agent implementations |
| `services/` | Missing | Target: Business logic and integrations |
| `retrieval/` | Missing | Target: Document retrieval/RAG |
| `ml/` | Missing | Target: Classifier logic (LightGBM) |
| `schemas/` | Missing | Target: Data contracts (Pydantic, etc.) |
| `policy/` | Missing | Target: Policy definitions and rules |
| `clinical/` | Missing | Target: Clinical logic |
| `verification/` | Missing | Target: Output verification |
| `orchestration/` | Missing | Target: LangGraph flows |
| `data/` | **Exists** | Contains 38 data files |
| `evaluation/` | Missing | Target: Metrics and scoring scripts |
| `tests/` | **Exists** | Contains `test_data_validation.py` |
| `configs/` | Missing | Target: YAML/ENV config management |
| `docs/` | **Exists** | Contains extensive project documentation |
| `scripts/` | **Exists** | Contains utility and preprocessing scripts |
| `notebooks/` | **Exists** | Contains data exploration notebooks |
| `frontend/` | Missing | Target: UI/React layer |

## Existing Data Inventory
*(Counts only)*
- `data/interim/extracted_policy_text/`: 12 JSON files
- `data/metadata/`: 1 XLSX, 1 MD, 3 CSVs
- `data/processed/authorization_cases/`: 1 JSON
- `data/processed/classifier_features/`: 1 CSV
- `data/processed/clinical_cases/`: 2 JSONs
- `data/processed/evaluation_cases/`: 1 JSON
- `data/processed/policy_chunks/`: 1 CSV, 1 JSON
- `data/raw/cms/`: 4 CSVs
- `data/raw/payer_policies/`: 12 TXT files
**Total**: 39 items under `data/`

## Existing Python/JS Files
- `scripts/collect/download_cms_data.py`: Automates downloading of CMS datasets.
- `scripts/collect/download_policies.py`: Automates downloading of payer policy text files.
- `scripts/collect/export_source_registry.py`: Exports and formats source registry information.
- `scripts/collect/generate_excel_catalog.py`: Generates the metadata excel catalog.
- `scripts/preprocessing/extract_and_chunk_policies.py`: Extracts and chunks raw policy documents into structured JSON.
- `scripts/synthetic/generate_pilot_cases.py`: Generates synthetic clinical/authorization pilot cases.
- `scripts/validation/validate_data.py`: Validates generated or processed data.
- `tests/data/test_data_validation.py`: Pytest definitions for `validate_data.py`.

## Configuration & Virtual Environment
- **Package Manager Config**: A `requirements.txt` file exists. No `pyproject.toml` or `package.json` were found.

## Git Status
- **Branch**: `master`
- **State**: No commits yet; all files (including data, docs, and scripts) are untracked.

## Risks Observed
- **Version Control Risk**: There are no commits; untracked work could be lost.
- **Architectural Void**: The entire architectural scaffolding (app, agents, services, etc.) is completely missing and needs to be instantiated.
- **Modern Packaging Missing**: The lack of a `pyproject.toml` implies a legacy packaging approach, which might complicate agentic architecture setups and linting/typing configurations later.

## Recommended Next Prompt
Prompt 01
