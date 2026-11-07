# CMS & Public Data Source Assessment for AuthPilot

**Author:** Senior Data Engineer / ML Data Scientist  
**Date:** 2026-09-09  
**Status:** Completed & Approved for Week 1 Data Foundation  

---

## 1. Executive Summary & Assessment Criteria

To establish a solid data foundation for **AuthPilot** without compromising patient privacy (Zero PHI) or relying on unverified assumptions, we conducted an in-depth evaluation of public CMS and claims-related datasets.

Each candidate dataset was evaluated against 15 core questions:
1. What is the dataset?
2. Who publishes it?
3. What does one row represent?
4. What fields are available?
5. Does it contain prior authorization information?
6. Does it contain denial information?
7. Does it contain procedure information?
8. Does it contain diagnosis information?
9. Does it contain payer information?
10. Does it contain an outcome/decision variable?
11. Could it support the future approval classifier?
12. Could it support policy reasoning?
13. Does it contain PHI?
14. What are the limitations?
15. What preprocessing is required?

---

## 2. Detailed Dataset Evaluations

### Dataset 1: CMS Medicare Advantage Part C & D Prior Authorization Public Use File (PUF)
- **1. Description:** Aggregated reporting from Medicare Advantage Organizations (MAOs) on prior authorization requests, approval rates, initial denials, appeals, and overturned decisions.
- **2. Publisher:** Centers for Medicare & Medicaid Services (CMS).
- **3. Row Granularity:** Contract/Plan Level aggregated per reporting year and service category.
- **4. Available Fields:** `Contract_ID`, `Plan_Name`, `Service_Category` (e.g., Inpatient, Part B Drugs, Advanced Imaging), `Total_Requests_Received`, `Total_Approved_Initial`, `Total_Denied_Initial`, `Appeals_Filed`, `Appeals_Overturned_Favorable`.
- **5. Prior Authorization Info:** Yes (Comprehensive plan-level volumes).
- **6. Denial Info:** Yes (Initial denial counts and appeal rates).
- **7. Procedure Info:** Aggregated by service categories (e.g. Spine surgery, advanced imaging, biologic drugs).
- **8. Diagnosis Info:** No (Aggregated level).
- **9. Payer Info:** Yes (MA Contract / Organization identifier).
- **10. Target/Decision Variable:** Yes (Aggregate Approval Rate / Denial Rate per plan-category).
- **11. Classifier Support:** Provides population-level prior probability / historical denial baseline priors across service categories.
- **12. Policy Reasoning Support:** Provides high-level empirical denial context.
- **13. PHI:** No (Zero PHI; aggregate public domain data).
- **14. Limitations:** Lacks individual patient-level clinical narratives or step-therapy notes.
- **15. Preprocessing:** Normalization of category names, computing empirical denial rates, schema cleanup.
- **Decision:** **USE** (Provides authentic macro benchmarks for prior authorization denial baselines).

---

### Dataset 2: CMS Medicare Coverage Database (NCDs & LCDs)
- **1. Description:** Authoritative repository of National Coverage Determinations (NCDs) and Local Coverage Determinations (LCDs) specifying Medicare coverage and medical necessity requirements.
- **2. Publisher:** CMS & Medicare Administrative Contractors (MACs - Noridian, Palmetto, Novitas, etc.).
- **3. Row/Document Granularity:** Individual Coverage Determination Policy Document.
- **4. Available Fields:** `Document_ID`, `Title`, `Effective_Date`, `Revision_Date`, `Contractor_Name`, `Indications_and_Limitations_of_Coverage`, `CPT_HCPCS_Codes`, `ICD10_Covered_Codes`, `Documentation_Requirements`.
- **5. Prior Authorization Info:** Yes (Outlines exact medical necessity criteria that trigger authorization requirements).
- **6. Denial Info:** Explicit non-covered indications (determines denial triggers).
- **7. Procedure Info:** Yes (Granular CPT/HCPCS code lists).
- **8. Diagnosis Info:** Yes (Granular ICD-10-CM diagnosis lists).
- **9. Payer Info:** Yes (Medicare Fee-for-Service & MAC Jurisdictions).
- **10. Target/Decision Variable:** Deterministic rule set (defines approval criteria vs exclusions).
- **11. Classifier Support:** Defines deterministic feature mappings (e.g., prerequisite conservative therapy duration, minimum disc height loss).
- **12. Policy Reasoning Support:** Critical core corpus for Policy Reader agent and Vector RAG index.
- **13. PHI:** No (Public government policy documentation).
- **14. Limitations:** Unstructured/semi-structured legal-clinical text requiring section extraction and chunking.
- **15. Preprocessing:** HTML/text parsing, section boundary segmentation, metadata tagging, criterion type classification.
- **Decision:** **USE** (Indispensable core policy ground truth for Medicare cases).

