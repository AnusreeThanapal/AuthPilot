import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Clock, 
  AlertTriangle, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Card } from '../components/ui/Card.tsx';
import { StatusPill } from '../components/ui/StatusPill.tsx';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const role = user?.role || 'desk';

  const stats = [
    { label: 'Active Queue', val: '15', sub: '5 awaiting human review', color: 'var(--color-accent)' },
    { label: 'IRDAI 1-Hour SLA', val: '94%', sub: 'Turnaround compliance', color: 'var(--color-success)' },
    { label: 'Approval Likelihood', val: '88%', sub: 'Across 5 pilot packages', color: 'var(--color-accent)' },
    { label: 'Information Gaps', val: '2', sub: 'Missing clinical evidence', color: 'var(--color-warning)' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome & Role Action Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[var(--color-surface)] p-6 rounded-3xl border border-[var(--color-border)] shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--color-accent)]">
              Hospital Portal • {role.toUpperCase()} WORKSPACE
            </span>
            <span className="text-[10px] bg-[var(--color-accent-subtle)] text-[var(--color-accent)] font-bold px-2 py-0.5 rounded-full border border-[var(--color-accent)]/20">
              NHA PM-JAY &amp; IRDAI
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight">
            Welcome back, {user?.name || 'Healthcare Officer'}
          </h1>
          <p className="text-xs text-[var(--color-ink-muted)]">
            {role === 'desk' && 'Prepare, extract, and ground cashless pre-authorization requests for attending physicians.'}
            {role === 'reviewer' && 'Verify clinical citations and issue medical pre-authorization approvals within the 1-hour SLA.'}
            {role === 'admin' && 'Monitor deterministic LLM agent nodes, FHIR claim exports, and hospital audit compliance.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/app/cases/new">
            <Button variant="primary" size="md" leftIcon={<Plus size={16} />}>
              New Pre-Auth Case
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, idx) => (
          <Card key={idx} elevation="raised" className="space-y-2">
            <span className="text-xs font-bold text-[var(--color-ink-muted)] uppercase tracking-wider block">
              {s.label}
            </span>
            <div className="text-3xl font-black text-[var(--color-ink)] tracking-tight">
              {s.val}
            </div>
            <span className="text-[11px] text-[var(--color-ink-secondary)] font-medium block">
              {s.sub}
            </span>
          </Card>
        ))}
      </div>

      {/* Main Workspace Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Urgent Priority Queue */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-[var(--color-ink)] flex items-center gap-2">
              <Clock size={16} className="text-[var(--color-accent)]" />
              <span>Priority Cashless Cases (SLA Ranked)</span>
            </h2>
            <Link to="/app/cases" className="text-xs font-bold text-[var(--color-accent)] hover:underline flex items-center gap-1">
              <span>View All 15 Cases</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-xs divide-y divide-[var(--color-border)] overflow-hidden">
            {[
              {
                id: 'CASE_IND_001',
                patient: 'SYNTHETIC-PT-01',
                proc: 'Total Knee Replacement (BM014)',
                payer: 'NHA AB PM-JAY',
                amount: '₹80,000',
                status: 'ready_for_review',
                sla: '18 min left',
              },
              {
                id: 'CASE_IND_002',
                patient: 'SYNTHETIC-PT-02',
                proc: 'Cataract Phacoemulsification (OP002)',
                payer: 'Star Health Optima',
                amount: '₹38,000',
                status: 'in_progress',
                sla: '32 min left',
              },
              {
                id: 'CASE_IND_003',
                patient: 'SYNTHETIC-PT-03',
                proc: 'Coronary Angioplasty PTCA (CA001)',
                payer: 'NHA AB PM-JAY',
                amount: '₹1,25,000',
                status: 'approved',
                sla: 'Authorized',
              },
              {
                id: 'CASE_IND_004',
                patient: 'SYNTHETIC-PT-04',
                proc: 'Hemodialysis Repeat Session (NE005)',
                payer: 'Care Health Care Supreme',
                amount: '₹4,500',
                status: 'approved',
                sla: 'Authorized',
              },
            ].map((c) => (
              <Link
                key={c.id}
                to={`/app/cases/${c.id}`}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--color-surface-subtle)] transition block"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--color-accent)]">{c.id}</span>
                    <span className="text-xs font-bold text-[var(--color-ink)]">{c.patient}</span>
                    <StatusPill status={c.status} size="sm" />
                  </div>
                  <p className="text-xs font-semibold text-[var(--color-ink-secondary)]">{c.proc}</p>
                </div>

                <div className="flex items-center gap-6 text-xs sm:text-right">
                  <div>
                    <span className="font-bold text-[var(--color-ink)] block">{c.amount}</span>
                    <span className="text-[10px] text-[var(--color-ink-muted)] block">{c.payer}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent)]/20 whitespace-nowrap">
                    {c.sla}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Column: Information Gaps & Guidelines */}
        <div className="lg:col-span-4 space-y-6">
          {/* Active Gaps Card */}
          <Card elevation="raised" className="space-y-3 border-[var(--color-warning)]/40 bg-[var(--color-warning-subtle)]/20">
            <div className="flex items-center gap-2 text-[var(--color-warning)] font-bold text-xs">
              <AlertTriangle size={16} />
              <span>Document Gaps Flagged (2)</span>
            </div>
            <p className="text-xs text-[var(--color-ink-secondary)] leading-relaxed">
              Submissions will be delayed unless required investigational tests are attached:
            </p>
            <div className="space-y-2 pt-1">
              <div className="p-2.5 bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] text-xs space-y-1">
                <span className="font-bold text-[var(--color-ink)] block">Biometry &amp; IOL Calculation Report</span>
                <span className="text-[11px] text-[var(--color-warning)] font-semibold block">Missing on CASE_IND_002 (Cataract)</span>
              </div>
              <div className="p-2.5 bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] text-xs space-y-1">
                <span className="font-bold text-[var(--color-ink)] block">Pre-Anaesthetic Check (PAC) &lt; 14 Days</span>
                <span className="text-[11px] text-[var(--color-warning)] font-semibold block">Expired on CASE_IND_001 (Knee)</span>
              </div>
            </div>
          </Card>

          {/* Pilot Guidelines Summary */}
          <Card elevation="raised" className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)] flex items-center gap-2">
              <ShieldCheck size={14} className="text-[var(--color-accent)]" />
              <span>Pilot Scope Guidelines</span>
            </h3>
            <div className="space-y-2 text-xs text-[var(--color-ink-secondary)]">
              <div className="flex justify-between py-1 border-b border-[var(--color-border)]">
                <span>Total Knee Replacement</span>
                <strong className="text-[var(--color-ink)] font-mono">BM014</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[var(--color-border)]">
                <span>Cataract Surgery Phaco</span>
                <strong className="text-[var(--color-ink)] font-mono">OP002</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[var(--color-border)]">
                <span>Coronary Angioplasty PTCA</span>
                <strong className="text-[var(--color-ink)] font-mono">CA001</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-[var(--color-border)]">
                <span>Hemodialysis Repeat</span>
                <strong className="text-[var(--color-ink)] font-mono">NE005</strong>
              </div>
              <div className="flex justify-between py-1">
                <span>Caesarean Delivery</span>
                <strong className="text-[var(--color-ink)] font-mono">OB003</strong>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
