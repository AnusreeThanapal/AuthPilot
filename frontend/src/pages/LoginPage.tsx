import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, ArrowRight, Check } from 'lucide-react';
import { useAuth, type UserRole } from '../context/AuthContext.tsx';
import { Button } from '../components/ui/Button.tsx';

export const LoginPage: React.FC = () => {
  const { loginAs } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<UserRole>('desk');
  const [email, setEmail] = useState('priya.sharma@apollohospitals.demo');
  const [password, setPassword] = useState('••••••••••••');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'desk') {
      setEmail('priya.sharma@apollohospitals.demo');
    } else if (role === 'reviewer') {
      setEmail('dr.nair@apollohospitals.demo');
    } else {
      setEmail('ananya.admin@authpilot.demo');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      loginAs(selectedRole);
      navigate('/app/dashboard');
    }, 600);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[var(--color-bg)]">
      {/* Brand Left Panel (Dark Theme Hero) */}
      <div className="lg:col-span-6 bg-[#0B0F14] text-white p-8 sm:p-16 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute -left-32 -bottom-32 w-96 h-96 bg-[#0F766E]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-[#0F766E] flex items-center justify-center text-white font-bold shadow-md">
            <Shield size={22} />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight block">AuthPilot</span>
            <span className="text-[10px] font-bold text-[#2DD4BF] uppercase tracking-wider block -mt-1">
              India Prior-Auth Copilot
            </span>
          </div>
        </div>

        <div className="space-y-6 max-w-lg relative z-10 py-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0E2B29] text-[#2DD4BF] text-xs font-bold border border-[#2DD4BF]/20">
            <span>IRDAI 1-Hour Cashless SLA Ready</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
            "Every clinical justification cited. Zero hallucinated policy clauses."
          </h1>

          <p className="text-sm text-[#9AA5B1] leading-relaxed">
            Designed to protect hospital pre-authorization desks and medical review boards under Ayushman Bharat PM-JAY and private insurer cashless mandates.
          </p>

          <div className="pt-4 flex items-center gap-6 text-xs text-[#9AA5B1]">
            <span className="flex items-center gap-1.5 font-medium">
              <Check size={14} className="text-[#2DD4BF]" /> PM-JAY Packages Grounded
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Check size={14} className="text-[#2DD4BF]" /> Strict Human In The Loop
            </span>
          </div>
        </div>

        <div className="text-xs text-[#5A6470] relative z-10">
          AuthPilot Clinical Decision Support • Synthetic demo environment
        </div>
      </div>

      {/* Right Login Form */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8 bg-[var(--color-surface)] p-8 rounded-3xl border border-[var(--color-border)] shadow-sm">
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-[var(--color-ink)]">Sign in to Hospital Portal</h2>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Choose a demo role to preview role-based prior-authorization workflows:
            </p>
          </div>

          {/* Quick Demo Role Selector Chips */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'desk', label: 'Desk Staff', sub: 'Prepares cases' },
              { id: 'reviewer', label: 'Reviewer', sub: 'Approves pre-auth' },
              { id: 'admin', label: 'Admin', sub: 'System & audit' },
            ].map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => handleRoleSelect(role.id as UserRole)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedRole === role.id
                    ? 'bg-[var(--color-accent-subtle)] border-[var(--color-accent)] text-[var(--color-accent)] ring-1 ring-[var(--color-accent)]'
                    : 'bg-[var(--color-surface-subtle)] border-[var(--color-border)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface)]'
                }`}
              >
                <span className="text-xs font-bold block">{role.label}</span>
                <span className="text-[10px] text-[var(--color-ink-muted)] block mt-0.5">{role.sub}</span>
              </button>
            ))}
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--color-ink)]">Staff Email ID</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] focus:ring-1 focus:ring-[var(--color-border-focus)] outline-none transition"
                required
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-[var(--color-ink)]">Password</label>
                <Link to="/forgot-password" className="text-[11px] font-semibold text-[var(--color-accent)] hover:underline">
                  Forgot?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] focus:ring-1 focus:ring-[var(--color-border-focus)] outline-none transition"
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              className="w-full mt-2"
              isLoading={isSubmitting}
              rightIcon={<ArrowRight size={14} />}
            >
              Sign In to {selectedRole.toUpperCase()} Workspace
            </Button>
          </form>

          <div className="pt-4 border-t border-[var(--color-border)] text-center text-xs text-[var(--color-ink-muted)]">
            Don't have hospital desk credentials?{' '}
            <Link to="/request-access" className="font-bold text-[var(--color-accent)] hover:underline">
              Request access
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
