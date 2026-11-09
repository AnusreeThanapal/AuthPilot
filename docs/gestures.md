# AuthPilot Gesture & Keyboard Interaction Model

## 1. Scope and Target Environment
AuthPilot operates in high-volume Indian hospital pre-authorization desks. Staff balance high caseloads under IRDAI 1-hour cashless SLAs and AB PM-JAY package compliance. The gesture model provides ergonomic speed on touchscreens and tablets without compromising desktop keyboard density.

## 2. Touch & Pointer Gestures (@use-gesture/react)
- **Queue Row Swipe-to-Action:**
  - **Swipe Right (> 80px):** Fast-track Approve for review with green visual feedback (`SwipeableRow.tsx`).
  - **Swipe Left (> 80px):** Flag Gaps / Return to desk with red visual feedback.
  - **Spring Snapping:** Smooth snap-back using `stiffness: 400, damping: 30` springs.
  - **Touch Action:** Strict `pan-y` ensures native vertical scroll continues seamlessly without gesture locking.

- **Document Pan & Pinch-to-Zoom:**
  - Double tap / pinch expands clinical evidence documents.
  - Natural inertia dampening without cumulative floating point drift.

## 3. Keyboard Model & Accessibility (WCAG 2.1 AA)
- **`Cmd + K` or `/`**: Opens global Command Palette across any screen.
- **`Esc`**: Closes modals, dropdowns, and command palettes.
- **`?`**: Displays shortcut legend.
- **`Tab` / `Shift+Tab`**: Logical, unblocked focus progression with visible `--color-border-focus` rings.
- **`Arrow Up / Down`**: Navigates queue rows and command results.
- **`Enter`**: Selects active item / opens case.

