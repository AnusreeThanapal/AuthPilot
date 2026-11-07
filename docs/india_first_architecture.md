# AuthPilot: India-First Architecture

AuthPilot is an India-first agentic AI system for policy-grounded health-insurance pre-authorization, cashless authorization, coverage assessment, and claims intelligence, with a secondary international benchmark. 

The architecture supports jurisdictional flexibility, ensuring that workflows, rules, and coding systems can adapt depending on the target region, while maintaining shared core processing layers.

## 1. Indian Regulatory Layer
The foundational layer representing overarching rules that govern the health insurance ecosystem in India.
- **IRDAI Regulations & Circulars**
- **National Health Authority (NHA) & AB PM-JAY Rules**
- **Scheme-Specific Rules**
- **Insurer-Specific Policy Rules**

## 2. Indian Policy Layer
A repository of specific rules and criteria against which claims and authorizations are evaluated. Each policy preserves crucial metadata:
- **Source & Payer**: Identify the entity responsible for the policy.
- **Scheme & Jurisdiction**: Ensure correct contextual application.
- **Criteria & Exclusions**: Specific medical/administrative rules.
- **Documentation & Authorization Requirements**
- **Effective Date & Policy ID**

## 3. Indian Case Layer
Manages the structured representation of a clinical or administrative encounter. Cases span across different types of transactions:
- Pre-authorization
- Cashless authorization
- Claim submission & adjudication
- Medical audits

## 4. International Benchmark Layer
A secondary layer containing US/CMS and other international data.
- Used strictly for secondary benchmarking, comparison, cross-jurisdiction analysis, and architecture validation.
- Ensures the system architecture remains generalized without dominating the primary Indian focus.

## 5. Shared Evidence Layer
The common data foundation that stores raw and structured evidence linked to a case. This layer is jurisdiction-agnostic.
- Clinical notes, lab reports, historical data.
- Linked to authoritative policy evidence for grounding.

## 6. Agent Layer
The LangGraph-orchestrated agents that handle specific sub-tasks:
- **Policy Reader**: Extracts and interprets rules.
- **Clinical Extractor**: Structures unstructured clinical text.
- **Drafter**: Prepares the authorization/claim rationale based on extracted data and policy.

## 7. ML Layer
The predictive component, utilizing LightGBM.
- **Purpose**: Outcome prediction (e.g., likelihood of approval) based strictly on historical/structured data available *before* the decision.
- **Constraint**: Models for different jurisdictions must be evaluated for label/coding compatibility before merging datasets.

## 8. Verifier Layer
Ensures all agentic and ML outputs are grounded in policy and evidence.
- Cross-checks drafted rationales against extracted policy criteria.
- Validates the presence of required documentation.
