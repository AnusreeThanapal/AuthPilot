# AuthPilot — India-First Cashless Prior-Authorization Copilot

[![IRDAI-SLA](https://img.shields.io/badge/IRDAI-1--Hour_Cashless_Mandate-0A6860.svg)]()
[![PM-JAY](https://img.shields.io/badge/NHA-AB_PM--JAY_HBP_2.2-1E40AF.svg)]()
[![ABDM-NHCX](https://img.shields.io/badge/ABDM%2FNHCX-FHIR_R4_Aligned-065F46.svg)]()
[![Tests](https://img.shields.io/badge/pytest-36_passed-15803D.svg)]()
[![Frontend](https://img.shields.io/badge/React_19-Vite_%2B_TypeScript-0F172A.svg)]()

**AuthPilot** is an India-first agentic AI copilot built for hospital pre-authorization desks, medical superintendents, and TPA/insurer reviewers to prepare, verify, approve, and export cashless health-insurance pre-authorization requests under **NHA Ayushman Bharat PM-JAY** and **IRDAI** guidelines.

> [!IMPORTANT]
> **Synthetic Data Notice:** All patient identifiers, clinical notes, and demo cases included in this repository are **100% synthetic**. No real patient health information (PHI) is stored or shipped.

> 📖 Looking for step-by-step instructions and what each screen does? Read the **[AuthPilot User Guide](docs/USER_GUIDE.md)**.

---

## Table of Contents
1. [Problem & Pilot Scope](#1-problem--pilot-scope)
2. [System Architecture & Agent Pipeline](#2-system-architecture--agent-pipeline)
3. [Key Guardrails & Safety Guarantees](#3-key-guardrails--safety-guarantees)
4. [Tech Stack](#4-tech-stack)
5. [Repository Structure](#5-repository-structure)
6. [Quickstart & Installation](#6-quickstart--installation)
7. [Environment Variables](#7-environment-variables)
8. [Running Backend, Frontend & Docker](#8-running-backend-frontend--docker)
9. [REST & SSE API Endpoints](#9-rest--sse-api-endpoints)
10. [Design System & Multi-Page Frontend](#10-design-system--multi-page-frontend)
11. [Testing, Linting & Quality Verification](#11-testing-linting--quality-verification)
12. [Documentation Index](#12-documentation-index)

---

## 1. Problem & Pilot Scope

Indian hospital pre-authorization desks face strict regulatory turnaround deadlines—including the **IRDAI 1-hour cashless pre-authorization decision requirement**—while navigating heterogeneous package checklists across PM-JAY and private insurers (Star Health, HDFC ERGO, Care Health, Niva Bupa). Missing diagnostic evidence or ungrounded clinical justifications lead to avoidable TPA queries and patient discharge delays.

AuthPilot focuses on **five high-volume Indian pilot procedures**:
1. **Total Knee Replacement** (`BM014` / `BM015` / `BM016`)
2. **Cataract Surgery (Phacoemulsification / MICS)** (`OP002` / `OP003` / `OP004`)
3. **Coronary Angioplasty (PTCA)** (`CA001` / `CA002` / `CA003`)
4. **Maintenance Hemodialysis** (`NE005` / `NE006` / `NE007`)
5. **Caesarean Section (LSCS)** (`OB003` / `OB004` / `OB005`)

---

## 2. System Architecture & Agent Pipeline

AuthPilot decouples clinical ingestion, regulatory retrieval, scoring, drafting, citation verification, and human medical review inside a deterministic **LangGraph** state machine (`orchestration/workflow.py`):

```mermaid
flowchart TD
    subgraph Ingestion_and_Privacy["1. Ingestion & Privacy Gateway"]
        A["Clinical Document / Discharge Note"] --> B["De-identification Service (services/deid.py)"]
        B -->|"Masks Aadhaar, Mobile, Names"| C["intake_node"]
    end

    subgraph LangGraph_Pipeline["2. LangGraph Multi-Agent Orchestration"]
        C --> D["clinical_extractor_node"]
        D -->|"Structured ClinicalFacts"| E["policy_reader_node"]
        E -->|"India Policy Chunks"| F["coverage_assessor_node"]
        F --> G["predictor_and_gaps_node"]
        G --> H["drafter_node"]
        H --> I["verifier_node"]
        I -->|"Zero-Hallucination Check"| J{"human_review_checkpoint"}
    end

    subgraph Review_and_Export["3. Human Approval & Export"]
        J -->|"Approve / Edit / Reject via /resume"| K["finalize_node"]
        K --> L["Audit Log + NHCX FHIR R4 ClaimBundle"]
    end

    E -.-> R[("Hybrid Policy Retriever (retrieval/search.py)")]
    G -.-> M[("LightGBM Likelihood Scorer (ml/predict.py)")]
```

---

## 3. Key Guardrails & Safety Guarantees

* **Zero-Fabrication Citation Enforcement:** Every clinical justification sentence produced by `drafter_node` must cite retrieved `PolicyClauseCitation` IDs (e.g., `PMJAY_HBP_2022_01_CHK_005`, `IRDAI_CIR_2024_012`). The `verifier_node` validates grounding before allowing human review.
* **Strict Human-in-the-Loop Gate:** No pre-authorization dossier is finalized or marked `approved` without explicit action (`approve`, `edit`, or `reject`) from a human reviewer via `POST /api/v1/runs/{id}/resume`.
* **Automated PHI Scrubbing:** Uploaded documents pass through `services/deid.py` to mask Aadhaar numbers, 10-digit Indian mobile numbers, and patient names prior to downstream LLM calls. On the frontend, **Mask PHI** mode blurs sensitive identifiers with click-to-toggle control.
* **Deterministic Testable LLM Abstraction:** All automated tests run against `MockLLM` (`LLM_PROVIDER=mock`). Live providers (Azure OpenAI / AWS Bedrock) sit behind a unified `LLMClient` interface controlled via environment variables.
* **ABDM / NHCX FHIR R4 Export:** `exporters/fhir_claim.py` transforms approved cases and drafts into NRCeS-aligned HL7 FHIR R4 `ClaimBundle` JSON payloads (`GET /api/v1/cases/{id}/export?format=fhir`). *(Disclaimer: NHCX-aligned structure conforming to public NRCeS Implementation Guides; not a certified production NHCX integration.)*

---

## 4. Tech Stack

| Layer | Technologies |
|---|---|
| **Backend API** | Python 3.10+, FastAPI, Uvicorn, Pydantic v2, SQLAlchemy, SQLite, Alembic |
| **Agent Orchestration** | LangGraph, LangChain, deterministic `MockLLM` + Azure/Bedrock adapter |
| **Retrieval & ML** | Hybrid BM25 policy chunk index (`retrieval/`), LightGBM classifier (`ml/train.py`, `ml/predict.py`, see [docs/model_card.md](docs/model_card.md)) |
| **Frontend Core** | React 19, TypeScript, Vite 8, React Router v7, Tailwind CSS v4 (`@tailwindcss/vite`) |
| **UI, Motion & Graphs** | `motion`, `@xyflow/react` (pipeline topology), `@tanstack/react-table` & `@tanstack/react-virtual`, `@use-gesture/react`, `cmdk`, `lucide-react`, `sonner` |
| **Typography & Fonts** | `@fontsource/plus-jakarta-sans` (headings), `@fontsource/inter` (body), `@fontsource/jetbrains-mono` (IDs & policy codes) |
| **Quality Tooling** | `pytest`, `oxlint`, `tsx` WCAG contrast validator, headless Chrome visual verification |

---

## 5. Repository Structure

```text
AuthPilot/
├── agents/                 # Agent prompts (clinical_extraction_v1.txt, drafter_v1.txt) & helpers
├── alembic/                # SQLAlchemy database migrations
├── app/                    # FastAPI app, SQLite models, core & run/SSE routes
│   ├── main.py             # FastAPI entrypoint (/health, CORS, routers)
│   ├── routes.py           # Cases CRUD, document upload/De-ID, draft PUT/GET, policy search
│   └── runs_routes.py      # LangGraph execution, SSE /events stream, /resume, /export
├── clinical/               # Clinical parsing helpers & domain utilities
├── configs/                # Configuration presets
├── data/                   # Policy manifest, demo clinical summaries, interim & processed datasets
├── docs/                   # Architecture, API contract, Model Card, UI audit, User Guide & screenshots
├── evaluation/             # Evaluation harnesses
├── exporters/              # NHCX-aligned FHIR R4 ClaimBundle exporter (fhir_claim.py)
├── frontend/               # React + TypeScript + Tailwind v4 multi-page web application
│   ├── scripts/            # WCAG contrast validator & design token linter
│   └── src/
│       ├── components/     # AppShell, CaseLayout, UI primitives, CommandPalette, DocumentViewer, Timeline
│       ├── context/        # Role-aware AuthContext (Desk, Reviewer, Admin)
│       ├── data/           # 40 unique seeded synthetic Indian cases
│       ├── design/         # tokens.css (Light, Dark, High-Contrast + Density) & motion.ts
│       ├── i18n/           # English, Hindi (हिन्दी), and Tamil (தமிழ்) labels
│       └── pages/          # Separate dedicated pages per operation + case sub-pages
├── ml/                     # LightGBM training & inference (predict.py, train.py)
├── notebooks/              # Exploratory data analysis notebooks
├── orchestration/          # LangGraph workflow graph & node implementations
├── policy/                 # Policy parsing rules
├── retrieval/              # Policy search & chunk indexing
├── schemas/                # Pydantic models & exported JSON schemas
├── scripts/                # Data collection, ingestion, evaluation & Windows dev launcher (dev.ps1)
├── services/               # De-identification (deid.py), audit logging (audit.py), PDF/TXT ingestion
├── tests/                  # Pytest unit, schema, retrieval, orchestration, and integration tests
├── verification/           # Grounding & hallucination checks
├── Dockerfile.api          # Backend container image
├── docker-compose.yml      # Multi-service orchestration (api:8000, web:5173)
├── Makefile                # setup, test, run-api, run-web shortcuts
├── pyproject.toml          # Project metadata & pytest configuration
└── README.md               # This file
```

---

## 6. Quickstart & Installation

### Prerequisites
- **Python** `>= 3.10`
- **Node.js** `>= 20` and `npm`

### 1. Backend Setup
```powershell
# Clone repository
git clone https://github.com/AnusreeThanapal/AuthPilot.git
cd AuthPilot

# Create and activate virtual environment (Windows PowerShell)
python -m venv venv
.\venv\Scripts\Activate.ps1

# Install Python dependencies
pip install -r requirements.txt
pip install -r requirements-dev.txt
```

*(macOS/Linux: `source venv/bin/activate`)*

### 2. Frontend Setup
```powershell
cd frontend
npm install
cd ..
```

---

## 7. Environment Variables

Copy `.env.example` to `.env` if customizing LLM providers or ports:

```env
ENVIRONMENT=development
LLM_PROVIDER=mock
DB_URL=sqlite:///./authpilot.sqlite3

# Optional Azure OpenAI (when LLM_PROVIDER=azure)
AZURE_OPENAI_API_KEY=
AZURE_OPENAI_ENDPOINT=
AZURE_OPENAI_DEPLOYMENT_NAME=

# Optional AWS Bedrock (when LLM_PROVIDER=bedrock)
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=us-east-1
AWS_BEDROCK_MODEL_ID=

# Frontend
VITE_API_URL=http://localhost:8000
```

---

## 8. Running Backend, Frontend & Docker

### Option A: Local Development Servers
Run in two terminals from the repository root:

```powershell
# Terminal 1 — FastAPI Backend (port 8000)
.\venv\Scripts\uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# Terminal 2 — Vite React Frontend (port 5173, proxies /api -> 127.0.0.1:8000)
npm --prefix frontend run dev -- --host 127.0.0.1 --port 5173
```

Or use the convenience PowerShell script or `Makefile`:
```powershell
.\scripts\dev.ps1
# or: make run-api / make run-web
```

Once running:
- **Web Application:** http://127.0.0.1:5173/
- **API Health Check:** http://127.0.0.1:8000/health
- **Interactive Swagger API Docs:** http://127.0.0.1:8000/docs

### Option B: Docker Compose
```bash
docker compose up --build
```
Exposes the FastAPI backend on port `8000` and Nginx-served frontend on port `5173`.

---

## 9. REST & SSE API Endpoints

Full request/response contracts are specified in [docs/api_contract.md](docs/api_contract.md).

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/health` | Service health check |
| `POST` | `/api/v1/cases` | Create a new prior-authorization case |
| `GET` | `/api/v1/cases` | List cases (`?status=`, `?search=`) |
| `GET` | `/api/v1/cases/{id}` | Get single case metadata |
| `POST` | `/api/v1/cases/{id}/documents` | Upload clinical file (`multipart/form-data`) with auto PHI de-identification |
| `GET` | `/api/v1/cases/{id}/documents` | List uploaded case documents |
| `POST` | `/api/v1/cases/{id}/runs` | Trigger LangGraph pipeline (`Idempotency-Key` supported) |
| `GET` | `/api/v1/runs/{id}` | Fetch run status and full `state_snapshot` |
| `GET` | `/api/v1/runs/{id}/events` | Server-Sent Events (SSE) stream (`node_started`, `awaiting_review`, etc.) |
| `POST` | `/api/v1/runs/{id}/resume` | Human review checkpoint (`approve`, `edit`, `reject`) |
| `GET` / `PUT` | `/api/v1/cases/{id}/draft` | Read or update human-edited pre-auth draft |
| `GET` | `/api/v1/cases/{id}/export` | Export `json` or NHCX-aligned `fhir` ClaimBundle (`?format=fhir\|json`) |
| `GET` | `/api/v1/policies/search` | Hybrid search over India/US policy chunks (`?query=&jurisdiction=IN&k=5`) |
| `GET` | `/api/v1/policies/{chunk_id}` | Fetch exact policy chunk details |

---

## 10. Design System & Multi-Page Frontend

The frontend (`frontend/`) is organized into **separate dedicated pages for every workflow operation** inside a responsive `AppShell` (`264px` / `80px` collapsible Midnight Slate sidebar + `72px` header):

* **Themes:** Light (Warm Stone `#F1F3EE` + White `#FFFFFF` + Deep Clinical Teal `#0A6860`), Dark (`#080C12` + `#2DD4BF`), and High-Contrast (`#FFFFFF` / `#000000` AAA).
* **Density Modes:** Comfortable & Compact toggles persisted via CSS tokens (`tokens.css`).
* **Route Code Splitting:** Heavy pages (`LiveRunPage` with `@xyflow/react`, `AuditPage`, `PoliciesPage`, etc.) load lazily via `React.lazy`, keeping the main entry bundle compact (`119.75 kB` gzipped).
* **Accessibility & Keyboard Model:** Global `Cmd/Ctrl+K` (or `/`) command palette, `G` then `C`/`D`/`P` navigation, `J`/`K` + `Enter` queue navigation, reduced-motion overrides (`prefers-reduced-motion`), and Indic navigation labels (English, Hindi, Tamil).

See **[docs/USER_GUIDE.md](docs/USER_GUIDE.md)** for a complete breakdown of every route, page role, and user workflow.

---

## 11. Testing, Linting & Quality Verification

```powershell
# 1. Backend tests (36 tests covering schemas, chunking, retrieval, LangGraph, FHIR export, API lifecycle)
.\venv\Scripts\pytest -q

# 2. Frontend linter (oxlint)
npm --prefix frontend run lint

# 3. Frontend TypeScript check & production build
npm --prefix frontend run build

# 4. WCAG AA/AAA palette contrast check (20/20 color pairs verified)
node ./frontend/node_modules/tsx/dist/cli.mjs ./frontend/scripts/validateContrast.ts
```

---

## 12. Documentation Index

- **[User Guide (Page-by-Page & Role Reference)](docs/USER_GUIDE.md)**
- [API Contract](docs/api_contract.md)
- [India-First Architecture](docs/india_first_architecture.md)
- [ML Model Card](docs/model_card.md)
- [Gesture & Keyboard Model](docs/gestures.md)
- [UI Audit & Redesign Progress](docs/ui_progress.md)
- [Data Provenance & Synthetic Policy](docs/synthetic_data_policy.md)
