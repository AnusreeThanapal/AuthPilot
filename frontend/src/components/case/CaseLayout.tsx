import React, { useEffect, useState } from 'react';
import { Outlet, NavLink, useParams, Link, useOutletContext } from 'react-router-dom';
import {
  ArrowLeft,
  ClipboardList,
  FileText,
  Play,
  ShieldCheck,
  CheckSquare,
  Download,
  RefreshCw,
} from 'lucide-react';
import { StatusPill } from '../ui/StatusPill.tsx';
import { Button } from '../ui/Button.tsx';
import { SEEDED_CASES, DEFAULT_SNAPSHOT_FOR_CASE } from '../../data/mockCases.ts';
import type { Case, RunStateSnapshot } from '../../types.ts';
import type { ShellOutletContext } from '../shell/AppShell.tsx';

export interface CaseOutletContext extends ShellOutletContext {
  caseData: Case;
  snapshot: RunStateSnapshot;
  setSnapshot: React.Dispatch<React.SetStateAction<RunStateSnapshot>>;
  refreshCase: () => void;
  activeRunId: string | null;
  setActiveRunId: React.Dispatch<React.SetStateAction<string | null>>;
}

export const CaseLayout: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const shellCtx = useOutletContext<ShellOutletContext>();
  const [caseData, setCaseData] = useState<Case>(() => {
    return SEEDED_CASES.find((c) => c.id === id) || SEEDED_CASES[0];
  });
  const [snapshot, setSnapshot] = useState<RunStateSnapshot>(() => DEFAULT_SNAPSHOT_FOR_CASE(caseData));
  const [activeRunId, setActiveRunId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadCaseData = () => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/v1/cases/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setCaseData(data);
          setSnapshot((prev) => ({
            ...DEFAULT_SNAPSHOT_FOR_CASE(data),
            ...prev,
          }));
        } else {
          const fallback = SEEDED_CASES.find((c) => c.id === id) || {
            ...SEEDED_CASES[0],
            id,
          };
          setCaseData(fallback);
          setSnapshot(DEFAULT_SNAPSHOT_FOR_CASE(fallback));
        }
      })
      .catch(() => {
        const fallback = SEEDED_CASES.find((c) => c.id === id) || SEEDED_CASES[0];
        setCaseData(fallback);
        setSnapshot(DEFAULT_SNAPSHOT_FOR_CASE(fallback));
      })
      .finally(() => setLoading(false));

    fetch(`/api/v1/cases/${id}/draft`)
      .then((r) => (r.ok ? r.json() : null))
      .then((draft) => {
        if (draft) {
          setSnapshot((prev) => ({ ...prev, draft }));
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadCaseData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const tabs = [
    { label: '1. Overview & Facts', path: `/app/cases/${id}`, end: true, icon: ClipboardList },
    { label: '2. Documents & PHI', path: `/app/cases/${id}/documents`, end: false, icon: FileText },
    { label: '3. Live Pipeline Run', path: `/app/cases/${id}/run`, end: false, icon: Play },
    { label: '4. Coverage & Gaps', path: `/app/cases/${id}/assessment`, end: false, icon: ShieldCheck },
    { label: '5. Review & Approve', path: `/app/cases/${id}/review`, end: false, icon: CheckSquare },
    { label: '6. Export Package', path: `/app/cases/${id}/export`, end: false, icon: Download },
  ];

  return (
    <div className="space-y-8">
      {/* Back + Case Identity Header Card */}
      <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5">
            <Link
              to="/app/cases"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-accent)] hover:underline"
            >
              <ArrowLeft size={14} />
              <span>Back to Cases Queue</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent)]/25">
                {caseData.id}
              </span>
              <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight">
                {caseData.procedure_name}
              </h1>
              <StatusPill status={caseData.status} size="md" />
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--color-ink-muted)] font-medium">
              <span>
                Patient Ref:{' '}
                <strong
                  className="text-[var(--color-ink)] font-bold"
                  style={{ filter: shellCtx.phiMasked ? 'blur(5px)' : 'none', transition: 'filter 0.2s ease' }}
                >
                  {caseData.patient_reference}
                </strong>
              </span>
              <span>•</span>
              <span>
                Payer / Scheme: <strong className="text-[var(--color-ink)] font-bold">{caseData.insurer_or_scheme}</strong>
              </span>
              <span>•</span>
              <span>
                Package Code: <strong className="font-mono text-[var(--color-ink)]">{caseData.procedure_code || 'BM014'}</strong>
              </span>
              <span>•</span>
              <span>
                Requested Amount:{' '}
                <strong className="text-[var(--color-ink)] font-extrabold">
                  ₹{caseData.requested_amount.toLocaleString('en-IN')}
                </strong>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={loadCaseData}
              isLoading={loading}
              leftIcon={<RefreshCw size={14} />}
            >
              Sync Case
            </Button>
            <Link to={`/app/cases/${id}/run`}>
              <Button variant="primary" size="md" leftIcon={<Play size={15} />}>
                Run Copilot Pipeline
              </Button>
            </Link>
          </div>
        </div>

        {/* Dedicated Separate-Page Operation Navigation Strip */}
        <nav
          aria-label="Case operation pages"
          className="flex items-center gap-2 overflow-x-auto pt-4 border-t border-[var(--color-border-subtle)]"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.path}
                to={tab.path}
                end={tab.end}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[var(--color-sidebar-bg)] text-white shadow-sm'
                      : 'bg-[var(--color-surface-subtle)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-ink)] border border-[var(--color-border-subtle)]'
                  }`
                }
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Dedicated Sub-Page Outlet */}
      <Outlet
        context={{
          ...shellCtx,
          caseData,
          snapshot,
          setSnapshot,
          refreshCase: loadCaseData,
          activeRunId,
          setActiveRunId,
        } satisfies CaseOutletContext}
      />
    </div>
  );
};

