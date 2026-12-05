import React, { useState } from 'react';
import { Clock, ShieldCheck, CheckCircle2, TrendingUp, BarChart3, Table as TableIcon, Download } from 'lucide-react';
import { Card } from '../ui/Card.tsx';
import { Button } from '../ui/Button.tsx';

export const AnalyticsDashboard: React.FC = () => {
  const [showTableAlt, setShowTableAlt] = useState(false);

  const procedures = [
    { name: 'Total Knee Replacement (BM014)', count: 42, avgMin: 41, rate: '95%', pct: 95 },
    { name: 'Cataract Phacoemulsification (OP002)', count: 86, avgMin: 22, rate: '98%', pct: 98 },
    { name: 'Coronary Angioplasty PTCA (CA001)', count: 34, avgMin: 34, rate: '91%', pct: 91 },
    { name: 'Hemodialysis Repeat Session (NE005)', count: 110, avgMin: 14, rate: '99%', pct: 99 },
    { name: 'Caesarean Section Delivery (OB003)', count: 28, avgMin: 29, rate: '93%', pct: 93 },
  ];

  const exportCsv = () => {
    const csv = ['Procedure,Cases,AvgMinutes,ApprovalRate', ...procedures.map((p) => `"${p.name}",${p.count},${p.avgMin},${p.rate}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'authpilot_analytics.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-[var(--color-surface)] p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight flex items-center gap-2.5">
            <BarChart3 size={22} className="text-[var(--color-accent)]" />
            <span>Hospital Desk Analytics &amp; SLA Performance</span>
          </h1>
          <p className="text-xs text-[var(--color-ink-muted)]">
            IRDAI 1-hour cashless SLA metrics across NHA AB PM-JAY and private insurers (Synthetic demo data)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => setShowTableAlt(!showTableAlt)} leftIcon={<TableIcon size={14} />}>
            {showTableAlt ? 'Show Visual Bars' : 'Accessible Table View'}
          </Button>
          <Button variant="primary" size="sm" onClick={exportCsv} leftIcon={<Download size={14} />}>
            Export CSV
          </Button>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card elevation="raised" className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-ink-muted)] uppercase">Cashless Approval</span>
            <TrendingUp size={16} className="text-[var(--color-success)]" />
          </div>
          <div className="text-3xl font-black text-[var(--color-ink)]">92.4%</div>
          <span className="text-xs font-bold text-[var(--color-success)]">+4.2% vs prior period</span>
        </Card>

        <Card elevation="raised" className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-ink-muted)] uppercase">Avg Turnaround</span>
            <Clock size={16} className="text-[var(--color-accent)]" />
          </div>
          <div className="text-3xl font-black text-[var(--color-ink)]">38 min</div>
          <span className="text-xs font-bold text-[var(--color-accent)]">IRDAI 1-hr SLA compliant</span>
        </Card>

        <Card elevation="raised" className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-ink-muted)] uppercase">PM-JAY Auto-Match</span>
            <CheckCircle2 size={16} className="text-[var(--color-success)]" />
          </div>
          <div className="text-3xl font-black text-[var(--color-ink)]">98.1%</div>
          <span className="text-xs text-[var(--color-ink-muted)]">5 Pilot Packages Grounded</span>
        </Card>

        <Card elevation="raised" className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-[var(--color-ink-muted)] uppercase">Strict Grounding</span>
            <ShieldCheck size={16} className="text-[var(--color-accent)]" />
          </div>
          <div className="text-3xl font-black text-[var(--color-ink)]">100%</div>
          <span className="text-xs font-bold text-[var(--color-accent)]">0% Fabricated Clauses</span>
        </Card>
      </div>

      {/* Breakdown Card */}
      <Card elevation="raised" className="space-y-5" padding="spacious">
        <h2 className="text-base font-bold text-[var(--color-ink)]">
          Pilot Procedure Volume &amp; Turnaround Distribution
        </h2>

        {!showTableAlt ? (
          <div className="space-y-4">
            {procedures.map((proc) => (
              <div
                key={proc.name}
                className="p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] space-y-2.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[var(--color-ink)] text-sm">{proc.name}</span>
                  <div className="flex items-center gap-5 text-[var(--color-ink-secondary)]">
                    <span><strong>{proc.count}</strong> cases</span>
                    <span>Avg <strong>{proc.avgMin}m</strong></span>
                    <span className="font-extrabold text-[var(--color-success)]">{proc.rate} Cashless</span>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--color-surface-raised)] overflow-hidden">
                  <div className="h-full rounded-full bg-[var(--color-accent)]" style={{ width: `${proc.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-[11px] font-bold uppercase text-[var(--color-ink-muted)]">
                  <th className="py-3 px-4">Procedure</th>
                  <th className="py-3 px-4">Volume</th>
                  <th className="py-3 px-4">Avg Turnaround</th>
                  <th className="py-3 px-4">Cashless Approval</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle)]">
                {procedures.map((p) => (
                  <tr key={p.name}>
                    <td className="py-3 px-4 font-bold text-[var(--color-ink)]">{p.name}</td>
                    <td className="py-3 px-4">{p.count} cases</td>
                    <td className="py-3 px-4">{p.avgMin} minutes</td>
                    <td className="py-3 px-4 font-bold text-[var(--color-success)]">{p.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};
