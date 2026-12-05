import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileCheck2, Search, Download, Clock, ShieldCheck, User } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { StatusPill } from '../components/ui/StatusPill.tsx';

interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  actorType: 'agent' | 'human';
  eventType: string;
  caseId: string;
  summary: string;
}

const AUDIT_EVENTS: AuditEntry[] = [
  { id: 'AUD_901', timestamp: '2026-12-05 09:24:12', actor: 'Dr. Rajesh Nair (Reviewer)', actorType: 'human', eventType: 'HUMAN_REVIEW_APPROVE', caseId: 'CASE_IND_003', summary: 'Approved Coronary Angioplasty (CA001) after verifying CAG stenosis > 85%.' },
  { id: 'AUD_900', timestamp: '2026-12-05 09:22:08', actor: 'CitationVerifierNode', actorType: 'agent', eventType: 'VERIFICATION_PASSED', caseId: 'CASE_IND_001', summary: 'All 4 clinical justification sentences strictly matched PMJAY_HBP_2022_01_CHK_005.' },
  { id: 'AUD_899', timestamp: '2026-12-05 09:19:45', actor: 'DeIDGateway', actorType: 'agent', eventType: 'PHI_SCRUBBED', caseId: 'CASE_IND_002', summary: 'Masked 3 direct patient identifiers before LLM extraction.' },
  { id: 'AUD_898', timestamp: '2026-12-05 09:14:30', actor: 'Priya Sharma (Desk)', actorType: 'human', eventType: 'DOCUMENT_UPLOADED', caseId: 'CASE_IND_005', summary: 'Uploaded obstetric ultrasound and emergency LSCS clinical summary.' },
  { id: 'AUD_897', timestamp: '2026-12-05 09:05:11', actor: 'PolicyRetrieverNode', actorType: 'agent', eventType: 'POLICY_CLAUSES_INDEXED', caseId: 'CASE_IND_001', summary: 'Retrieved 5 India-jurisdiction clauses from PM-JAY HBP 2.2 & IRDAI Circular 2024.' },
  { id: 'AUD_896', timestamp: '2026-12-04 18:42:01', actor: 'Dr. Rajesh Nair (Reviewer)', actorType: 'human', eventType: 'HUMAN_REVIEW_REJECT', caseId: 'CASE_IND_012', summary: 'Returned case to desk due to missing A-scan biometry signature.' },
];

export const AuditPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [actorFilter, setActorFilter] = useState<'all' | 'human' | 'agent'>('all');

  const filtered = AUDIT_EVENTS.filter((ev) => {
    const matchText =
      ev.caseId.toLowerCase().includes(search.toLowerCase()) ||
      ev.eventType.toLowerCase().includes(search.toLowerCase()) ||
      ev.summary.toLowerCase().includes(search.toLowerCase()) ||
      ev.actor.toLowerCase().includes(search.toLowerCase());
    const matchActor = actorFilter === 'all' || ev.actorType === actorFilter;
    return matchText && matchActor;
  });

  const exportCsv = () => {
    const csv = [
      'id,timestamp,actor,actorType,eventType,caseId,summary',
      ...filtered.map((e) => `${e.id},${e.timestamp},"${e.actor}",${e.actorType},${e.eventType},${e.caseId},"${e.summary}"`),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'authpilot_audit_log.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="bg-[var(--color-surface)] p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight flex items-center gap-2.5">
            <FileCheck2 size={22} className="text-[var(--color-accent)]" />
            <span>Immutable Audit Trail</span>
          </h1>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Tamper-evident ledger of every PHI masking pass, agent decision, citation check, and human approval
          </p>
        </div>

        <Button variant="primary" size="md" onClick={exportCsv} leftIcon={<Download size={15} />}>
          Export Audit CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4" padding="compact">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3.5 top-3 text-[var(--color-ink-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by Case ID, actor, or event..."
            className="w-full pl-10 pr-4 py-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)]"
          />
        </div>

        <div className="flex bg-[var(--color-surface-subtle)] p-1 rounded-xl border border-[var(--color-border)]">
          {(['all', 'human', 'agent'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setActorFilter(t)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition ${
                actorFilter === t ? 'bg-[var(--color-surface)] text-[var(--color-accent)] shadow-xs' : 'text-[var(--color-ink-muted)]'
              }`}
            >
              {t === 'all' ? 'All Actors' : `${t} Actions`}
            </button>
          ))}
        </div>
      </Card>

      {/* Audit Table */}
      <div className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[var(--color-surface-subtle)] border-b border-[var(--color-border)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                <th className="py-4 px-5">Timestamp</th>
                <th className="py-4 px-5">Actor</th>
                <th className="py-4 px-5">Event Type</th>
                <th className="py-4 px-5">Case</th>
                <th className="py-4 px-5">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {filtered.map((ev) => (
                <tr key={ev.id} className="hover:bg-[var(--color-surface-subtle)] transition">
                  <td className="py-4 px-5 font-mono text-[var(--color-ink-muted)] whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={12} />
                      {ev.timestamp}
                    </span>
                  </td>
                  <td className="py-4 px-5 font-bold text-[var(--color-ink)] whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5">
                      {ev.actorType === 'human' ? (
                        <User size={13} className="text-[var(--color-accent)]" />
                      ) : (
                        <ShieldCheck size={13} className="text-[var(--color-info)]" />
                      )}
                      {ev.actor}
                    </span>
                  </td>
                  <td className="py-4 px-5 whitespace-nowrap">
                    <StatusPill
                      status={
                        ev.eventType.includes('REJECT')
                          ? 'rejected'
                          : ev.eventType.includes('APPROVE') || ev.eventType.includes('PASSED')
                          ? 'approved'
                          : 'in_progress'
                      }
                      label={ev.eventType}
                    />
                  </td>
                  <td className="py-4 px-5 whitespace-nowrap">
                    <Link to={`/app/cases/${ev.caseId}`} className="font-mono font-bold text-[var(--color-accent)] hover:underline">
                      {ev.caseId}
                    </Link>
                  </td>
                  <td className="py-4 px-5 text-[var(--color-ink-secondary)]">{ev.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

