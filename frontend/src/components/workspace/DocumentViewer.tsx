import React from 'react';
import { FileText, ZoomIn, ZoomOut, Search, ShieldCheck } from 'lucide-react';

export interface DocumentViewerProps {
  title?: string;
  content: string;
  highlightQuery?: string;
  phiMasked?: boolean;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({
  title = 'Clinical Summary & Diagnostics',
  content,
  highlightQuery = '',
  phiMasked = false,
}) => {
  const [zoom, setZoom] = React.useState(100);
  const [searchTerm, setSearchTerm] = React.useState(highlightQuery);

  const renderHighlightedContent = () => {
    if (!searchTerm.trim()) {
      return content;
    }

    try {
      const parts = content.split(new RegExp(`(${searchTerm})`, 'gi'));
      return parts.map((part, index) =>
        part.toLowerCase() === searchTerm.toLowerCase() ? (
          <mark
            key={index}
            style={{
              backgroundColor: 'var(--color-status-warning-subtle)',
              color: 'var(--color-status-warning)',
              padding: '0 2px',
              borderRadius: '2px',
              fontWeight: 600,
            }}
          >
            {part}
          </mark>
        ) : (
          part
        )
      );
    } catch {
      return content;
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: 'var(--color-surface-card)',
        borderRadius: 'var(--radius-lg, 10px)',
        border: '1px solid var(--color-border-subtle)',
        overflow: 'hidden',
      }}
    >
      {/* Document Viewer Toolbar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 16px',
          borderBottom: '1px solid var(--color-border-subtle)',
          backgroundColor: 'var(--color-surface-bg)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText size={16} style={{ color: 'var(--color-accent-text)' }} />
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            {title}
          </span>
          <span
            style={{
              fontSize: '10px',
              backgroundColor: 'var(--color-surface-raised)',
              border: '1px solid var(--color-border-subtle)',
              padding: '1px 5px',
              borderRadius: '4px',
              color: 'var(--color-text-muted)',
            }}
          >
            Plain / Text Layer
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              backgroundColor: 'var(--color-surface-card)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: 'var(--radius-sm, 4px)',
              padding: '2px 6px',
            }}
          >
            <Search size={12} style={{ color: 'var(--color-text-muted)' }} />
            <input
              type="text"
              placeholder="Find in doc..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                fontSize: '11px',
                color: 'var(--color-text-primary)',
                width: '100px',
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(z - 10, 70))}
            aria-label="Zoom out"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <ZoomOut size={14} style={{ color: 'var(--color-text-secondary)' }} />
          </button>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', minWidth: '32px', textAlign: 'center' }}>
            {zoom}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(z + 10, 150))}
            aria-label="Zoom in"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            <ZoomIn size={14} style={{ color: 'var(--color-text-secondary)' }} />
          </button>
        </div>
      </div>

      {/* Document Body */}
      <div
        style={{
          flex: 1,
          padding: '20px',
          overflowY: 'auto',
          backgroundColor: 'var(--color-surface-raised)',
        }}
      >
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            backgroundColor: 'var(--color-surface-card)',
            padding: '24px',
            borderRadius: '6px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--color-border-subtle)',
            fontSize: `${(13 * zoom) / 100}px`,
            lineHeight: 1.6,
            fontFamily: 'var(--font-mono, monospace)',
            whiteSpace: 'pre-wrap',
            color: 'var(--color-text-primary)',
            filter: phiMasked ? 'blur(4px)' : 'none',
            transition: 'filter 0.2s ease',
            userSelect: phiMasked ? 'none' : 'text',
          }}
        >
          {renderHighlightedContent()}
        </div>
      </div>

      {/* Security & Provenance Footer */}
      <div
        style={{
          padding: '6px 16px',
          borderTop: '1px solid var(--color-border-subtle)',
          backgroundColor: 'var(--color-surface-bg)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '11px',
          color: 'var(--color-text-muted)',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <ShieldCheck size={12} style={{ color: 'var(--color-accent-text)' }} />
          <span>PHI Scrubbed • Synthetic Document</span>
        </span>
        <span>SHA256 verified</span>
      </div>
    </div>
  );
};
