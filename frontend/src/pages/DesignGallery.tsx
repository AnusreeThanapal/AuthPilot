import React, { useState } from 'react';
import { 
  Plus, X, Sun, Moon, Contrast, LayoutGrid, FileText
} from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';
import { StatusPill } from '../components/ui/StatusPill.tsx';
import { Card } from '../components/ui/Card.tsx';
import { CitationChip } from '../components/ui/CitationChip.tsx';

export const DesignGallery: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark' | 'high-contrast'>('light');
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable');

  const switchTheme = (t: 'light' | 'dark' | 'high-contrast') => {
    setTheme(t);
    document.documentElement.setAttribute('data-theme', t);
  };

  const switchDensity = (d: 'comfortable' | 'compact') => {
    setDensity(d);
    document.documentElement.setAttribute('data-density', d);
  };

  return (
    <div className="min-h-screen p-8 max-w-[1440px] mx-auto space-y-10">
      {/* Gallery Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <span className="text-xs font-mono font-bold tracking-wider text-[var(--color-accent)] uppercase">
            AuthPilot Design System v3
          </span>
          <h1 className="text-3xl font-extrabold text-[var(--color-ink)] mt-1">
            Enterprise Tokens &amp; Component Gallery
          </h1>
          <p className="text-sm text-[var(--color-ink-muted)] mt-1">
            WCAG AA Contrast Verified (Min 4.5:1 text, 16:1+ High-Contrast) • 8-pt Spatial Grid • Fluid Typography
          </p>
        </div>

        {/* Theme & Density Switchers */}
        <div className="flex items-center gap-3">
          <div className="flex bg-[var(--color-surface-subtle)] p-1 rounded-lg border border-[var(--color-border)]">
            <button
              onClick={() => switchTheme('light')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                theme === 'light' ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs' : 'text-[var(--color-ink-muted)]'
              }`}
            >
              <Sun size={14} /> Light
            </button>
            <button
              onClick={() => switchTheme('dark')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                theme === 'dark' ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs' : 'text-[var(--color-ink-muted)]'
              }`}
            >
              <Moon size={14} /> Dark
            </button>
            <button
              onClick={() => switchTheme('high-contrast')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition ${
                theme === 'high-contrast' ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs' : 'text-[var(--color-ink-muted)]'
              }`}
            >
              <Contrast size={14} /> High-Contrast
            </button>
          </div>

          <div className="flex bg-[var(--color-surface-subtle)] p-1 rounded-lg border border-[var(--color-border)]">
            <button
              onClick={() => switchDensity('comfortable')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                density === 'comfortable' ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs' : 'text-[var(--color-ink-muted)]'
              }`}
            >
              Comfortable
            </button>
            <button
              onClick={() => switchDensity('compact')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                density === 'compact' ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs' : 'text-[var(--color-ink-muted)]'
              }`}
            >
              Compact
            </button>
          </div>
        </div>
      </div>

      {/* Grid Section 1: Color Tokens Showcase */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[var(--color-ink)] flex items-center gap-2">
          <LayoutGrid size={18} className="text-[var(--color-accent)]" />
          <span>Color Tokens &amp; Contrast Validation</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { label: 'Background', val: 'var(--color-bg)', text: 'var(--color-ink)' },
            { label: 'Surface', val: 'var(--color-surface)', text: 'var(--color-ink)' },
            { label: 'Surface Subtle', val: 'var(--color-surface-subtle)', text: 'var(--color-ink-secondary)' },
            { label: 'Accent (Deep Teal)', val: 'var(--color-accent)', text: 'var(--color-accent-contrast)' },
            { label: 'Accent Subtle', val: 'var(--color-accent-subtle)', text: 'var(--color-accent)' },
            { label: 'Success', val: 'var(--color-success)', text: '#ffffff' },
            { label: 'Success Subtle', val: 'var(--color-success-subtle)', text: 'var(--color-success)' },
            { label: 'Warning', val: 'var(--color-warning)', text: '#ffffff' },
            { label: 'Warning Subtle', val: 'var(--color-warning-subtle)', text: 'var(--color-warning)' },
            { label: 'Danger', val: 'var(--color-danger)', text: '#ffffff' },
            { label: 'Danger Subtle', val: 'var(--color-danger-subtle)', text: 'var(--color-danger)' },
            { label: 'Border', val: 'var(--color-border)', text: 'var(--color-ink)' },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{ backgroundColor: item.val, color: item.text }}
              className="p-4 rounded-xl border border-[var(--color-border)] shadow-xs flex flex-col justify-between h-24"
            >
              <span className="text-xs font-bold">{item.label}</span>
              <span className="text-[10px] font-mono opacity-80">{item.val}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Grid Section 2: Buttons & Motion Springs */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[var(--color-ink)]">Interactive Buttons (Motion Springs)</h2>
        <div className="flex flex-wrap items-center gap-3 bg-[var(--color-surface)] p-6 rounded-2xl border border-[var(--color-border)]">
          <Button variant="primary" leftIcon={<Plus size={16} />}>Primary Action</Button>
          <Button variant="secondary" leftIcon={<FileText size={16} />}>Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger" leftIcon={<X size={16} />}>Reject</Button>
          <Button variant="primary" isLoading>Processing</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>
      </section>

      {/* Grid Section 3: Status Pills & Citations */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[var(--color-ink)]">Status Pills &amp; Grounded Citation Chips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-3">
            <h3 className="text-sm font-bold text-[var(--color-ink)]">Semantic Status Indicators</h3>
            <div className="flex flex-wrap gap-2">
              <StatusPill status="approved" />
              <StatusPill status="ready_for_review" />
              <StatusPill status="in_progress" />
              <StatusPill status="rejected" />
              <StatusPill status="flagged" />
            </div>
          </Card>

          <Card className="space-y-3">
            <h3 className="text-sm font-bold text-[var(--color-ink)]">Interactive Citation Chips (Click for Popover)</h3>
            <div className="flex flex-wrap gap-2">
              <CitationChip
                policyDoc="PM-JAY Master"
                clauseId="PMJAY_HBP_2022_01_CHK_005"
                page={68}
                excerpt="Pre-authorization for total knee replacement requires weight-bearing AP radiographs confirming Kellegren-Lawrence Grade IV joint space loss."
                confidence={0.96}
              />
              <CitationChip
                policyDoc="IRDAI Circular"
                clauseId="IRDAI_CIR_2024_012"
                page={3}
                excerpt="Insurer or TPA shall communicate cashless pre-authorization decision within one hour of receipt of all required clinical documents."
                confidence={0.99}
              />
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};