---

### Dataset 3: CMS HCPCS Level II & CDC ICD-10-CM Official Reference Tables
- **1. Description:** Public medical code directories containing valid procedure (HCPCS/CPT) and diagnostic (ICD-10-CM) codes with official descriptions.
- **2. Publisher:** CMS / CDC / National Center for Health Statistics (NCHS).
- **3. Row Granularity:** Individual Medical Code.
- **4. Available Fields:** `Code`, `Short_Description`, `Long_Description`, `Code_Category`, `Effective_Year`.
- **5. Prior Authorization Info:** References codes commonly subject to PA.
- **6. Denial Info:** No.
- **7. Procedure Info:** Complete HCPCS procedure catalog.
- **8. Diagnosis Info:** Complete ICD-10-CM diagnostic catalog.
- **9. Payer Info:** Standardized across all US payers.
- **10. Target/Decision Variable:** N/A (Taxonomic reference).
- **11. Classifier Support:** Enables high-dimensional categorical encoding and one-hot/embedding mappings for procedure/diagnosis codes.
- **12. Policy Reasoning Support:** Ensures agents reference validated clinical taxonomy rather than hallucinating fictitious code strings.
- **13. PHI:** No (Public clinical terminology).
- **14. Limitations:** Raw lookup dictionary without clinical outcome annotations.
- **15. Preprocessing:** Extraction of relevant subsets corresponding to target clinical policies.
- **Decision:** **USE** (Essential reference for code normalization and validation).

---

### Dataset 4: CMS SynPUF (Synthetic Medicare Claims Public Use Files)
- **1. Description:** Public synthetic Medicare claims files created from 2008–2010 real claims to protect beneficiary privacy.
- **2. Publisher:** CMS.
- **3. Row Granularity:** Inpatient / Outpatient / Carrier claim line.
- **4. Available Fields:** `DESYNPUF_ID`, `CLM_ID`, `PRVDR_NUM`, `ICD9_DGNS_CD_1`, `HCPCS_CD`, `CLM_PMT_AMT`.
- **5. Prior Authorization Info:** No (Standard post-service claims; no pre-service PA requests).
- **6. Denial Info:** Contains post-service claim payment reductions, but no pre-service PA clinical review notes.
- **7. Procedure Info:** Yes (CPT/HCPCS).
- **8. Diagnosis Info:** Yes (Legacy ICD-9-CM codes).
- **9. Payer Info:** Medicare Fee-For-Service.
- **10. Target/Decision Variable:** Claim Payment Amount (Post-service, not Pre-service PA approval).
- **11. Classifier Support:** Weak (Target leakage / misaligned task: post-service claim reimbursement vs pre-service clinical necessity).
- **12. Policy Reasoning Support:** None (Zero clinical notes, zero policy text).
- **13. PHI:** Synthesized from real records (Non-PHI).
- **14. Limitations:** Outdated ICD-9 coding, lacks clinical notes, lacks prior authorization determination context.
- **15. Preprocessing:** Massive overhead (gigabytes of legacy billing lines) with negligible value for pre-service prior authorization reasoning.
- **Decision:** **REJECT** (Wrong task domain — post-service billing claims do not model pre-service medical necessity determinations).

---

### Dataset 5: MIMIC-IV-Note / MIMIC-III (PhysioNet)
- **1. Description:** De-identified Electronic Health Record clinical notes from Beth Israel Deaconess Medical Center ICU/ED admissions.
- **2. Publisher:** MIT / PhysioNet.
- **3. Row Granularity:** Clinical note text per patient encounter.
- **4. Available Fields:** `subject_id`, `hadm_id`, `chartdate`, `note_type`, `text`.
- **5. Prior Authorization Info:** No.
- **6. Denial Info:** No.
- **7. Procedure Info:** Embedded in unstructured ICU discharge notes.
- **8. Diagnosis Info:** Embedded in unstructured ICU discharge notes.
- **9. Payer Info:** Insurance category only (Medicare/Medicaid/Private).
- **10. Target/Decision Variable:** None related to Prior Authorization.
- **11. Classifier Support:** No PA outcome labels.
- **12. Policy Reasoning Support:** Not linked to specific payer policy criteria.
- **13. PHI:** De-identified under HIPAA Safe Harbor, but requires Data Use Agreement (DUA), credentialed CITI training, and restricted distribution.
- **14. Limitations:** Heavy acute ICU/inpatient bias (AuthPilot focuses on elective outpatient/surgical prior auths like Lumbar Fusion, Biologics, MRIs). Restricted redistribution violates open project transparency.
- **15. Preprocessing:** Requires specialized cohort filtering and credentialing.
- **Decision:** **REJECT** (Access restrictions, inpatient/ICU focus irrelevant to elective outpatient PA, and zero PA outcome labels).

