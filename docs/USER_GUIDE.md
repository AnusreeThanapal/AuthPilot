# AuthPilot User Guide — Pages, Roles & Operations Manual

Welcome to **AuthPilot**, the India-first cashless prior-authorization copilot for hospital pre-auth desks, medical reviewers, and administrators operating under **NHA AB PM-JAY** and **IRDAI** guidelines.

This guide explains:
1. **User Roles & Permissions**
2. **End-to-End Hospital Workflow (Step-by-Step)**
3. **Every Page Explained (URL, Purpose, Allowed Roles, Actions)**
4. **Global Controls, PHI Masking & Keyboard Shortcuts**

> **Note on Demo Data:** Every patient reference (e.g., `SYNTHETIC-BLR-001`) and clinical summary pre-loaded in the app is **synthetic demo data** created for evaluation. Do not upload real patient PII outside secure hospital deployments.

---

## 1. User Roles & Permissions

AuthPilot enforces role-aware views across three hospital personas. When evaluating the demo, you can switch roles either on the `/login` page or directly from the **Demo Role Switch** widget in the bottom-left sidebar.

| Role | Demo Account | Primary Responsibility | Exclusive / Highlighted Pages |
|---|---|---|---|
| **Desk Staff** (`desk`) | Priya Sharma (`priya.sharma@apollohospitals.demo`) | Creates cashless pre-auth cases, uploads clinical & imaging reports, triggers the AI agent pipeline, resolves missing document gaps, and exports finalized claim bundles. | Dashboard (Desk view), Cases Queue, New Pre-Auth Wizard, Case Overview, Documents & PHI Viewer, Live Run, Assessment, Export |
| **Medical Reviewer** (`reviewer`) | Dr. Rajesh Nair (`dr.nair@apollohospitals.demo`) | Audits AI-extracted facts against policy clauses, inspects zero-hallucination verification warnings, edits justification wording if required, and approves or rejects submissions. | Reviewer Dashboard, Review & Approve Workbench, Analytics, Audit Trail, Policies Explorer |
| **System Admin** (`admin`) | Ananya Verma (`ananya.admin@authpilot.demo`) | Manages staff accounts and RBAC roles, probes FastAPI/index/model health, inspects prompt versions, and monitors audit compliance. | Admin Dashboard, User & RBAC Admin, System Health & Model Registry, Audit Trail, Analytics |

---

## 2. End-to-End Prior-Authorization Workflow

Follow this typical hospital cashless workflow from patient admission to NHCX/insurer export:

1. **Sign In (`/login`)** → Choose **Desk Staff** (or switch roles in the sidebar).
2. **Create a Case (`/app/cases/new`)** → Complete the 3-step wizard: enter patient reference, insurer/PM-JAY scheme, procedure package (e.g., `BM014` Total Knee Replacement), estimated amount (`₹`), and clinical summary text → click **Start Copilot Analysis**.
3. **Watch Live Agent Pipeline (`/app/cases/:id/run`)** → Observe the LangGraph nodes execute (`Intake & De-ID` → `Clinical Extractor` → `Policy Reader` → `Coverage Assessor` → `Predictor & Gaps` → `Drafter` → `Verifier`) via live SSE streaming until paused at `Human Review`.
4. **Inspect Clinical Facts (`/app/cases/:id`) & Documents (`/app/cases/:id/documents`)** → Verify extracted ICD-10 diagnosis, procedure codes, conservative treatment history, and highlighted spans inside the de-identified document viewer.
5. **Check Coverage & Gaps (`/app/cases/:id/assessment`)** → Review the **Approval Likelihood** score, click citation chips (e.g. `PMJAY_HBP_2022_01_CHK_005 p.68`) to inspect exact regulatory clauses, and check whether any pre-op tests are missing.
6. **Review & Approve (`/app/cases/:id/review`)** → Switch role to **Medical Reviewer** (optional for demo), compare AI draft vs manual edits with **Compare AI vs Edit**, add reviewer notes, and click **Approve & Finalize Request** (or **Reject**).
7. **Export NHCX FHIR Bundle (`/app/cases/:id/export`)** → Download or copy the **ABDM / NHCX FHIR R4 ClaimBundle** or full Audit JSON, or print a clean summary.

