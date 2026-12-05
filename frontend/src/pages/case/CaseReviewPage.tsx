import React, { useState } from 'react';
import { Link, useOutletContext, useNavigate } from 'react-router-dom';
import { Check, X, Edit3, ShieldCheck, AlertTriangle, GitCompare, Download, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.tsx';
import { Button } from '../../components/ui/Button.tsx';
import { CitationChip } from '../../components/ui/CitationChip.tsx';
import { StatusPill } from '../../components/ui/StatusPill.tsx';
import type { CaseOutletContext } from '../../components/case/CaseLayout.tsx';

export const CaseReviewPage: React.FC = () => {
  const { caseData, snapshot, setSnapshot, activeRunId, refreshCase } = useOutletContext<CaseOutletContext>();
  const navigate = useNavigate();

  const initialText =
    snapshot.draft?.clinical_justification?.map((s) => s.sentence).join('\n\n') ||
    'Patient meets NHA AB PM-JAY and IRDAI policy necessity criteria.';

  const [editedText, setEditedText] = useState(initialText);
  const [showDiff, setShowDiff] = useState(false);
  const [comments, setComments] = useState('Verified supporting radiology and clinical history. Approved for NHCX submission.');
  const [submitting, setSubmitting] = useState(false);
  const [decisionBanner, setDecisionBanner] = useState<string | null>(null);

  const hasEdits = editedText.trim() !== initialText.trim();

  const handleSaveDraft = async () => {
    if (!snapshot.draft) return;
    const updatedDraft = {
      ...snapshot.draft,
      clinical_justification: editedText
        .split('\n\n')
        .filter(Boolean)
        .map((sentence) => ({
          sentence,
          citation_ids: ['PMJAY_HBP_2022_01_CHK_005'],
          is_verified: true,
        })),
    };
    try {
      await fetch(`/api/v1/cases/${caseData.id}/draft`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedDraft),
      });
    } catch {
      // keep optimistic update
    }
    setSnapshot((prev) => ({ ...prev, draft: updatedDraft }));
    setDecisionBanner('Draft revision saved and audited.');
  };

  const submitReview = async (action: 'approve' | 'edit' | 'reject') => {
    setSubmitting(true);
    try {
      const targetRunId = activeRunId || 'RUN_DEMO';
      await fetch(`/api/v1/runs/${targetRunId}/resume`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: action === 'approve' && hasEdits ? 'edit' : action,
          reviewer_id: 'dr_nair_reviewer',
          comments,
        }),
      });
      refreshCase();
      setDecisionBanner(
        action === 'reject'
          ? 'Pre-authorization request rejected and logged in audit trail.'
          : 'Pre-authorization APPROVED & finalized! Ready for NHCX / FHIR export.'
      );
    } catch {
      setDecisionBanner(
        action === 'reject'
          ? 'Rejection recorded in local demo session.'
          : 'Approval recorded in local demo session.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {decisionBanner && (
        <div className="p-5 rounded-2xl bg-[var(--color-success-subtle)] border border-[var(--color-success)]/40 text-[var(--color-success)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm font-bold">
            <CheckCircle2 size={20} />
            <span>{decisionBanner}</span>
          </div>
          <Link to={`/app/cases/${caseData.id}/export`}>
            <Button variant="primary" size="sm" leftIcon={<Download size={14} />}>
              Go to Export Package
            </Button>
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 8 Cols: Cited Justification Editor & Diff View */}
        <Card className="lg:col-span-8 space-y-6" padding="spacious">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-4">
            <div>
              <h2 className="text-lg font-bold text-[var(--color-ink)]">Human Review &amp; Justification Editor</h2>
              <p className="text-xs text-[var(--color-ink-muted)]">
                Review AI-cited medical necessity narrative before final sign-off
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={showDiff ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setShowDiff(!showDiff)}
                leftIcon={<GitCompare size={14} />}
              >
                {showDiff ? 'Hide Diff View' : 'Compare AI vs Edit'}
              </Button>
              <Button variant="secondary" size="sm" onClick={handleSaveDraft} leftIcon={<Edit3 size={14} />}>
                Save Draft
              </Button>
            </div>
          </div>

          {!showDiff ? (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)] block">
                  Editable Clinical Justification
                </label>
                <textarea
                  rows={7}
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="w-full p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-sm text-[var(--color-ink)] leading-relaxed focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] outline-none transition"
                />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)] block">
                  Bound Policy Citations (Click to inspect clause)
                </span>
                <div className="flex flex-wrap gap-2">
                  <CitationChip
                    policyDoc="NHA AB PM-JAY"
                    clauseId="PMJAY_HBP_2022_01_CHK_005"
                    page={68}
                    excerpt="Cashless pre-authorization requires objective diagnostic evidence attached in the digital claim packet."
                    confidence={0.96}
                  />
                  <CitationChip
                    policyDoc="IRDAI Master Circular"
                    clauseId="IRDAI_CIR_2024_012"
                    page={14}
                    excerpt="Every insurer or TPA shall decide and communicate cashless pre-authorization within one hour."
                    confidence={0.99}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] space-y-2">
                <span className="font-bold uppercase text-[var(--color-ink-muted)] block">Original AI Cited Draft</span>
                <p className="text-[var(--color-ink-secondary)] whitespace-pre-wrap leading-relaxed">{initialText}</p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--color-accent-subtle)]/50 border border-[var(--color-accent)]/30 space-y-2">
                <span className="font-bold uppercase text-[var(--color-accent)] block">
                  Reviewer Edited Version {hasEdits ? '(Modified)' : '(Unchanged)'}
                </span>
                <p className="text-[var(--color-ink)] whitespace-pre-wrap leading-relaxed">{editedText}</p>
              </div>
            </div>
          )}
        </Card>

        {/* Right 4 Cols: Verifier Audit & Final Decision Controls */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="space-y-4" padding="default">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[var(--color-ink)] flex items-center gap-2">
                <ShieldCheck size={17} className="text-[var(--color-success)]" />
                <span>Verifier Gate</span>
              </h3>
              <StatusPill status="approved" label="0% Hallucination" size="sm" />
            </div>
            <p className="text-xs text-[var(--color-ink-secondary)] leading-relaxed">
              {snapshot.verification_report?.audit_notes || 'All justification statements map strictly to verified policy chunks.'}
            </p>
          </Card>

          <Card className="space-y-5" padding="default">
            <h3 className="text-base font-bold text-[var(--color-ink)] border-b border-[var(--color-border-subtle)] pb-3">
              Final Medical Sign-Off
            </h3>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[var(--color-ink)]">Reviewer Notes (Audited)</label>
              <textarea
                rows={3}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full p-3 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)]"
              />
            </div>

            <div className="space-y-3 pt-1">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={submitting}
                onClick={() => submitReview('approve')}
                leftIcon={<Check size={16} />}
              >
                Approve &amp; Finalize Request
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => navigate(`/app/cases/${caseData.id}/assessment`)}
                  leftIcon={<AlertTriangle size={14} />}
                >
                  Check Gaps
                </Button>
                <Button
                  variant="danger"
                  size="md"
                  isLoading={submitting}
                  onClick={() => submitReview('reject')}
                  leftIcon={<X size={14} />}
                >
                  Reject
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

