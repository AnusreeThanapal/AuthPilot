import React from 'react';

export type StatusType =
  | 'draft'
  | 'in_progress'
  | 'ready_for_review'
  | 'awaiting_review'
  | 'approved'
  | 'rejected'
  | 'flagged'
  | 'met'
  | 'not_met'
  | 'unknown'
  | 'high'
  | 'medium'
  | 'low';

export interface StatusPillProps {
  status: StatusType | string;
  label?: string;
  size?: 'sm' | 'md';
}

export const StatusPill: React.FC<StatusPillProps> = ({ status, label, size = 'sm' }) => {
  const norm = status.toLowerCase();

  let bg = 'var(--color-surface-raised)';
  let text = 'var(--color-ink-secondary)';
  let border = 'var(--color-border)';
  let dot = 'var(--color-ink-muted)';
  let pulse = false;

  if (norm.includes('progress') || norm === 'started') {
    bg = 'var(--color-info-subtle)';
    text = 'var(--color-info)';
    border = 'var(--color-info)';
    dot = 'var(--color-info)';
    pulse = true;
  } else if (norm.includes('awaiting') || norm.includes('ready') || norm.includes('medium') || norm.includes('pending') || norm.includes('warning')) {
    bg = 'var(--color-warning-subtle)';
    text = 'var(--color-warning)';
    border = 'var(--color-warning)';
    dot = 'var(--color-warning)';
  } else if (norm.includes('approved') || norm === 'met' || norm.includes('high') || norm.includes('success')) {
    bg = 'var(--color-success-subtle)';
    text = 'var(--color-success)';
    border = 'var(--color-success)';
    dot = 'var(--color-success)';
  } else if (norm.includes('reject') || norm.includes('not_met') || norm.includes('flag') || norm.includes('danger') || norm === 'low') {
    bg = 'var(--color-danger-subtle)';
    text = 'var(--color-danger)';
    border = 'var(--color-danger)';
    dot = 'var(--color-danger)';
  }

  const displayText = label || status.replace(/_/g, ' ');

  return (
    <span
      role="status"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: size === 'sm' ? '4px 10px' : '6px 12px',
        fontSize: size === 'sm' ? '0.75rem' : '0.8125rem',
        fontWeight: 700,
        borderRadius: 'var(--radius-full, 9999px)',
        backgroundColor: bg,
        color: text,
        border: `1px solid color-mix(in srgb, ${border} 35%, transparent)`,
        textTransform: 'capitalize',
        lineHeight: 1.1,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        className={pulse ? 'animate-pulse' : undefined}
        style={{
          width: 7,
          height: 7,
          borderRadius: '50%',
          backgroundColor: dot,
          display: 'inline-block',
          flexShrink: 0,
        }}
        aria-hidden="true"
      />
      {displayText}
    </span>
  );
};
