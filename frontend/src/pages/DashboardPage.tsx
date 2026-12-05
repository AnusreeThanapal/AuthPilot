import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  Plus,
  Clock,
  AlertTriangle,
  ShieldCheck,
  ChevronRight,
  CheckCircle2,
  Activity,
  FileCheck2,
  BookOpen,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Card } from '../components/ui/Card.tsx';
import { StatusPill } from '../components/ui/StatusPill.tsx';
import { SEEDED_CASES } from '../data/mockCases.ts';
import type { ShellOutletContext } from '../components/shell/AppShell.tsx';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { phiMasked } = useOutletContext<ShellOutletContext>();
  const role = user?.role || 'desk';

  const stats = [
    { label: 'Total Cases Queue', val: String(SEEDED_CASES.length), sub: 'Synthetic demo dataset', to: '/app/cases' },
    { label: 'Awaiting Review', val: String(SEEDED_CASES.filter((c) => c.status === 'awaiting_review').length), sub: 'Human sign-off required', to: '/app/cases?status=awaiting_review' },
    { label: 'In Progress', val: String(SEEDED_CASES.filter((c) => c.status === 'in_progress').length), sub: 'Agent extraction running', to: '/app/cases?status=in_progress' },
    { label: 'Approved Ready', val: String(SEEDED_CASES.filter((c) => c.status === 'approved').length), sub: 'IRDAI 1-hr SLA met', to: '/app/cases?status=approved' },
  ];

  const priorityCases = SEEDED_CASES.slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Welcome & Role Header Card */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 bg-[var(--color-surface)] p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] shadow-sm">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--color-accent)]">
              {role.toUpperCase()} OVERVIEW
            </span>
            <span className="text-[11px] bg-[var(--color-accent-subtle)] text-[var(--color-accent)] font-bold px-2.5 py-0.5 rounded-full border border-[var(--color-accent)]/25">
              NHA PM-JAY &amp; IRDAI
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--color-ink)] tracking-tight">
            Welcome back, {user?.name || 'Hospital Desk'}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-ink-muted)]">
            {role === 'desk' && 'Prepare cashless pre-authorizations, upload diagnostic documents, and verify missing gaps.'}
            {role === 'reviewer' && 'Review AI-cited medical necessity narratives and finalize pre-auth approvals under 1 hour.'}
            {role === 'admin' && 'Monitor retrieval index health, model versions, RBAC staff roles, and audit events.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <Link to="/app/cases">
            <Button variant="outline" size="md">Open Full Queue</Button>
          </Link>
          <Link to="/app/cases/new">
            <Button variant="primary" size="md" leftIcon={<Plus size={16} />}>
              New Pre-Auth Case
            </Button>
          </Link>
        </div>
      </div>

      {/* Clickable KPI Stat Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => (
          <Link key={idx} to={s.to} className="block">
            <Card elevation="raised" interactive className="space-y-2 h-full">
              <span className="text-xs font-bold text-[var(--color-ink-muted)] uppercase tracking-wider block">
                {s.label}
              </span>
              <div className="text-3xl font-black text-[var(--color-ink)] tracking-tight">{s.val}</div>
              <span className="text-xs text-[var(--color-accent)] font-semibold block">{s.sub} →</span>
            </Card>
          </Link>
        ))}
      </div>

      {/* Main Two-Column Spacious Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 8 Cols: Priority Queue Preview */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-[var(--color-ink)] flex items-center gap-2">
              <Clock size={17} className="text-[var(--color-accent)]" />
              <span>
                {role === 'reviewer' ? 'Awaiting Your Medical Sign-Off' : 'Priority Pre-Auth Queue'}
              </span>
            </h2>
            <Link to="/app/cases" className="text-xs font-bold text-[var(--color-accent)] hover:underline flex items-center gap-1">
              <span>View All {SEEDED_CASES.length} Cases</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-sm divide-y divide-[var(--color-border-subtle)] overflow-hidden">
            {priorityCases.map((c) => (
              <Link
                key={c.id}
                to={role === 'reviewer' ? `/app/cases/${c.id}/review` : `/app/cases/${c.id}`}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--color-surface-subtle)] transition block"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[var(--color-accent)]">{c.id}</span>
                    <span
                      className="text-xs font-bold text-[var(--color-ink)]"
                      style={{ filter: phiMasked ? 'blur(4px)' : 'none' }}
                    >
                      {c.patient_reference}
                    </span>
                    <StatusPill status={c.status} size="sm" />
                  </div>
                  <p className="text-sm font-semibold text-[var(--color-ink-secondary)]">{c.procedure_name}</p>
                </div>

                <div className="flex items-center gap-5 text-xs sm:text-right shrink-0">
                  <div>
                    <span className="font-extrabold text-[var(--color-ink)] block">
                      ₹{c.requested_amount.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-[var(--color-ink-muted)] block">{c.insurer_or_scheme}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent)]/20">
                    {role === 'reviewer' ? 'Review →' : 'Open →'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right 4 Cols: Separate Operation Shortcuts & Gaps */}
        <div className="lg:col-span-4 space-y-6">
          <Card elevation="raised" className="space-y-4 border-[var(--color-warning)]/40" padding="default">
            <div className="flex items-center gap-2 text-[var(--color-warning)] font-bold text-sm">
              <AlertTriangle size={17} />
              <span>Flagged Document Gaps</span>
            </div>
            <div className="space-y-3">
              <Link to="/app/cases/CASE_IND_002/assessment" className="block p-3.5 rounded-xl bg-[var(--color-warning-subtle)]/50 border border-[var(--color-warning)]/30 hover:border-[var(--color-warning)] transition space-y-1">
                <span className="text-xs font-bold text-[var(--color-ink)] block">Biometry &amp; IOL Calculation</span>
                <span className="text-[11px] text-[var(--color-warning)] font-semibold block">CASE_IND_002 (Cataract) →</span>
              </Link>
              <Link to="/app/cases/CASE_IND_001/assessment" className="block p-3.5 rounded-xl bg-[var(--color-warning-subtle)]/50 border border-[var(--color-warning)]/30 hover:border-[var(--color-warning)] transition space-y-1">
                <span className="text-xs font-bold text-[var(--color-ink)] block">Pre-Anaesthetic Check (PAC)</span>
                <span className="text-[11px] text-[var(--color-warning)] font-semibold block">CASE_IND_001 (Knee) →</span>
              </Link>
            </div>
          </Card>

          <Card elevation="raised" className="space-y-4" padding="default">
            <h3 className="text-sm font-bold text-[var(--color-ink)] flex items-center gap-2">
              <ShieldCheck size={16} className="text-[var(--color-accent)]" />
              <span>Dedicated Operations</span>
            </h3>
            <div className="space-y-2.5 text-xs">
              <Link to="/app/policies" className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-surface-subtle)] hover:bg-[var(--color-accent-subtle)] transition font-semibold text-[var(--color-ink)]">
                <span className="flex items-center gap-2"><BookOpen size={14} className="text-[var(--color-accent)]" /> Search PM-JAY &amp; IRDAI Policies</span>
                <ChevronRight size={14} />
              </Link>
              {(role === 'reviewer' || role === 'admin') && (
                <Link to="/app/audit" className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-surface-subtle)] hover:bg-[var(--color-accent-subtle)] transition font-semibold text-[var(--color-ink)]">
                  <span className="flex items-center gap-2"><FileCheck2 size={14} className="text-[var(--color-accent)]" /> Audit Trail Explorer</span>
                  <ChevronRight size={14} />
                </Link>
              )}
              {role === 'admin' && (
                <Link to="/app/admin/system" className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-surface-subtle)] hover:bg-[var(--color-accent-subtle)] transition font-semibold text-[var(--color-ink)]">
                  <span className="flex items-center gap-2"><Activity size={14} className="text-[var(--color-accent)]" /> System Health &amp; Models</span>
                  <ChevronRight size={14} />
                </Link>
              )}
              <Link to="/app/cases/CASE_IND_001/export" className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-surface-subtle)] hover:bg-[var(--color-accent-subtle)] transition font-semibold text-[var(--color-ink)]">
                <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[var(--color-accent)]" /> Export NHCX FHIR Claim</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
