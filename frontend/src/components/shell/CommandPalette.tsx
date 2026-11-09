import React from 'react';
import { Command } from 'cmdk';
import { motion, AnimatePresence } from 'motion/react';
import { Search, FolderKanban, ShieldCheck, Sun, Moon, EyeOff, FileText, CheckCircle2 } from 'lucide-react';
import { springPresets } from '../../design/motion.ts';

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectCase?: (id: string) => void;
  onTogglePhi?: () => void;
  onToggleTheme?: () => void;
  onToggleDensity?: () => void;
  onRunActiveCase?: () => void;
  phiBlurEnabled?: boolean;
  currentTheme?: string;
  currentDensity?: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  onSelectCase,
  onTogglePhi,
  onToggleTheme,
  onToggleDensity,
  onRunActiveCase,
  phiBlurEnabled = false,
  currentTheme = 'light',
  currentDensity = 'comfortable',
}) => {
  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        onOpenChange(false);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <AnimatePresence>
      <div
        role="presentation"
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.45)',
          backdropFilter: 'blur(4px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: '15vh',
        }}
        onClick={() => onOpenChange(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={springPresets.press}
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: '560px',
            backgroundColor: 'var(--color-surface-card)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 'var(--radius-lg, 10px)',
            boxShadow: 'var(--shadow-xl)',
            overflow: 'hidden',
          }}
        >
          <Command
            label="Global Command Menu"
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 16px',
                borderBottom: '1px solid var(--color-border-subtle)',
                gap: '8px',
              }}
            >
              <Search size={18} style={{ color: 'var(--color-text-muted)' }} />
              <Command.Input
                placeholder="Type a command or jump to case (e.g. Knee, Cataract)..."
                autoFocus
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: 'var(--font-size-sm, 0.875rem)',
                  color: 'var(--color-text-primary)',
                  fontFamily: 'inherit',
                }}
              />
              <span
                style={{
                  fontSize: '11px',
                  color: 'var(--color-text-muted)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: '4px',
                  padding: '1px 5px',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                ESC
              </span>
            </div>

            <Command.List
              style={{
                maxHeight: '320px',
                overflowY: 'auto',
                padding: '8px',
              }}
            >
              <Command.Empty
                style={{
                  padding: '24px 16px',
                  textAlign: 'center',
                  fontSize: 'var(--font-size-xs, 0.75rem)',
                  color: 'var(--color-text-muted)',
                }}
              >
                No matching results found.
              </Command.Empty>

              <Command.Group heading="Fast Case Jumps" style={{ fontSize: '11px', color: 'var(--color-text-muted)', padding: '6px 8px' }}>
                <Command.Item
                  onSelect={() => {
                    onSelectCase?.('demo-knee-001');
                    onOpenChange(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <FolderKanban size={15} style={{ color: 'var(--color-accent-text)' }} />
                  <span>Knee Replacement (PM-JAY)</span>
                </Command.Item>

                <Command.Item
                  onSelect={() => {
                    onSelectCase?.('demo-cataract-002');
                    onOpenChange(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <FolderKanban size={15} style={{ color: 'var(--color-accent-text)' }} />
                  <span>Cataract Surgery (Star Health)</span>
                </Command.Item>
              </Command.Group>

              <Command.Group heading="Actions" style={{ fontSize: '11px', color: 'var(--color-text-muted)', padding: '6px 8px' }}>
                <Command.Item
                  onSelect={() => {
                    onRunActiveCase?.();
                    onOpenChange(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <CheckCircle2 size={15} style={{ color: 'var(--color-status-success)' }} />
                  <span>Run Pipeline for Selected Case</span>
                </Command.Item>

                <Command.Item
                  onSelect={() => {
                    onTogglePhi?.();
                    onOpenChange(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <EyeOff size={15} style={{ color: 'var(--color-status-warning)' }} />
                  <span>Toggle PHI Privacy Mask ({phiBlurEnabled ? 'Disable' : 'Enable'})</span>
                </Command.Item>
              </Command.Group>

              <Command.Group heading="Preferences" style={{ fontSize: '11px', color: 'var(--color-text-muted)', padding: '6px 8px' }}>
                <Command.Item
                  onSelect={() => {
                    onToggleTheme?.();
                    onOpenChange(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {currentTheme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
                  <span>Switch Theme (Current: {currentTheme})</span>
                </Command.Item>

                <Command.Item
                  onSelect={() => {
                    onToggleDensity?.();
                    onOpenChange(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <FileText size={15} />
                  <span>Toggle Density (Current: {currentDensity})</span>
                </Command.Item>
              </Command.Group>
            </Command.List>

            <div
              style={{
                padding: '8px 16px',
                borderTop: '1px solid var(--color-border-subtle)',
                backgroundColor: 'var(--color-surface-raised)',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '11px',
                color: 'var(--color-text-muted)',
              }}
            >
              <span>Navigation: ↑ ↓ Enter</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={12} style={{ color: 'var(--color-accent-text)' }} />
                <span>IRDAI / NHA AB PM-JAY Compliant</span>
              </span>
            </div>
          </Command>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

