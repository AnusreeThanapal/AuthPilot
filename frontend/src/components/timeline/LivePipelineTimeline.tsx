import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, AlertCircle, Loader2 } from 'lucide-react';

export interface WorkflowStage {
  name: string;
  label: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  durationMs?: number;
  message?: string;
}

export interface LivePipelineTimelineProps {
  stages: WorkflowStage[];
  currentStage?: string;
  isStreaming?: boolean;
}

export const LivePipelineTimeline: React.FC<LivePipelineTimelineProps> = ({
  stages,
  isStreaming = false,
}) => {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-surface-card)',
        borderRadius: 'var(--radius-lg, 10px)',
        border: '1px solid var(--color-border-subtle)',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <strong style={{ fontSize: '13px', color: 'var(--color-text-primary)' }}>
            Orchestration Workflow Execution
          </strong>
          {isStreaming && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '11px',
                color: 'var(--color-accent-text)',
                backgroundColor: 'var(--color-accent-subtle)',
                padding: '1px 6px',
                borderRadius: '4px',
                fontWeight: 600,
              }}
            >
              <Loader2 size={11} className="animate-spin" />
              LIVE SSE
            </span>
          )}
        </div>
        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
          LangGraph Agent Nodes (Strict Determinism)
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', padding: '8px 0' }}>
        {stages.map((stage, idx) => {
          const isDone = stage.status === 'completed';
          const isCurrent = stage.status === 'running';
          const isFail = stage.status === 'failed';

          let icon = <Clock size={14} style={{ color: 'var(--color-text-muted)' }} />;
          let bg = 'var(--color-surface-raised)';
          let border = 'var(--color-border-subtle)';
          let text = 'var(--color-text-muted)';

          if (isDone) {
            icon = <CheckCircle2 size={14} style={{ color: 'var(--color-status-success)' }} />;
            bg = 'var(--color-status-success-subtle)';
            border = 'var(--color-status-success)';
            text = 'var(--color-status-success)';
          } else if (isCurrent) {
            icon = (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                <Loader2 size={14} style={{ color: 'var(--color-accent-text)' }} />
              </motion.div>
            );
            bg = 'var(--color-accent-subtle)';
            border = 'var(--color-accent-base)';
            text = 'var(--color-accent-text)';
          } else if (isFail) {
            icon = <AlertCircle size={14} style={{ color: 'var(--color-status-danger)' }} />;
            bg = 'var(--color-status-danger-subtle)';
            border = 'var(--color-status-danger)';
            text = 'var(--color-status-danger)';
          }

          return (
            <React.Fragment key={stage.name}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-md, 6px)',
                  backgroundColor: bg,
                  border: `1px solid ${border}`,
                  flexShrink: 0,
                  fontSize: '12px',
                  fontWeight: 600,
                  color: text,
                }}
              >
                {icon}
                <span>{stage.label}</span>
                {stage.durationMs && (
                  <span style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>
                    {stage.durationMs}ms
                  </span>
                )}
              </div>
              {idx < stages.length - 1 && (
                <div
                  style={{
                    width: '16px',
                    height: '2px',
                    backgroundColor: isDone ? 'var(--color-status-success)' : 'var(--color-border-subtle)',
                    flexShrink: 0,
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

