import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[var(--color-surface)] p-8 rounded-3xl border border-[var(--color-border)] shadow-md space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--color-accent)] flex items-center justify-center text-white font-bold">
            <Shield size={20} />
          </div>
          <span className="font-extrabold text-base text-[var(--color-ink)]">AuthPilot</span>
        </div>

        {!sent ? (
          <>
            <div className="space-y-1">
              <h1 className="text-2xl font-extrabold text-[var(--color-ink)]">Reset Staff Password</h1>
              <p className="text-xs text-[var(--color-ink-muted)]">
                Enter your hospital email address to receive a password reset link.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[var(--color-ink)]">Staff Email ID</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3.5 top-3 text-[var(--color-ink-muted)]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya.sharma@apollohospitals.demo"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border)] text-xs outline-none focus:border-[var(--color-border-focus)]"
                  />
                </div>
              </div>
              <Button type="submit" variant="primary" size="md" className="w-full" rightIcon={<ArrowRight size={14} />}>
                Send Reset Link
              </Button>
            </form>
          </>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[var(--color-success-subtle)] text-[var(--color-success)] flex items-center justify-center mx-auto">
              <CheckCircle2 size={24} />
            </div>
            <h2 className="text-lg font-bold text-[var(--color-ink)]">Reset Instructions Sent</h2>
            <p className="text-xs text-[var(--color-ink-secondary)]">
              If an account exists for <strong>{email}</strong>, password recovery steps have been dispatched.
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-[var(--color-border)] text-center text-xs">
          <Link to="/login" className="font-bold text-[var(--color-accent)] hover:underline">
            ← Return to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

