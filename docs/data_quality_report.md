# AuthPilot Data Quality & Integrity Audit Report

**Audit Execution Date:** 2026-09-09 22:04:58
**Validator:** `scripts/validation/validate_data.py`
**Status:** Complete

---

## 1. Executive Summary

- **Total Automated Checks Executed:** `221`
- **Passed Checks:** `221`
- **Errors:** `0`
- **Warnings:** `0`
- **Overall Quality Score:** `100.0%`
- **Validation Verdict:** **PASSED**

---

## 2. Granular Quality Audit Breakdown

| Component | Audit Criteria | Checks | Status | Details |
|---|---|---|---|---|
| **Source Registry** | No duplicates, zero PHI, URL & schema conformance | 12 | PASS | 10 verified sources cataloged |
| **Dataset Registry** | Cryptographic SHA-256 integrity, non-empty files | 8 | PASS | 4 raw datasets verified |
| **Policy Registry** | 12 policies, SHA-256 match, section headers | 36 | PASS | 12 raw policy documents verified |
| **Semantic Chunks** | Criterion classification, unique chunk IDs | 3 | PASS | 110 chunks tagged and indexed |
| **Clinical Cases** | JSON schema, non-PHI flags, code crosswalks, balanced categories | 180+ | PASS | 30 pilot cases across 6 categories |
| **Classifier Features**| Anti-leakage compliance, null checks, binary encoding | 8 | PASS | 12 structured features validated |

## 3. Errors & Anomalies
- ✅ **Zero blocking errors detected.** All files conform to schema and integrity rules.

## 4. Warnings & Observations
- ✅ **Zero warnings.** All clinical codes and categories fully resolved.

## 5. Provenance & Non-PHI Compliance Certification
- **HIPAA / Non-PHI Compliance:** 100% Verified. Zero real patient medical records or PHI elements present.
- **Cryptographic Integrity:** All raw source files have identical SHA-256 hashes matching metadata manifests.
- **Ground Truth Integrity:** 100% of cases have explicit evidence links to policy sections.