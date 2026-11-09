# AuthPilot UI & Interaction Audit

**Date:** 2026-11-08  
**Scope:** `frontend/` (React + Vite + TypeScript)  
**Target User Persona:** Hospital Prior-Authorization Executives, Medical Reviewers, TPA Desk Officers in Indian tertiary hospitals processing high-volume cashless admissions under IRDAI and AB PM-JAY.

---

## 1. What Exists Today
* **Single Component Architecture:** The entire app logic is concentrated in a monolithic `frontend/src/App.tsx` (~450 lines).
* **Navigation Shell:** Minimal top bar with static "AuthPilot" title and "New Pre-Auth Case" button.
* **Master-Detail Layout:** Left queue of cases + central 3-column workspace (Clinical Facts, Coverage/Policy Rules, Cited Pre-Auth Draft).
* **Integration:** Connected to FastAPI endpoints (`/api/v1/cases`, `/api/v1/cases/{id}/documents`, `/api/v1/cases/{id}/runs`, SSE `/api/v1/runs/{id}/events`).
* **Bundle Metrics:** 
  * Total JS: `242.30 kB` (`75.14 kB` gzipped).
  * Total CSS: `1.78 kB` (`0.81 kB` gzipped).

---

## 2. Inconsistencies & Visual Debt
* **Color Palette:** Hard-coded Tailwind hex/slate classes (`bg-teal-600`, `bg-emerald-50`, `text-slate-800`, `border-slate-200`) without semantic design tokens. No unified surface/contrast hierarchy.
* **Component Duplication:** Ad-hoc buttons, inputs, pills, and cards without reusable primitives in a design system.
* **Spacing & Elevation:** Inconsistent paddings (`p-3`, `p-4`, `p-5`, `p-6`) and arbitrary drop-shadows without an 8-pt elevation/spacing scale.
* **Typography:** System font fallback without fluid typography, Indian numeric formatting (Lakh/Crore), or dedicated monospace styling for medical codes (ICD-10, HCPCS, PM-JAY package codes).

---

## 3. Missing States & Interaction Deficits
* **Missing States:**
  * **Loading:** No skeleton loaders on initial queue fetch or document parsing.
  * **Empty:** Basic placeholder when no case is selected, but missing dedicated empty states for search filters, document uploads, or empty gap lists.
  * **Error:** No error boundaries, no inline input error messaging, no retry mechanisms on network drops.
  * **Offline & Resilience:** No offline detection banner, no reconnection indicator when the SSE stream drops, no draft conflict merging.
* **Gesture Model Missing:**
  * Zero gesture support: no swipe actions on case rows (swipe to assign/flag), no pinch-to-zoom on documents, no drag-and-drop reordering of gaps or checklist items, no panel resizing handles.
* **Keyboard Model Missing:**
  * No command palette (`Cmd/Ctrl+K`).
  * No roving tabindex or hotkeys (e.g. `J`/`K` navigation, `A` approve, `R` reject, `?` shortcuts sheet).

---

## 4. Accessibility & Contrast (a11y Audit)
* **Form Controls:** Modal inputs lack explicit `<label for="...">` associations or `aria-describedby` error announcements.
* **Focus Visibility:** Focus rings are suppressed or inconsistent across interactive elements (`outline-none` on inputs and buttons without replacing with a high-contrast focus ring).
* **Touch Targets:** Buttons and list items in dense sections are sub-40px, failing the WCAG AA 44x44px target requirement for touch devices.
* **Color Exclusivity:** Approval status and criteria met/not-met badges rely heavily on green/red tints without redundant visual iconography or high-contrast border treatment.
* **Reduced Motion:** No `prefers-reduced-motion` guards on pulse/spin animations.

---

## 5. Performance Baseline
* **Initial Route Bundle:** `75.14 kB` gzipped (well under the 250 kB gzipped budget).
* **Chunk Splitting:** All code is currently bundled into a single chunk. Lazy-loading will be required as heavy modules (PDF viewer, React Flow, charts) are added.
* **DOM Scaling:** Case queue renders all items directly into the DOM; virtualization is required to support queues of 1,000 to 10,000 cases smoothly at 60 fps.

---

## 6. Prioritized Upgrade Roadmap (Steps 1 to 11)
1. **P0 [Step 1]:** Design System v2 Tokens, semantic color roles, 3 themes (Light, Dark, High-Contrast), density modes (Comfortable/Compact), motion tokens, and contrast validation.
2. **P0 [Step 2]:** Core accessible component library (Radix primitives, animated buttons, status pills, skeletons, citation chips).
3. **P0 [Step 3]:** Enterprise App Shell, `Cmd/Ctrl+K` Command Palette, global keyboard shortcuts, and preferences store.
4. **P0 [Step 4]:** Virtualized Enterprise Data Table (`@tanstack/react-table` + `@tanstack/react-virtual`) for Cases, Policies, and Audit trail with column reordering and saved views.
5. **P0 [Step 5]:** Complete Gesture Engine (`@use-gesture/react` + `motion`) with row swipe actions, bottom sheets, drag-and-drop reordering, and `docs/gestures.md`.
6. **P1 [Step 6]:** Advanced Case Workspace: PDF document viewer with zoom/pan, drag-to-select source spans, and interactive fact-to-clause connectors.
7. **P1 [Step 7]:** Live Run View: Interactive pipeline graph (React Flow), node drawer, live SSE activity stream, and notification center.
8. **P1 [Step 8]:** Assessment & Review: Animated radial gauge, factor bars, diff viewer, and verifier trust badges.
9. **P1 [Step 9]:** Enterprise Resilience & Privacy: PHI-safe auto-blur mode, offline banner, autosave, and Indian number formatting (`Intl.NumberFormat`).
10. **P2 [Step 10]:** Analytics, Admin & System Screens: Trend charts, audit explorer, role switcher, and fallback error screens.
11. **P0 [Step 11]:** Hardening, accessibility scan, bundle-size budgeting, and comprehensive reporting.

