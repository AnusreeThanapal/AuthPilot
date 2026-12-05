import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-[var(--color-surface)] p-10 rounded-3xl border border-[var(--color-border)] shadow-md text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-[var(--color-warning-subtle)] text-[var(--color-warning)] flex items-center justify-center mx-auto">
          <ShieldAlert size={28} />
        </div>
        <div className="space-y-2">
          <span className="font-mono text-xs font-bold text-[var(--color-accent)] uppercase">Error 404</span>
          <h1 className="text-2xl font-extrabold text-[var(--color-ink)]">Page Not Found</h1>
          <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
            The requested pre-authorization route does not exist or has moved. Return to the hospital dashboard or home page.
          </p>
        </div>
        <div className="flex justify-center gap-3 pt-2">
          <Link to="/app/dashboard">
            <Button variant="primary" size="md" leftIcon={<ArrowLeft size={15} />}>
              Go to Dashboard
            </Button>
          </Link>
          <Link to="/">
            <Button variant="outline" size="md">Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

