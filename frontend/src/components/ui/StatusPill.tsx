import React from 'react';

export type StatusType = 'draft' | 'in_progress' | 'ready_for_review' | 'approved' | 'rejected' | 'flagged' | 'high' | 'medium' | 'low';

export interface StatusPillProps {
  status: StatusType | string;
  label?: string;
  size?: 'sm' | 'md';
}

export const StatusPill: React.FC<StatusPillProps> = ({ status, label, size = 'sm' }) => {
  const norm = status.toLowerCase();

  let bg = 'var(--color-surface-raised)';
  let text = 'var(--color-text-secondary)';
  let border = 'var(--color-border-subtle)';
  let dot = 'var(--color-text-muted)';

  if (norm.includes('ready') || norm.includes('progress')) {
    bg = 'var(--color-status-info-subtle)';
    text = 'var(--color-status-info)';
    border = 'var(--color-border-subtle)';
    dot = 'var(--color-status-info)';
  } else if (norm.includes('approved') || norm.includes('high') || norm.includes('success')) {
    bg = 'var(--color-status-success-subtle)';
    text = 'var(--color-status-success)';
    border = 'var(--color-status-success)';
    dot = 'var(--color-status-success)';
  } else if (norm.includes('reject') || norm.includes('flag') || norm.includes('danger')) {
    bg = 'var(--color-status-danger-subtle)';
    text = 'var(--color-status-danger)';
    border = 'var(--color-status-danger)';
    dot = 'var(--color-status-danger)';
  } else if (norm.includes('medium') || norm.includes('pending') || norm.includes('warning')) {
    bg = 'var(--color-status-warning-subtle)';
    text = 'var(--color-status-warning)';
    border = 'var(--color-status-warning)';
    dot = 'var(--color-status-warning)';
  }

  const displayText = label || status.replace(/_/g, ' ');

  return (
    <span
      role="status"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        padding: size === 'sm' ? '2px 8px' : '4px 10px',
        fontSize: size === 'sm' ? 'var(--font-size-xs, 0.75rem)' : 'var(--font-size-sm, 0.875rem)',
        fontWeight: 600,
        borderRadius: 'var(--radius-full, 9999px)',
        backgroundColor: bg,
        color: text,
        border: `1px solid ${border}`,
        textTransform: 'capitalize',
        lineHeight: 1.2,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: dot,
          display: 'inline-block',
        }}
        aria-hidden="true"
      />
      {displayText}
    </span>
  );
};

