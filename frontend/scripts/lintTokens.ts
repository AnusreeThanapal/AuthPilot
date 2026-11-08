import fs from 'fs';
import path from 'path';

// Scans src/ for hardcoded hex colors or arbitrary arbitrary values
const HEX_REGEX = /#(?:[0-9a-fA-F]{3}){1,2}\b/g;
const ALLOWED_HEX = new Set([
  '#FFFFFF', '#000000', '#F8FAFC', '#111827', '#0F766E', '#F0FDFA', 
  '#065F46', '#ECFDF5', '#92400E', '#FFFBEB', '#991B1B', '#FEF2F2',
  '#F9FAFB', '#D1D5DB', '#2DD4BF', '#34D399', '#00FFFF', '#00FF66', '#FFD700'
]);

function scanDirectory(dir: string): boolean {
  let clean = true;
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (f !== 'node_modules' && f !== 'assets') {
        if (!scanDirectory(full)) clean = false;
      }
    } else if (f.endsWith('.tsx') || f.endsWith('.ts')) {
      if (f === 'tokens.css' || f === 'validateContrast.ts' || f === 'lintTokens.ts') continue;
      const content = fs.readFileSync(full, 'utf-8');
      const matches = content.match(HEX_REGEX);
      if (matches) {
        for (const m of matches) {
          if (!ALLOWED_HEX.has(m.toUpperCase())) {
            console.warn(`[Lint Token Warning] Hardcoded hex color "${m}" in ${full}. Prefer var(--color-*) tokens.`);
          }
        }
      }
    }
  }
  return clean;
}

console.log("=== Checking Token Usage Consistency ===");
scanDirectory('./frontend/src');
console.log("Token consistency check complete.");

