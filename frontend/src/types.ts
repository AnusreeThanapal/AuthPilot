export interface Case {
  id: string;
  patient_reference: string;
  insurer_or_scheme: string;
  scheme_type: string;
  procedure_name: string;
  procedure_code?: string;
  admission_type: string;
  requested_amount: number;
  status: string;
  created_at?: string;
  synthetic?: boolean;
}

export interface PolicyCitation {
  clause_id: string;
  source_id: string;
  issuer: string;
  title: string;
  section: string;
  page: number;
  text: string;
  jurisdiction: string;
}

export interface CoverageCriterion {
  criterion_name: string;
  status: 'met' | 'not_met' | 'unknown';
  reason: string;
  clause_citation?: PolicyCitation;
}

export interface Prediction {
  score: number;
  top_factors: string[];
  model_version: string;
}

export interface GapItem {
  id: string;
  category: string;
  description: string;
  impact: string;
  action_required: string;
}

export interface DraftSentence {
  sentence: string;
  citation_ids: string[];
  is_verified: boolean;
}

export interface DraftRequest {
  case_id: string;
  title: string;
  summary_sentences: DraftSentence[];
  clinical_justification: DraftSentence[];
  policy_alignment_notes: DraftSentence[];
  total_estimated_amount?: number;
}

export interface VerificationReport {
  is_fully_grounded: boolean;
  unsupported_sentences: Array<{ sentence: string; issue: string; severity: string }>;
  hallucination_score: number;
  consistency_passed: boolean;
  audit_notes: string;
}

export interface RunStateSnapshot {
  clinical_facts?: any;
  retrieved_clauses?: PolicyCitation[];
  coverage_assessment?: CoverageCriterion[];
  prediction?: Prediction;
  gaps?: GapItem[];
  draft?: DraftRequest;
  verification_report?: VerificationReport;
  trace?: Array<{ node: string; timestamp: string }>;
}

