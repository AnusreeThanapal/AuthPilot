# AuthPilot Data Leakage Analysis & Safeguards

**Version:** 1.0 (Week 1 Foundation)  
**Author:** AuthPilot Senior ML Data Scientist  
**Scope:** Machine learning classifiers, vector retrieval indices, multi-agent reasoning, and experimental evaluation arms.  

---

## 1. Executive Summary

Data leakage occurs when information from outside the training dataset or information only available *after* the decision event is inadvertently used to train a model or condition an evaluation. In prior-authorization automation, data leakage creates dangerously inflated performance estimates that fail completely in clinical deployment.

This document identifies 5 critical leakage vectors and defines AuthPilot's architectural safeguards.

---

## 2. Leakage Vectors & Mitigation Protocols

### Vector 1: Post-Decision Target Leakage (Temporal / Process Leakage)
- **Risk:** Features derived *after* the payer has made a determination (e.g., denial reason codes, appeal records, reviewer notes, adjudication timestamps) leaked into the ML feature matrix.
- **Mitigation:**
  - Strict pre-service feature boundary: all features in `docs/classifier_feature_specification.md` must be extractable from the submission packet at $T_0$ (prior to payer adjudication).
  - Explicit blacklist of post-decision fields (`adjudication_outcome`, `appeal_status`, `reviewer_comments`, `denial_reason_code`).

---

### Vector 2: Synthetic Case Template / Near-Duplicate Leakage
- **Risk:** Generating multiple synthetic cases using identical clinical prompt templates or identical numeric facts, where near-identical twins appear in both training and test splits.
- **Mitigation:**
  - Stratified Group Splitting by Case Category and Clinical Specialty.
  - Parameterized diversification: variation in patient age, symptom phrasing, conservative trial durations, and imaging measurements across cases.
  - Levenshtein distance and embedding cosine similarity audits across train/test splits to identify and drop near-duplicate cases.

---

### Vector 3: Policy Criterion / Question Memorization Leakage
- **Risk:** The ML classifier or LLM agents memorize specific phrasing of policy clauses during training/few-shot prompt construction, artificially inflating retrieval and reasoning metrics.
- **Mitigation:**
  - Policy-level holdouts: evaluate generalization on entirely unseen payer policies (e.g., train on CMS and Aetna; test on Cigna and UHC).
  - Explicit separation between the Policy RAG corpus and the agent evaluation fixtures.

---

### Vector 4: Target Variable Encoding in Upstream Extraction
- **Risk:** If the Clinical Extractor or Eligibility Reasoner agent is prompted with or outputs the final determination label (`approved`/`denied`), that label could leak into tabular features (`medical_necessity_indicator`).
- **Mitigation:**
  - Decoupled interface contracts: Extractor agents only extract objective factual values (e.g. `duration_weeks = 8.0`, `spondylolisthesis_grade = "Grade II"`), never normative judgments (`decision = "approved"`).
  - Independent execution threads for extraction and evaluation.

---

### Vector 5: Three-Arm Experiment Contamination
- **Risk:** In the future 3-arm experiment (A: Agent-only, B: Classifier-only, C: Hybrid), information from Arm A or Arm C influences Arm B.
- **Mitigation:**
  - Immutable benchmark dataset in `data/processed/evaluation_cases/evaluation_cases.json`.
  - The evaluation harness executes each arm in isolated runtime sandboxes against the exact same static fixture.