---

### Dataset 6: HHS OIG Report Dataset (OEI-09-18-00260) — MA Denials
- **1. Description:** Clinical case audit findings of 430 denied prior authorization requests across 15 major Medicare Advantage organizations.
- **2. Publisher:** US Department of Health and Human Services Office of Inspector General (OIG).
- **3. Row/Case Granularity:** Denial audit archetype cases with clinician findings.
- **4. Available Fields:** `Case_Category`, `Service_Type` (e.g. Advanced Imaging, Post-Acute Inpatient, Injections), `Payer_Denial_Reason`, `OIG_Clinician_Finding`, `Improper_Denial_Flag`, `Guideline_Cited`.
- **5. Prior Authorization Info:** Yes (Direct clinical prior authorization audit).
- **6. Denial Info:** Yes (Detailed clinical breakdown of why requests were denied).
- **7. Procedure Info:** Yes (Imaging, injections, surgical interventions).
- **8. Diagnosis Info:** Yes (Clinical condition descriptions).
- **9. Payer Info:** Major MAOs (UnitedHealthcare, Humana, Aetna, Cigna, etc. anonymized by plan code).
- **10. Target/Decision Variable:** Yes (Payer Determination vs OIG Reviewer Standard).
- **11. Classifier Support:** Informs feature selection on documentation omissions and step-therapy flags.
- **12. Policy Reasoning Support:** Exceptional for designing challenging edge cases (e.g., lack of initial imaging vs lack of conservative trial).
- **13. PHI:** No (De-identified case summaries published in official federal audit).
- **14. Limitations:** Summary descriptions rather than raw tabular logs.
- **15. Preprocessing:** Structuring findings into denial pattern archetypes.
- **Decision:** **USE** (Provides real-world empirical validation for failure modes and edge case design).

---

## 3. Summary Assessment Matrix

| Dataset | Source | Granularity | Important Columns | Potential AuthPilot Use | Target Variable Available? | Potential ML Features | Limitations | Decision |
|---|---|---|---|---|---|---|---|---|
| **CMS MA Prior Auth PUF** | CMS | Contract / Category | `Contract_ID`, `Service_Category`, `Initial_Denial_Rate`, `Appeal_Overturned_Rate` | Baseline denial rate priors across service lines | Yes (Aggregated Denial %) | `service_category_denial_prior`, `plan_strictness_index` | Contract-level aggregation; no clinical text | **USE** |
| **CMS Coverage Database (NCD/LCDs)** | CMS / MACs | Document / Criteria | `Title`, `CPT_Codes`, `ICD10_Codes`, `Indications`, `Limitations` | Ground truth policy corpus for RAG & deterministic reasoning | Yes (Policy rule sets) | `required_conservative_weeks`, `required_imaging_modality`, `age_threshold` | Semi-structured legal text; requires chunking | **USE** |
| **CMS HCPCS / ICD-10 Reference** | CMS / CDC | Individual Code | `Code`, `Description`, `Category`, `Effective_Year` | Code lookup, normalization, and validation | N/A (Reference) | `procedure_code`, `diagnosis_code`, `code_risk_tier` | Reference taxonomy only | **USE** |
| **Commercial Payer Policies (Aetna, Cigna, UHC, Humana)** | Public Commercial Portals | Document / Criteria | `Policy_Number`, `Indication_Criteria`, `Step_Therapy_Rules`, `Exclusions` | Multi-payer RAG corpus, criteria extraction, ground truth | Yes (Deterministic coverage rules) | `prior_drug_trial_count`, `imaging_documented_flag`, `contraindication_flag` | Differs by commercial plan | **USE** |
| **HHS OIG Denial Audit (OEI-09-18-00260)** | HHS OIG | Audit Archetype | `Service_Type`, `Payer_Reason`, `OIG_Finding`, `Improper_Flag` | Grounding edge case generation & Verifier checks | Yes (Payer vs Audit Outcome) | `documentation_omission_flag`, `clinical_rationale_gap` | Summary report format | **USE** |
| **CMS SynPUF Claims** | CMS | Claim Line | `DESYNPUF_ID`, `CLM_ID`, `ICD9_DGNS_CD`, `CLM_PMT_AMT` | Post-service claims billing | No (Post-service reimbursement only) | `billing_dollar_amount` (Leaking/Irrelevant) | ICD-9 legacy; no pre-service clinical notes | **REJECT** |
| **MIMIC-IV-Note** | PhysioNet / MIT | Note Text | `subject_id`, `hadm_id`, `text`, `note_type` | Clinical note style | No (No PA decisions) | N/A | Restricted DUA; acute ICU focus; Zero PA labels | **REJECT** |
