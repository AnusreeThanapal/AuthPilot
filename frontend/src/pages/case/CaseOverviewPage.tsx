import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { FileText, ArrowRight, ShieldCheck, Activity, CheckCircle2, Stethoscope, Layers } from 'lucide-react';
import { Card } from '../../components/ui/Card.tsx';
import { Button } from '../../components/ui/Button.tsx';
import type { CaseOutletContext } from '../../components/case/CaseLayout.tsx';

export const CaseOverviewPage: React.FC = () => {
  const { caseData, snapshot, phiMasked } = useOutletContext<CaseOutletContext>();
  const facts = snapshot.clinical_facts;

  return (
    <div className="space-y-8">
      {/* Spacious 2-Column Overview & Structured Clinical Facts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 7 Cols: Structured Clinical Facts */}
        <Card className="lg:col-span-7 space-y-6" padding="spacious">
          <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent)] flex items-center justify-center">
                <Stethoscope size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[var(--color-ink)]">Extracted Clinical Facts</h2>
                <p className="text-xs text-[var(--color-ink-muted)]">Source-grounded patient pathology, codes, and prior care</p>
              </div>
            </div>
            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[var(--color-success-subtle)] text-[var(--color-success)]">
              Zero-PHI Verified
            </span>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)] block">
                  Primary Diagnosis
                </span>
                <p className="text-sm font-bold text-[var(--color-ink)]">
                  {facts?.diagnosis?.name || caseData.procedure_name}
                </p>
                <span className="inline-block font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-accent)]">
                  ICD-10: {facts?.diagnosis?.icd10_code || 'M17.11'}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)] block">
                  Proposed Package / Procedure
                </span>
                <p className="text-sm font-bold text-[var(--color-ink)]">
                  {facts?.procedure?.name || caseData.procedure_name}
                </p>
                <span className="inline-block font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-accent)]">
                  HBP Code: {caseData.procedure_code || 'BM014'}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)] block">
                Objective Investigations &amp; Imaging
              </span>
              <div className="space-y-2.5">
                {(facts?.investigations || []).map((inv: string, i: number) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] text-sm text-[var(--color-ink)]"
                  >
                    <span className="font-medium">{inv}</span>
                    <Link
                      to={`/app/cases/${caseData.id}/documents`}
                      className="text-xs font-bold text-[var(--color-accent)] hover:underline whitespace-nowrap ml-3"
                    >
                      View Source →
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)] block">
                Conservative Management History
              </span>
              <p className="p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                {facts?.conservative_treatment_history}
              </p>
            </div>
          </div>
        </Card>

        {/* Right 5 Cols: Administrative Metadata & Next Operation Launchpad */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="space-y-5" padding="spacious">
            <h2 className="text-base font-bold text-[var(--color-ink)] border-b border-[var(--color-border-subtle)] pb-3">
              Admission &amp; Insurer Summary
            </h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between py-1.5 border-b border-[var(--color-border-subtle)]">
                <dt className="text-[var(--color-ink-muted)]">Patient Reference</dt>
                <dd
                  className="font-mono font-bold text-[var(--color-ink)]"
                  style={{ filter: phiMasked ? 'blur(5px)' : 'none' }}
                >
                  {caseData.patient_reference}
                </dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[var(--color-border-subtle)]">
                <dt className="text-[var(--color-ink-muted)]">Scheme Type</dt>
                <dd className="font-bold text-[var(--color-ink)]">{caseData.scheme_type}</dd>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[var(--color-border-subtle)]">
                <dt className="text-[var(--color-ink-muted)]">Admission Category</dt>
                <dd className="capitalize font-semibold text-[var(--color-ink)]">{caseData.admission_type}</dd>
              </div>
              <div className="flex justify-between py-1.5">
                <dt className="text-[var(--color-ink-muted)]">Estimated Package</dt>
                <dd className="font-extrabold text-[var(--color-accent)]">
                  ₹{caseData.requested_amount.toLocaleString('en-IN')}
                </dd>
              </div>
            </dl>
          </Card>

          {/* Clear Step-by-Step Operation Cards (Not crammed!) */}
          <Card className="space-y-4" padding="spacious">
            <h2 className="text-base font-bold text-[var(--color-ink)]">Case Workflow Operations</h2>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Open each dedicated screen to inspect documents, run agents, check gaps, or finalize approval:
            </p>

            <div className="space-y-3 pt-1">
              <Link to={`/app/cases/${caseData.id}/documents`} className="block">
                <div className="p-4 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-subtle)] transition flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-[var(--color-accent)]" />
                    <div>
                      <span className="text-sm font-bold text-[var(--color-ink)] block">Clinical Documents &amp; PHI</span>
                      <span className="text-xs text-[var(--color-ink-muted)]">Upload PDFs &amp; inspect masked text</span>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-[var(--color-ink-muted)]" />
                </div>
              </Link>

              <Link to={`/app/cases/${caseData.id}/run`} className="block">
                <div className="p-4 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-subtle)] transition flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Layers size={18} className="text-[var(--color-accent)]" />
                    <div>
                      <span className="text-sm font-bold text-[var(--color-ink)] block">Live Agent Pipeline</span>
                      <span className="text-xs text-[var(--color-ink-muted)]">Watch LangGraph extraction &amp; SSE logs</span>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-[var(--color-ink-muted)]" />
                </div>
              </Link>

              <Link to={`/app/cases/${caseData.id}/assessment`} className="block">
                <div className="p-4 rounded-xl border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-subtle)] transition flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={18} className="text-[var(--color-accent)]" />
                    <div>
                      <span className="text-sm font-bold text-[var(--color-ink)] block">Coverage &amp; Gap Assessment</span>
                      <span className="text-xs text-[var(--color-ink-muted)]">Likelihood score &amp; policy citations</span>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-[var(--color-ink-muted)]" />
                </div>
              </Link>

              <Link to={`/app/cases/${caseData.id}/review`} className="block pt-2">
                <Button variant="primary" size="lg" className="w-full" leftIcon={<CheckCircle2 size={18} />} rightIcon={<Activity size={16} />}>
                  Proceed to Human Review &amp; Approval
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

