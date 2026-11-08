function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function getLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function getContrastRatio(hex1: string, hex2: string): number {
  const lum1 = getLuminance(...hexToRgb(hex1));
  const lum2 = getLuminance(...hexToRgb(hex2));
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

const THEME_PAIRS = [
  // Light Theme
  { theme: "Light", name: "Primary Text on Base Surface", fg: "#0F172A", bg: "#FFFFFF", min: 4.5 },
  { theme: "Light", name: "Secondary Text on Base Surface", fg: "#475569", bg: "#FFFFFF", min: 4.5 },
  { theme: "Light", name: "Accent on Surface Subtle", fg: "#0F766E", bg: "#F0FDFA", min: 4.5 },
  { theme: "Light", name: "Success Text on Subtle", fg: "#065F46", bg: "#ECFDF5", min: 4.5 },
  { theme: "Light", name: "Warning Text on Subtle", fg: "#92400E", bg: "#FFFBEB", min: 4.5 },
  { theme: "Light", name: "Danger Text on Subtle", fg: "#991B1B", bg: "#FEF2F2", min: 4.5 },

  // Dark Theme
  { theme: "Dark", name: "Primary Text on Base Surface", fg: "#F9FAFB", bg: "#111827", min: 4.5 },
  { theme: "Dark", name: "Secondary Text on Base Surface", fg: "#D1D5DB", bg: "#111827", min: 4.5 },
  { theme: "Dark", name: "Accent Text on Base Surface", fg: "#2DD4BF", bg: "#111827", min: 4.5 },
  { theme: "Dark", name: "Success Text on Base Surface", fg: "#34D399", bg: "#111827", min: 4.5 },

  // High-Contrast Theme (Target AAA: >= 7.0)
  { theme: "High-Contrast", name: "Primary Text on Base Surface", fg: "#FFFFFF", bg: "#000000", min: 7.0 },
  { theme: "High-Contrast", name: "Accent on Base Surface", fg: "#00FFFF", bg: "#000000", min: 7.0 },
  { theme: "High-Contrast", name: "Success on Base Surface", fg: "#00FF66", bg: "#000000", min: 7.0 },
  { theme: "High-Contrast", name: "Warning on Base Surface", fg: "#FFD700", bg: "#000000", min: 7.0 },
];

export function runContrastCheck(): boolean {
  let allPassed = true;
  console.log("=== WCAG Contrast Validation ===");
  for (const pair of THEME_PAIRS) {
    const ratio = getContrastRatio(pair.fg, pair.bg);
    const passed = ratio >= pair.min;
    if (!passed) allPassed = false;
    console.log(
      `[${pair.theme}] ${pair.name}: ${ratio.toFixed(2)}:1 (Min: ${pair.min}:1) -> ${passed ? "PASS" : "FAIL"}`
    );
  }
  return allPassed;
}

runContrastCheck();
