import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { 
  Shield, 
  LayoutDashboard, 
  Inbox, 
  PlusCircle, 
  BookOpen, 
  BarChart3, 
  FileCheck2, 
  Users, 
  Settings, 
  Eye, 
  EyeOff, 
  Sun, 
  Moon, 
  Contrast, 
  LogOut, 
  Menu, 
  Clock, 
  Search, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.tsx';
import { CommandPalette } from './CommandPalette.tsx';

export const AppShell: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [phiMasked, setPhiMasked] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark' | 'high-contrast'>('light');
  const [paletteOpen, setPaletteOpen] = useState(false);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : theme === 'dark' ? 'high-contrast' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  const navGroups = [
    {
      label: 'Workdesk',
      items: [
        { label: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
        { label: 'Cases Queue', path: '/app/cases', icon: Inbox },
        { label: 'New Pre-Auth', path: '/app/cases/new', icon: PlusCircle },
      ],
    },
    {
      label: 'Knowledge',
      items: [
        { label: 'Policies Explorer', path: '/app/policies', icon: BookOpen },
        { label: 'Analytics', path: '/app/analytics', icon: BarChart3, roles: ['reviewer', 'admin'] },
      ],
    },
    {
      label: 'Governance',
      items: [
        { label: 'Audit Trail', path: '/app/audit', icon: FileCheck2, roles: ['reviewer', 'admin'] },
        { label: 'User Admin', path: '/app/admin/users', icon: Users, roles: ['admin'] },
        { label: 'System Health', path: '/app/admin/system', icon: ShieldCheck, roles: ['admin'] },
      ],
    },
  ];

  return (
    <div className="flex h-screen w-full bg-[var(--color-bg)] overflow-hidden font-sans">
      {/* Sidebar Desktop */}
      <aside
        style={{ width: sidebarCollapsed ? '76px' : '248px' }}
        className="hidden md:flex flex-col bg-[var(--color-surface)] border-r border-[var(--color-border)] transition-all duration-200 z-30 shrink-0"
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-[var(--color-border)]">
          {!sidebarCollapsed ? (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center text-white font-bold shadow-xs">
                <Shield size={18} />
              </div>
              <div>
                <span className="font-extrabold text-sm tracking-tight text-[var(--color-ink)] block">
                  AuthPilot
                </span>
                <span className="text-[10px] font-bold text-[var(--color-accent)] uppercase tracking-wide">
                  India Cashless
                </span>
              </div>
            </div>
          ) : (
            <div className="mx-auto w-8 h-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center text-white">
              <Shield size={18} />
            </div>
          )}

          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] p-1 rounded-md transition"
            aria-label="Toggle sidebar"
          >
            <ChevronRight size={16} className={`transform transition ${sidebarCollapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {navGroups.map((group) => {
            const visibleItems = group.items.filter(
              (item) => !item.roles || (user && item.roles.includes(user.role))
            );
            if (visibleItems.length === 0) return null;

            return (
              <div key={group.label} className="space-y-1">
                {!sidebarCollapsed && (
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--color-ink-muted)] px-3 block mb-2">
                    {group.label}
                  </span>
                )}
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-[var(--color-accent-subtle)] text-[var(--color-accent)] shadow-xs'
                            : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]'
                        }`
                      }
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      <Icon size={16} className="shrink-0" />
                      {!sidebarCollapsed && <span>{item.label}</span>}
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Footer Profile */}
        <div className="p-3 border-t border-[var(--color-border)]">
          <NavLink
            to="/app/settings"
            className="flex items-center gap-3 p-2 rounded-lg text-xs font-semibold text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-subtle)] transition"
          >
            <Settings size={16} />
            {!sidebarCollapsed && <span>Settings</span>}
          </NavLink>

          {!sidebarCollapsed && user && (
            <div className="mt-2 pt-2 border-t border-[var(--color-border)] flex items-center justify-between px-2">
              <div className="truncate">
                <span className="text-xs font-bold text-[var(--color-ink)] block truncate">{user.name}</span>
                <span className="text-[10px] font-mono text-[var(--color-accent)] uppercase font-bold">{user.role}</span>
              </div>
              <button
                onClick={logout}
                className="text-[var(--color-ink-muted)] hover:text-[var(--color-danger)] p-1 transition"
                title="Sign out"
              >
                <LogOut size={14} />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top bar */}
        <header className="h-16 px-6 bg-[var(--color-surface)] border-b border-[var(--color-border)] flex items-center justify-between z-20 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[var(--color-ink)] p-1.5 rounded-lg border border-[var(--color-border)]"
            >
              <Menu size={18} />
            </button>

            {/* Breadcrumb Path */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-[var(--color-ink-muted)]">
              <span>AuthPilot</span>
              <span>/</span>
              <span className="text-[var(--color-ink)] font-bold capitalize">
                {location.pathname.replace('/app/', '').replace(/\//g, ' / ') || 'Dashboard'}
              </span>
            </div>
          </div>

          {/* Quick Actions Header Controls */}
          <div className="flex items-center gap-2.5">
            {/* Quick Command Palette Button */}
            <button
              onClick={() => setPaletteOpen(true)}
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-xs text-[var(--color-ink-muted)] hover:border-[var(--color-border-focus)] transition"
            >
              <Search size={14} />
              <span>Search cases &amp; actions...</span>
              <kbd className="font-mono text-[10px] bg-[var(--color-surface)] px-1.5 py-0.5 rounded border border-[var(--color-border)]">
                ⌘K
              </kbd>
            </button>

            {/* SLA Badge */}
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--color-success-subtle)] text-[var(--color-success)] text-xs font-bold border border-[var(--color-success)]/20">
              <Clock size={13} className="animate-pulse" />
              <span className="hidden sm:inline">IRDAI 1-Hr SLA</span>
            </div>

            {/* PHI Mask Toggle */}
            <button
              onClick={() => setPhiMasked(!phiMasked)}
              className={`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition ${
                phiMasked
                  ? 'bg-[var(--color-warning-subtle)] text-[var(--color-warning)] border-[var(--color-warning)]'
                  : 'bg-[var(--color-surface)] text-[var(--color-ink-secondary)] border-[var(--color-border)]'
              }`}
              title={phiMasked ? 'PHI Masked Active' : 'Mask PHI Identifiers'}
            >
              {phiMasked ? <EyeOff size={15} /> : <Eye size={15} />}
              <span className="hidden xl:inline">{phiMasked ? 'Masked' : 'PHI'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] transition"
              title="Toggle Theme (Light / Dark / High-Contrast)"
            >
              {theme === 'light' ? <Sun size={15} /> : theme === 'dark' ? <Moon size={15} /> : <Contrast size={15} />}
            </button>
          </div>
        </header>

        {/* Nested Route View */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <div className="max-w-[1440px] mx-auto min-w-0">
            <Outlet context={{ phiMasked }} />
          </div>
        </main>
      </div>

      {/* Global Command Palette */}
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  );
};
