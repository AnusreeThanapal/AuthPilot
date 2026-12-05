import type { Case, RunStateSnapshot } from '../types.ts';

export const SEEDED_CASES: Case[] = [
  { id: 'CASE_IND_001', patient_reference: 'SYNTHETIC-BLR-001', insurer_or_scheme: 'NHA AB PM-JAY', scheme_type: 'PM_JAY', procedure_name: 'Total Knee Replacement (Unilateral)', procedure_code: 'BM014', admission_type: 'planned', requested_amount: 80000, status: 'awaiting_review', created_at: '2026-12-05T09:10:00Z', synthetic: true },
  { id: 'CASE_IND_002', patient_reference: 'SYNTHETIC-DEL-002', insurer_or_scheme: 'Star Health Optima', scheme_type: 'COMMERCIAL', procedure_name: 'Cataract Surgery Phacoemulsification', procedure_code: 'OP002', admission_type: 'daycare', requested_amount: 38000, status: 'in_progress', created_at: '2026-12-05T09:22:00Z', synthetic: true },
  { id: 'CASE_IND_003', patient_reference: 'SYNTHETIC-MUM-003', insurer_or_scheme: 'NHA AB PM-JAY', scheme_type: 'PM_JAY', procedure_name: 'Coronary Angioplasty Single Stent (PTCA)', procedure_code: 'CA001', admission_type: 'emergency', requested_amount: 125000, status: 'approved', created_at: '2026-12-05T08:15:00Z', synthetic: true },
  { id: 'CASE_IND_004', patient_reference: 'SYNTHETIC-CHN-004', insurer_or_scheme: 'Care Health Supreme', scheme_type: 'COMMERCIAL', procedure_name: 'Maintenance Hemodialysis Repeat Session', procedure_code: 'NE005', admission_type: 'daycare', requested_amount: 4500, status: 'approved', created_at: '2026-12-05T07:45:00Z', synthetic: true },
  { id: 'CASE_IND_005', patient_reference: 'SYNTHETIC-HYD-005', insurer_or_scheme: 'HDFC ERGO Optima Secure', scheme_type: 'COMMERCIAL', procedure_name: 'Emergency Caesarean Section Delivery', procedure_code: 'OB003', admission_type: 'emergency', requested_amount: 65000, status: 'awaiting_review', created_at: '2026-12-05T09:05:00Z', synthetic: true },
  { id: 'CASE_IND_006', patient_reference: 'SYNTHETIC-PUN-006', insurer_or_scheme: 'NHA AB PM-JAY', scheme_type: 'PM_JAY', procedure_name: 'Bilateral Knee Replacement (Stage 1)', procedure_code: 'BM015', admission_type: 'planned', requested_amount: 140000, status: 'draft', created_at: '2026-12-05T08:40:00Z', synthetic: true },
  { id: 'CASE_IND_007', patient_reference: 'SYNTHETIC-KOL-007', insurer_or_scheme: 'Niva Bupa ReAssure', scheme_type: 'COMMERCIAL', procedure_name: 'Micro-Incision Cataract Surgery (MICS)', procedure_code: 'OP003', admission_type: 'daycare', requested_amount: 42000, status: 'approved', created_at: '2026-12-05T06:50:00Z', synthetic: true },
  { id: 'CASE_IND_008', patient_reference: 'SYNTHETIC-AHM-008', insurer_or_scheme: 'NHA AB PM-JAY', scheme_type: 'PM_JAY', procedure_name: 'Primary PTCA with Drug Eluting Stent', procedure_code: 'CA002', admission_type: 'emergency', requested_amount: 130000, status: 'in_progress', created_at: '2026-12-05T09:18:00Z', synthetic: true },
  { id: 'CASE_IND_009', patient_reference: 'SYNTHETIC-BLR-009', insurer_or_scheme: 'Star Health Premier', scheme_type: 'COMMERCIAL', procedure_name: 'High-Flux Maintenance Hemodialysis', procedure_code: 'NE006', admission_type: 'daycare', requested_amount: 5200, status: 'approved', created_at: '2026-12-05T07:10:00Z', synthetic: true },
  { id: 'CASE_IND_010', patient_reference: 'SYNTHETIC-LKO-010', insurer_or_scheme: 'NHA AB PM-JAY', scheme_type: 'PM_JAY', procedure_name: 'Elective LSCS with Tubectomy', procedure_code: 'OB004', admission_type: 'planned', requested_amount: 55000, status: 'approved', created_at: '2026-12-04T18:20:00Z', synthetic: true },
  { id: 'CASE_IND_011', patient_reference: 'SYNTHETIC-DEL-011', insurer_or_scheme: 'HDFC ERGO My:Health', scheme_type: 'COMMERCIAL', procedure_name: 'Robotic-Assisted Total Knee Arthroplasty', procedure_code: 'BM016', admission_type: 'planned', requested_amount: 165000, status: 'awaiting_review', created_at: '2026-12-05T08:55:00Z', synthetic: true },
  { id: 'CASE_IND_012', patient_reference: 'SYNTHETIC-KOC-012', insurer_or_scheme: 'NHA AB PM-JAY', scheme_type: 'PM_JAY', procedure_name: 'Femtosecond Laser Cataract Extraction', procedure_code: 'OP004', admission_type: 'daycare', requested_amount: 32000, status: 'rejected', created_at: '2026-12-04T16:40:00Z', synthetic: true },
  { id: 'CASE_IND_013', patient_reference: 'SYNTHETIC-MUM-013', insurer_or_scheme: 'Care Health Global', scheme_type: 'COMMERCIAL', procedure_name: 'Double Vessel Coronary Angioplasty', procedure_code: 'CA003', admission_type: 'planned', requested_amount: 210000, status: 'in_progress', created_at: '2026-12-05T09:00:00Z', synthetic: true },
  { id: 'CASE_IND_014', patient_reference: 'SYNTHETIC-JAI-014', insurer_or_scheme: 'NHA AB PM-JAY', scheme_type: 'PM_JAY', procedure_name: 'Acute Kidney Injury Hemodialysis', procedure_code: 'NE007', admission_type: 'emergency', requested_amount: 6000, status: 'approved', created_at: '2026-12-04T15:10:00Z', synthetic: true },
  { id: 'CASE_IND_015', patient_reference: 'SYNTHETIC-CHN-015', insurer_or_scheme: 'Star Health Optima', scheme_type: 'COMMERCIAL', procedure_name: 'High-Risk Caesarean Section Delivery', procedure_code: 'OB005', admission_type: 'emergency', requested_amount: 78000, status: 'awaiting_review', created_at: '2026-12-05T09:12:00Z', synthetic: true },
  ...Array.from({ length: 25 }, (_, i) => {
    const idx = i + 16;
    const cities = ['BLR', 'DEL', 'MUM', 'HYD', 'CHN', 'PUN', 'KOL', 'AHM', 'JAI', 'KOC'];
    const procedures = [
      { name: 'Total Knee Replacement (Unilateral)', code: 'BM014', amt: 84000 },
      { name: 'Cataract Phacoemulsification + Foldable IOL', code: 'OP002', amt: 34500 },
      { name: 'Coronary Angioplasty (PTCA) Single Stent', code: 'CA001', amt: 118000 },
      { name: 'Maintenance Hemodialysis Session', code: 'NE005', amt: 4350 },
      { name: 'Lower Segment Caesarean Section (LSCS)', code: 'OB003', amt: 62000 },
    ];
    const payers = ['NHA AB PM-JAY', 'Star Health Optima', 'HDFC ERGO Optima Secure', 'Care Health Supreme', 'Niva Bupa ReAssure'];
    const statuses = ['approved', 'awaiting_review', 'in_progress', 'draft'];
    const p = procedures[idx % procedures.length];
    const payer = payers[(idx * 3) % payers.length];
    const city = cities[(idx * 7) % cities.length];
    return {
      id: `CASE_IND_${String(idx).padStart(3, '0')}`,
      patient_reference: `SYNTHETIC-${city}-${String(idx).padStart(3, '0')}`,
      insurer_or_scheme: payer,
      scheme_type: payer.includes('PM-JAY') ? 'PM_JAY' : 'COMMERCIAL',
      procedure_name: p.name,
      procedure_code: p.code,
      admission_type: idx % 2 === 0 ? 'planned' : 'emergency',
      requested_amount: p.amt + ((idx % 5) * 1500),
      status: statuses[(idx * 5) % statuses.length],
      created_at: `2026-12-04T${String(10 + (idx % 12)).padStart(2, '0')}:30:00Z`,
      synthetic: true,
    };
  }),
];