---

## 3. Complete Page-by-Page Reference

Every distinct operation in AuthPilot is separated onto its own dedicated route so screens stay spacious and focused.

### A. Public & Onboarding Pages

#### 1. Landing Home Page — `/`
- **Who uses it:** Prospective hospital teams, reviewers, evaluators.
- **What it does:** Presents AuthPilot's value proposition for Indian hospitals under the **1-hour IRDAI cashless SLA**. Includes a live visual simulation of the document-to-citation pipeline, the 4-stage workflow breakdown (`Ingest & De-ID`, `Clinical Extraction`, `Clause Grounding`, `Human Approval`), a 6-card feature overview, and navigation to **Sign In**, **Open Hospital Desk**, and **Design Tokens**.

#### 2. Hospital Portal Login — `/login`
- **Who uses it:** All staff (`desk`, `reviewer`, `admin`).
- **What it does:** Split-screen authentication screen featuring quick-fill **Demo Role Chips** (`Desk Staff`, `Reviewer`, `Admin`) that populate demo credentials and store the active session in `sessionStorage`. Unauthenticated visits to `/app/*` redirect here with a `returnTo` query parameter.

#### 3. Request Hospital Access — `/request-access`
- **Who uses it:** Hospital administrators onboarding a new facility.
- **What it does:** Captures hospital name, Medical Superintendent / officer name, official email, and phone number, displaying a confirmation screen upon submission.

#### 4. Reset Staff Password — `/forgot-password`
- **Who uses it:** Staff locked out of portal credentials.
- **What it does:** Email submission workflow with confirmation state and return link to `/login`.

#### 5. Design System Gallery — `/dev/design`
- **Who uses it:** Engineers and product designers.
- **What it does:** Live interactive documentation of AuthPilot's WCAG AA/AAA color tokens, **Light / Dark / High-Contrast** themes, **Comfortable / Compact** density switches, spring buttons, status pills, and popover citation chips.

#### 6. Page Not Found — `/404` (and unmatched URLs)
- **What it does:** Calm recovery screen with buttons to return to `/app/dashboard` or `/`.

---

### B. Core App Operations (Inside App Shell)

#### 7. Role-Aware Overview Dashboard — `/app/dashboard`
- **Roles:** All authenticated roles (adapts headings, queue links, and operation cards for `desk`, `reviewer`, and `admin`).
- **What it does:**
  - Displays 4 clickable KPI summary tiles (**Total Cases Queue**, **Awaiting Review**, **In Progress**, **Approved Ready**) that deep-link directly into filtered views on `/app/cases`.
  - Lists the top 6 **Priority Pre-Auth Queue** cases by urgency (`Open →` for Desk, `Review →` for Reviewer).
  - Highlights **Flagged Document Gaps** (e.g., missing Biometry or expired Pre-Anaesthetic Checkup) linking directly to `/app/cases/:id/assessment`.
  - Provides quick links to separate governance/policy pages based on user role.

#### 8. Prior-Authorization Cases Queue — `/app/cases`
- **Roles:** `desk`, `reviewer`, `admin`.
- **What it does:** Spacious searchable table populated with **40 unique synthetic Indian cases** across all 5 pilot procedures and multiple payers (NHA AB PM-JAY, Star Health, HDFC ERGO, Care Health, Niva Bupa), merged cleanly with any newly created backend cases.
- **Controls & Actions:**
  - Instant search across Case ID, Patient Ref, Procedure, and Insurer.
  - Scheme filter pills (`All Schemes`, `NHA PM-JAY`, `Private TPA`) and Status dropdown (`Awaiting Review`, `In Progress`, `Approved`, `Draft`, `Rejected`).
  - Direct per-row navigation buttons: **Open** (`/app/cases/:id`) and **Review** (`/app/cases/:id/review`).
  - Keyboard row navigation with `J` / `K` and `Enter`.

