# AuthPilot Architecture Reference

## Logical Architecture
AuthPilot employs a layered logical architecture centered around an India-first health-insurance context:
- **API Layer**: FastAPI handles incoming requests.
- **Orchestration Layer**: LangGraph coordinates workflows between specialized agents.
- **Agent Layer**: Agents (Policy Reader, Clinical Extractor, Drafter) execute focused reasoning steps.
- **Verification Layer**: An automated verifier ensures no hallucinations and full policy grounding.
- **ML Layer**: Contains predictive models (e.g., LightGBM) isolated by jurisdiction.
- **Data Access Layer**: Handles retrieval from document stores and vector databases.

## Agent Graph
The LangGraph pipeline proceeds sequentially and conditionally:
1. **Clinical Extractor**: Parses the input documents into a structured patient state.
2. **Policy Reader**: Determines relevant policy constraints based on jurisdiction and scheme.
3. **Reasoning Engine**: Synthesizes the clinical facts against the policy.
4. **Drafter**: Formats the final authorization/claim output.
5. **Verifier**: Audits the Drafter output; if failed, loops back to Reasoning.

## Storage Architecture
- **Raw Data**: Stored in `data/raw/` (ignored by git).
- **Processed Text**: Extracted policies stored in JSON for ML processing.
- **Chunk Staging**: Chunk metadata and raw split text stored in Postgres (mapped to `chunk_staging` table via SQLAlchemy).
- **Vector Store**: Local FAISS/Chroma for policy retrieval (ignored by git).
- **Relational Metadata**: Managed via configuration files and SQLite/Postgres (future).

## Ingestion Architecture
- **PDF Extraction**: Primary extraction uses PyMuPDF (fitz) to preserve structure and page numbers.
- **OCR Fallback**: If a page yields fewer than 50 characters, it triggers OCR via Tesseract/pdf2image to handle scanned documents.
- **Chunking Strategy**: Uses LangChain's `RecursiveCharacterTextSplitter` with `chunk_size=1000` and `chunk_overlap=200`. This size ensures enough context for the Policy Reader agent while remaining within typical embedding model token limits. The overlap prevents critical contextual splits across section boundaries.
- **Idempotency**: Chunks are persisted using a composite key (`file_hash` + `chunk_index`) to prevent duplication upon re-ingestion.

## API Architecture
- `/health`: System status.
- `/v1/authorize`: Submit an authorization case.
- `/v1/claim`: Submit a claim adjudication case.

*Note: This document represents the frozen architecture baseline for M0. Any future deviation must update this file with a rationale.*
