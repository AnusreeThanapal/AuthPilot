# AuthPilot: Data Model Changes for India-First Approach

To support the transition to an India-first architecture while maintaining international benchmarking capabilities, the data model requires jurisdictional awareness. 

Every authorization/claim case must now identify its context through the following new fields.

## Core Jurisdiction Fields

- `country`: The country of origin for the case (e.g., "India", "USA").
- `jurisdiction`: Specific state or regional regulatory zone.
- `payer_type`: Categorization of the payer entity.
  - *Values*: `GOVERNMENT_SCHEME`, `PRIVATE_INSURER`, `TPA`, `OTHER`
- `payer_name`: The specific name of the payer or TPA.
- `scheme_type`: The classification of the health insurance scheme.
  - *Values*: `PM_JAY`, `PRIVATE_HEALTH_INSURANCE`, `EMPLOYER_HEALTH_INSURANCE`, `OTHER_GOVERNMENT_SCHEME`, `OTHER`
- `scheme_name`: The specific name of the scheme (if applicable).
- `policy_id`: Unique identifier linking the case to its specific policy rules.
- `transaction_type`: The nature of the interaction.
  - *Values*: `PRE_AUTHORIZATION`, `CASHLESS_AUTHORIZATION`, `CLAIM_SUBMISSION`, `CLAIM_ADJUDICATION`, `REIMBURSEMENT`, `COVERAGE_DETERMINATION`, `MEDICAL_AUDIT`
- `policy_source_type`: Origin of the policy document (e.g., IRDAI Circular, Insurer Document, NHA Guidelines).

## Design Principles
- **No Forced Values**: Do not force values into these fields if the source data does not support them.
- **Backward Compatibility**: Do not break existing data contracts unnecessarily. Existing US/CMS data should be mapped to this new structure (e.g., `country="USA"`, `scheme_type="OTHER"` or CMS specific tags).
- **Extensibility**: The model must accommodate differences in coding systems (e.g., ICD-10 vs. PM-JAY package codes) through flexible feature representations.
