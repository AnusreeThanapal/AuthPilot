# AuthPilot UI Redesign Audit (Step 0)

## 1. Executive Summary & Observed Defects (from Live Screenshot)
An evaluation of the previous UI build identified severe layout and architectural flaws:
1. **Unconstrained Viewport & Clipping:** Content stretched across 100% of wide viewports with zero horizontal padding; elements clipped against the right margin.
2. **Duplicated Placeholder Queue Rows:** Cases table repeated identical mock entries (`PAT-IND-AIIMS-44approved` and `PAT-DELHI-99draft` 10+ times) instead of unique, realistic Indian pre-auth records.
3. **Single-Screen Congestion:** The entire application was forced into a single jammed view with no routing, breadcrumbs, or multi-role separation (Desk vs. Reviewer vs. Admin).
4. **Weak Typographic Hierarchy & Contrast:** Text ran together without distinct semantic sizing (e.g. `PAT-IND-AIIMS-44approved` fused patient ref and status into one unspaced string).
5. **Missing Navigation & Shell:** No public landing page, no login/auth guards, no navigation to policies, audit trails, analytics, or settings.

## 2. Redesign Architectural Plan
- **Step 1:** Global reset, CSS tokens (Warm Minimal Teal palette: `#FAFAF7` background, `#0B0F14` ink, `#0F766E` deep teal accent), Fontsource font integration (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), and comprehensive design component gallery (`/dev/design`).
- **Step 2:** `react-router-dom` setup with Public routes (`/`, `/login`, `/request-access`, `/forgot-password`, `/404`) and App routes (`/app/...`), Demo Auth Layer with Desk/Reviewer/Admin role switcher, responsive App Shell (248px/72px collapsible sidebar, 64px header with breadcrumb, `Cmd+K` palette, notifications drawer, View Transitions theme toggle).
- **Step 3:** Landing Home Page (`/`) with animated hero SVG illustration, scroll sections (How it works), feature grid with spotlight hovers, and Indian healthcare compliance trust strip.
- **Step 4:** Split-screen Login (`/login`) with dark-theme animated brand mesh, demo role quick-fill chips, and inline validation.
- **Step 5:** Role-aware Dashboards (`/app/dashboard`) tailored for Desk (urgency queue & document gaps), Reviewer (verification warnings & likelihood chart), and Admin (system health & audit events).
- **Step 6:** Cases Table (`/app/cases`) seeded with 40+ unique synthetic Indian cases across 5 pilot procedures (Knee Replacement, Cataract, PTCA, Hemodialysis, C-Section), saved views, and TanStack Table virtualizer.
- **Step 7:** Multi-step New Case wizard (`/app/cases/new`) with drag-and-drop file upload, animated scan progress rings, and auto-save.
- **Step 8:** Rebuilt Case Workspace (`/app/cases/:id`) with 1280px+ 3-column / sub-1280px tabbed view, fact-to-source highlighting, and citation popovers.
- **Step 9:** Live Run (`/app/cases/:id/run`) with XYFlow pipeline diagram and real-time SSE stream; Review page (`/app/cases/:id/review`) with AI draft vs edited diff viewer.
- **Step 10:** Policies explorer, Analytics dashboard, Audit log table, Admin user/system controls, and Settings (Indic i18n, PHI mask auto-blur timeout, motion toggle).
- **Step 11:** Quality gate hardening: Lighthouse report, WCAG AA contrast check, axe scan, zero clipping at 390px, 1024px, 1440px widths.
