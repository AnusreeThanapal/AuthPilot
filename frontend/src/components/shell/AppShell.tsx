import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, Navigate, useLocation, useNavigate } from 'react-router-dom';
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
  X,
  Clock,
  Search,
  Bell,
  ChevronRight,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.tsx';
import { CommandPalette } from './CommandPalette.tsx';

export interface ShellOutletContext {
  phiMasked: boolean;
  density: 'comfortable' | 'compact';
  theme: 'light' | 'dark' | 'high-contrast';
}

export const AppShell: React.FC = () => {
  const { user, logout, loginAs } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [phiMasked, setPhiMasked] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark' | 'high-contrast'>('light');
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable');
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Global G + C / G + D / N keyboard shortcuts
  useEffect(() => {
    let lastKey = '';
    let lastTime = 0;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;
      if (isInput) return;

      const now = Date.now();
      if (lastKey === 'g' && now - lastTime < 800) {
        if (e.key === 'c') {
          e.preventDefault();
          navigate('/app/cases');
        } else if (e.key === 'd') {
          e.preventDefault();
          navigate('/app/dashboard');
        } else if (e.key === 'p') {
          e.preventDefault();
          navigate('/app/policies');
        }
        lastKey = '';
        return;
      }

      if (e.key === 'n' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        navigate('/app/cases/new');
        return;
      }

      lastKey = e.key.toLowerCase();
      lastTime = now;
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  if (!user) {
    return <Navigate to={`/login?returnTo=${encodeURIComponent(location.pathname)}`} replace />;
  }

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : theme === 'dark' ? 'high-contrast' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  const toggleDensity = () => {
    const next = density === 'comfortable' ? 'compact' : 'comfortable';
    setDensity(next);
    document.documentElement.setAttribute('data-density', next);
  };

  const navGroups = [
    {
      label: 'Operations',
      items: [
        { label: 'Dashboard', path: '/app/dashboard', icon: LayoutDashboard },
        { label: 'Cases Queue', path: '/app/cases', icon: Inbox },
        { label: 'New Pre-Auth', path: '/app/cases/new', icon: PlusCircle },
      ],
    },
    {
      label: 'Knowledge & Metrics',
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

  const renderNavContent = (collapsed: boolean) => (
    <>
      <div className="flex-1 overflow-y-auto px-3 py-6 space-y-7">
        {navGroups.map((group) => {
          const visibleItems = group.items.filter(
            (item) => !item.roles || item.roles.includes(user.role)
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.label} className="space-y-1.5">
              {!collapsed && (
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-sidebar-muted)] px-3 block mb-2">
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
                      `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
                        isActive
                          ? 'bg-[var(--color-sidebar-active-bg)] text-[var(--color-sidebar-active-ink)] shadow-sm ring-1 ring-white/10'
                          : 'text-[var(--color-sidebar-ink)]/80 hover:bg-white/10 hover:text-white'
                      }`
                    }
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={17} className="shrink-0" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </NavLink>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Role Switcher & Settings Footer */}
      <div className="p-4 border-t border-[var(--color-sidebar-border)] space-y-3">
        {!collapsed && (
          <div className="bg-white/5 rounded-xl p-2.5 border border-white/10 space-y-2">
            <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--color-sidebar-muted)] block">
              Demo Role Switch
            </span>
            <div className="grid grid-cols-3 gap-1">
              {(['desk', 'reviewer', 'admin'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => loginAs(r)}
                  className={`py-1 px-1.5 rounded-lg text-[10px] font-bold uppercase transition ${
                    user.role === r
                      ? 'bg-[var(--color-sidebar-active-bg)] text-[var(--color-sidebar-active-ink)]'
                      : 'text-[var(--color-sidebar-muted)] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        )}

        <NavLink
          to="/app/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition ${
              isActive
                ? 'bg-[var(--color-sidebar-active-bg)] text-[var(--color-sidebar-active-ink)]'
                : 'text-[var(--color-sidebar-ink)]/80 hover:bg-white/10 hover:text-white'
            }`
          }
          title={collapsed ? 'Settings' : undefined}
        >
          <Settings size={17} className="shrink-0" />
          {!collapsed && <span>Settings</span>}
        </NavLink>

        {!collapsed && (
          <div className="pt-2 border-t border-[var(--color-sidebar-border)] flex items-center justify-between px-2">
            <div className="truncate pr-2">
              <span className="text-xs font-bold text-white block truncate">{user.name}</span>
              <span className="text-[10px] font-mono text-[var(--color-sidebar-active-ink)] uppercase font-bold">
                {user.role} • {user.organization.split(' ')[0]}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="text-[var(--color-sidebar-muted)] hover:text-rose-400 p-1.5 rounded-lg hover:bg-white/10 transition"
              title="Sign out"
              aria-label="Sign out"
            >
              <LogOut size={15} />
            </button>
          </div>
        )}
      </div>
    </>
  );

  const breadcrumbs = location.pathname
    .replace('/app/', '')
    .split('/')
    .filter(Boolean);

  return (
    <div className="flex h-screen w-full bg-[var(--color-bg)] overflow-hidden">
      {/* Desktop High-Contrast Midnight Slate Sidebar */}
      <aside
        style={{ width: sidebarCollapsed ? '80px' : '264px' }}
        className="hidden md:flex flex-col bg-[var(--color-sidebar-bg)] border-r border-[var(--color-sidebar-border)] transition-all duration-200 z-30 shrink-0"
      >
        <div className="h-18 px-5 flex items-center justify-between border-b border-[var(--color-sidebar-border)]">
          {!sidebarCollapsed ? (
            <NavLink to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[var(--color-accent)] flex items-center justify-center text-white font-bold shadow-sm">
                <Shield size={19} />
              </div>
              <div>
                <span className="font-extrabold text-sm tracking-tight text-white block">
                  AuthPilot
                </span>
                <span className="text-[10px] font-bold text-[var(--color-sidebar-active-ink)] uppercase tracking-wider block">
                  NHA &amp; IRDAI Desk
                </span>
              </div>
            </NavLink>
          ) : (
            <div className="mx-auto w-9 h-9 rounded-xl bg-[var(--color-accent)] flex items-center justify-center text-white">
              <Shield size={19} />
            </div>
          )}

          <button
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="text-[var(--color-sidebar-muted)] hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition"
            aria-label="Toggle sidebar"
          >
            <ChevronRight size={16} className={`transform transition ${sidebarCollapsed ? '' : 'rotate-180'}`} />
          </button>
        </div>

        {renderNavContent(sidebarCollapsed)}
      </aside>

      {/* Mobile Slide-in Sidebar Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" />
          <aside
            className="relative w-72 max-w-[85vw] h-full bg-[var(--color-sidebar-bg)] flex flex-col z-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-5 flex items-center justify-between border-b border-[var(--color-sidebar-border)]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center text-white">
                  <Shield size={18} />
                </div>
                <span className="font-extrabold text-sm text-white">AuthPilot</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/70 hover:text-white p-1"
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>
            {renderNavContent(false)}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col h-full min-w-0 w-full overflow-hidden">
        {/* Top Bar (72px height, crisp border, high contrast controls) */}
        <header className="h-16 sm:h-18 px-4 sm:px-6 lg:px-10 bg-[var(--color-surface)] border-b border-[var(--color-border)] flex items-center justify-between gap-2 sm:gap-4 z-20 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-[var(--color-ink)] p-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)]"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-2 text-xs font-medium text-[var(--color-ink-muted)] truncate">
              <NavLink to="/app/dashboard" className="hover:text-[var(--color-ink)] transition">
                Hospital Desk
              </NavLink>
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={idx}>
                  <span className="text-[var(--color-border-strong)]">/</span>
                  <span className={idx === breadcrumbs.length - 1 ? 'text-[var(--color-ink)] font-bold capitalize' : 'capitalize'}>
                    {crumb}
                  </span>
                </React.Fragment>
              ))}
            </nav>
          </div>

          {/* Center / Right Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="hidden lg:flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-xs text-[var(--color-ink-muted)] hover:border-[var(--color-border-focus)] transition"
            >
              <Search size={14} />
              <span>Quick jump or search...</span>
              <kbd className="font-mono text-[10px] bg-[var(--color-surface)] px-1.5 py-0.5 rounded border border-[var(--color-border)] text-[var(--color-ink)]">
                ⌘K
              </kbd>
            </button>

            <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-success-subtle)] text-[var(--color-success)] text-xs font-bold border border-[var(--color-success)]/25">
              <Clock size={13} className="animate-pulse" />
              <span>IRDAI 1-Hr SLA</span>
            </div>

            <button
              type="button"
              onClick={() => setPhiMasked(!phiMasked)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition ${
                phiMasked
                  ? 'bg-[var(--color-warning-subtle)] text-[var(--color-warning)] border-[var(--color-warning)]'
                  : 'bg-[var(--color-surface-subtle)] text-[var(--color-ink)] border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
              }`}
              title={phiMasked ? 'PHI Masked Active' : 'Mask PHI Identifiers'}
            >
              {phiMasked ? <EyeOff size={14} /> : <Eye size={14} />}
              <span className="hidden sm:inline">{phiMasked ? 'PHI Masked' : 'Mask PHI'}</span>
            </button>

            <button
              type="button"
              onClick={toggleDensity}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-border-strong)] transition"
              title="Toggle density (Comfortable / Compact)"
            >
              <SlidersHorizontal size={14} />
              <span className="capitalize">{density}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-ink)] hover:border-[var(--color-border-strong)] transition"
              title={`Theme: ${theme} (click to cycle)`}
              aria-label="Toggle color theme"
            >
              {theme === 'light' ? <Sun size={16} /> : theme === 'dark' ? <Moon size={16} /> : <Contrast size={16} />}
            </button>

            <button
              type="button"
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative p-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] text-[var(--color-ink)] hover:border-[var(--color-border-strong)] transition"
              aria-label="Notifications"
            >
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--color-danger)]" />
            </button>
          </div>
        </header>

        {/* Scrollable Spacious Main Content Canvas */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-8 lg:p-10 pb-24 md:pb-12">
          <div className="max-w-[1380px] w-full mx-auto min-w-0">
            <Outlet context={{ phiMasked, density, theme } satisfies ShellOutletContext} />
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[var(--color-surface)] border-t border-[var(--color-border)] flex items-center justify-around px-2 z-40">
          {[
            { label: 'Home', path: '/app/dashboard', icon: LayoutDashboard },
            { label: 'Cases', path: '/app/cases', icon: Inbox },
            { label: 'New', path: '/app/cases/new', icon: PlusCircle },
            { label: 'Policies', path: '/app/policies', icon: BookOpen },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-bold ${
                    isActive ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink-muted)]'
                  }`
                }
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Notifications Slide-Over Drawer */}
      {notifOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setNotifOpen(false)}>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" />
          <div
            className="relative w-96 max-w-[90vw] bg-[var(--color-surface)] h-full border-l border-[var(--color-border)] shadow-2xl p-6 flex flex-col gap-5 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
              <h2 className="text-base font-bold text-[var(--color-ink)]">SLA &amp; Desk Alerts</h2>
              <button type="button" onClick={() => setNotifOpen(false)} className="text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl bg-[var(--color-warning-subtle)] border border-[var(--color-warning)]/30 space-y-1">
                <span className="font-bold text-[var(--color-warning)] block">18 Minutes Remaining — IRDAI SLA</span>
                <p className="text-[var(--color-ink-secondary)]">CASE_IND_001 (Total Knee Replacement) awaits final reviewer sign-off.</p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--color-accent-subtle)] border border-[var(--color-accent)]/30 space-y-1">
                <span className="font-bold text-[var(--color-accent)] block">Verification Passed</span>
                <p className="text-[var(--color-ink-secondary)]">CASE_IND_005 draft citations verified against PM-JAY OB003 rules.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onTogglePhi={() => setPhiMasked(!phiMasked)}
        onToggleTheme={toggleTheme}
        phiBlurEnabled={phiMasked}
        currentTheme={theme}
      />
    </div>
  );
};
