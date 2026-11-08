import React from 'react';
import { 
  Search, 
  Eye, 
  EyeOff, 
  Sun, 
  Moon, 
  Menu, 
  X,
  Shield,
  Activity
} from 'lucide-react';
import { Button } from '../ui/Button.tsx';

export interface AppHeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenCommandPalette: () => void;
  theme: string;
  onToggleTheme: () => void;
  density: string;
  onToggleDensity: () => void;
  phiBlur: boolean;
  onTogglePhiBlur: () => void;
  backendConnected: boolean;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  sidebarOpen,
  onToggleSidebar,
  onOpenCommandPalette,
  theme,
  onToggleTheme,
  density,
  onToggleDensity,
  phiBlur,
  onTogglePhiBlur,
  backendConnected,
}) => {
  return (
    <header
      style={{
        height: '56px',
        borderBottom: '1px solid var(--color-border-subtle)',
        backgroundColor: 'var(--color-surface-bg)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        position: 'sticky',
        top: 0,
        zIndex: 40,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--color-text-secondary)',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            borderRadius: '4px',
          }}
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              backgroundColor: 'var(--color-accent-base)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}
          >
            <Shield size={16} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontWeight: 700, fontSize: '15px', letterSpacing: '-0.01em', color: 'var(--color-text-primary)' }}>
                AuthPilot
              </span>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  backgroundColor: 'var(--color-accent-subtle)',
                  color: 'var(--color-accent-text)',
                  padding: '1px 5px',
                  borderRadius: '4px',
                }}
              >
                INDIA PILOT
              </span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {/* Search / Command palette shortcut trigger */}
        <button
          type="button"
          onClick={onOpenCommandPalette}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '4px 10px',
            backgroundColor: 'var(--color-surface-raised)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 'var(--radius-md, 6px)',
            color: 'var(--color-text-muted)',
            fontSize: 'var(--font-size-xs, 0.75rem)',
            cursor: 'pointer',
          }}
          aria-label="Open command palette"
        >
          <Search size={14} />
          <span>Quick actions &amp; cases...</span>
          <kbd
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              padding: '1px 4px',
              backgroundColor: 'var(--color-surface-bg)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: '3px',
            }}
          >
            ⌘K
          </kbd>
        </button>

        {/* PHI Safe Mode toggle */}
        <Button
          variant={phiBlur ? 'secondary' : 'ghost'}
          size="sm"
          onClick={onTogglePhiBlur}
          title={phiBlur ? "PHI Safe Mode Active (Blurred)" : "Enable PHI Safe Mode"}
          leftIcon={phiBlur ? <EyeOff size={14} style={{ color: 'var(--color-status-warning)' }} /> : <Eye size={14} />}
        >
          {phiBlur ? "PHI Masked" : "Mask PHI"}
        </Button>

        {/* Theme toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`Toggle theme (currently ${theme})`}
          style={{
            background: 'transparent',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 'var(--radius-md, 6px)',
            padding: '6px',
            cursor: 'pointer',
            color: 'var(--color-text-secondary)',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        {/* Density toggle */}
        <button
          type="button"
          onClick={onToggleDensity}
          title={`Toggle table density (${density})`}
          style={{
            background: 'transparent',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 'var(--radius-md, 6px)',
            padding: '4px 8px',
            fontSize: '11px',
            fontWeight: 600,
            cursor: 'pointer',
            color: 'var(--color-text-secondary)',
          }}
        >
          {density === 'compact' ? 'Compact' : 'Comfy'}
        </button>

        {/* Backend health status indicator */}
        <div
          title={backendConnected ? "Connected to FastAPI Backend (port 8000)" : "Backend offline or disconnected"}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '11px',
            fontWeight: 500,
            color: backendConnected ? 'var(--color-status-success)' : 'var(--color-status-danger)',
            padding: '2px 6px',
            borderRadius: '4px',
            backgroundColor: backendConnected ? 'var(--color-status-success-subtle)' : 'var(--color-status-danger-subtle)',
          }}
        >
          <Activity size={12} />
          <span>{backendConnected ? "Live" : "Offline"}</span>
        </div>
      </div>
    </header>
  );
};
