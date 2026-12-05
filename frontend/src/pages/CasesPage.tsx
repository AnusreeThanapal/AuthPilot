import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useOutletContext, useNavigate } from 'react-router-dom';
import { Search, Plus, Eye, CheckSquare } from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';
import { StatusPill } from '../components/ui/StatusPill.tsx';
import { SEEDED_CASES } from '../data/mockCases.ts';
import type { Case } from '../types.ts';
import type { ShellOutletContext } from '../components/shell/AppShell.tsx';

export const CasesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { phiMasked } = useOutletContext<ShellOutletContext>();
  const navigate = useNavigate();

  const [cases, setCases] = useState<Case[]>(SEEDED_CASES);
  const [search, setSearch] = useState('');
  const [selectedScheme, setSelectedScheme] = useState<'ALL' | 'PM_JAY' | 'COMMERCIAL'>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>(searchParams.get('status') || 'ALL');
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  useEffect(() => {
    const statusParam = searchParams.get('status');
    if (statusParam) setSelectedStatus(statusParam);
  }, [searchParams]);

  useEffect(() => {
    fetch('/api/v1/cases')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.length > 0) {
          // Exclude repeated pytest harness rows while preserving real user-created cases
          const realCases = data.filter(
            (c: Case) => !c.id.startsWith('CASE_TEST_API_') && !c.id.startsWith('CASE_INT_DEMO_')
          );
          const uniqueIds = new Set(realCases.map((c: Case) => c.id));
          const nonDupes = SEEDED_CASES.filter((c) => !uniqueIds.has(c.id));
          setCases([...realCases, ...nonDupes]);
        }
      })
      .catch(() => {});
  }, []);

  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.patient_reference.toLowerCase().includes(search.toLowerCase()) ||
      c.procedure_name.toLowerCase().includes(search.toLowerCase()) ||
      c.insurer_or_scheme.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase());

    const matchesScheme = selectedScheme === 'ALL' || c.scheme_type === selectedScheme;
    const matchesStatus = selectedStatus === 'ALL' || c.status === selectedStatus;

    return matchesSearch && matchesScheme && matchesStatus;
  });

  // J/K + Enter keyboard navigation on the queue
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === 'INPUT' || target?.tagName === 'SELECT') return;
      if (filteredCases.length === 0) return;

      if (e.key === 'j' || e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedIndex((i) => Math.min(i + 1, filteredCases.length - 1));
      } else if (e.key === 'k' || e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && filteredCases[focusedIndex]) {
        navigate(`/app/cases/${filteredCases[focusedIndex].id}`);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filteredCases, focusedIndex, navigate]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[var(--color-surface)] p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] shadow-sm">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight">
            Prior-Authorization Cases Queue
          </h1>
          <p className="text-xs text-[var(--color-ink-muted)]">
            {cases.length} unique synthetic demo cases across 5 Indian pilot procedures • Use{' '}
            <kbd className="font-mono px-1.5 py-0.5 rounded bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">J</kbd> /{' '}
            <kbd className="font-mono px-1.5 py-0.5 rounded bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">K</kbd> +{' '}
            <kbd className="font-mono px-1.5 py-0.5 rounded bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">Enter</kbd> to navigate
          </p>
        </div>

        <Link to="/app/cases/new">
          <Button variant="primary" size="md" leftIcon={<Plus size={16} />}>
            New Pre-Auth Case
          </Button>
        </Link>
      </div>

      {/* Filter & Saved Views Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-[var(--color-surface)] p-4 sm:p-5 rounded-2xl border border-[var(--color-border)] shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3.5 top-3 text-[var(--color-ink-muted)]" />
          <input
            type="text"
            placeholder="Search by Patient Ref, Procedure, Insurer or Case ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-[var(--color-surface-subtle)] p-1 rounded-xl border border-[var(--color-border)]">
            {(['ALL', 'PM_JAY', 'COMMERCIAL'] as const).map((scheme) => (
              <button
                key={scheme}
                type="button"
                onClick={() => setSelectedScheme(scheme)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                  selectedScheme === scheme
                    ? 'bg-[var(--color-surface)] text-[var(--color-accent)] shadow-xs'
                    : 'text-[var(--color-ink-muted)]'
                }`}
              >
                {scheme === 'ALL' ? 'All Schemes' : scheme === 'PM_JAY' ? 'NHA PM-JAY' : 'Private TPA'}
              </button>
            ))}
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3.5 py-2 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs font-bold text-[var(--color-ink)] outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="awaiting_review">Awaiting Review</option>
            <option value="in_progress">In Progress</option>
            <option value="approved">Approved</option>
            <option value="draft">Draft</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Spacious Data Table */}
      <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border)] text-[11px] font-bold text-[var(--color-ink-muted)] uppercase tracking-wider">
                <th className="py-3.5 px-3">Case ID</th>
                <th className="py-3.5 px-3">Patient Ref</th>
                <th className="py-3.5 px-3">Procedure &amp; Code</th>
                <th className="py-3.5 px-3">Payer / Scheme</th>
                <th className="py-3.5 px-3">Amount</th>
                <th className="py-3.5 px-3">Status</th>
                <th className="py-3.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {filteredCases.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-sm text-[var(--color-ink-muted)]">
                    No cases match the active filters.
                  </td>
                </tr>
              ) : (
                filteredCases.map((c, idx) => (
                  <tr
                    key={c.id}
                    onClick={() => setFocusedIndex(idx)}
                    className={`transition duration-150 ${
                      focusedIndex === idx
                        ? 'bg-[var(--color-accent-subtle)]/40'
                        : 'hover:bg-[var(--color-surface-subtle)]'
                    }`}
                  >
                    <td className="py-3.5 px-3 font-mono font-bold text-[var(--color-accent)] whitespace-nowrap">
                      <Link to={`/app/cases/${c.id}`} className="hover:underline">
                        {c.id}
                      </Link>
                    </td>
                    <td
                      className="py-3.5 px-3 font-bold text-[var(--color-ink)] whitespace-nowrap"
                      style={{ filter: phiMasked ? 'blur(4px)' : 'none' }}
                    >
                      {c.patient_reference}
                    </td>
                    <td className="py-3.5 px-3 font-medium text-[var(--color-ink)] max-w-[190px]">
                      <div className="truncate" title={c.procedure_name}>{c.procedure_name}</div>
                      {c.procedure_code && (
                        <span className="inline-block mt-0.5 font-mono text-[10px] bg-[var(--color-surface-subtle)] px-1.5 py-0.5 rounded text-[var(--color-ink-muted)] border border-[var(--color-border)]">
                          {c.procedure_code}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[11px] font-bold ${
                          c.scheme_type === 'PM_JAY'
                            ? 'bg-[var(--color-accent-subtle)] text-[var(--color-accent)]'
                            : 'bg-[var(--color-surface-subtle)] text-[var(--color-ink-secondary)] border border-[var(--color-border-subtle)]'
                        }`}
                      >
                        {c.insurer_or_scheme}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-extrabold text-[var(--color-ink)] whitespace-nowrap">
                      ₹{c.requested_amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <StatusPill status={c.status} size="sm" />
                    </td>
                    <td className="py-3.5 px-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Link to={`/app/cases/${c.id}`}>
                          <Button variant="secondary" size="sm" leftIcon={<Eye size={12} />}>
                            Open
                          </Button>
                        </Link>
                        <Link to={`/app/cases/${c.id}/review`}>
                          <Button variant="primary" size="sm" leftIcon={<CheckSquare size={12} />}>
                            Review
                          </Button>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3.5 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] flex justify-between items-center text-xs text-[var(--color-ink-muted)]">
          <span>
            Showing <strong>{filteredCases.length}</strong> of <strong>{cases.length}</strong> cases
          </span>
          <span>Synthetic demo data • Zero real PHI</span>
        </div>
      </div>
    </div>
  );
};
