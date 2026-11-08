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
          gap: '4px',
          padding: '2px 8px',
          borderRadius: 'var(--radius-sm, 4px)',
          backgroundColor: 'var(--color-surface-raised)',
          border: '1px solid var(--color-border-subtle)',
          color: 'var(--color-accent-text)',
          fontSize: 'var(--font-size-xs, 0.75rem)',
          fontFamily: 'var(--font-mono)',
          fontWeight: 500,
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <FileText size={11} aria-hidden="true" />
        <span>{clauseId}</span>
        {page && <span style={{ color: 'var(--color-text-muted)' }}>p.{page}</span>}
      </button>

      <AnimatePresence>
        {popoverOpen && excerpt && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'absolute',
              bottom: 'calc(100% + 6px)',
              left: 0,
              zIndex: 50,
              width: '280px',
              padding: '10px 12px',
              backgroundColor: 'var(--color-surface-card)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-md, 6px)',
              boxShadow: 'var(--shadow-lg)',
              fontSize: 'var(--font-size-xs, 0.75rem)',
              color: 'var(--color-text-primary)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <strong style={{ color: 'var(--color-accent-text)' }}>{policyDoc}</strong>
              <button
                type="button"
                onClick={() => setPopoverOpen(false)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}
                aria-label="Close citation popover"
              >
                <X size={12} />
              </button>
            </div>
            <p style={{ margin: '0 0 6px 0', color: 'var(--color-text-secondary)', fontStyle: 'italic', lineHeight: 1.4 }}>
              "{excerpt}"
            </p>
            {confidence !== undefined && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-text-muted)' }}>
                <span>Match confidence</span>
                <span style={{ fontWeight: 600 }}>{Math.round(confidence * 100)}%</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
