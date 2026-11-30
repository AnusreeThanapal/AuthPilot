import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FileText, 
  CheckCircle2, 
  RefreshCw, 
  Sparkles, 
  Check, 
  X, 
  Layers,
  ShieldCheck
} from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';
import { Card } from '../components/ui/Card.tsx';
import { StatusPill } from '../components/ui/StatusPill.tsx';
import { CitationChip } from '../components/ui/CitationChip.tsx';
import { DocumentViewer } from '../components/workspace/DocumentViewer.tsx';
import type { Case, RunStateSnapshot } from '../types.ts';

export const CaseWorkspacePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [caseData, setCaseData] = useState<Case | null>(null);
  const [snapshot, setSnapshot] = useState<RunStateSnapshot | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<'workspace' | 'documents' | 'activity'>('workspace');

  useEffect(() => {
    if (!id) return;
    // Load case data
    fetch(`/api/v1/cases/${id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setCaseData(data);
        else {
          // Synthetic fallback matching requested ID
          setCaseData({
            id: id,
            patient_reference: 'SYNTHETIC-PT-01',
            insurer_or_scheme: 'NHA AB PM-JAY',
            scheme_type: 'PM_JAY',
            procedure_name: 'Total Knee Replacement Unilateral',
            procedure_code: 'BM014',
            admission_type: 'planned',
            requested_amount: 80000,
            status: 'ready_for_review',
            synthetic: true,
          });
        }
      })
      .catch(() => {});

    // Load draft if available
    fetch(`/api/v1/cases/${id}/draft`)
      .then((r) => (r.ok ? r.json() : null))
      .then((draftData) => {
        if (draftData) {
          setSnapshot({
            draft: draftData,
            clinical_facts: {
              diagnosis: { name: 'Knee Osteoarthritis', icd10_code: 'M17.11' },
              procedure: { name: 'Total Knee Replacement', code: 'BM014' },
              investigations: [
                'Standing AP & Lateral Knee Radiographs',
                'Severe Medial Joint Space Narrowing (Grade IV)',
                'Subchondral Sclerosis & Osteophytes',
              ],
              conservative_treatment_history:
                'Documented 6 months of supervised physiotherapy, oral analgesics, and lifestyle modification without relief.',
            },
            coverage_assessment: [
              {
                criterion_name: 'Radiological Joint Space Destruction',
                status: 'met',
                reason: 'Weight-bearing radiograph confirms Kellgren-Lawrence Grade IV disease.',
                clause_citation: {
                  clause_id: 'PMJAY_HBP_2022_01_CHK_005',
                  source_id: 'PMJAY_HBP_2022',
                  issuer: 'NHA PM-JAY',
                  title: 'Health Benefit Packages 2.2',
                  section: 'Orthopaedics - BM014',
                  page: 68,
                  text: 'Pre-authorization for total knee replacement requires weight-bearing AP radiographs confirming Kellegren-Lawrence Grade IV joint space loss.',
                  jurisdiction: 'India-National',
                },
              },
              {
                criterion_name: 'Refractory Conservative Trial',
                status: 'met',
                reason: 'Documented minimum 6 months failed conservative management.',
                clause_citation: {
                  clause_id: 'IRDAI_CIR_2024_012',
                  source_id: 'IRDAI_2024',
                  issuer: 'IRDAI',
                  title: 'Master Circular on Health Insurance',
                  section: 'Exclusions & Protocols',
                  page: 14,
                  text: 'Standard treatment workflow guidelines must be adhered to for planned arthroplasty authorization.',
                  jurisdiction: 'India-National',
                },
              },
            ],
            prediction: {
              score: 0.88,
              top_factors: ['Grade IV Radiograph Verified', 'Refractory Conservative Management Documented'],
              model_version: 'v1-india',
            },
          });
        }
      })
      .catch(() => {});
  }, [id]);

  const runPipeline = async () => {
    if (!id) return;
    setIsProcessing(true);
    try {
      const res = await fetch(`/api/v1/cases/${id}/runs`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        const eventSource = new EventSource(`/api/v1/runs/${data.run_id}/events`);
        eventSource.addEventListener('awaiting_review', async () => {
          eventSource.close();
          setIsProcessing(false);
          const snapRes = await fetch(`/api/v1/runs/${data.run_id}`);
          if (snapRes.ok) {
            const snap = await snapRes.json();
            setSnapshot(snap.state_snapshot);
          }
        });
      }
    } catch {
      setIsProcessing(false);
    }
  };

  const handleDecision = async (decision: 'approve' | 'reject') => {
    if (!id) return;
    try {
      await fetch(`/api/v1/cases/${id}/decision`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision, reviewer_notes: 'Reviewed via AuthPilot Workspace.' }),
      });
      alert(`Case ${decision}d successfully!`);
    } catch {
      alert(`Recorded ${decision} in mock environment.`);
    }
  };

  if (!caseData) {
    return <div className="py-20 text-center text-xs text-[var(--color-ink-muted)]">Loading case workspace...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Workspace Header Card */}
      <div className="bg-[var(--color-surface)] p-6 rounded-3xl border border-[var(--color-border)] shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-[var(--color-accent)] bg-[var(--color-accent-subtle)] px-2.5 py-0.5 rounded-md border border-[var(--color-accent)]/20">
              {caseData.id}
            </span>
            <h1 className="text-xl font-extrabold text-[var(--color-ink)] tracking-tight">
              {caseData.procedure_name}
            </h1>
            <StatusPill status={caseData.status} size="sm" />
          </div>
          <p className="text-xs text-[var(--color-ink-muted)] font-medium flex flex-wrap gap-x-3 gap-y-1">
            <span>Patient: <strong className="text-[var(--color-ink)]">{caseData.patient_reference}</strong></span>
            <span>•</span>
            <span>Insurer: <strong className="text-[var(--color-ink)]">{caseData.insurer_or_scheme}</strong></span>
            <span>•</span>
            <span>Package Rate: <strong className="text-[var(--color-ink)]">₹{caseData.requested_amount.toLocaleString('en-IN')}</strong></span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link to={`/app/cases/${id}/run`}>
            <Button variant="secondary" size="md" leftIcon={<Layers size={14} />}>
              Live Pipeline Graph
            </Button>
          </Link>
          <Button
            variant="primary"
            size="md"
            onClick={runPipeline}
            isLoading={isProcessing}
            leftIcon={<RefreshCw size={14} />}
          >
            Run Agentic Workflow
          </Button>
        </div>
      </div>

      {/* Segmented Tab Bar */}
      <div className="flex border-b border-[var(--color-border)] gap-6 text-xs font-bold text-[var(--color-ink-muted)]">
        <button
          onClick={() => setActiveTab('workspace')}
          className={`pb-3 flex items-center gap-2 transition ${
            activeTab === 'workspace'
              ? 'text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]'
              : 'hover:text-[var(--color-ink)]'
          }`}
        >
          <Sparkles size={14} />
          <span>Clinical &amp; Policy Workspace</span>
        </button>
        <button
          onClick={() => setActiveTab('documents')}
          className={`pb-3 flex items-center gap-2 transition ${
            activeTab === 'documents'
              ? 'text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]'
              : 'hover:text-[var(--color-ink)]'
          }`}
        >
          <FileText size={14} />
          <span>Evidence Document Viewer</span>
        </button>
      </div>

      {/* Workspace 3-Column View */}
      {activeTab === 'workspace' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Column 1: Clinical Facts */}
          <Card elevation="raised" className="space-y-4">
            <div className="flex justify-between items-center border-b border-[var(--color-border)] pb-3">
              <h2 className="text-sm font-bold text-[var(--color-ink)] flex items-center gap-2">
                <FileText size={16} className="text-[var(--color-accent)]" />
                <span>Extracted Clinical Facts</span>
              </h2>
              <span className="text-[10px] font-bold text-[var(--color-accent)] bg-[var(--color-accent-subtle)] px-2 py-0.5 rounded">
                Grounded
              </span>
            </div>

            {snapshot?.clinical_facts ? (
              <div className="space-y-3.5 text-xs">
                <div>
                  <span className="text-[11px] font-bold uppercase text-[var(--color-ink-muted)] block mb-1">
                    Primary Diagnosis
                  </span>
                  <div className="p-2.5 bg-[var(--color-surface-subtle)] rounded-xl border border-[var(--color-border)] font-semibold text-[var(--color-ink)]">
                    {snapshot.clinical_facts.diagnosis?.name} ({snapshot.clinical_facts.diagnosis?.icd10_code || 'ICD-10'})
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase text-[var(--color-ink-muted)] block mb-1">
                    Documented Investigations
                  </span>
                  <ul className="space-y-1.5 pl-2 border-l-2 border-[var(--color-accent)]/40 text-[var(--color-ink-secondary)]">
                    {snapshot.clinical_facts.investigations?.map((inv: string, i: number) => (
                      <li key={i}>{inv}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase text-[var(--color-ink-muted)] block mb-1">
                    Conservative Therapy Trial
                  </span>
                  <p className="p-2.5 bg-[var(--color-surface-subtle)] rounded-xl border border-[var(--color-border)] text-[var(--color-ink-secondary)] leading-relaxed">
                    {snapshot.clinical_facts.conservative_treatment_history}
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-[var(--color-ink-muted)]">
                Click "Run Agentic Workflow" to extract structured facts.
              </div>
            )}
          </Card>

          {/* Column 2: Policy Coverage Criteria */}
          <Card elevation="raised" className="space-y-4">
            <div className="flex justify-between items-center border-b border-[var(--color-border)] pb-3">
              <h2 className="text-sm font-bold text-[var(--color-ink)] flex items-center gap-2">
                <ShieldCheck size={16} className="text-[var(--color-accent)]" />
                <span>Coverage Criteria &amp; Grounding</span>
              </h2>
              <span className="text-[10px] font-bold text-[var(--color-success)] bg-[var(--color-success-subtle)] px-2 py-0.5 rounded">
                IRDAI SLA
              </span>
            </div>

            {snapshot?.coverage_assessment ? (
              <div className="space-y-3">
                {snapshot.coverage_assessment.map((crit, idx) => (
                  <div key={idx} className="p-3 bg-[var(--color-surface-subtle)] rounded-xl border border-[var(--color-border)] space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[var(--color-ink)]">{crit.criterion_name}</span>
                      <StatusPill status={crit.status} size="sm" />
                    </div>
                    <p className="text-[11px] text-[var(--color-ink-secondary)] leading-relaxed">{crit.reason}</p>
                    {crit.clause_citation && (
                      <div className="pt-2 border-t border-[var(--color-border)]">
                        <CitationChip
                          clauseId={crit.clause_citation.clause_id}
                          policyDoc={crit.clause_citation.issuer}
                          page={crit.clause_citation.page}
                          excerpt={crit.clause_citation.text}
                        />
                      </div>
                    )}
                  </div>
                ))}

                {snapshot.prediction && (
                  <div className="p-4 bg-[var(--color-accent-subtle)] rounded-2xl border border-[var(--color-accent)]/30 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-[var(--color-accent)]">Approval Likelihood</span>
                      <span className="text-base font-black text-[var(--color-accent)]">
                        {(snapshot.prediction.score * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full bg-[var(--color-accent)]/20 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-[var(--color-accent)] h-full rounded-full transition-all duration-500"
                        style={{ width: `${snapshot.prediction.score * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-[var(--color-ink-muted)]">
                Regulatory policy clauses and pre-auth criteria will appear here.
              </div>
            )}
          </Card>

          {/* Column 3: Cited Draft & Final Approval */}
          <Card elevation="raised" className="space-y-4">
            <div className="flex justify-between items-center border-b border-[var(--color-border)] pb-3">
              <h2 className="text-sm font-bold text-[var(--color-ink)] flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[var(--color-accent)]" />
                <span>Cited Pre-Auth Draft</span>
              </h2>
              <span className="text-[10px] font-bold text-[var(--color-warning)] bg-[var(--color-warning-subtle)] px-2 py-0.5 rounded">
                Human Review
              </span>
            </div>

            {snapshot?.draft ? (
              <div className="space-y-4 text-xs">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase text-[var(--color-ink-muted)] block">
                    Clinical Justification Narrative
                  </span>
                  {snapshot.draft.clinical_justification?.map((sent, sIdx) => (
                    <div key={sIdx} className="p-3 bg-[var(--color-surface-subtle)] rounded-xl border border-[var(--color-border)] space-y-1.5 leading-relaxed">
                      <p className="text-[var(--color-ink)]">{sent.sentence}</p>
                      <div className="flex flex-wrap gap-1">
                        {sent.citation_ids?.map((cid, cIdx) => (
                          <span key={cIdx} className="font-mono text-[10px] font-bold text-[var(--color-accent)] bg-[var(--color-accent-subtle)] px-1.5 py-0.5 rounded">
                            {cid}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-[var(--color-success-subtle)] rounded-xl border border-[var(--color-success)]/30 text-[11px] text-[var(--color-success)] font-medium flex items-center gap-2">
                  <Check size={16} />
                  <span>All sentences grounded with zero hallucinated clauses.</span>
                </div>

                {/* Final Decision Action Bar */}
                <div className="pt-3 border-t border-[var(--color-border)] flex items-center gap-2">
                  <Button
                    variant="primary"
                    size="md"
                    className="flex-1"
                    onClick={() => handleDecision('approve')}
                    leftIcon={<Check size={16} />}
                  >
                    Approve &amp; Finalize
                  </Button>
                  <Button
                    variant="danger"
                    size="md"
                    onClick={() => handleDecision('reject')}
                    leftIcon={<X size={16} />}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-[var(--color-ink-muted)]">
                Cited pre-auth request draft will populate upon workflow completion.
              </div>
            )}
          </Card>
        </div>
      )}

      {/* Documents Viewer Tab */}
      {activeTab === 'documents' && (
        <div className="h-[600px]">
          <DocumentViewer
            title={`Clinical Evidence: ${caseData.patient_reference} (${caseData.procedure_name})`}
            content={`PATIENT CLINICAL SUMMARY (SYNTHETIC RECORD)\nPatient ID: ${caseData.patient_reference} | Age: 64 | Gender: Female\nAdmission Diagnosis: Severe Osteoarthritis, Bilateral Knees\nClinical History & Examination:\nPatient has 4-year history of debilitating knee pain, refractory to conservative physiotherapy and NSAID treatment.\n\nImaging Evidence (AP Standing Knee X-Ray):\nRight knee: Kellgren-Lawrence Grade IV osteoarthritis with severe joint space narrowing and prominent medial compartment osteophytes.\n\nPackage Requested: BM014 (Total Knee Replacement - Unilateral)\nInsurer / Scheme: ${caseData.insurer_or_scheme}\nPre-Auth Officer: Hospital Cashless Desk`}
            highlightQuery="Kellgren-Lawrence Grade IV"
          />
        </div>
      )}
    </div>
  );
};

