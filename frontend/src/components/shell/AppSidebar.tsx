import React from 'react';
import { 
  Inbox, 
  FileText, 
  Clock, 
  HelpCircle,
  Keyboard,
  Building2
} from 'lucide-react';

export interface AppSidebarProps {
  open: boolean;
  activeView: 'cases' | 'review' | 'analytics';
  onSelectView: (view: 'cases' | 'review' | 'analytics') => void;
  caseCount: number;
  onOpenShortcuts: () => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({
  open,
  activeView,
  onSelectView,
  caseCount,
  onOpenShortcuts,
}) => {
  if (!open) return null;

  return (
    <aside
      style={{
        width: '240px',
        borderRight: '1px solid var(--color-border-subtle)',
        backgroundColor: 'var(--color-surface-card)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '16px 12px',
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ padding: '0 8px 8px 8px', fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)' }}>
          HOSPITAL WORKDESK
        </div>

        <button
          type="button"
          onClick={() => onSelectView('cases')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 12px',
            borderRadius: 'var(--radius-md, 6px)',
            backgroundColor: activeView === 'cases' ? 'var(--color-accent-subtle)' : 'transparent',
            color: activeView === 'cases' ? 'var(--color-accent-text)' : 'var(--color-text-primary)',
            fontWeight: activeView === 'cases' ? 600 : 500,
            border: 'none',
            cursor: 'pointer',
            textAlign: 'left',
            fontSize: '13px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Inbox size={16} />
            <span>Pre-Auth Queue</span>
          </div>
          <span
            style={{
              fontSize: '11px',
              backgroundColor: 'var(--color-surface-raised)',
              padding: '1px 6px',
              borderRadius: '9999px',
              border: '1px solid var(--color-border-subtle)',
            }}
          >
            {caseCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectView('review')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 12px',
            borderRadius: 'var(--radius-md, 6px)',
            backgroundColor: activeView === 'review' ? 'var(--color-accent-subtle)' : 'transparent',
            color: activeView === 'review' ? 'var(--color-accent-text)' : 'var(--color-text-primary)',
            fontWeight: activeView === 'review' ? 600 : 500,
            border: 'none',
            cursor: 'pointer',
            textAlign: 'left',
            fontSize: '13px',
          }}
        >
          <FileText size={16} />
          <span>Active Assessment</span>
        </button>

        <div style={{ margin: '16px 0 8px 0', borderTop: '1px solid var(--color-border-subtle)' }} />

        <div style={{ padding: '0 8px 8px 8px', fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)' }}>
          PILOT PROTOCOLS
        </div>

        <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', padding: '6px 8px', lineHeight: 1.4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <Building2 size={13} style={{ color: 'var(--color-accent-text)' }} />
            <strong style={{ color: 'var(--color-text-primary)' }}>NHA AB PM-JAY</strong>
          </div>
          <span>Package codes, rate adherence, pre-auth verification</span>
        </div>

        <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', padding: '6px 8px', lineHeight: 1.4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <Clock size={13} style={{ color: 'var(--color-accent-text)' }} />
            <strong style={{ color: 'var(--color-text-primary)' }}>IRDAI Circular</strong>
          </div>
          <span>Cashless approval within 1-hr requirement</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <button
          type="button"
          onClick={onOpenShortcuts}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '6px 8px',
            borderRadius: '4px',
            background: 'transparent',
            border: '1px solid var(--color-border-subtle)',
            color: 'var(--color-text-secondary)',
            fontSize: '11px',
            cursor: 'pointer',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Keyboard size={13} />
            <span>Shortcuts</span>
          </span>
          <kbd style={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}>?</kbd>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--color-text-muted)', padding: '4px 8px' }}>
          <HelpCircle size={12} />
          <span>Strict Human-in-the-Loop</span>
        </div>
      </div>
    </aside>
  );
};

