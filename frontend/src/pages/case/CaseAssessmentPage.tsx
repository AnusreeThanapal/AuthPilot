import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AssessmentReview } from '../../components/assessment/AssessmentReview.tsx';
import { Button } from '../../components/ui/Button.tsx';
import type { CaseOutletContext } from '../../components/case/CaseLayout.tsx';

export const CaseAssessmentPage: React.FC = () => {
  const { caseData, snapshot } = useOutletContext<CaseOutletContext>();

  return (
    <div className="space-y-8">
      <AssessmentReview
        assessment={{
          likelihood: snapshot.prediction,
          criteria: snapshot.coverage_assessment,
          gaps: snapshot.gaps,
        }}
      />

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-[var(--color-surface)] p-6 rounded-2xl border border-[var(--color-border)] shadow-sm">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-[var(--color-ink)]">Ready for Human Clinical Review?</h3>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Proceed to the dedicated Review Workbench to inspect the AI-generated draft, verify citations, or edit justification text.
          </p>
        </div>
        <Link to={`/app/cases/${caseData.id}/review`}>
          <Button variant="primary" size="md" leftIcon={<CheckCircle2 size={16} />} rightIcon={<ArrowRight size={15} />}>
            Open Review &amp; Approval Page
          </Button>
        </Link>
      </div>
    </div>
  );
};

