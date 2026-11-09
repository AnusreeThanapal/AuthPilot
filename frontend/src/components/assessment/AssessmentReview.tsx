import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, AlertTriangle, XCircle, Sparkles } from 'lucide-react';
import { StatusPill } from '../ui/StatusPill.tsx';
import { CitationChip } from '../ui/CitationChip.tsx';
import type { Prediction, CoverageCriterion, GapItem } from '../../types.ts';

export interface AssessmentData {
  likelihood?: Prediction;
  criteria?: CoverageCriterion[];
  gaps?: GapItem[];
}

export interface AssessmentReviewProps {
  assessment: AssessmentData;
  onCitationClick?: (clauseId: string) => void;
}

export const AssessmentReview: React.FC<AssessmentReviewProps> = ({
  assessment,
  onCitationClick,
}) => {
  const score = Math.round((assessment.likelihood?.score ?? 0.85) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Likelihood Gauge Card */}
      <div
        style={{
          backgroundColor: 'var(--color-surface-card)',
          borderRadius: 'var(--radius-lg, 10px)',
          border: '1px solid var(--color-border-subtle)',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
              Approval Likelihood
            </span>
            <StatusPill status={score >= 70 ? 'high' : score >= 40 ? 'medium' : 'low'} />
          </div>
          <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
            Model {assessment.likelihood?.model_version || 'v1-india'} • IRDAI Turnaround: &lt; 1 hour
          </span>
          {assessment.likelihood?.top_factors && (
            <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
              {assessment.likelihood.top_factors.map((f: string, i: number) => (
                <span
                  key={i}
                  style={{
                    fontSize: '11px',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    backgroundColor: 'var(--color-surface-raised)',
                    border: '1px solid var(--color-border-subtle)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  ✓ {f}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Circular Gauge / Percentage */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              border: '6px solid var(--color-accent-base)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '20px',
              color: 'var(--color-accent-text)',
            }}
          >
            {score}%
          </motion.div>
          <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--color-text-muted)' }}>
            CONFIDENCE
          </span>
        </div>
      </div>

      {/* Criteria Breakdown */}
      <div
        style={{
          backgroundColor: 'var(--color-surface-card)',
          borderRadius: 'var(--radius-lg, 10px)',
          border: '1px solid var(--color-border-subtle)',
          padding: '20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
          <Sparkles size={16} style={{ color: 'var(--color-accent-text)' }} />
          <h3 style={{ fontSize: '14px', fontWeight: 700, margin: 0, color: 'var(--color-text-primary)' }}>
            Policy Criteria &amp; Evidence Grounding
          </h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {assessment.criteria?.map((c: CoverageCriterion, i: number) => {
            const isMet = c.status === 'met';
            return (
              <div
                key={i}
                style={{
                  padding: '12px 14px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  {isMet ? (
                    <CheckCircle2 size={16} style={{ color: 'var(--color-status-success)', flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <XCircle size={16} style={{ color: 'var(--color-status-danger)', flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <div>
                    <strong style={{ fontSize: '13px', color: 'var(--color-text-primary)' }}>
                      {c.criterion_name}
                    </strong>
                    <p style={{ margin: '3px 0 6px 0', fontSize: '12px', color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
                      {c.reason}
                    </p>
                    {c.clause_citation && (
                      <CitationChip
                        clauseId={c.clause_citation.clause_id}
                        policyDoc={c.clause_citation.issuer}
                        page={c.clause_citation.page}
                        excerpt={c.clause_citation.text}
                        onClick={() => onCitationClick?.(c.clause_citation!.clause_id)}
                      />
                    )}
                  </div>
                </div>

                <StatusPill status={c.status} size="sm" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Identified Gaps */}
      {assessment.gaps && assessment.gaps.length > 0 && (
        <div
          style={{
            backgroundColor: 'var(--color-surface-card)',
            borderRadius: 'var(--radius-lg, 10px)',
            border: '1px solid var(--color-status-warning)',
            padding: '16px 20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
            <AlertTriangle size={16} style={{ color: 'var(--color-status-warning)' }} />
            <h4 style={{ fontSize: '13px', fontWeight: 700, margin: 0, color: 'var(--color-status-warning)' }}>
              Identified Information Gaps ({assessment.gaps.length})
            </h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {assessment.gaps.map((g: GapItem) => (
              <div
                key={g.id}
                style={{
                  fontSize: '12px',
                  color: 'var(--color-text-primary)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--color-status-warning-subtle)',
                  padding: '8px 12px',
                  borderRadius: '4px',
                }}
              >
                <span>{g.description}</span>
                <strong style={{ color: 'var(--color-status-warning)' }}>{g.action_required}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
