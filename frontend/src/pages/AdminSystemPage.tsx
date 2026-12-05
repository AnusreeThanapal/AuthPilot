import React, { useState, useEffect } from 'react';
import { Server, Database, Cpu, ShieldCheck, Activity, RefreshCw } from 'lucide-react';
import { Card } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { StatusPill } from '../components/ui/StatusPill.tsx';

export const AdminSystemPage: React.FC = () => {
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);

  const checkHealth = () => {
    fetch('/health')
      .then((r) => setApiOnline(r.ok))
      .catch(() => setApiOnline(false));
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const subsystems = [
    {
      name: 'FastAPI Orchestration API',
      status: apiOnline === false ? 'warning' : 'approved',
      label: apiOnline === false ? 'Offline / Demo Mode' : 'Healthy (port 8000)',
      detail: 'LangGraph workflow engine & SSE streaming endpoints',
      icon: Server,
    },
    {
      name: 'India Policy Retrieval Index',
      status: 'approved',
      label: 'Indexed (100+ Chunks)',
      detail: 'PM-JAY HBP 2.2, IRDAI Master Circular 2024, ICMR STWs',
      icon: Database,
    },
    {
      name: 'Approval Likelihood Model',
      status: 'approved',
      label: 'authpilot-india-gbm-v1',
      detail: 'Tabular clinical + package tariff classifier calibrated for India claims',
      icon: Cpu,
    },
    {
      name: 'PHI De-Identification Gateway',
      status: 'approved',
      label: 'Strict Scrubbing Active',
      detail: 'Masks Aadhaar, phone numbers, MRNs, and patient names prior to LLM calls',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-[var(--color-surface)] p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight flex items-center gap-2.5">
            <Activity size={22} className="text-[var(--color-accent)]" />
            <span>System Health &amp; Model Registry</span>
          </h1>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Runtime telemetry, deterministic prompt versions, and India regulatory index health
          </p>
        </div>

        <Button variant="secondary" size="md" onClick={checkHealth} leftIcon={<RefreshCw size={15} />}>
          Probe Health
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subsystems.map((sys) => {
          const Icon = sys.icon;
          return (
            <Card key={sys.name} className="space-y-4" padding="default">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-subtle)] text-[var(--color-accent)] flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[var(--color-ink)]">{sys.name}</h2>
                    <p className="text-xs text-[var(--color-ink-muted)]">{sys.detail}</p>
                  </div>
                </div>
                <StatusPill status={sys.status} label={sys.label} />
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="space-y-4" padding="default">
        <h2 className="text-base font-bold text-[var(--color-ink)] border-b border-[var(--color-border-subtle)] pb-3">
          Active Prompt &amp; Schema Versions (Read-Only)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] space-y-1">
            <span className="text-[var(--color-ink-muted)] font-bold block">Clinical Extraction Prompt</span>
            <span className="font-mono font-bold text-[var(--color-ink)]">clinical_extraction_v1.txt</span>
          </div>
          <div className="p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] space-y-1">
            <span className="text-[var(--color-ink-muted)] font-bold block">Pre-Auth Request Drafter</span>
            <span className="font-mono font-bold text-[var(--color-ink)]">drafter_v1.txt</span>
          </div>
          <div className="p-4 rounded-xl bg-[var(--color-surface-subtle)] border border-[var(--color-border-subtle)] space-y-1">
            <span className="text-[var(--color-ink-muted)] font-bold block">ABDM / NHCX Profile</span>
            <span className="font-mono font-bold text-[var(--color-ink)]">ClaimBundle R4 v1.0</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