#### 9. New Pre-Authorization Wizard — `/app/cases/new`
- **Roles:** `desk`, `admin`.
- **What it does:** Clean 3-step creation flow preventing form overload:
  - **Step 1 (Patient & Package):** Patient reference, insurer/scheme selector, pilot procedure + HBP code auto-mapping, and estimated amount (`₹`).
  - **Step 2 (Clinical Evidence):** Paste or edit admission summary / radiology findings for zero-PHI text ingestion.
  - **Step 3 (Verify & Run):** Summary confirmation that posts the case (`POST /api/v1/cases`), uploads the document (`POST /api/v1/cases/{id}/documents`), starts a pipeline run (`POST /api/v1/cases/{id}/runs`), and navigates to the Live Run page.

---

### C. Dedicated Case Operation Pages (`/app/cases/:id/...`)

Opening any case displays a top identity banner (`Case ID`, `Procedure`, `Status`, `Patient Ref`, `Payer`, `Package Rate`) and a **6-tab Operation Strip** where each tab routes to its own clean page:

#### 10. Overview & Extracted Clinical Facts — `/app/cases/:id`
- **Purpose:** Focused view of structured clinical reality—no draft buttons or policy clutter.
- **What it shows:**
  - **Primary Diagnosis** with ICD-10 chip (e.g., `M17.11`) and **Proposed Package** with HBP code (`BM014`).
  - **Objective Investigations & Imaging** list with `View Source →` links jumping straight to `/app/cases/:id/documents`.
  - **Conservative Management History** summary.
  - **Admission & Insurer Summary** table + directional launchpad cards to the next steps.

#### 11. Documents & PHI Viewer — `/app/cases/:id/documents`
- **Purpose:** Manage clinical files, verify PHI scrubbing, and read extracted text.
- **What it does:**
  - **Attach New Document** dropzone (`POST /api/v1/cases/{id}/documents`) that runs backend de-identification and reports how many PII entities were masked.
  - **Attached Files** list to switch between discharge notes and investigation reports.
  - **Text-Layer Document Viewer** with live keyword search highlighting, `70%–150%` zoom controls, and PHI privacy blur integration.

#### 12. Live Agent Pipeline Run — `/app/cases/:id/run`
- **Purpose:** Real-time visibility into LangGraph execution.
- **What it does:**
  - **Execute Live Pipeline** triggers `POST /api/v1/cases/{id}/runs` and connects to `GET /api/v1/runs/{run_id}/events` via Server-Sent Events (SSE).
  - Displays the horizontal **Workflow Execution Timeline** with per-node completion checkmarks and latency badges.
  - Renders an interactive **LangGraph Execution Topology (`@xyflow/react`)** showing active nodes (`Intake` → `Clinical Extractor` → `Policy Reader` & `Coverage Assessor` → `Predictor & Gaps` → `Drafter` → `Verifier` → `Human Review`).
  - Streams timestamped messages in the **SSE Execution Trace** console.

#### 13. Coverage Criteria & Gap Assessment — `/app/cases/:id/assessment`
- **Purpose:** Evaluate policy fit and catch missing documents before submission.
- **What it does:**
  - **Approval Likelihood Gauge:** Displays calibrated percentage confidence, top predictive factors, and expected IRDAI turnaround compliance.
  - **Policy Criteria & Evidence Grounding:** Lists every rule (`MET` / `NOT MET` / `UNKNOWN`) with a one-line clinical rationale and clickable **Citation Chips** that open popovers containing the exact regulatory excerpt and page number.
  - **Identified Information Gaps:** Amber alert banner highlighting missing reports (e.g., Biometry, PAC fitness) and required corrective actions.

#### 14. Human Review & Final Approval Workbench — `/app/cases/:id/review`
- **Roles:** Primarily **Medical Reviewer** (`reviewer`) and **Admin** (`admin`).
- **Purpose:** Enforce the Human-in-the-Loop safeguard before finalization.
- **What it does:**
  - **Editable Clinical Justification:** Modify AI-drafted justification paragraphs while keeping bound policy citations visible.
  - **Compare AI vs Edit:** Toggle side-by-side comparison between the original AI-cited draft and reviewer modifications.
  - **Save Draft:** Persists edits via `PUT /api/v1/cases/{id}/draft`.
  - **Verifier Gate:** Shows the zero-hallucination audit status (`0% Hallucination`).
  - **Final Medical Sign-Off:** Record audited reviewer notes and click **Approve & Finalize Request**, **Check Gaps**, or **Reject** (dispatched to `POST /api/v1/runs/{run_id}/resume`).

