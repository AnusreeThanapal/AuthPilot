import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft
} from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';
import { Card } from '../components/ui/Card.tsx';
import { LivePipelineTimeline, type WorkflowStage } from '../components/timeline/LivePipelineTimeline.tsx';

export const LiveRunPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [stages, setStages] = useState<WorkflowStage[]>([
    { name: 'ingest_and_deid', label: '1. Ingest & De-ID', status: 'completed', durationMs: 120 },
    { name: 'clinical_extraction', label: '2. Clinical Fact Extraction', status: 'completed', durationMs: 410 },
    { name: 'policy_retrieval', label: '3. Policy Clause Retrieval', status: 'completed', durationMs: 280 },
    { name: 'coverage_assessment', label: '4. Coverage Assessment', status: 'running' },
    { name: 'draft_package', label: '5. Pre-Auth Request Drafting', status: 'pending' },
    { name: 'verification_loop', label: '6. Zero-Hallucination Verifier', status: 'pending' },
  ]);

  const [logs, setLogs] = useState<string[]>([
    'Initializing deterministic multi-agent state graph...',
    'De-identification node scrubbed patient direct identifiers.',
    'Clinical facts extracted: Kellgren-Lawrence Grade IV, Total Knee Replacement (BM014).',
    'Retrieved matching PM-JAY package criteria: Clause §4.2.1 (p.68).',
    'Assessing documented conservative treatment trials against policy rules...',
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStages((prev) =>
        prev.map((s) => {
          if (s.name === 'coverage_assessment') return { ...s, status: 'completed', durationMs: 340 };
          if (s.name === 'draft_package') return { ...s, status: 'completed', durationMs: 510 };
          if (s.name === 'verification_loop') return { ...s, status: 'completed', durationMs: 190 };
          return s;
        })
      );
      setLogs((prev) => [
        ...prev,
        'Coverage criteria satisfied (Status: MET).',
        'Drafting pre-authorization clinical justification narrative...',
        'Zero-hallucination verification complete: 100% cited clauses validated.',
        'Workflow paused: awaiting human medical reviewer approval.',
      ]);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-[var(--color-surface)] p-6 rounded-3xl border border-[var(--color-border)] shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <Link to={`/app/cases/${id}`} className="text-xs font-bold text-[var(--color-accent)] flex items-center gap-1 hover:underline mb-1">
            <ArrowLeft size={14} />
            <span>Back to Case Workspace</span>
          </Link>
          <h1 className="text-xl font-extrabold text-[var(--color-ink)] tracking-tight">
            Live Orchestration Run: {id}
          </h1>
          <p className="text-xs text-[var(--color-ink-muted)]">
            LangGraph state machine streaming node execution, real-time latency, and verification gates.
          </p>
        </div>

        <Link to={`/app/cases/${id}`}>
          <Button variant="primary" size="md">
            Review Generated Pre-Auth Package
          </Button>
        </Link>
      </div>

      {/* Live Pipeline Timeline */}
      <LivePipelineTimeline stages={stages} isStreaming />

      {/* Execution Terminal Feed */}
      <Card elevation="raised" className="space-y-3">
        <div className="flex justify-between items-center border-b border-[var(--color-border)] pb-3">
          <span className="text-xs font-mono font-bold uppercase text-[var(--color-ink-muted)]">
            Deterministic Agent Event Stream
          </span>
          <span className="text-[10px] font-mono text-[var(--color-accent)] bg-[var(--color-accent-subtle)] px-2 py-0.5 rounded font-bold">
            SSE /stream active
          </span>
        </div>

        <div className="p-4 bg-[#0B0F14] text-[#F4F6F8] rounded-2xl font-mono text-xs space-y-2 h-64 overflow-y-auto leading-relaxed">
          {logs.map((log, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-[#2DD4BF] select-none">&gt;</span>
              <span className={i === logs.length - 1 ? 'text-white font-bold' : 'text-[#9AA5B1]'}>{log}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
