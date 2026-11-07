# AuthPilot: India vs. International Scope

## Primary Jurisdiction: India
AuthPilot is fundamentally designed to solve challenges in the Indian health insurance ecosystem. The architecture, data models, and primary evaluation metrics are optimized for this environment.

### Key Differentiators in the Indian Context:
- **Regulatory Environment**: Dominated by IRDAI and NHA guidelines.
- **Workflow Distinctions**: Strong emphasis on distinguishing between Pre-authorization, Cashless Authorization, and Reimbursement claims.
- **Schemes**: Coexistence of massive government schemes (e.g., AB PM-JAY) and varied private insurance/TPA models.
- **Policy Granularity**: Frequent updates via circulars, specific waiting periods, and room-rent capping nuances.

## Secondary Jurisdiction: International (US/CMS)
The existing US/CMS data and architecture components are retained but deprioritized to serve as a **Secondary Benchmark**.

### Role of International Data:
- **Comparison**: Provides a baseline to compare the complexity and outcomes of Indian cases.
- **Generalization Experiments**: Tests whether the core reasoning engine (Policy Extraction + Clinical Extraction + Verifier) can seamlessly switch contexts.
- **Secondary Evaluation**: Comprises 20-30% of the final evaluation dataset.

### Strict Boundaries:
- Datasets must not be blindly merged. Label compatibility and coding differences must be respected.
- The project narrative and feature prioritization must always center on the Indian use cases. Cross-country generalization is an experimental research question, not an assumed capability.
