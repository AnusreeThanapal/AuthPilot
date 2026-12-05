import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Command } from 'cmdk';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  FolderKanban,
  ShieldCheck,
  Sun,
  Moon,
  EyeOff,
  LayoutDashboard,
  PlusCircle,
  BookOpen,
  BarChart3,
  FileCheck2,
  Users,
  Settings,
} from 'lucide-react';
import { springPresets } from '../../design/motion.ts';

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTogglePhi?: () => void;
  onToggleTheme?: () => void;
  phiBlurEnabled?: boolean;
  currentTheme?: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  onTogglePhi,
  onToggleTheme,
  phiBlurEnabled = false,
  currentTheme = 'light',
}) => {
  const navigate = useNavigate();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === '/' && !isInput && !open) {
        e.preventDefault();
        onOpenChange(true);
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        onOpenChange(false);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  const go = (path: string) => {
    navigate(path);
    onOpenChange(false);
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <div
        role="presentation"
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'var(--color-surface-overlay)',
          backdropFilter: 'blur(4px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: '14vh',
          paddingLeft: '16px',
          paddingRight: '16px',
        }}
        onClick={() => onOpenChange(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -8 }}
          transition={springPresets.press}
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: '580px',
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl, 16px)',
            boxShadow: 'var(--shadow-xl)',
            overflow: 'hidden',
          }}
        >
          <Command label="Global Command Menu" className="flex flex-col w-full">
            <div className="flex items-center px-5 py-4 border-b border-[var(--color-border)] gap-3">
              <Search size={18} className="text-[var(--color-ink-muted)] shrink-0" />
              <Command.Input
                placeholder="Jump to page, open a case, or trigger an action..."
                autoFocus
                className="w-full bg-transparent border-none outline-none text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
              />
              <kbd className="text-[11px] font-mono text-[var(--color-ink-muted)] border border-[var(--color-border)] rounded px-1.5 py-0.5 bg-[var(--color-surface-subtle)]">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-80 overflow-y-auto p-3 space-y-2">
              <Command.Empty className="py-8 text-center text-xs text-[var(--color-ink-muted)]">
                No matching pages or actions found.
              </Command.Empty>

              <Command.Group heading="Pages & Operations" className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)] px-2 py-1">
                {[
                  { label: 'Dashboard Overview', path: '/app/dashboard', icon: LayoutDashboard },
                  { label: 'Cases Queue (40+ Pre-Auth Cases)', path: '/app/cases', icon: FolderKanban },
                  { label: 'Create New Pre-Auth Case', path: '/app/cases/new', icon: PlusCircle },
                  { label: 'Policies & PM-JAY Packages Explorer', path: '/app/policies', icon: BookOpen },
                  { label: 'Turnaround Analytics', path: '/app/analytics', icon: BarChart3 },
                  { label: 'Audit Trail Explorer', path: '/app/audit', icon: FileCheck2 },
                  { label: 'User & Role Management', path: '/app/admin/users', icon: Users },
                  { label: 'System Health & Models', path: '/app/admin/system', icon: ShieldCheck },
                  { label: 'Workspace Settings', path: '/app/settings', icon: Settings },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Command.Item
                      key={item.path}
                      onSelect={() => go(item.path)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-xs font-semibold text-[var(--color-ink)] aria-selected:bg-[var(--color-accent-subtle)] aria-selected:text-[var(--color-accent)]"
                    >
                      <Icon size={15} className="text-[var(--color-accent)]" />
                      <span>{item.label}</span>
                    </Command.Item>
                  );
                })}
              </Command.Group>

              <Command.Group heading="Quick Case Jumps" className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)] px-2 py-1">
                <Command.Item
                  onSelect={() => go('/app/cases/CASE_IND_001')}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-xs font-semibold text-[var(--color-ink)] aria-selected:bg-[var(--color-accent-subtle)] aria-selected:text-[var(--color-accent)]"
                >
                  <FolderKanban size={15} className="text-[var(--color-accent)]" />
                  <span>CASE_IND_001 — Total Knee Replacement (PM-JAY)</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => go('/app/cases/CASE_IND_002')}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-xs font-semibold text-[var(--color-ink)] aria-selected:bg-[var(--color-accent-subtle)] aria-selected:text-[var(--color-accent)]"
                >
                  <FolderKanban size={15} className="text-[var(--color-accent)]" />
                  <span>CASE_IND_002 — Cataract Phaco (Star Health)</span>
                </Command.Item>
              </Command.Group>

              <Command.Group heading="Preferences" className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)] px-2 py-1">
                <Command.Item
                  onSelect={() => {
                    onTogglePhi?.();
                    onOpenChange(false);
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-xs font-semibold text-[var(--color-ink)] aria-selected:bg-[var(--color-accent-subtle)]"
                >
                  <EyeOff size={15} className="text-[var(--color-warning)]" />
                  <span>{phiBlurEnabled ? 'Disable PHI Privacy Mask' : 'Enable PHI Privacy Mask'}</span>
                </Command.Item>
                <Command.Item
                  onSelect={() => {
                    onToggleTheme?.();
                    onOpenChange(false);
                  }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-xs font-semibold text-[var(--color-ink)] aria-selected:bg-[var(--color-accent-subtle)]"
                >
                  {currentTheme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
                  <span>Switch Color Theme (Current: {currentTheme})</span>
                </Command.Item>
              </Command.Group>
            </Command.List>

            <div className="px-5 py-3 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)] flex justify-between text-[11px] text-[var(--color-ink-muted)]">
              <span>Navigate: ↑ ↓ Enter</span>
              <span className="flex items-center gap-1.5 font-semibold text-[var(--color-accent)]">
                <ShieldCheck size={13} />
                <span>IRDAI / NHA AB PM-JAY</span>
              </span>
            </div>
          </Command>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