export const DEFAULT_SNAPSHOT_FOR_CASE = (c: Case): RunStateSnapshot => ({
  clinical_facts: {
    diagnosis: {
      name: c.procedure_name.includes('Cataract')
        ? 'Senile Mature Cortical Cataract (Right Eye)'
        : c.procedure_name.includes('Angioplasty') || c.procedure_name.includes('PTCA')
        ? 'Single Vessel Coronary Artery Disease (LAD 85% Stenosis)'
        : c.procedure_name.includes('Hemodialysis')
        ? 'End-Stage Renal Disease (ESRD) Stage 5'
        : c.procedure_name.includes('Caesarean') || c.procedure_name.includes('LSCS')
        ? 'Cephalopelvic Disproportion / Foetal Distress'
        : 'Severe Tricompartmental Knee Osteoarthritis (KL Grade IV)',
      icd10_code: c.procedure_name.includes('Cataract')
        ? 'H25.11'
        : c.procedure_name.includes('Angioplasty') || c.procedure_name.includes('PTCA')
        ? 'I25.10'
        : c.procedure_name.includes('Hemodialysis')
        ? 'N18.6'
        : c.procedure_name.includes('Caesarean') || c.procedure_name.includes('LSCS')
        ? 'O82'
        : 'M17.11',
    },
    procedure: { name: c.procedure_name, code: c.procedure_code || 'BM014' },
    investigations: c.procedure_name.includes('Cataract')
      ? ['Visual Acuity < 6/36 (OD)', 'Slit Lamp Biomicroscopy confirming nuclear sclerosis Grade III', 'A-Scan Biometry & IOL Power Calculation (+21.5D)']
      : c.procedure_name.includes('Angioplasty') || c.procedure_name.includes('PTCA')
      ? ['12-Lead ECG showing anterior ST-T depression', 'Troponin-I elevated (1.8 ng/mL)', 'Coronary Angiogram: 85% proximal LAD occlusion']
      : ['Standing Weight-Bearing AP & Lateral Radiograph', 'Kellgren-Lawrence Grade IV joint space obliteration', 'Pre-Anaesthetic Checkup (PAC) & CBC/RFT within limits'],
    conservative_treatment_history:
      'Documented adherence to standard clinical pathway and conservative medical management prior to surgical/interventional scheduling.',
  },
  coverage_assessment: [
    {
      criterion_name: 'Primary Diagnostic Evidence Threshold',
      status: 'met',
      reason: 'Mandatory objective imaging/lab investigation report attached and matches HBP threshold.',
      clause_citation: {
        clause_id: 'PMJAY_HBP_2022_01_CHK_005',
        source_id: 'PMJAY_HBP_2022',
        issuer: 'NHA AB PM-JAY',
        title: 'Health Benefit Packages 2.2 Master',
        section: `Package ${c.procedure_code || 'BM014'} Mandatory Annexures`,
        page: 68,
        text: 'Cashless pre-authorization requires objective diagnostic evidence (radiograph/biometry/angiogram) attached in the digital claim packet.',
        jurisdiction: 'IN',
      },
    },
    {
      criterion_name: 'IRDAI 1-Hour Cashless Turnaround Compliance',
      status: 'met',
      reason: 'All mandatory Standard Treatment Workflow (STW) fields present for fast-track decision.',
      clause_citation: {
        clause_id: 'IRDAI_CIR_2024_012',
        source_id: 'IRDAI_MASTER_2024',
        issuer: 'IRDAI',
        title: 'Master Circular on Health Insurance Business 2024',
        section: 'Cashless Authorization SLAs',
        page: 14,
        text: 'Every insurer or TPA shall decide and communicate cashless pre-authorization within one hour of receiving complete clinical documentation.',
        jurisdiction: 'IN',
      },
    },
    {
      criterion_name: 'Pre-Operative Anaesthesia Fitness Window',
      status: c.status === 'rejected' ? 'not_met' : 'met',
      reason:
        c.status === 'rejected'
          ? 'Missing signed Pre-Anaesthetic Checkup (PAC) clearance within 14 days of admission.'
          : 'Recent PAC clearance verified and within valid clinical window.',
    },
  ],
  prediction: {
    score: c.status === 'rejected' ? 0.34 : 0.91,
    top_factors: [
      'Objective Diagnostic Evidence Attached',
      'Aligned with NHA PM-JAY Package Rate Cap',
      'STW Conservative Management Verified',
    ],
    model_version: 'authpilot-india-gbm-v1',
  },
  gaps:
    c.status === 'awaiting_review' || c.status === 'in_progress'
      ? [
          {
            id: 'GAP_001',
            category: 'Clinical Attachment',
            description: 'Ensure signed attending surgeon declaration and latest vitals chart accompany final NHCX bundle.',
            impact: 'Medium — avoids TPA query delay',
            action_required: 'Confirm attachment during Human Review',
          },
        ]
      : [],
  draft: {
    case_id: c.id,
    title: `Cashless Pre-Authorization Request — ${c.procedure_name}`,
    summary_sentences: [
      {
        sentence: `Requesting cashless pre-authorization under ${c.insurer_or_scheme} for ${c.procedure_name} (${c.procedure_code || 'BM014'}) with estimated package cost ₹${c.requested_amount.toLocaleString('en-IN')}.`,
        citation_ids: ['PMJAY_HBP_2022_01_CHK_005'],
        is_verified: true,
      },
    ],
    clinical_justification: [
      {
        sentence: `Patient (${c.patient_reference}) presents with confirmed diagnostic findings satisfying package medical necessity criteria.`,
        citation_ids: ['PMJAY_HBP_2022_01_CHK_005'],
        is_verified: true,
      },
      {
        sentence: 'Prior conservative management has been exhausted without durable relief, warranting timely intervention under IRDAI cashless guidelines.',
        citation_ids: ['IRDAI_CIR_2024_012'],
        is_verified: true,
      },
    ],
    policy_alignment_notes: [
      {
        sentence: 'Package tariff and mandatory annexures comply with NHA HBP 2.2 and IRDAI Master Circular 2024.',
        citation_ids: ['PMJAY_HBP_2022_01_CHK_005', 'IRDAI_CIR_2024_012'],
        is_verified: true,
      },
    ],
    total_estimated_amount: c.requested_amount,
  },
  verification_report: {
    is_fully_grounded: true,
    unsupported_sentences: [],
    hallucination_score: 0.0,
    consistency_passed: true,
    audit_notes: 'Every clinical justification sentence maps cleanly to retrieved Indian policy clauses.',
  },
});

