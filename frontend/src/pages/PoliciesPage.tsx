import React, { useState, useEffect } from 'react';
import { Search, BookOpen, GitCompare, X } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { CitationChip } from '../components/ui/CitationChip.tsx';

interface PolicyItem {
  issuer: string;
  code: string;
  procedure: string;
  rate: string;
  clause: string;
  page: number;
  jurisdiction: string;
  criteria: string;
}

const DEFAULT_POLICIES: PolicyItem[] = [
  {
    issuer: 'NHA Ayushman Bharat PM-JAY',
    code: 'BM014',
    procedure: 'Total Knee Replacement (Unilateral)',
    rate: '₹80,000',
    clause: 'PMJAY_HBP_2022_01_CHK_005',
    page: 68,
    jurisdiction: 'IN',
    criteria: 'Pre-authorization mandatory. Weight-bearing AP radiograph required proving Kellgren-Lawrence Grade IV joint destruction.',
  },
  {
    issuer: 'NHA Ayushman Bharat PM-JAY',
    code: 'OP002',
    procedure: 'Cataract Surgery Phacoemulsification with Foldable IOL',
    rate: '₹10,000',
    clause: 'PMJAY_HBP_2022_02_CHK_012',
    page: 84,
    jurisdiction: 'IN',
    criteria: 'Pre-auth required. Documentation of visual acuity < 6/18 and slit lamp biometry IOL power calculation mandatory.',
  },
  {
    issuer: 'NHA Ayushman Bharat PM-JAY',
    code: 'CA001',
    procedure: 'Coronary Angioplasty with Single Drug Eluting Stent',
    rate: '₹65,000',
    clause: 'PMJAY_HBP_2022_03_CHK_028',
    page: 112,
    jurisdiction: 'IN',
    criteria: 'CAG CD and angiogram report showing > 70% coronary stenosis in symptomatic angina or acute coronary syndrome.',
  },
  {
    issuer: 'IRDAI Master Circular 2024',
    code: 'IRDAI-SLA-01',
    procedure: 'Cashless Authorization Turnaround SLAs',
    rate: 'Statutory Regulation',
    clause: 'IRDAI_CIR_2024_012',
    page: 3,
    jurisdiction: 'IN',
    criteria: 'Every health insurer or TPA shall communicate decision on pre-authorization request within one hour of receipt.',
  },
];

export const PoliciesPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [policies, setPolicies] = useState<PolicyItem[]>(DEFAULT_POLICIES);
  const [compareList, setCompareList] = useState<PolicyItem[]>([]);

  useEffect(() => {
    if (!search.trim()) {
      setPolicies(DEFAULT_POLICIES);
      return;
    }
    fetch(`/api/v1/policies/search?query=${encodeURIComponent(search)}&jurisdiction=IN&k=6`)
      .then((r) => (r.ok ? r.json() : null))
      .then((results) => {
        if (results && results.length > 0) {
          setPolicies(
            results.map((r: any) => ({
              issuer: r.issuer,
              code: r.section || 'CLAUSE',
              procedure: r.title,
              rate: 'India Policy Clause',
              clause: r.clause_id,
              page: r.page || 1,
              jurisdiction: r.jurisdiction || 'IN',
              criteria: r.text,
            }))
          );
        } else {
          setPolicies(
            DEFAULT_POLICIES.filter(
              (p) =>
                p.procedure.toLowerCase().includes(search.toLowerCase()) ||
                p.code.toLowerCase().includes(search.toLowerCase()) ||
                p.criteria.toLowerCase().includes(search.toLowerCase())
            )
          );
        }
      })
      .catch(() => {
        setPolicies(
          DEFAULT_POLICIES.filter(
            (p) =>
              p.procedure.toLowerCase().includes(search.toLowerCase()) ||
              p.code.toLowerCase().includes(search.toLowerCase()) ||
              p.criteria.toLowerCase().includes(search.toLowerCase())
          )
        );
      });
  }, [search]);

  const toggleCompare = (item: PolicyItem) => {
    setCompareList((prev) => {
      if (prev.some((x) => x.clause === item.clause)) {
        return prev.filter((x) => x.clause !== item.clause);
      }
      return [...prev.slice(-1), item];
    });
  };

  return (
    <div className="space-y-8">
      <div className="bg-[var(--color-surface)] p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight flex items-center gap-2.5">
            <BookOpen size={22} className="text-[var(--color-accent)]" />
            <span>Regulatory &amp; Benefit Packages Explorer</span>
          </h1>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Search indexed NHA AB PM-JAY package rules, rate cards, and IRDAI cashless master circulars.
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-3 text-[var(--color-ink-muted)]" />
          <input
            type="text"
            placeholder="Search package code, clause, or procedure..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] transition"
          />
        </div>
      </div>

      {/* Two-Clause Compare Panel */}
      {compareList.length > 0 && (
        <Card className="space-y-4 border-[var(--color-accent)]" padding="default">
          <div className="flex justify-between items-center border-b border-[var(--color-border-subtle)] pb-3">
            <span className="text-sm font-bold text-[var(--color-accent)] flex items-center gap-2">
              <GitCompare size={16} />
              <span>Clause Side-by-Side Compare ({compareList.length}/2)</span>
            </span>
            <button type="button" onClick={() => setCompareList([])} className="text-xs text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] flex items-center gap-1">
              <X size={14} /> Clear
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {compareList.map((c) => (
              <div key={c.clause} className="p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <strong className="text-[var(--color-accent)] font-mono">{c.clause}</strong>
                  <span className="text-[var(--color-ink-muted)]">p.{c.page}</span>
                </div>
                <div className="font-bold text-[var(--color-ink)]">{c.procedure}</div>
                <p className="text-[var(--color-ink-secondary)] leading-relaxed">{c.criteria}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {policies.map((p, i) => {
          const isCompared = compareList.some((x) => x.clause === p.clause);
          return (
            <Card key={i} elevation="raised" className="space-y-4 flex flex-col justify-between" padding="default">
              <div className="space-y-3">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[var(--color-accent)] block">{p.issuer}</span>
                    <h2 className="text-base font-bold text-[var(--color-ink)] mt-0.5">{p.procedure}</h2>
                  </div>
                  <span className="font-mono text-xs font-bold bg-[var(--color-surface-subtle)] px-2.5 py-1 rounded-lg border border-[var(--color-border)] shrink-0">
                    {p.code}
                  </span>
                </div>

                <p className="text-xs text-[var(--color-ink-secondary)] leading-relaxed">{p.criteria}</p>
              </div>

              <div className="pt-4 border-t border-[var(--color-border-subtle)] flex flex-wrap justify-between items-center gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-[var(--color-ink)]">{p.rate}</span>
                  <CitationChip clauseId={p.clause} page={p.page} policyDoc={p.issuer} excerpt={p.criteria} />
                </div>
                <Button variant={isCompared ? 'primary' : 'outline'} size="sm" onClick={() => toggleCompare(p)}>
                  {isCompared ? 'Selected' : 'Compare'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
