# AuthPilot Data Dictionary

## General Entities

### Policy
- `id` (str): Unique policy internal ID.
- `source` (str): Originating source (e.g., IRDAI, CMS).
- `country` (str): Country jurisdiction (e.g., "India", "USA").
- `jurisdiction` (str, optional): Sub-region or state.
- `payer_type` (str): Categorization (e.g., GOVERNMENT_SCHEME, PRIVATE_INSURER).
- `scheme_type` (str): Health scheme designation (e.g., PM_JAY).
- `policy_id` (str): Official document ID.
- `effective_date` (date): Date the policy goes into effect.
- `raw_text` (str): Extracted raw text.

### PolicyCriterion
- `id` (str): Unique criterion ID.
- `policy_id` (str): Link to Policy.
- `description` (str): Rule explanation.
- `criterion_type` (str): Category of rule (e.g., age, prior trial).
- `is_exclusion` (bool): If True, satisfying this criterion leads to denial.

### PolicyEvidence
- `id` (str): Evidence mapping ID.
- `criterion_id` (str): Link to PolicyCriterion.
- `required_document_type` (str): e.g., "MRI Report".

### ClinicalCase
- `id` (str): Unique case ID.
- `patient_id` (str): Patient reference.
- `country`, `jurisdiction`, `payer_type`, `scheme_type` (str): Jurisdiction details.
- `is_synthetic` (bool): Must be True (enforced by validator).

### ClinicalEvidence
- `id` (str): Evidence ID.
- `case_id` (str): Link to ClinicalCase.
- `evidence_type` (str): e.g., "Lab Result".
- `extracted_text` (str): Parsed content.
- `source_document_path` (str, optional): Path to original document.

### AuthorizationRequest
- `id` (str): Request ID.
- `case_id` (str): Link to ClinicalCase.
- `policy_id` (str): Link to Policy.
- `procedure_codes` (list of str): Requested codes.
- `status` (str): E.g., SUBMITTED.

### Claim
- `id` (str): Claim ID.
- `case_id` (str): Link to ClinicalCase.
- `authorization_id` (str, optional): Link to prior AuthorizationRequest.
- `billed_amount` (float): Financial charge.

### EligibilityAssessment
- `id` (str): Assessment ID.
- `case_id` (str): Link to ClinicalCase.
- `criterion_id` (str): Link to PolicyCriterion.
- `status` (StatusEnum): SATISFIED, NOT_SATISFIED, UNKNOWN.
- `supporting_evidence_ids` (list of str): Must be non-empty unless UNKNOWN.

### DraftAuthorization
- `id` (str): Draft ID.
- `request_id` (str): Link to AuthorizationRequest.
- `draft_rationale` (str): Generated rationale.
- `recommended_status` (str): APPROVED / DENIED.

### VerificationResult
- `id` (str): Verification ID.
- `draft_id` (str): Link to DraftAuthorization.
- `is_grounded` (bool): True if evidence traces back properly.
- `hallucination_detected` (bool): True if false claims generated.
- `feedback` (str, optional): Reviewer/Verifier feedback.

### ClassifierFeatures
- `id`, `case_id`, `transaction_type`, `policy_match_count`, `exclusion_flags`, `waiting_period_flags`: Core ML features based on pre-decision information.

### ApprovalPrediction
- `id`, `case_id`, `probability_score` (float 0-1), `predicted_status`.

### HumanReviewCase
- `id`, `case_id`, `reason_for_review`, `reviewer_notes`.

### AuditEvent
- `id`, `entity_type`, `entity_id`, `event_type`, `timestamp`.
