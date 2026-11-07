# AuthPilot Data Repository

This directory contains the complete data foundation for **AuthPilot — Agentic Prior-Authorization Automation System**.

## 1. Directory Structure

```
data/
├── raw/                             # Immutable original public datasets & policy files (NEVER edited directly)
│   ├── cms/                         # Official CMS public use files, code crosswalks, appeal statistics
│   ├── payer_policies/              # Official payer medical coverage policy documents (CMS, Aetna, Cigna, UHC, Humana)
│   └── other_public_sources/        # Standard medical code subsets (ICD-10-CM, CPT/HCPCS crosswalks)
│
├── interim/                         # Cleaned, extracted, parsed, or intermediate representations
│   ├── extracted_policy_text/       # Structured JSON extracted from raw policies with section & page demarcation
│   ├── parsed_claims/               # Cleaned tabular representations of CMS appeal/prior auth data
│   ├── normalized_codes/            # Standardized diagnosis & procedure lookup dictionaries
│   └── synthetic_generation/        # Generation logs, templates, and raw generation outputs
│
├── processed/                       # Final, validated data artifacts consumed by agents, models, and evaluators
│   ├── policy_chunks/               # Chunked policy clauses annotated with criterion types for vector RAG
│   ├── clinical_cases/              # Synthetic clinical cases (JSON) with strict schema validation
│   ├── authorization_cases/         # End-to-end authorization payloads (clinical facts + policy + ground truth)
│   ├── classifier_features/         # Clean structured tabular features for future LightGBM model
│   └── evaluation_cases/            # Benchmark cases for three-arm comparative experiment (Agent vs ML vs Hybrid)
│
└── metadata/                        # Catalogs, registries, checksums, logs, and dictionaries
    ├── source_registry.csv          # Comprehensive catalog of external data sources and licensing
    ├── dataset_registry.csv         # Machine-readable manifest of downloaded public data files with SHA256
    ├── policy_registry.csv          # Catalog of collected payer coverage policies and metadata
    ├── collection_log.md            # Chronological audit log of all data ingestions and updates
    └── data_dictionary.md           # Field-level dictionary of all schemas and variables
```

## 2. Core Governance Principles

1. **Strictly Non-PHI:** Real patient identifiable health information is never introduced, stored, or processed.
2. **Immutability of Raw Data:** Files placed in `data/raw/` are immutable snapshots. Transformations write exclusively to `data/interim/` or `data/processed/`.
3. **Explicit Synthetic Differentiation:** All generated clinical cases carry `synthetic: true` flags, generation timestamps, and provenance links. Synthetic records are never treated as real-world clinical evidence.
4. **Deterministic Ground Truth:** Ground truth decisions are derived directly from explicit policy criteria applied to structured case facts, never solely from unbounded LLM hallucinations.
5. **Traceable Provenance:** Every processed chunk and case traces directly back to a registered `source_id` and `policy_id`.
6. **Leakage Prevention:** Features intended for future classifier consumption strictly exclude post-decision variables (appeal outcomes, reviewer notes, finalized determination codes).
