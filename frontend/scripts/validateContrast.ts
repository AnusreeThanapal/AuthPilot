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
  // Light Theme (tokens.css v4)
  { theme: "Light", name: "Primary Ink on White Card", fg: "#0A0F1A", bg: "#FFFFFF", min: 4.5 },
  { theme: "Light", name: "Secondary Ink on White Card", fg: "#27303F", bg: "#FFFFFF", min: 4.5 },
  { theme: "Light", name: "Muted Ink on Stone Bg", fg: "#4B5565", bg: "#F1F3EE", min: 4.5 },
  { theme: "Light", name: "Accent Button Contrast", fg: "#FFFFFF", bg: "#0A6860", min: 4.5 },
  { theme: "Light", name: "Accent Text on Subtle", fg: "#0A6860", bg: "#E0F2EE", min: 4.5 },
  { theme: "Light", name: "Sidebar Ink on Navy", fg: "#F8FAFC", bg: "#0F172A", min: 4.5 },
  { theme: "Light", name: "Sidebar Active on Teal Dark", fg: "#5EEAD4", bg: "#134E4A", min: 4.5 },
  { theme: "Light", name: "Success Text on Subtle", fg: "#065F46", bg: "#D1FAE5", min: 4.5 },
  { theme: "Light", name: "Warning Text on Subtle", fg: "#92400E", bg: "#FEF3C7", min: 4.5 },
  { theme: "Light", name: "Danger Text on Subtle", fg: "#991B1B", bg: "#FEE2E2", min: 4.5 },
  { theme: "Light", name: "Info Text on Subtle", fg: "#1E40AF", bg: "#DBEAFE", min: 4.5 },

  // Dark Theme
  { theme: "Dark", name: "Primary Ink on Surface", fg: "#F8FAFC", bg: "#111822", min: 4.5 },
  { theme: "Dark", name: "Secondary Ink on Surface", fg: "#CBD5E1", bg: "#111822", min: 4.5 },
  { theme: "Dark", name: "Accent Text on Surface", fg: "#5EEAD4", bg: "#111822", min: 4.5 },
  { theme: "Dark", name: "Success Text on Subtle", fg: "#4ADE80", bg: "#052E16", min: 4.5 },
  { theme: "Dark", name: "Warning Text on Subtle", fg: "#FBBF24", bg: "#451A03", min: 4.5 },

  // High-Contrast Theme (Target AAA: >= 7.0)
  { theme: "High-Contrast", name: "Primary Ink on White", fg: "#000000", bg: "#FFFFFF", min: 7.0 },
  { theme: "High-Contrast", name: "Accent on White", fg: "#004D40", bg: "#FFFFFF", min: 7.0 },
  { theme: "High-Contrast", name: "Success on Subtle", fg: "#005018", bg: "#DCFCE7", min: 7.0 },
  { theme: "High-Contrast", name: "Sidebar Ink on Black", fg: "#FFFFFF", bg: "#000000", min: 7.0 },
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
  if (!allPassed) {
    process.exitCode = 1;
  }
  return allPassed;
}

runContrastCheck();
