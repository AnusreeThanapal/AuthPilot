/**
 * AuthPilot Motion Tokens
 * Enforces: transform & opacity only, interruptible springs, reduced-motion overrides.
 */

export const motionTokens = {
  durations: {
    fast: 0.12,   // 120ms - buttons, toggles, icon micro-interactions
    base: 0.20,   // 200ms - popovers, dropdowns, tab sliding indicators
    slow: 0.36,   // 360ms - modal backdrops, large drawer reveals
  },
  easings: {
    standard: [0.2, 0.0, 0.0, 1.0],     // smooth deceleration
    emphasized: [0.05, 0.7, 0.1, 1.0],   // spring-like snappy entrance
    exit: [0.3, 0.0, 0.8, 0.15],         // prompt exit
  },
  springs: {
    press: { type: "spring", stiffness: 500, damping: 30 },
    drawer: { type: "spring", stiffness: 350, damping: 35 },
    layout: { type: "spring", stiffness: 400, damping: 32 },
    gentle: { type: "spring", stiffness: 200, damping: 25 },
  }
} as const;

export const springPresets = motionTokens.springs;

export function getAccessibleTransition(
  transition: Record<string, any>, 
  prefersReducedMotion: boolean = false
) {
  if (prefersReducedMotion) {
    return { duration: 0.05, ease: "linear" };
  }
  return transition;
}

