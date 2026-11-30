import React, { useState } from 'react';
import { Card } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';

export const SettingsPage: React.FC = () => {
  const [phiTimeout, setPhiTimeout] = useState('30');
  const [lang, setLang] = useState('en');
  const [reduceMotion, setReduceMotion] = useState(false);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-[var(--color-surface)] p-6 rounded-3xl border border-[var(--color-border)] shadow-xs space-y-1">
        <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight">
          Hospital Desk Settings &amp; Compliance
        </h1>
        <p className="text-xs text-[var(--color-ink-muted)]">
          Configure PHI auto-blur timeouts, Indic localization, and interface preferences.
        </p>
      </div>

      <Card elevation="raised" className="space-y-6">
        <div className="space-y-4">
          <h2 className="text-sm font-bold text-[var(--color-ink)] border-b border-[var(--color-border)] pb-2">
            PHI Privacy &amp; Masking Safe Mode
          </h2>
          <div className="flex justify-between items-center text-xs">
            <div>
              <span className="font-bold text-[var(--color-ink)] block">Automatic Inactivity Re-Blur Timeout</span>
              <span className="text-[var(--color-ink-muted)]">Automatically masks patient identifiers after inactivity</span>
            </div>
            <select
              value={phiTimeout}
              onChange={(e) => setPhiTimeout(e.target.value)}
              className="px-3 py-1.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl font-semibold outline-none"
            >
              <option value="15">15 seconds</option>
              <option value="30">30 seconds</option>
              <option value="60">1 minute</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-bold text-[var(--color-ink)] border-b border-[var(--color-border)] pb-2">
            Indic Localization
          </h2>
          <div className="flex justify-between items-center text-xs">
            <div>
              <span className="font-bold text-[var(--color-ink)] block">Interface Language</span>
              <span className="text-[var(--color-ink-muted)]">English, Hindi (हिन्दी), and Tamil (தமிழ்)</span>
            </div>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="px-3 py-1.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl font-semibold outline-none"
            >
              <option value="en">English (Default)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="ta">தமிழ் (Tamil)</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-bold text-[var(--color-ink)] border-b border-[var(--color-border)] pb-2">
            Accessibility &amp; Motion
          </h2>
          <div className="flex justify-between items-center text-xs">
            <div>
              <span className="font-bold text-[var(--color-ink)] block">Reduce Interface Motion</span>
              <span className="text-[var(--color-ink-muted)]">Replace layout springs with simple fades</span>
            </div>
            <input
              type="checkbox"
              checked={reduceMotion}
              onChange={(e) => setReduceMotion(e.target.checked)}
              className="w-4 h-4 accent-[var(--color-accent)]"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button variant="primary" size="md" onClick={() => alert('Preferences saved!')}>
            Save Preferences
          </Button>
        </div>
      </Card>
    </div>
  );
};

