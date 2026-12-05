import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, X } from 'lucide-react';

export interface CitationChipProps {
  policyDoc?: string;
  clauseId?: string;
  page?: number | string;
  excerpt?: string;
  confidence?: number;
  onClick?: () => void;
}

export const CitationChip: React.FC<CitationChipProps> = ({
  policyDoc = 'PM-JAY Master',
  clauseId = 'Clause 4.2',
  page,
  excerpt,
  confidence,
  onClick,
}) => {
  const [popoverOpen, setPopoverOpen] = React.useState(false);

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        type="button"
        onClick={() => {
          if (onClick) onClick();
          else setPopoverOpen(!popoverOpen);
        }}
        aria-label={`Citation: ${policyDoc} ${clauseId}`}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 10px',
          borderRadius: 'var(--radius-sm, 6px)',
          backgroundColor: 'var(--color-accent-subtle)',
          border: '1px solid color-mix(in srgb, var(--color-accent) 30%, transparent)',
          color: 'var(--color-accent)',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          fontWeight: 600,
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <FileText size={12} aria-hidden="true" />
        <span>{clauseId}</span>
        {page !== undefined && <span style={{ color: 'var(--color-ink-muted)', fontWeight: 500 }}>p.{page}</span>}
      </button>

      <AnimatePresence>
        {popoverOpen && excerpt && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'absolute',
              bottom: 'calc(100% + 8px)',
              left: 0,
              zIndex: 60,
              width: '320px',
              maxWidth: '85vw',
              padding: '14px 16px',
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md, 10px)',
              boxShadow: 'var(--shadow-lg)',
              fontSize: '0.75rem',
              color: 'var(--color-ink)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <strong style={{ color: 'var(--color-accent)' }}>{policyDoc}</strong>
              <button
                type="button"
                onClick={() => setPopoverOpen(false)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-ink-muted)', padding: 2 }}
                aria-label="Close citation popover"
              >
                <X size={14} />
              </button>
            </div>
            <p style={{ margin: '0 0 8px 0', color: 'var(--color-ink-secondary)', fontStyle: 'italic', lineHeight: 1.5 }}>
              "{excerpt}"
            </p>
            {confidence !== undefined && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-ink-muted)', borderTop: '1px solid var(--color-border-subtle)', paddingTop: 6 }}>
                <span>Match confidence</span>
                <span style={{ fontWeight: 700, color: 'var(--color-accent)' }}>{Math.round(confidence * 100)}%</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
