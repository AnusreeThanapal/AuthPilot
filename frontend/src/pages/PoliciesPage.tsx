import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { CitationChip } from '../components/ui/CitationChip.tsx';

export const PoliciesPage: React.FC = () => {
  const [search, setSearch] = useState('');

  const policies = [
    {
      issuer: 'NHA Ayushman Bharat PM-JAY',
      code: 'BM014',
      procedure: 'Total Knee Replacement (Unilateral)',
      rate: '₹80,000',
      clause: 'PMJAY_HBP_2022_01_CHK_005',
      page: 68,
      criteria: 'Pre-authorization mandatory. Weight-bearing radiograph required proving Kellegren-Lawrence Grade IV destruction.',
    },
    {
      issuer: 'NHA Ayushman Bharat PM-JAY',
      code: 'OP002',
      procedure: 'Cataract Surgery Phacoemulsification with Foldable IOL',
      rate: '₹10,000',
      clause: 'PMJAY_HBP_2022_02_CHK_012',
      page: 84,
      criteria: 'Pre-auth required. Documentation of visual acuity < 6/18 and slit lamp biometry IOL power calculation mandatory.',
    },
    {
      issuer: 'NHA Ayushman Bharat PM-JAY',
      code: 'CA001',
      procedure: 'Coronary Angioplasty with Single Drug Eluting Stent',
      rate: '₹65,000',
      clause: 'PMJAY_HBP_2022_03_CHK_028',
      page: 112,
      criteria: 'CAG CD and angiogram report showing > 70% coronary stenosis in symptomatic angina or acute coronary syndrome.',
    },
    {
      issuer: 'IRDAI Master Circular 2024',
      code: 'IRDAI-SLA-01',
      procedure: 'Cashless Authorization Turnaround SLAs',
      rate: 'Statutory Regulation',
      clause: 'IRDAI_CIR_2024_012',
      page: 3,
      criteria: 'Every health insurer or TPA shall communicate decision on pre-authorization request within one hour of receipt.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-[var(--color-surface)] p-6 rounded-3xl border border-[var(--color-border)] shadow-xs space-y-1">
        <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight">
          Regulatory &amp; Benefit Packages Explorer
        </h1>
        <p className="text-xs text-[var(--color-ink-muted)]">
          Search NHA AB PM-JAY package rules, rate cards, and IRDAI cashless turnaround regulations.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search size={15} className="absolute left-3 top-3 text-[var(--color-ink-muted)]" />
        <input
          type="text"
          placeholder="Search package code, procedure or criteria..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:border-[var(--color-border-focus)] transition"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {policies.map((p, i) => (
          <Card key={i} elevation="raised" className="space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold uppercase text-[var(--color-accent)] block">{p.issuer}</span>
                <h3 className="text-sm font-bold text-[var(--color-ink)]">{p.procedure}</h3>
              </div>
              <span className="font-mono text-xs font-bold bg-[var(--color-surface-subtle)] px-2 py-0.5 rounded border border-[var(--color-border)]">
                {p.code}
              </span>
            </div>

            <p className="text-xs text-[var(--color-ink-secondary)] leading-relaxed">{p.criteria}</p>

            <div className="pt-2 border-t border-[var(--color-border)] flex justify-between items-center text-xs">
              <span className="font-bold text-[var(--color-ink)]">{p.rate}</span>
              <CitationChip clauseId={p.clause} page={p.page} policyDoc={p.issuer} excerpt={p.criteria} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
