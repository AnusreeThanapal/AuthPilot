import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button.tsx';
import { Card } from '../components/ui/Card.tsx';

export const NewCasePage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form State
  const [patientRef, setPatientRef] = useState('SYNTHETIC-PT-01');
  const [insurer, setInsurer] = useState('NHA AB PM-JAY');
  const [schemeType, setSchemeType] = useState('PM_JAY');
  const [procedure, setProcedure] = useState('Total Knee Replacement');
  const [packageCode, setPackageCode] = useState('BM014');
  const [admissionType] = useState('planned');
  const [amount, setAmount] = useState(80000);
  const [clinicalText, setClinicalText] = useState(
    `PATIENT NAME: SYNTHETIC-PT-01 (64/F)\nAdmission Diagnosis: Severe Bilateral Knee Osteoarthritis (KL Grade 4)\nProposed Procedure: Total Knee Replacement Unilateral (Package BM014)\nConservative History: 6 months supervised physiotherapy and NSAIDs completed without symptomatic relief.\nDiagnostic Evidence: AP weight-bearing knee radiograph confirms complete loss of medial joint space with subchondral sclerosis.`
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStartAnalysis = async () => {
    setIsSubmitting(true);
    const caseId = `CASE_IND_${Date.now().toString().slice(-4)}`;
    try {
      const res = await fetch('/api/v1/cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: caseId,
          patient_reference: patientRef,
          insurer_or_scheme: insurer,
          scheme_type: schemeType,
          procedure_name: procedure,
          procedure_code: packageCode,
          admission_type: admissionType,
          requested_amount: Number(amount),
          status: 'draft',
          synthetic: true,
        }),
      });

      if (res.ok) {
        // Upload clinical document
        const blob = new Blob([clinicalText], { type: 'text/plain' });
        const formData = new FormData();
        formData.append('file', blob, 'clinical_summary.txt');
        formData.append('document_type', 'clinical_summary');
        await fetch(`/api/v1/cases/${caseId}/documents`, {
          method: 'POST',
          body: formData,
        });

        // Trigger run and redirect to live run
        const runRes = await fetch(`/api/v1/cases/${caseId}/runs`, { method: 'POST' });
        if (runRes.ok) {
          const runData = await runRes.json();
          navigate(`/app/cases/${caseId}/run?run_id=${runData.run_id}`);
          return;
        }
      }
    } catch {
      // Fallback redirect to workspace if backend is offline
    }
    navigate(`/app/cases/${caseId}`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Stepper Progress Header */}
      <div className="bg-[var(--color-surface)] p-6 rounded-3xl border border-[var(--color-border)] shadow-xs space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-[var(--color-ink)] tracking-tight">
              Initiate Pre-Authorization Request
            </h1>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Follow the 3-step workflow to prepare, attach evidence, and run deterministic agent extraction.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-[var(--color-accent)] bg-[var(--color-accent-subtle)] px-3 py-1 rounded-full">
            STEP {step} OF 3
          </span>
        </div>

        {/* Stepper indicator line */}
        <div className="grid grid-cols-3 gap-2 pt-2">
          {[
            { s: 1, label: '1. Patient & Package' },
            { s: 2, label: '2. Clinical Evidence' },
            { s: 3, label: '3. Verify & Run' },
          ].map((item) => (
            <div
              key={item.s}
              className={`h-2 rounded-full transition-all ${
                step >= item.s ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-surface-subtle)]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step 1: Patient & Package Details */}
      {step === 1 && (
        <Card elevation="raised" className="space-y-6">
          <h2 className="text-base font-bold text-[var(--color-ink)] border-b border-[var(--color-border)] pb-3">
            Patient &amp; Hospital Admission Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--color-ink)]">Patient Reference ID</label>
              <input
                type="text"
                value={patientRef}
                onChange={(e) => setPatientRef(e.target.value)}
                className="w-full p-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] transition"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--color-ink)]">Insurer or Scheme</label>
              <select
                value={insurer}
                onChange={(e) => {
                  setInsurer(e.target.value);
                  setSchemeType(e.target.value.includes('PM-JAY') ? 'PM_JAY' : 'COMMERCIAL');
                }}
                className="w-full p-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none"
              >
                <option value="NHA AB PM-JAY">NHA Ayushman Bharat PM-JAY</option>
                <option value="Star Health Optima">Star Health &amp; Allied Insurance</option>
                <option value="HDFC ERGO Optima Secure">HDFC ERGO General Insurance</option>
                <option value="Care Health Supreme">Care Health Insurance</option>
                <option value="Niva Bupa ReAssure">Niva Bupa Health Insurance</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--color-ink)]">Pilot Procedure &amp; Benefit Package</label>
              <select
                value={procedure}
                onChange={(e) => {
                  setProcedure(e.target.value);
                  if (e.target.value.includes('Knee')) setPackageCode('BM014');
                  else if (e.target.value.includes('Cataract')) setPackageCode('OP002');
                  else if (e.target.value.includes('Angioplasty')) setPackageCode('CA001');
                  else if (e.target.value.includes('Dialysis')) setPackageCode('NE005');
                  else setPackageCode('OB003');
                }}
                className="w-full p-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none"
              >
                <option value="Total Knee Replacement">Total Knee Replacement (BM014)</option>
                <option value="Cataract Surgery Phacoemulsification">Cataract Surgery Phaco (OP002)</option>
                <option value="Coronary Angioplasty Single Stent">Coronary Angioplasty PTCA (CA001)</option>
                <option value="Maintenance Hemodialysis Repeat">Maintenance Hemodialysis (NE005)</option>
                <option value="Caesarean Section Emergency Delivery">Caesarean Section (OB003)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[var(--color-ink)]">Estimated Package Amount (₹)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full p-2.5 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] transition"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-[var(--color-border)]">
            <Button variant="primary" size="md" onClick={() => setStep(2)} rightIcon={<ArrowRight size={14} />}>
              Next: Clinical Documents
            </Button>
          </div>
        </Card>
      )}

      {/* Step 2: Clinical Evidence & Notes */}
      {step === 2 && (
        <Card elevation="raised" className="space-y-6">
          <h2 className="text-base font-bold text-[var(--color-ink)] border-b border-[var(--color-border)] pb-3">
            Clinical Summary &amp; Diagnostic Scans
          </h2>

          <div className="space-y-2">
            <label className="text-xs font-bold text-[var(--color-ink)]">
              Admission Summary / Radiologist Report Text
            </label>
            <textarea
              rows={8}
              value={clinicalText}
              onChange={(e) => setClinicalText(e.target.value)}
              className="w-full p-3 bg-[var(--color-surface-subtle)] border border-[var(--color-border)] rounded-xl text-xs font-mono text-[var(--color-ink)] outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-border-focus)] transition leading-relaxed"
            />
            <span className="text-[11px] text-[var(--color-ink-muted)] block">
              Direct text layer allows multi-agent clinical fact extraction with zero PHI leakage.
            </span>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-[var(--color-border)]">
            <Button variant="outline" size="md" onClick={() => setStep(1)} leftIcon={<ArrowLeft size={14} />}>
              Back
            </Button>
            <Button variant="primary" size="md" onClick={() => setStep(3)} rightIcon={<ArrowRight size={14} />}>
              Next: Review &amp; Launch
            </Button>
          </div>
        </Card>
      )}

      {/* Step 3: Review & Start Analysis */}
      {step === 3 && (
        <Card elevation="raised" className="space-y-6">
          <h2 className="text-base font-bold text-[var(--color-ink)] border-b border-[var(--color-border)] pb-3">
            Review Submission Parameters
          </h2>

          <div className="p-4 bg-[var(--color-surface-subtle)] rounded-2xl border border-[var(--color-border)] space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[var(--color-ink-muted)] block font-medium">Patient Reference:</span>
                <strong className="text-[var(--color-ink)] font-semibold">{patientRef}</strong>
              </div>
              <div>
                <span className="text-[var(--color-ink-muted)] block font-medium">Insurer / Scheme:</span>
                <strong className="text-[var(--color-ink)] font-semibold">{insurer}</strong>
              </div>
              <div>
                <span className="text-[var(--color-ink-muted)] block font-medium">Procedure &amp; Package:</span>
                <strong className="text-[var(--color-ink)] font-semibold">{procedure} ({packageCode})</strong>
              </div>
              <div>
                <span className="text-[var(--color-ink-muted)] block font-medium">Estimated Amount:</span>
                <strong className="text-[var(--color-ink)] font-semibold">₹{amount.toLocaleString('en-IN')}</strong>
              </div>
            </div>
          </div>

          <div className="p-3.5 bg-[var(--color-accent-subtle)] rounded-xl border border-[var(--color-accent)]/20 text-xs text-[var(--color-accent)] font-medium flex items-center gap-2">
            <Sparkles size={16} />
            <span>Agentic workflow will execute Ingestion, Extraction, Grounding, and Drafting nodes live via SSE.</span>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-[var(--color-border)]">
            <Button variant="outline" size="md" onClick={() => setStep(2)} leftIcon={<ArrowLeft size={14} />}>
              Back
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleStartAnalysis}
              isLoading={isSubmitting}
              rightIcon={<ArrowRight size={14} />}
            >
              Start Copilot Analysis
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