#### 15. Export Pre-Authorization Package — `/app/cases/:id/export`
- **Purpose:** Generate submission-ready files for NHCX or TPAs.
- **What it does:**
  - Calls `GET /api/v1/cases/{id}/export?format=fhir|json`.
  - Toggle between **ABDM / NHCX FHIR R4 (`ClaimBundle`)** and **Full Audit JSON**.
  - One-click **Copy**, **Print Summary**, and **Download JSON**.

---

### D. Knowledge, Governance, Admin & Settings Pages

#### 16. Policies Explorer — `/app/policies`
- **Roles:** All authenticated roles.
- **What it does:** Queries `GET /api/v1/policies/search?query=...&jurisdiction=IN` (with local fallback) across PM-JAY HBP 2.2 packages and IRDAI circulars. Click **Compare** on any two policy cards to inspect clauses side by side, or click citation chips for full clause text.

#### 17. Desk Analytics & SLA Metrics — `/app/analytics`
- **Roles:** `reviewer`, `admin` (hidden in sidebar for `desk`).
- **What it does:** Tracks **Cashless Approval Rate**, **Average Turnaround Time** vs the 1-hour IRDAI mandate, **PM-JAY Auto-Match Rate**, and **Procedure Volume Distribution**. Includes an **Accessible Table View** toggle and **Export CSV**.

#### 18. Immutable Audit Trail — `/app/audit`
- **Roles:** `reviewer`, `admin`.
- **What it does:** Filterable ledger of human actions (`HUMAN_REVIEW_APPROVE`, `DOCUMENT_UPLOADED`) and agent events (`PHI_SCRUBBED`, `VERIFICATION_PASSED`) searchable by Case ID, actor, or event type, with **Export Audit CSV**.

#### 19. Hospital Users & RBAC Admin — `/app/admin/users`
- **Roles:** `admin` only.
- **What it does:** View hospital staff, invite new staff members (`Invite Staff Member` form), and update role assignments (`Desk`, `Reviewer`, `Admin`).

#### 20. System Health & Model Registry — `/app/admin/system`
- **Roles:** `admin` only.
- **What it does:** Probes live FastAPI `/health`, displays retrieval index counts (`100+ Chunks`), LightGBM scorer status (`authpilot-india-gbm-v1`), PHI De-ID gateway state, and read-only prompt/FHIR schema versions.

#### 21. Workspace Settings — `/app/settings`
- **Roles:** All authenticated roles.
- **What it does:** Configure automatic PHI re-blur inactivity timeout (`15s` / `30s` / `1m`), interface language (`English`, `हिन्दी Hindi`, `தமிழ் Tamil`), and **Reduce Interface Motion** preference.

---

## 4. Global Controls & Keyboard Shortcuts

Accessible from the persistent **App Shell Top Bar** and **Sidebar**:

| Control / Shortcut | Action |
|---|---|
| `Cmd + K` / `Ctrl + K` or `/` | Opens the **Global Command Palette** to jump to any page, case, or toggle settings |
| `G` then `D` | Jump to **Dashboard** (`/app/dashboard`) |
| `G` then `C` | Jump to **Cases Queue** (`/app/cases`) |
| `G` then `P` | Jump to **Policies Explorer** (`/app/policies`) |
| `N` | Open **New Pre-Auth Case Wizard** (`/app/cases/new`) |
| `J` / `K` + `Enter` | Move selection down/up in the Cases Queue and open the highlighted case |
| **Mask PHI** button | Blurs all patient reference identifiers across the queue, header, and document viewer |
| **Theme Switcher** (Sun / Moon / Contrast) | Cycles **Light**, **Dark**, and **High-Contrast** WCAG themes |
| **Density Toggle** | Switches between **Comfortable** and **Compact** spacing |
| **Bell Icon** | Opens the **SLA & Desk Alerts** slide-over drawer |
| **Demo Role Switch** (Sidebar) | Instantly previews the app as **Desk**, **Reviewer**, or **Admin** |

