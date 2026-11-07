import hashlib
import json
import os
import urllib.request

MANIFEST_PATH = "data/manifest.json"
INDIA_RAW_DIR = "data/raw/india"

SOURCES = [
    {
        "id": "WHO_ICD10_CODES",
        "title": "ICD-10 Diagnostic Codes Dataset",
        "issuer": "WHO / Public Medical Coding Repository",
        "url": "https://raw.githubusercontent.com/k4m1113/ICD-10-CSV/master/codes.csv",
        "target_filename": "icd10_codes.csv",
        "licence_or_terms": "Open Database / Public Domain",
        "purpose": "Diagnosis classification and code validation for clinical extraction"
    },
    {
        "id": "PMJAY_HBP_2022",
        "title": "AB PM-JAY Health Benefit Package Master 2022",
        "issuer": "National Health Authority (NHA)",
        "url": "https://pmjay.gov.in/sites/default/files/2022-04/HBP%202022%20..pdf",
        "target_filename": "pmjay_hbp_2022.pdf",
        "licence_or_terms": "Government Open Data / Public Domain NHA",
        "purpose": "Package codes, pre-auth requirements, tariffs, and document checklists for Indian public scheme"
    },
    {
        "id": "IRDAI_MASTER_CIRCULAR_2024",
        "title": "IRDAI Master Circular on Operations and Allied Matters of Insurers 2024",
        "issuer": "Insurance Regulatory and Development Authority of India (IRDAI)",
        "url": "https://irdai.gov.in/document-detail?documentId=5014389",
        "target_filename": "irdai_master_circular_2024.pdf",
        "licence_or_terms": "IRDAI Regulatory Public Domain",
        "purpose": "Regulatory cashless pre-auth turnaround times (1 hr / 3 hr) and policyholder protections"
    },
    {
        "id": "STAR_HEALTH_POLICY_WORDING",
        "title": "Star Comprehensive Insurance Policy Clauses & Conditions",
        "issuer": "Star Health and Allied Insurance Co. Ltd.",
        "url": "https://www.starhealth.in/sites/default/files/StarComprehensiveInsurancePolicyWordings.pdf",
        "target_filename": "star_comprehensive_policy.pdf",
        "licence_or_terms": "Public Policy Prospectus / Contract Wordings",
        "purpose": "Commercial cashless pre-authorization, specific disease waiting periods, and exclusions"
    },
    {
        "id": "HDFC_ERGO_OPTIMA_SECURE",
        "title": "HDFC ERGO Optima Secure Policy Wordings",
        "issuer": "HDFC ERGO General Insurance Co. Ltd.",
        "url": "https://www.hdfcergo.com/docs/default-source/downloads/policy-wordings/optima-secure-policy-wordings.pdf",
        "target_filename": "hdfc_ergo_optima_secure.pdf",
        "licence_or_terms": "Public Policy Prospectus / Contract Wordings",
        "purpose": "Commercial cashless pre-auth clauses, room rent capping, pre/post hospitalization terms"
    },
    {
        "id": "ICMR_STW_PILOT",
        "title": "ICMR Standard Treatment Workflows - Select Specialties",
        "issuer": "Indian Council of Medical Research (ICMR)",
        "url": "https://main.icmr.nic.in/content/standard-treatment-workflows",
        "target_filename": "icmr_treatment_workflows.pdf",
        "licence_or_terms": "ICMR Public Clinical Guidance",
        "purpose": "Evidence-based clinical guidelines for cataract, knee replacement, PTCA, dialysis, c-section"
    }
]

def compute_sha256(filepath):
    hasher = hashlib.sha256()
    with open(filepath, "rb") as f:
        while chunk := f.read(8192):
            hasher.update(chunk)
    return hasher.hexdigest()

def main():
    os.makedirs(INDIA_RAW_DIR, exist_ok=True)
    manifest = []
    
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}
    
    for item in SOURCES:
        target_path = os.path.join(INDIA_RAW_DIR, item["target_filename"])
        print(f"Downloading {item['id']} from {item['url']}...")
        status = "failed"
        sha256 = ""
        
        try:
            req = urllib.request.Request(item["url"], headers=headers)
            with urllib.request.urlopen(req, timeout=15) as resp, open(target_path, "wb") as out:
                out.write(resp.read())
            sha256 = compute_sha256(target_path)
            status = "downloaded"
            print(f"  -> SUCCESS ({status}): {target_path} ({sha256[:8]}...)")
        except Exception as e:
            print(f"  -> DIRECT DOWNLOAD FAILED: {e}")
            status = "manual"
            if os.path.exists(target_path):
                os.remove(target_path)
        
        manifest.append({
            "id": item["id"],
            "title": item["title"],
            "issuer": item["issuer"],
            "url": item["url"],
            "download_date": "2026-11-07",
            "licence_or_terms": item["licence_or_terms"],
            "sha256": sha256,
            "purpose": item["purpose"],
            "status": status,
            "target_filename": item["target_filename"]
        })
        
    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    print(f"Manifest written to {MANIFEST_PATH}")

if __name__ == "__main__":
    main()

