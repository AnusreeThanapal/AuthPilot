# AuthPilot REST API Contract (Single Source of Truth)

**Version:** 1.0.0  
**Base Path:** `/api/v1`

---

## 1. Overview & Standard Error Response
All endpoints adhere strictly to JSON schemas in `schemas/json/`. Errors return standard HTTP status codes with an envelope:

```json
{
  "detail": {
    "code": "VALIDATION_ERROR",
    "message": "Field 'procedure_name' is mandatory.",
    "request_id": "req-12345"
  }
}
```

---

## 2. Endpoints

### 2.1 Cases API

#### `POST /api/v1/cases`
Creates a new prior-authorization case.
- **Request Body:** `Case` (status defaults to `draft`)
- **Response:** `201 Created` with full `Case` object.

#### `GET /api/v1/cases`
Lists cases with optional query filters:
- **Query Params:** `status`, `scheme_type`, `search` (patient reference / procedure).
- **Response:** `200 OK` `List[Case]`

#### `GET /api/v1/cases/{id}`
Returns details for a single case including document list, latest draft, and assessment.
- **Response:** `200 OK` `CaseDetailResponse` (Case + documents metadata + latest run status)

---

### 2.2 Documents API

#### `POST /api/v1/cases/{id}/documents`
Uploads a clinical or insurance document (PDF, TXT, PNG/JPG).
- **Multipart Form:** `file: UploadFile`, `document_type: str` (e.g. `discharge_summary`, `investigation_report`, `policy_card`)
- **Processing:** Server automatically runs OCR fallback, masks PHI (Aadhaar, phone, names), stores text and spans.
- **Response:** `201 Created` with `DocumentMetadata` (`id`, `filename`, `page_count`, `deidentified_text_length`)

#### `GET /api/v1/cases/{id}/documents`
Lists documents uploaded for this case.

---

### 2.3 Drafts & Policies API

#### `GET /api/v1/cases/{id}/draft`
Fetches the current draft request with citations.
- **Response:** `200 OK` `DraftRequest`

#### `PUT /api/v1/cases/{id}/draft`
Updates an existing draft (manual human edits).
- **Request Body:** `DraftRequest`
- **Response:** `200 OK` `DraftRequest`

#### `GET /api/v1/policies/search`
Retrieves policy clauses matching a clinical query.
- **Query Params:** `query` (str), `jurisdiction` (`IN` | `US`, default `IN`), `issuer` (optional), `k` (int, default 5)
- **Response:** `200 OK` `List[PolicyClauseCitation]`

#### `GET /api/v1/policies/{chunk_id}`
Returns the full text and citation of a specific chunk.

---

### 2.4 Runs & Orchestration API

#### `POST /api/v1/cases/{id}/runs`
Triggers the multi-agent pre-authorization pipeline in LangGraph.
- **Headers:** `Idempotency-Key` (UUID)
- **Response:** `202 Accepted` `{ "run_id": "run_abc123", "status": "started" }`

#### `GET /api/v1/runs/{id}`
Returns current snapshot of the graph execution state.
- **Response:** `200 OK` `AuthPilotState`

#### `GET /api/v1/runs/{id}/events`
Server-Sent Events (SSE) stream for real-time stepper and streaming draft.
- **Headers:** `Accept: text/event-stream`, `Last-Event-ID`
- **Events Emitted:**
  - `node_started`: `{ "node": "clinical_extractor", "timestamp": "..." }`
  - `node_finished`: `{ "node": "clinical_extractor", "facts": {...} }`
  - `gap_found`: `GapItem`
  - `citation`: `PolicyClauseCitation`
  - `awaiting_review`: `{ "draft": DraftRequest, "verification": VerificationReport }`
  - `completed`: `{ "final_draft": DraftRequest }`
  - `failed`: `{ "error": "..." }`

#### `POST /api/v1/runs/{id}/resume`
Resumes an interrupted graph from the human review checkpoint.
- **Request Body:** `ReviewDecision` (`action`: `approve` | `edit` | `reject`, `comments`, `edited_draft`)
- **Response:** `200 OK` `{ "status": "resumed", "action": "approve" }`

#### `GET /api/v1/cases/{id}/export?format=json|pdf|fhir`
Exports the finalized prior-authorization package in structured JSON, printable PDF, or NHCX-aligned FHIR Pre-Auth Bundle.

