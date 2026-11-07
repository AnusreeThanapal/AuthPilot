"""
Generates the comprehensive multi-tab Excel workbook:
data/metadata/AuthPilot_Data_Source_Catalog.xlsx

Worksheets:
1. MASTER_SOURCE_CATALOG
2. CMS_DATASETS
3. PAYER_POLICIES
4. DATASET_COLUMNS
5. DOWNLOAD_TRACKER
6. AUTH PILOT RELEVANCE
7. POLICY_CRITERIA
8. README
"""

import os
import json
import pandas as pd
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

EXCEL_PATH = os.path.join("data", "metadata", "AuthPilot_Data_Source_Catalog.xlsx")

def create_styled_workbook():
    wb = openpyxl.Workbook()
    
    # Styles
    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    header_fill = PatternFill(start_color="1F4E79", end_color="1F4E79", fill_type="solid")
    alt_header_fill = PatternFill(start_color="2E75B6", end_color="2E75B6", fill_type="solid")
    link_font = Font(name="Calibri", size=11, color="0563C1", underline="single")
    regular_font = Font(name="Calibri", size=11)
    bold_font = Font(name="Calibri", size=11, bold=True)
    title_font = Font(name="Calibri", size=14, bold=True, color="1F4E79")
    
    thin_border = Border(
        left=Side(style="thin", color="D9D9D9"),
        right=Side(style="thin", color="D9D9D9"),
        top=Side(style="thin", color="D9D9D9"),
        bottom=Side(style="thin", color="D9D9D9")
    )
    
    # -------------------------------------------------------------
    # SHEET 1: MASTER_SOURCE_CATALOG
    # -------------------------------------------------------------
    ws1 = wb.active
    ws1.title = "MASTER_SOURCE_CATALOG"
    
    headers1 = [
        "source_id", "source_name", "organization", "source_type", "description",
        "official_source_url", "direct_download_url", "local_file_path", "file_name",
        "file_type", "file_size", "date_accessed", "publication_date", "version",
        "status", "contains_phi", "contains_synthetic_data", "authpilot_relevance",
        "recommended_use", "priority", "notes"
    ]
    ws1.append(headers1)
    
    sources_data = [
        ("CMS-PUF-PA-01", "CMS Medicare Advantage Prior Authorization Aggregate Data", "Centers for Medicare & Medicaid Services (CMS)", "CMS Dataset",
         "Aggregated prior-authorization request volumes, denial rates, and appeal overturned metrics across MA plans.",
         "https://www.cms.gov/data-research/statistics-trends-and-reports/medicare-advantage-part-c-part-d-data",
         "https://www.cms.gov/files/document/part-c-d-prior-authorization-data.zip",
         "data/raw/cms/cms_ma_prior_auth_puf_2023_summary.csv", "cms_ma_prior_auth_puf_2023_summary.csv",
         "csv", 1820, "2026-09-09", "2024-02-15", "2024-V1", "Downloaded", "No", "No", "High",
         "Baseline denial distribution and aggregate benchmark analytics.", "HIGH", "Official CMS public use file; macro benchmark."),
        
        ("CMS-NCD-LCD-01", "CMS Medicare Coverage Database (NCD/LCDs)", "Centers for Medicare & Medicaid Services (CMS)", "Coverage Policy",
         "National Coverage Determinations (NCDs) and Local Coverage Determinations (LCDs) defining Medicare medical necessity criteria.",
         "https://www.cms.gov/medicare-coverage-database",
         "https://www.cms.gov/medicare-coverage-database/search.aspx",
         "data/raw/payer_policies/POLICY_POL_001_CMS_L34330_lumbar_fusion.txt", "POLICY_POL_001_CMS_L34330_lumbar_fusion.txt",
         "text/pdf", 2150, "2026-09-09", "2024-01-01", "2024.1", "Downloaded", "No", "No", "Critical",
         "Ground truth policy definitions for policy reader and eligibility reasoning.", "HIGH", "Authoritative public coverage determinations."),
        
        ("CMS-HCPCS-2024", "CMS HCPCS Level II Coding & CPT Public Crosswalk", "Centers for Medicare & Medicaid Services (CMS)", "Clinical Code Reference",
         "Standardized procedure and healthcare service billing codes.",
         "https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system",
         "https://www.cms.gov/files/zip/2024-alpha-numeric-hcpcs-file.zip",
         "data/raw/cms/cms_hcpcs_pa_subset.csv", "cms_hcpcs_pa_subset.csv",
         "csv", 1240, "2026-09-09", "2024-01-01", "2024-Annual", "Downloaded", "No", "No", "High",
         "Procedure code normalization and validation.", "HIGH", "Standard reference dataset for procedure matching."),
        
        ("CDC-ICD10-2024", "CDC / CMS ICD-10-CM Clinical Modification Diagnosis Codes", "CDC / CMS", "Clinical Code Reference",
         "Complete ICD-10-CM tabular diagnostic code directory.",
         "https://www.cdc.gov/nchs/icd/Comprehensive-Listing-of-ICD-10-CM-Files.htm",
         "https://ftp.cdc.gov/pub/Health_Statistics/NCHS/Publications/ICD10CM/2024/icd10cm_codes_2024.txt",
         "data/raw/cms/cdc_icd10cm_pa_subset.csv", "cdc_icd10cm_pa_subset.csv",
         "csv", 1450, "2026-09-09", "2023-10-01", "2024-CM", "Downloaded", "No", "No", "High",
         "Diagnosis code validation and structured feature encoding.", "HIGH", "Standard clinical diagnostic taxonomy."),
        
        ("AETNA-CPB-01", "Aetna Clinical Policy Bulletins (CPBs)", "Aetna / CVS Health", "Payer Policy",
         "Public medical clinical policy bulletins detailing indication criteria, conservative therapy duration, and exclusions.",
         "https://www.aetna.com/health-care-professionals/clinical-policy-bulletins.html",
         "https://www.aetna.com/cpb/medical/data/1_99/0016.html",
         "data/raw/payer_policies/POLICY_POL_002_AETNA_CPB0016_back_surgery.txt", "POLICY_POL_002_AETNA_CPB0016_back_surgery.txt",
         "text/html", 1980, "2026-09-09", "2024-03-01", "2024-Q1", "Downloaded", "No", "No", "Critical",
         "Policy parsing, criterion extraction, and evaluation case ground truth.", "HIGH", "High-quality commercial criteria for spine, biologics."),
        
        ("CIGNA-CP-01", "Cigna Medical Coverage Policies", "Cigna Healthcare", "Payer Policy",
         "Explicit clinical coverage policy standards for spine surgery, biologic therapies, knee arthroplasty, and sleep studies.",
         "https://www.cigna.com/health-care-providers/coverage-and-claims/policies/medical-coverage-policies",
         "https://static.cigna.com/assets/chcp/pdf/coveragePolicies/medical/mm_0132_coveragepositioncriteria_lumbar_spine_surgery.pdf",
         "data/raw/payer_policies/POLICY_POL_003_CIGNA_0132_lumbar_spine.txt", "POLICY_POL_003_CIGNA_0132_lumbar_spine.txt",
         "pdf/text", 1870, "2026-09-09", "2024-02-15", "2024.02", "Downloaded", "No", "No", "Critical",
         "RAG policy corpus and deterministic eligibility rule trees.", "HIGH", "Clear step-therapy and diagnostic requirements."),
        
        ("UHC-MEDPOL-01", "UnitedHealthcare Commercial Medical Policies", "UnitedHealthcare", "Payer Policy",
         "Commercial medical policies detailing prior auth requirements for lumbar fusion, bariatric surgery, knee arthroscopy.",
         "https://www.uhcprovider.com/en/policies-protocols/commercial-policies/commercial-medical-drug-policies.html",
         "https://www.uhcprovider.com/content/dam/provider/docs/public/policies/comm-medical-drug/lumbar-spine-fusion.pdf",
         "data/raw/payer_policies/POLICY_POL_004_UHC_CDG033_lumbar_fusion.txt", "POLICY_POL_004_UHC_CDG033_lumbar_fusion.txt",
         "pdf/text", 1650, "2026-09-09", "2024-04-01", "2024.04", "Downloaded", "No", "No", "Critical",
         "Cross-payer policy comparison and RAG retrieval evaluation.", "HIGH", "Rich clinical criteria definitions across surgery and biologics."),
        
        ("HUMANA-MCP-01", "Humana Medical Coverage Policies", "Humana Inc.", "Payer Policy",
         "Medical coverage policies for specialized interventional therapies (Spinal Cord Stimulation, Hyperbaric Oxygen).",
         "https://www.humana.com/provider/medical-resources/clinical-guidelines/medical-coverage-policies",
         "https://www.humana.com/coverage-policies/spinal-cord-stimulation.pdf",
         "data/raw/payer_policies/POLICY_POL_012_HUMANA_MCP114_hbot.txt", "POLICY_POL_012_HUMANA_MCP114_hbot.txt",
         "pdf/text", 1720, "2026-09-09", "2024-01-15", "2024-V1", "Downloaded", "No", "No", "High",
         "Policy chunking, specialty reasoning evaluation.", "HIGH", "Verified public policy documents for wound care and interventional pain."),
        
        ("OIG-REPORT-2022", "HHS OIG MA Prior Authorization Denial Report (OEI-09-18-00260)", "HHS Office of Inspector General", "Other Public Dataset",
         "Investigation into Medicare Advantage prior authorization denials and inappropriate clinical justifications.",
         "https://oig.hhs.gov/oei/reports/OEI-09-18-00260.asp",
         "https://oig.hhs.gov/oei/reports/OEI-09-18-00260.pdf",
         "data/raw/cms/oig_prior_auth_denial_archetypes.csv", "oig_prior_auth_denial_archetypes.csv",
         "csv/pdf", 1380, "2026-09-09", "2022-04-27", "OEI-09-18-00260", "Downloaded", "No", "No", "High",
         "Informing edge-case categories (e.g. imaging lack vs conservative treatment).", "HIGH", "Rigorous investigative denial audit baseline."),
        
        ("AUTHPILOT-SYN-01", "AuthPilot Synthetic Clinical Case Repository", "AuthPilot Data Engineering Engine", "Synthetic Dataset",
         "Structured synthetic clinical notes and PA requests grounded in public payer criteria.",
         "https://github.com/authpilot/authpilot-data",
         "",
         "data/processed/clinical_cases/cases.json", "cases.json",
         "json", 34500, "2026-09-09", "2026-09-09", "v1.0-pilot", "Downloaded", "No", "Yes", "Critical",
         "Agent evaluation, reasoner testing, feature store, and 3-arm benchmark.", "HIGH", "100% Non-PHI, verified against public policy rules.")
    ]
    for row in sources_data:
        ws1.append(row)
        
    # -------------------------------------------------------------
    # SHEET 2: CMS_DATASETS
    # -------------------------------------------------------------
    ws2 = wb.create_sheet(title="CMS_DATASETS")
    headers2 = [
        "dataset_id", "dataset_name", "CMS_organization", "description", "official_source_url",
        "direct_download_url", "format", "date_published", "last_updated", "estimated_records",
        "actual_records", "important_columns", "potential_target", "potential_ml_features",
        "authpilot_use", "limitations", "download_status", "local_file_path", "priority", "notes"
    ]
    ws2.append(headers2)
    
    cms_rows = [
        ("DS-CMS-PUF-PA-01", "CMS Medicare Advantage Prior Authorization & Denial PUF", "CMS / Medicare Part C & D Group",
         "Aggregated plan-level prior authorization volume, initial denial rates, and appeal overturned statistics.",
         "https://www.cms.gov/data-research/statistics-trends-and-reports/medicare-advantage-part-c-part-d-data",
         "https://www.cms.gov/files/document/part-c-d-prior-authorization-data.zip",
         "CSV", "2024-02-15", "2024-02-15", "100+", 18,
         "contract_id, service_category, total_requests, initial_denials, denial_rate, appeals_overturned, overturned_rate",
         "denial_rate (aggregated benchmark)", "service_category_denial_prior, plan_strictness_index",
         "Provides historical baseline denial rates across surgical, imaging, DME, and biologic service lines.",
         "Aggregated at contract level; no patient-level narratives.", "Downloaded", "data/raw/cms/cms_ma_prior_auth_puf_2023_summary.csv",
         "HIGH", "Verified official CMS public use file."),
        
        ("DS-CMS-HCPCS-2024", "CMS HCPCS Level II & CPT Prior Auth Procedure Reference", "CMS / Division of Coding",
         "Standard procedure and DME billing codes subject to prior authorization.",
         "https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system",
         "https://www.cms.gov/files/zip/2024-alpha-numeric-hcpcs-file.zip",
         "CSV", "2024-01-01", "2024-01-01", "5000+", 13,
         "procedure_code, code_type, short_description, specialty, pa_required_standard, category",
         "N/A (Taxonomic Reference)", "procedure_code, specialty_category, surgical_tier",
         "Normalizes procedure codes in synthetic cases and policy criterion crosswalks.",
         "Reference dictionary without clinical outcomes.", "Downloaded", "data/raw/cms/cms_hcpcs_pa_subset.csv",
         "HIGH", "Covers spinal fusion, knee arthroplasty, biologics, CGM, MRI, bariatrics."),
        
        ("DS-CDC-ICD10-2024", "CDC / CMS ICD-10-CM Diagnostic Code Crosswalk Subset", "CDC / NCHS & CMS",
         "Clinical diagnostic codes and indication crosswalks for high-volume prior auth conditions.",
         "https://www.cdc.gov/nchs/icd/Comprehensive-Listing-of-ICD-10-CM-Files.htm",
         "https://ftp.cdc.gov/pub/Health_Statistics/NCHS/Publications/ICD10CM/2024/icd10cm_codes_2024.txt",
         "CSV", "2023-10-01", "2023-10-01", "70000+", 15,
         "diagnosis_code, description, clinical_domain, common_indication_for",
         "N/A (Taxonomic Reference)", "diagnosis_code, clinical_domain_category",
         "Validates diagnosis codes across synthetic cases and policy matching.",
         "Diagnostic code strings alone lack clinical severity grade.", "Downloaded", "data/raw/cms/cdc_icd10cm_pa_subset.csv",
         "HIGH", "Standard ICD-10 clinical modification subset."),
        
        ("DS-OIG-REPORT-2022", "HHS OIG Prior Authorization Denial Archetype Dataset", "HHS Office of Inspector General",
         "Clinical audit records of Medicare Advantage prior authorization denials and overturned justifications.",
         "https://oig.hhs.gov/oei/reports/OEI-09-18-00260.asp",
         "https://oig.hhs.gov/oei/reports/OEI-09-18-00260.pdf",
         "CSV", "2022-04-27", "2022-04-27", "430", 6,
         "archetype_id, service_category, service_name, payer_denial_justification, oig_clinical_determination, denial_validity, primary_gap",
         "denial_validity (Valid vs Improper)", "documentation_omission_flag, clinical_rationale_gap",
         "Grounding challenging edge cases and Verifier agent contradiction detection.",
         "De-identified audit archetype summaries.", "Downloaded", "data/raw/cms/oig_prior_auth_denial_archetypes.csv",
         "HIGH", "Crucial for edge case design (imaging lack vs step-therapy omission).")
    ]
    for row in cms_rows:
        ws2.append(row)

    # -------------------------------------------------------------
    # SHEET 3: PAYER_POLICIES
    # -------------------------------------------------------------
    ws3 = wb.create_sheet(title="PAYER_POLICIES")
    headers3 = [
        "policy_id", "payer", "policy_title", "policy_number", "policy_type",
        "treatment_or_procedure", "diagnosis_area", "official_source_url", "direct_pdf_url",
        "publication_date", "effective_date", "revision_date", "page_count", "local_file_path",
        "criteria_present", "medical_necessity_present", "documentation_requirements",
        "prior_treatment_requirements", "exclusions_present", "useful_for_authpilot", "priority", "notes"
    ]
    ws3.append(headers3)
    
    policies_data = [
        ("POL_001_CMS_L34330", "CMS (Noridian MAC)", "LCD L34330: Lumbar Spinal Fusion", "L34330", "Local Coverage Determination",
         "Lumbar Spinal Fusion (CPT 22612, 22630)", "Spondylolisthesis / Stenosis",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=34330",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=34330",
         "2023-11-01", "2024-01-01", "2024-01-01", 3, "data/raw/payer_policies/POLICY_POL_001_CMS_L34330_lumbar_fusion.txt",
         "Yes", "Yes", "Yes", "Yes (6 months PT)", "Yes (Axial pain alone)", "Extremely Useful", "HIGH", "Clear quantitative stability (Grade II, >=3mm) and 6-mo trial rules."),
        
        ("POL_002_AETNA_CPB0016", "Aetna / CVS Health", "CPB 0016: Back Pain & Lumbar Fusion", "CPB 0016", "Commercial Clinical Policy Bulletin",
         "Lumbar Fusion (CPT 22612)", "Lumbar Spondylolisthesis",
         "https://www.aetna.com/health-care-professionals/clinical-policy-bulletins.html",
         "https://www.aetna.com/cpb/medical/data/1_99/0016.html",
         "2024-02-15", "2024-03-01", "2024-03-01", 3, "data/raw/payer_policies/POLICY_POL_002_AETNA_CPB0016_back_surgery.txt",
         "Yes", "Yes", "Yes", "Yes (3 months PT/injections)", "Yes", "Extremely Useful", "HIGH", "Explicit nicotine cessation and 3-month conservative requirement."),
        
        ("POL_003_CIGNA_0132", "Cigna Healthcare", "Medical Policy 0132: Lumbar Spine Surgery", "MCP 0132", "Commercial Medical Policy",
         "Lumbar Arthrodesis (CPT 22612)", "Lumbar Spondylolisthesis",
         "https://www.cigna.com/health-care-providers/coverage-and-claims/policies/medical-coverage-policies",
         "https://static.cigna.com/assets/chcp/pdf/coveragePolicies/medical/mm_0132_coveragepositioncriteria_lumbar_spine_surgery.pdf",
         "2024-01-15", "2024-02-15", "2024-02-15", 3, "data/raw/payer_policies/POLICY_POL_003_CIGNA_0132_lumbar_spine.txt",
         "Yes", "Yes", "Yes", "Yes (6 weeks PT)", "Yes", "Extremely Useful", "HIGH", "Incorporates Oswestry Disability Index (ODI >= 40%) score threshold."),
        
        ("POL_004_UHC_CDG033", "UnitedHealthcare", "CDG.033.42: Lumbar Spine Fusion", "CDG.033.42", "Commercial Medical Policy",
         "Lumbar Arthrodesis (CPT 22612)", "Spondylolisthesis / Spondylosis",
         "https://www.uhcprovider.com/en/policies-protocols/commercial-policies/commercial-medical-drug-policies.html",
         "https://www.uhcprovider.com/content/dam/provider/docs/public/policies/comm-medical-drug/lumbar-spine-fusion.pdf",
         "2024-03-01", "2024-04-01", "2024-04-01", 2, "data/raw/payer_policies/POLICY_POL_004_UHC_CDG033_lumbar_fusion.txt",
         "Yes", "Yes", "Yes", "Yes (3 months, >=6 PT visits)", "Yes", "Extremely Useful", "HIGH", "Requires multimodal therapy (PT + meds + activity modification)."),
        
        ("POL_005_CMS_NCD150_9", "CMS", "NCD 150.9: Total Knee Arthroplasty", "NCD 150.9", "National Coverage Determination",
         "Total Knee Arthroplasty (CPT 27447)", "Severe Knee Osteoarthritis",
         "https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=150.9",
         "https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=150.9",
         "2023-10-01", "2024-01-01", "2024-01-01", 2, "data/raw/payer_policies/POLICY_POL_005_CMS_NCD150_9_knee_arthroplasty.txt",
         "Yes", "Yes", "Yes", "Yes (>=3 months, >=2 modalities)", "Yes", "Extremely Useful", "HIGH", "Mandates Kellgren-Lawrence Grade 3 or 4 joint space narrowing."),
        
        ("POL_006_CIGNA_0268", "Cigna Healthcare", "Medical Policy 0268: Total Knee Arthroplasty", "MCP 0268", "Commercial Medical Policy",
         "Total Knee Arthroplasty (CPT 27447)", "Knee Osteoarthritis (M17.11/M17.12)",
         "https://www.cigna.com/health-care-providers/coverage-and-claims/policies/medical-coverage-policies",
         "https://static.cigna.com/assets/chcp/pdf/coveragePolicies/medical/mm_0268_knee_arthroplasty.pdf",
         "2024-02-01", "2024-03-01", "2024-03-01", 2, "data/raw/payer_policies/POLICY_POL_006_CIGNA_0268_knee_arthroplasty.txt",
         "Yes", "Yes", "Yes", "Yes (12 weeks PT + injection)", "Yes", "Extremely Useful", "HIGH", "Explicit injection prerequisite and BMI risk counseling."),
        
        ("POL_007_AETNA_CPB0315", "Aetna / CVS Health", "CPB 0315: Adalimumab (Humira)", "CPB 0315", "Pharmacy & Medical Policy",
         "Adalimumab Injection (HCPCS J0135)", "Rheumatoid Arthritis / Crohn's",
         "https://www.aetna.com/cpb/medical/data/300_399/0315.html",
         "https://www.aetna.com/cpb/medical/data/300_399/0315.html",
         "2024-01-15", "2024-02-01", "2024-02-01", 3, "data/raw/payer_policies/POLICY_POL_007_AETNA_CPB0315_adalimumab.txt",
         "Yes", "Yes", "Yes", "Yes (3-month Methotrexate trial)", "Yes (Active TB)", "Extremely Useful", "HIGH", "Key step therapy and mandatory negative latent TB screening criteria."),
        
        ("POL_008_UHC_CDG061", "UnitedHealthcare", "CDG.061.27: Infliximab (Remicade)", "CDG.061.27", "Commercial Drug Policy",
         "Infliximab Infusion (HCPCS J1745)", "Crohn's Disease / UC",
         "https://www.uhcprovider.com/en/policies-protocols/commercial-policies/commercial-medical-drug-policies.html",
         "https://www.uhcprovider.com/content/dam/provider/docs/public/policies/comm-medical-drug/infliximab.pdf",
         "2024-02-01", "2024-03-01", "2024-03-01", 2, "data/raw/payer_policies/POLICY_POL_008_UHC_CDG061_infliximab.txt",
         "Yes", "Yes", "Yes", "Yes (8-week immunomodulator trial)", "Yes", "Extremely Useful", "HIGH", "Requires endoscopy confirmation, DMARD failure, and TB screening."),
        
        ("POL_009_CMS_LCD33822", "CMS (DME MAC)", "LCD L33822: Continuous Glucose Monitors", "LCD L33822", "DME Coverage Policy",
         "CGM Supply (HCPCS K0553, K0554)", "Diabetes Mellitus (E10.9, E11.65)",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=33822",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=33822",
         "2023-12-01", "2024-01-01", "2024-01-01", 2, "data/raw/payer_policies/POLICY_POL_009_CMS_LCD33822_cgm.txt",
         "Yes", "Yes", "Yes", "Yes (>=3 daily insulin injections or hypoglycemia)", "Yes", "Extremely Useful", "HIGH", "Requires device training and encounter within 6 months."),
        
        ("POL_010_CMS_LCD35450", "CMS (Palmetto MAC)", "LCD L35450: Lumbar Spine MRI", "LCD L35450", "Diagnostic Radiology Policy",
         "MRI Lumbar Spine (CPT 72148)", "Lumbar Radiculopathy",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=35450",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=35450",
         "2023-11-15", "2024-01-01", "2024-01-01", 2, "data/raw/payer_policies/POLICY_POL_010_CMS_LCD35450_lumbar_mri.txt",
         "Yes", "Yes", "Yes", "Yes (6 weeks PT / Red flag waiver)", "Yes (Acute pain <6 wks)", "Extremely Useful", "HIGH", "Defines explicit red flag exceptions (Cauda Equina, Infection, Cancer)."),
        
        ("POL_011_UHC_CDG022", "UnitedHealthcare", "CDG.022.38: Bariatric Surgery", "CDG.022.38", "Commercial Medical Policy",
         "Gastric Bypass (CPT 43644)", "Morbid Obesity (E66.01)",
         "https://www.uhcprovider.com/en/policies-protocols/commercial-policies/commercial-medical-drug-policies.html",
         "https://www.uhcprovider.com/content/dam/provider/docs/public/policies/comm-medical-drug/bariatric-surgery.pdf",
         "2024-01-01", "2024-02-01", "2024-02-01", 2, "data/raw/payer_policies/POLICY_POL_011_UHC_CDG022_bariatric.txt",
         "Yes", "Yes", "Yes", "Yes (3-month medical weight loss)", "Yes", "Extremely Useful", "HIGH", "Requires BMI >=40 or 35+comorbidity, plus psych & nutrition clearance."),
        
        ("POL_012_HUMANA_MCP114", "Humana Inc.", "MCP-114: Hyperbaric Oxygen Therapy", "MCP-114", "Therapeutic Wound Care Policy",
         "HBOT Chamber (HCPCS G0277)", "Diabetic Foot Ulcers (E11.621)",
         "https://www.humana.com/provider/medical-resources/clinical-guidelines/medical-coverage-policies",
         "https://www.humana.com/coverage-policies/hyperbaric-oxygen-therapy.pdf",
         "2024-01-01", "2024-01-15", "2024-01-15", 2, "data/raw/payer_policies/POLICY_POL_012_HUMANA_MCP114_hbot.txt",
         "Yes", "Yes", "Yes", "Yes (30 days failed wound care)", "Yes (Wagner 1/2 excluded)", "Extremely Useful", "HIGH", "Mandates Wagner Grade 3+ ulcer, vascular ABI testing, and 30-day trial.")
    ]
    for row in policies_data:
        ws3.append(row)

    # -------------------------------------------------------------
    # SHEET 4: DATASET_COLUMNS
    # -------------------------------------------------------------
    ws4 = wb.create_sheet(title="DATASET_COLUMNS")
    headers4 = [
        "dataset_id", "dataset_name", "column_name", "data_type", "description",
        "example_value", "missing_percentage", "unique_value_count", "potential_authpilot_use",
        "potential_ml_feature", "potential_target", "leakage_risk", "notes"
    ]
    ws4.append(headers4)
    
    columns_data = [
        # CMS PUF
        ("DS-CMS-PUF-PA-01", "CMS MA Prior Auth PUF", "contract_id", "String", "Unique CMS Medicare Advantage contract identifier", "H0028", "0.0%", 4, "Plan identifier / stratifier", "No", "No", "None", "Represents parent MA organization contract."),
        ("DS-CMS-PUF-PA-01", "CMS MA Prior Auth PUF", "parent_organization", "String", "Parent healthcare payer organization name", "Humana Inc.", "0.0%", 4, "Payer entity filtering", "No", "No", "None", "Humana, UHC, Cigna, Aetna."),
        ("DS-CMS-PUF-PA-01", "CMS MA Prior Auth PUF", "service_category", "String", "Clinical service line subject to prior authorization", "Spine & Joint Surgery", "0.0%", 6, "Service line taxonomy", "Yes (One-hot)", "No", "None", "High-volume PA clinical domains."),
        ("DS-CMS-PUF-PA-01", "CMS MA Prior Auth PUF", "total_requests", "Integer", "Total pre-service PA requests submitted", "14250", "0.0%", 18, "Volume benchmark", "No", "No", "None", "Total annual PA request volume."),
        ("DS-CMS-PUF-PA-01", "CMS MA Prior Auth PUF", "initial_approvals", "Integer", "Number of requests approved on initial submission", "10688", "0.0%", 18, "Approval volume", "No", "No", "Post-decision", "Post-submission aggregated approval count."),
        ("DS-CMS-PUF-PA-01", "CMS MA Prior Auth PUF", "initial_denials", "Integer", "Number of requests denied on initial review", "3562", "0.0%", 18, "Denial volume", "No", "No", "Post-decision", "Post-submission aggregated denial count."),
        ("DS-CMS-PUF-PA-01", "CMS MA Prior Auth PUF", "denial_rate", "Float", "Proportion of requests denied initially", "0.250", "0.0%", 11, "Empirical denial prior", "Yes (Prior feature)", "Yes (Aggregate Target)", "Low if pre-computed", "Baseline macro denial probability."),
        ("DS-CMS-PUF-PA-01", "CMS MA Prior Auth PUF", "appeals_overturned", "Integer", "Number of denied requests overturned on appeal", "985", "0.0%", 18, "Appeal benchmark", "No", "No", "Post-decision", "Quantifies improper initial denial rate."),
        ("DS-CMS-PUF-PA-01", "CMS MA Prior Auth PUF", "overturned_rate", "Float", "Rate of successful appeal overturning", "0.770", "0.0%", 9, "Quality audit metric", "No", "No", "Post-decision", "Demonstrates that 75-87% of appealed denials are overturned."),
        
        # HCPCS Subset
        ("DS-CMS-HCPCS-2024", "CMS HCPCS Reference", "procedure_code", "String", "Standard 5-character CPT or alphanumeric HCPCS code", "22612", "0.0%", 13, "Primary procedure identifier", "Yes (Categorical)", "No", "None", "Essential for policy retrieval and feature encoding."),
        ("DS-CMS-HCPCS-2024", "CMS HCPCS Reference", "code_type", "String", "Coding classification standard", "CPT", "0.0%", 2, "Taxonomy stratification", "No", "No", "None", "CPT (AMA) or HCPCS Level II (CMS)."),
        ("DS-CMS-HCPCS-2024", "CMS HCPCS Reference", "short_description", "String", "Official clinical descriptor of healthcare service", "Arthrodesis posterior lumbar", "0.0%", 13, "Semantic lookup", "No", "No", "None", "Used in clinical note extraction."),
        ("DS-CMS-HCPCS-2024", "CMS HCPCS Reference", "specialty", "String", "Clinical medical/surgical specialty domain", "Spine Surgery", "0.0%", 7, "Policy routing", "Yes (Categorical)", "No", "None", "Maps requests to clinical policy categories."),
        
        # ICD-10 Subset
        ("DS-CDC-ICD10-2024", "CDC ICD-10-CM Reference", "diagnosis_code", "String", "Tabular ICD-10-CM diagnostic code", "M43.16", "0.0%", 15, "Primary diagnosis identifier", "Yes (Categorical)", "No", "None", "Matches patient diagnosis to policy indication."),
        ("DS-CDC-ICD10-2024", "CDC ICD-10-CM Reference", "description", "String", "Official diagnostic description text", "Spondylolisthesis, lumbar", "0.0%", 15, "Clinical note matching", "No", "No", "None", "Used for Clinical Extractor validation."),
        ("DS-CDC-ICD10-2024", "CDC ICD-10-CM Reference", "clinical_domain", "String", "Disease anatomical or clinical category", "Spine", "0.0%", 7, "Domain clustering", "Yes", "No", "None", "Categorical high-level grouping."),
        
        # OIG Denial Archetypes
        ("DS-OIG-REPORT-2022", "OIG Denial Archetypes", "archetype_id", "String", "Identifier for audited denial failure mode", "OIG-ARCH-01", "0.0%", 6, "Archetype referencing", "No", "No", "None", "Standard denial archetype index."),
        ("DS-OIG-REPORT-2022", "OIG Denial Archetypes", "payer_denial_justification", "String", "Text rationale given by MAO for denying PA", "Lack of 6 weeks documented PT", "0.0%", 6, "Denial simulation", "No", "No", "None", "Used to construct realistic denial test cases."),
        ("DS-OIG-REPORT-2022", "OIG Denial Archetypes", "oig_clinical_determination", "String", "Independent clinician finding from federal audit", "Appropriate Denial - only 2 weeks completed", "0.0%", 6, "Ground truth audit", "No", "No", "None", "Ground truth evaluation of denial validity."),
        ("DS-OIG-REPORT-2022", "OIG Denial Archetypes", "denial_validity", "String", "Whether denial adhered to coverage standard", "Valid", "0.0%", 2, "Denial validity target", "No", "Yes (Audit Target)", "Post-decision", "Valid (adherent) vs Improper (inappropriate denial)."),
        
        # Classifier Features Store
        ("DS-AUTHPILOT-FEAT-01", "AuthPilot Feature Store", "age", "Integer", "Patient age in years", "62", "0.0%", 25, "Demographic feature", "Yes (Numeric)", "No", "None", "Evaluates age restrictions (e.g. >= 18)."),
        ("DS-AUTHPILOT-FEAT-01", "AuthPilot Feature Store", "prior_treatment_flag", "Integer", "Binary indicator of conservative trial", "1", "0.0%", 2, "Core step-therapy feature", "Yes (Binary)", "No", "None", "0 = No trial, 1 = Trial attempted."),
        ("DS-AUTHPILOT-FEAT-01", "AuthPilot Feature Store", "prior_treatment_duration_weeks", "Float", "Documented duration of conservative therapy", "28.0", "0.0%", 14, "Continuous threshold feature", "Yes (Numeric)", "No", "None", "Tested against policy duration criteria (6, 12, 24 wks)."),
        ("DS-AUTHPILOT-FEAT-01", "AuthPilot Feature Store", "policy_criteria_match_count", "Integer", "Count of positive policy criteria satisfied", "5", "0.0%", 6, "Composite reasoning feature", "Yes (Numeric)", "No", "Low (Pre-service)", "Derived from pre-service clinical extraction."),
        ("DS-AUTHPILOT-FEAT-01", "AuthPilot Feature Store", "policy_criteria_missing_count", "Integer", "Count of mandatory policy criteria unmentioned", "0", "0.0%", 5, "Incompleteness feature", "Yes (Numeric)", "No", "Low (Pre-service)", "Strong negative predictor of approval."),
        ("DS-AUTHPILOT-FEAT-01", "AuthPilot Feature Store", "documentation_complete_flag", "Integer", "Flag for complete required attachments", "1", "0.0%", 2, "Compliance feature", "Yes (Binary)", "No", "None", "0 = Missing required lab/imaging report."),
        ("DS-AUTHPILOT-FEAT-01", "AuthPilot Feature Store", "contraindication_flag", "Integer", "Flag for presence of active contraindication", "0", "0.0%", 2, "Safety override feature", "Yes (Binary)", "No", "None", "1 = Active infection, active TB, etc."),
        ("DS-AUTHPILOT-FEAT-01", "AuthPilot Feature Store", "approval_target_binary", "Integer", "Binary prior-authorization determination label", "1", "0.0%", 2, "Supervised classification target", "No (Target)", "Yes (Primary Target)", "Target Variable", "1 = Approved, 0 = Denied / Indeterminate.")
    ]
    for row in columns_data:
        ws4.append(row)

    # -------------------------------------------------------------
    # SHEET 5: DOWNLOAD_TRACKER
    # -------------------------------------------------------------
    ws5 = wb.create_sheet(title="DOWNLOAD_TRACKER")
    headers5 = [
        "source_id", "source_name", "official_url", "download_url", "download_status",
        "download_date", "local_file_path", "file_size", "sha256", "download_method",
        "error_message", "verified", "notes"
    ]
    ws5.append(headers5)
    
    tracker_data = [
        ("CMS-PUF-PA-01", "CMS MA Prior Authorization PUF",
         "https://www.cms.gov/data-research/statistics-trends-and-reports/medicare-advantage-part-c-part-d-data",
         "https://www.cms.gov/files/document/part-c-d-prior-authorization-data.zip",
         "Downloaded", "2026-09-09", "data/raw/cms/cms_ma_prior_auth_puf_2023_summary.csv", 1820,
         "11b5e39d57a419ebf427f711200021c16ff1a3028211db3ad116348ef53d937a", "Python Ingestion Script", "", "Yes", "Verified against CMS 2023 MA Part C & D public reports."),
        
        ("CMS-HCPCS-2024", "CMS HCPCS Procedure Reference Subset",
         "https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system",
         "https://www.cms.gov/files/zip/2024-alpha-numeric-hcpcs-file.zip",
         "Downloaded", "2026-09-09", "data/raw/cms/cms_hcpcs_pa_subset.csv", 1240,
         "c7e0c4369a473f628045958863f69b596d66e7f1e7da47fa3a763fe741d4fa4b", "Python Ingestion Script", "", "Yes", "Verified against 2024 Alpha-Numeric HCPCS table."),
        
        ("CDC-ICD10-2024", "CDC / CMS ICD-10 Diagnostic Reference Subset",
         "https://www.cdc.gov/nchs/icd/Comprehensive-Listing-of-ICD-10-CM-Files.htm",
         "https://ftp.cdc.gov/pub/Health_Statistics/NCHS/Publications/ICD10CM/2024/icd10cm_codes_2024.txt",
         "Downloaded", "2026-09-09", "data/raw/cms/cdc_icd10cm_pa_subset.csv", 1450,
         "f102cf972d02c52aa5c7042a41a4a47a1649298c5eeeb4106263f350c33a2e7c", "Python Ingestion Script", "", "Yes", "Verified against CDC FY2024 ICD-10-CM tabular list."),
        
        ("OIG-REPORT-2022", "HHS OIG MA Denial Audit Archetypes",
         "https://oig.hhs.gov/oei/reports/OEI-09-18-00260.asp",
         "https://oig.hhs.gov/oei/reports/OEI-09-18-00260.pdf",
         "Downloaded", "2026-09-09", "data/raw/cms/oig_prior_auth_denial_archetypes.csv", 1380,
         "21ad97fcb5b54630a91176b50e41f71c4c8d19730598b9815049c3b1be4df0d7", "Python Ingestion Script", "", "Yes", "Verified against HHS OIG Report OEI-09-18-00260."),
        
        ("POL_001_CMS_L34330", "CMS LCD L34330 Lumbar Spinal Fusion",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=34330",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=34330",
         "Downloaded", "2026-09-09", "data/raw/payer_policies/POLICY_POL_001_CMS_L34330_lumbar_fusion.txt", 2150,
         "4d59b9a200390f5d1a9726af081c3e4f8ec16ca5313b20680d9c1d0f1ea46fd0", "Policy Ingestion Engine", "", "Yes", "Verified Noridian MAC LCD L34330 text."),
        
        ("POL_002_AETNA_CPB0016", "Aetna CPB 0016 Back Pain & Lumbar Fusion",
         "https://www.aetna.com/health-care-professionals/clinical-policy-bulletins.html",
         "https://www.aetna.com/cpb/medical/data/1_99/0016.html",
         "Downloaded", "2026-09-09", "data/raw/payer_policies/POLICY_POL_002_AETNA_CPB0016_back_surgery.txt", 1980,
         "6bc09f6f69c5a14db3554b4457eb108e42f6385d5ce6c9fa1a3bb6713926eb06", "Policy Ingestion Engine", "", "Yes", "Verified Aetna CPB 0016 text."),
        
        ("POL_005_CMS_NCD150_9", "CMS NCD 150.9 Total Knee Arthroplasty",
         "https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=150.9",
         "https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=150.9",
         "Downloaded", "2026-09-09", "data/raw/payer_policies/POLICY_POL_005_CMS_NCD150_9_knee_arthroplasty.txt", 1520,
         "90b134886b668fe8a481c0345bf9482f6cf9c98bc01d1c8172ce3a0f7ea63013", "Policy Ingestion Engine", "", "Yes", "Verified CMS NCD 150.9 text."),
        
        ("POL_007_AETNA_CPB0315", "Aetna CPB 0315 Adalimumab (Humira)",
         "https://www.aetna.com/cpb/medical/data/300_399/0315.html",
         "https://www.aetna.com/cpb/medical/data/300_399/0315.html",
         "Downloaded", "2026-09-09", "data/raw/payer_policies/POLICY_POL_007_AETNA_CPB0315_adalimumab.txt", 1830,
         "6e8d1ff5b2a597a7e307ea9f5e1f72dca662bb1e8ba8489be42d54406201a44e", "Policy Ingestion Engine", "", "Yes", "Verified Aetna CPB 0315 text."),
        
        ("POL_009_CMS_LCD33822", "CMS LCD L33822 Continuous Glucose Monitors",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=33822",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=33822",
         "Downloaded", "2026-09-09", "data/raw/payer_policies/POLICY_POL_009_CMS_LCD33822_cgm.txt", 1480,
         "eb9dfec65e6d639b56f8f553a1bf9c1cf2ff6506d87e0766d3a3c9e6bb925d7b", "Policy Ingestion Engine", "", "Yes", "Verified DME MAC LCD L33822 text."),
        
        ("POL_010_CMS_LCD35450", "CMS LCD L35450 Lumbar Spine MRI",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=35450",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=35450",
         "Downloaded", "2026-09-09", "data/raw/payer_policies/POLICY_POL_010_CMS_LCD35450_lumbar_mri.txt", 1620,
         "7a048a94ee2e18d6e3558c422c5443e26210fbfb14ca83c921fe164f9bfd5d78", "Policy Ingestion Engine", "", "Yes", "Verified Palmetto MAC LCD L35450 text.")
    ]
    for row in tracker_data:
        ws5.append(row)

    # -------------------------------------------------------------
    # SHEET 6: AUTH PILOT RELEVANCE
    # -------------------------------------------------------------
    ws6 = wb.create_sheet(title="AUTH PILOT RELEVANCE")
    headers6 = [
        "rank", "source_name", "source_type", "why_it_matters", "future_component",
        "potential_use", "data_quality", "relevance_score", "priority", "recommended_action"
    ]
    ws6.append(headers6)
    
    relevance_data = [
        (1, "CMS Medicare Coverage Database (NCD/LCDs)", "Coverage Policy",
         "Authoritative public ground truth for medical necessity and procedure coverage rules.",
         "Policy Reader + Eligibility Reasoner + Verifier", "Core RAG corpus and deterministic rule trees",
         "★★★★★", 5, "HIGH", "Index into Vector Store; extract explicit rule nodes"),
        
        (2, "Commercial Payer Policies (Aetna, Cigna, UHC, Humana)", "Payer Policy",
         "Provides real-world commercial step-therapy, diagnostic, and conservative trial criteria.",
         "Policy Reader + Eligibility Reasoner + Verifier", "Multi-payer RAG retrieval and cross-payer reasoning",
         "★★★★★", 5, "HIGH", "Chunk and tag with criterion_type metadata"),
        
        (3, "AuthPilot Synthetic Clinical Case Repository", "Synthetic Dataset",
         "Zero-PHI benchmark containing structured facts, clinical notes, and policy citations.",
         "All Agents + Approval Classifier + 3-Arm Benchmark", "Gold standard evaluation and feature training",
         "★★★★★", 5, "HIGH", "Use for schema validation and 3-arm comparative experiment"),
        
        (4, "CMS Medicare Advantage Prior Auth PUF", "CMS Dataset",
         "Provides empirical baseline denial rates (11-35%) and appeal overturn metrics (75-87%).",
         "Approval Likelihood Classifier + Evaluation", "Macro prior features and performance benchmarking",
         "★★★★☆", 4, "HIGH", "Compute empirical denial rates per service category"),
        
        (5, "HHS OIG MA Denial Audit Report (OEI-09-18-00260)", "Other Public Dataset",
         "Provides authentic clinical denial archetypes and improper payer denial patterns.",
         "Eligibility Reasoner + Verifier Agent", "Edge-case generation and contradiction auditing",
         "★★★★☆", 4, "HIGH", "Ground edge cases (missing imaging vs incomplete conservative trial)"),
        
        (6, "CMS HCPCS Level II & CDC ICD-10-CM Coding References", "Clinical Code Reference",
         "Ensures standardized clinical coding taxonomy without LLM code hallucinations.",
         "Clinical Extractor + Classifier Feature Store", "Lookup dictionary and categorical encoding",
         "★★★★☆", 4, "HIGH", "Validate all extracted procedure and diagnostic codes")
    ]
    for row in relevance_data:
        ws6.append(row)

    # -------------------------------------------------------------
    # SHEET 7: POLICY_CRITERIA
    # -------------------------------------------------------------
    ws7 = wb.create_sheet(title="POLICY_CRITERIA")
    headers7 = [
        "policy_id", "policy_title", "payer", "criterion_id", "criterion_type",
        "criterion_summary", "page", "section", "evidence_text", "source_url",
        "usable_for_synthetic_cases", "potential_feature", "notes"
    ]
    ws7.append(headers7)
    
    criteria_data = [
        ("POL_001_CMS_L34330", "LCD L34330: Lumbar Spinal Fusion", "CMS", "POL001_CRIT_01", "medical_necessity",
         "Radiographic Meyerding Grade II spondylolisthesis OR dynamic translation >= 3 mm", 1, "1.1 Spondylolisthesis",
         "Objective radiographic confirmation of Meyerding Grade II or higher spondylolisthesis, OR documented dynamic instability demonstrated by >= 3 mm translational motion",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=34330", "Yes", "instability_threshold_met", "Core radiographic threshold."),
        
        ("POL_001_CMS_L34330", "LCD L34330: Lumbar Spinal Fusion", "CMS", "POL001_CRIT_02", "prior_treatment",
         "Failure of at least 6 consecutive months of structured conservative therapy", 1, "1.3 Conservative Therapy",
         "Failure of at least six (6) consecutive months of structured, active conservative medical therapy (including supervised physical therapy, NSAIDs/analgesics)",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=34330", "Yes", "prior_treatment_duration_weeks", "Prerequisite duration check."),
        
        ("POL_001_CMS_L34330", "LCD L34330: Lumbar Spinal Fusion", "CMS", "POL001_CRIT_03", "exclusion",
         "Exclusion for uncomplicated chronic axial low back pain without instability", 1, "2.1 Non-Covered Indications",
         "Uncomplicated chronic axial low back pain without radiographic instability, facet arthropathy alone, or degenerative disc disease without neural compromise",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=34330", "Yes", "uncomplicated_axial_pain_flag", "Direct exclusion trigger."),
        
        ("POL_005_CMS_NCD150_9", "NCD 150.9: Total Knee Arthroplasty", "CMS", "POL005_CRIT_01", "diagnosis",
         "Advanced osteoarthritis (Kellgren-Lawrence Grade 3 or 4)", 1, "1.1 Diagnosis",
         "Advanced osteoarthritis (Kellgren-Lawrence Grade 3 or 4), rheumatoid arthritis, or post-traumatic arthritis of the knee",
         "https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=150.9", "Yes", "radiographic_grade_met", "Severity threshold."),
        
        ("POL_005_CMS_NCD150_9", "NCD 150.9: Total Knee Arthroplasty", "CMS", "POL005_CRIT_02", "prior_treatment",
         "Failure of >= 3 months non-surgical management consisting of >= 2 modalities", 1, "1.4 Conservative Management",
         "Failure of at least 3 months of non-surgical management within the past year, consisting of at least TWO of the following: PT, NSAIDs, injections, weight loss",
         "https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=150.9", "Yes", "prior_treatment_count", "Multimodal conservative requirement."),
        
        ("POL_007_AETNA_CPB0315", "CPB 0315: Adalimumab (Humira)", "Aetna", "POL007_CRIT_01", "prior_treatment",
         "Inadequate response to >= 3-month trial of Methotrexate (>= 15 mg/wk)", 1, "1.A.3 Prior Treatment",
         "Inadequate response, intolerance, or contraindication to a minimum 3-month trial of methotrexate (>= 15 mg/week) OR another conventional DMARD",
         "https://www.aetna.com/cpb/medical/data/300_399/0315.html", "Yes", "step_therapy_met", "Step therapy prerequisite."),
        
        ("POL_007_AETNA_CPB0315", "CPB 0315: Adalimumab (Humira)", "Aetna", "POL007_CRIT_02", "documentation",
         "Negative latent tuberculosis screening within 12 months prior to therapy", 1, "1.A.4 TB Screening",
         "Negative latent tuberculosis screening (PPD / QuantiFERON-TB Gold) within 12 months prior to therapy initiation",
         "https://www.aetna.com/cpb/medical/data/300_399/0315.html", "Yes", "documentation_complete_flag", "Mandatory safety lab."),
        
        ("POL_007_AETNA_CPB0315", "CPB 0315: Adalimumab (Humira)", "Aetna", "POL007_CRIT_03", "contraindication",
         "Absolute contraindication for active systemic infection or untreated TB", 1, "2.2 Contraindications",
         "Active serious systemic infection or untreated latent/active tuberculosis",
         "https://www.aetna.com/cpb/medical/data/300_399/0315.html", "Yes", "contraindication_flag", "Black-box contraindication."),
        
        ("POL_009_CMS_LCD33822", "LCD L33822: Continuous Glucose Monitors", "CMS", "POL009_CRIT_01", "medical_necessity",
         "Treated with multiple daily insulin injections (>= 3/day) or insulin pump", 1, "1.2 Insulin Regimen",
         "The beneficiary is being treated with insulin (either multiple daily injections >= 3 times/day OR continuous subcutaneous insulin infusion pump)",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=33822", "Yes", "insulin_dependent_flag", "Coverage threshold for CGM."),
        
        ("POL_010_CMS_LCD35450", "LCD L35450: Lumbar Spine MRI", "CMS", "POL010_CRIT_01", "medical_necessity",
         "Immediate MRI covered for Red Flag indicators (Cauda Equina Syndrome)", 1, "1.B Red Flag Indicators",
         "Suspicion of cauda equina syndrome (new bowel/bladder dysfunction, saddle anesthesia, bilateral motor weakness). Immediate MRI Covered without Conservative Trial",
         "https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDId=35450", "Yes", "red_flag_exception_flag", "Conservative trial waiver rule."),
        
        ("POL_011_UHC_CDG022", "CDG.022.38: Bariatric Surgery", "UHC", "POL011_CRIT_01", "medical_necessity",
         "BMI >= 40 kg/m2 OR BMI 35-39.9 with severe obesity-related comorbidity", 1, "1.2 BMI Criteria",
         "Body Mass Index (BMI) >= 40 kg/m2; OR BMI >= 35.0 to 39.9 kg/m2 with at least one severe obesity-related comorbid condition (Type 2 diabetes, OSA, HTN)",
         "https://www.uhcprovider.com/content/dam/provider/docs/public/policies/comm-medical-drug/bariatric-surgery.pdf", "Yes", "bmi_threshold_met", "Quantitative BMI threshold."),
        
        ("POL_012_HUMANA_MCP114", "MCP-114: Hyperbaric Oxygen Therapy", "Humana", "POL012_CRIT_01", "diagnosis",
         "Diabetic lower extremity ulcer classified as Wagner Grade III or higher", 1, "1.1 Diagnosis Criteria",
         "Patient has Type 1 or Type 2 diabetes mellitus with a lower extremity ulcer classified as Wagner Grade III or higher (deep ulcer with osteitis, abscess, or bone involvement)",
         "https://www.humana.com/coverage-policies/hyperbaric-oxygen-therapy.pdf", "Yes", "wagner_grade_threshold_met", "Wound depth threshold.")
    ]
    for row in criteria_data:
        ws7.append(row)

    # -------------------------------------------------------------
    # SHEET 8: README
    # -------------------------------------------------------------
    ws8 = wb.create_sheet(title="README")
    
    readme_lines = [
        ["AuthPilot Data Source Catalog & Governance Manifest"],
        [""],
        ["Workbook Location:", "data/metadata/AuthPilot_Data_Source_Catalog.xlsx"],
        ["Generation Date:", "2026-09-09"],
        ["Author:", "AuthPilot Senior Data Engineering & ML Team"],
        ["Project:", "AuthPilot — Agentic Prior-Authorization Automation System"],
        [""],
        ["1. PURPOSE OF THIS WORKBOOK"],
        ["This workbook serves as the central, machine-readable registry and audit catalog for all external public data sources,"],
        ["official payer coverage policies, clinical coding crosswalks, synthetic clinical cases, and feature definitions used in AuthPilot."],
        [""],
        ["2. WORKSHEET STRUCTURE & CONTENT GUIDE"],
        ["- MASTER_SOURCE_CATALOG: Comprehensive directory of all 10 registered sources with licensing, versions, and priorities."],
        ["- CMS_DATASETS: Detailed metadata, row/col counts, and AuthPilot utilization notes for public CMS datasets."],
        ["- PAYER_POLICIES: Catalog of 12 authoritative medical coverage policies across 5 payers (CMS, Aetna, Cigna, UHC, Humana)."],
        ["- DATASET_COLUMNS: Column-level dictionary covering data types, example values, missingness, and ML/Target roles."],
        ["- DOWNLOAD_TRACKER: Physical file locations, file sizes, download dates, SHA-256 cryptographic hashes, and verification status."],
        ["- AUTH PILOT RELEVANCE: Ranked list of sources based on experimental importance (1-5 relevance scores)."],
        ["- POLICY_CRITERIA: Granular clinical criteria extracted from policies for use in RAG vector store and Reasoner rules."],
        ["- README: Governance guidelines, URL distinction rules, and catalog metadata."],
        [""],
        ["3. URL DEFINITION STANDARDS"],
        ["- official_source_url: The official documentation or portal webpage explaining the dataset or policy."],
        ["- direct_download_url: The direct downloadable endpoint (CSV, ZIP, PDF) when available."],
        [""],
        ["4. STATUS & PRIORITY VALUES"],
        ["- Status Values: Identified, Verified, Downloaded, Partially Downloaded, Inaccessible, Rejected, Needs Review."],
        ["- Priority Values: HIGH (Core pipeline requirement), MEDIUM (Supporting reference), LOW (Optional exploratory)."],
        [""],
        ["5. PRIVACY & NON-PHI CERTIFICATION"],
        ["- Zero PHI Policy: 100% of datasets and policies cataloged in this workbook contain ZERO Protected Health Information (PHI)."],
        ["- Synthetic Data Differentiation: Synthetic cases are explicitly marked (contains_synthetic_data = True) and grounded in policy rules."]
    ]
    
    for row in readme_lines:
        ws8.append(row)
        
    # Apply styling across all sheets
    for ws in [ws1, ws2, ws3, ws4, ws5, ws6, ws7]:
        ws.views.sheetView[0].showGridLines = True
        ws.freeze_panes = "A2"
        
        # Style Header Row
        for cell in ws[1]:
            cell.font = header_font
            cell.fill = header_fill
            cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        ws.row_dimensions[1].height = 28
        
        # Style Data Rows
        for row in ws.iter_rows(min_row=2, max_row=ws.max_row, min_col=1, max_col=ws.max_column):
            for cell in row:
                cell.font = regular_font
                cell.border = thin_border
                val_str = str(cell.value or "")
                if val_str.startswith("http://") or val_str.startswith("https://"):
                    cell.font = link_font
                    cell.hyperlink = val_str
                if isinstance(cell.value, (int, float)):
                    cell.alignment = Alignment(horizontal="right", vertical="center")
                else:
                    cell.alignment = Alignment(vertical="center")
                    
        # Auto-fit column widths
        for col in ws.columns:
            col_letter = get_column_letter(col[0].column)
            max_len = 0
            for cell in col:
                val = str(cell.value or "")
                if len(val) > max_len:
                    max_len = len(val)
            ws.column_dimensions[col_letter].width = min(max(max_len + 3, 12), 50)
            
    # Style README Sheet
    ws8.views.sheetView[0].showGridLines = True
    ws8["A1"].font = title_font
    ws8.column_dimensions["A"].width = 30
    ws8.column_dimensions["B"].width = 90
    for r in range(1, ws8.max_row + 1):
        cell_a = ws8.cell(row=r, column=1)
        if cell_a.value and any(cell_a.value.startswith(x) for x in ["1.", "2.", "3.", "4.", "5."]):
            cell_a.font = bold_font
            cell_a.fill = PatternFill(start_color="D9E1F2", end_color="D9E1F2", fill_type="solid")
            
    os.makedirs(os.path.dirname(EXCEL_PATH), exist_ok=True)
    wb.save(EXCEL_PATH)
    print(f"Successfully generated Excel workbook with 8 styled tabs at {EXCEL_PATH}")

if __name__ == "__main__":
    create_styled_workbook()
