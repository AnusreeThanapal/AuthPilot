# India Policy Corpus & Chunk Quality Report

**Date:** 2026-11-07  
**Jurisdiction:** India (IN) First

---

## 1. Summary Metrics
- **Total India Chunks:** 17
- **Total US Chunks Tagged:** 100
- **Empty Chunks:** 0 (0.0%)
- **Mean India Chunk Length:** 442.9 characters
- **Target Pilot Procedures Covered:** Cataract Surgery, Total Knee Replacement, Coronary Angioplasty (PTCA), Hemodialysis, Caesarean Section.

---

## 2. Chunk Counts by Source

| Source ID | Title / Issuer | Chunks | Jurisdiction |
|---|---|---|---|
| `IRDAI_CIR_2024_01` | IRDAI Master Circular on Health Insurance Business (May 29, 2024) (IRDAI) | 3 | IN |
| `PMJAY_HBP_2022_01` | AB PM-JAY Health Benefit Packages 2022 Master Manual (NHA) | 5 | IN |
| `STAR_COMP_2022` | Star Comprehensive Insurance Policy Clauses (UIN: SHAHLIP21226V052122) (Star Health) | 3 | IN |
| `HDFC_OPTIMA_2022` | HDFC ERGO Optima Secure Policy Terms (UIN: HDFHLIP22068V022122) (HDFC ERGO) | 3 | IN |
| `ICMR_STW_2022` | ICMR Standard Treatment Workflows - Clinical Eligibility Guidelines (ICMR) | 3 | IN |

---

## 3. Metadata Completeness Check
All India chunks strictly contain:
- `chunk_id` (Unique identifier)
- `source_id` (Registered source)
- `title` (Official document title)
- `issuer` (IRDAI, NHA, Star Health, HDFC ERGO, ICMR)
- `section` (Clause name / Number)
- `page` (Page number)
- `effective_date` (Date in ISO format)
- `jurisdiction` (`IN` for India, separated from `US`)
- `procedure_codes` (Mapped procedure/specialty codes)
- `language` (`en`)
- `chunk_hash` (Cryptographic SHA-256 hash of content)
