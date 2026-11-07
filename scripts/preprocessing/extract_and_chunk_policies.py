"""
AuthPilot Policy Extraction & Semantic Chunking Script
Parses raw policy text into structured JSON representations in data/interim/extracted_policy_text/
and produces criterion-tagged policy chunks in data/processed/policy_chunks/.
"""

import os
import re
import json
import pandas as pd

RAW_POLICY_DIR = os.path.join("data", "raw", "payer_policies")
INTERIM_POLICY_DIR = os.path.join("data", "interim", "extracted_policy_text")
PROCESSED_CHUNKS_DIR = os.path.join("data", "processed", "policy_chunks")
METADATA_PATH = os.path.join("data", "metadata", "policy_registry.csv")

def extract_and_chunk():
    os.makedirs(INTERIM_POLICY_DIR, exist_ok=True)
    os.makedirs(PROCESSED_CHUNKS_DIR, exist_ok=True)
    
    registry_df = pd.read_csv(METADATA_PATH)
    all_chunks = []
    
    for _, row in registry_df.iterrows():
        policy_id = row["policy_id"]
        payer = row["payer"]
        title = row["policy_title"]
        effective_date = row["effective_date"]
        source_url = row["source_url"]
        local_path = row["local_path"]
        
        with open(local_path, "r", encoding="utf-8") as f:
            content = f.read()
            
        # Parse into sections based on numbered headers (e.g., 1. COVERED..., 2. NON-COVERED..., 3. DOCUMENTATION...)
        section_splits = re.split(r'\n(?=[0-9]+\.\s+[A-Z\s\-]+)', content)
        
        structured_sections = []
        header_text = section_splits[0].strip()
        
        # Add header overview section
        structured_sections.append({
            "section_id": f"{policy_id}_SEC_00",
            "heading": "Header & Overview",
            "page_start": 1,
            "page_end": 1,
            "text": header_text
        })
        
        for idx, sec_text in enumerate(section_splits[1:], start=1):
            lines = sec_text.strip().split('\n')
            heading = lines[0].strip()
            body_text = "\n".join(lines[1:]).strip()
            
            structured_sections.append({
                "section_id": f"{policy_id}_SEC_{idx:02d}",
                "heading": heading,
                "page_start": 1,
                "page_end": 1,
                "text": body_text
            })
            
        structured_policy = {
            "policy_id": policy_id,
            "payer": payer,
            "title": title,
            "effective_date": effective_date,
            "source_url": source_url,
            "total_sections": len(structured_sections),
            "sections": structured_sections
        }
        
        interim_json_path = os.path.join(INTERIM_POLICY_DIR, f"{policy_id}_extracted.json")
        with open(interim_json_path, "w", encoding="utf-8") as f:
            json.dump(structured_policy, f, indent=2)
            
        # Generate semantic chunks with criterion_type classification
        for sec in structured_sections:
            sec_heading = sec["heading"].lower()
            sec_text = sec["text"].strip()
            if not sec_text:
                continue
            
            # Split section text into discrete clauses/sub-paragraphs
            paragraphs = [p.strip() for p in re.split(r'\n(?=[0-9]+\.[0-9]+|\b[A-Z]\.|\n)', sec_text) if len(p.strip()) >= 15]
            if not paragraphs and len(sec_text) >= 15:
                paragraphs = [sec_text]
                
            for c_idx, para in enumerate(paragraphs, start=1):
                if len(para) < 15:
                    continue
                chunk_id = f"{sec['section_id']}_CHK_{c_idx:02d}"
                para_lower = para.lower()
                
                # Rule-based criterion_type tagging
                if "exclusion" in sec_heading or "non-covered" in sec_heading or "investigational" in sec_heading or "experimental" in para_lower:
                    crit_type = "exclusion"
                elif "contraindication" in sec_heading or "contraindicated" in para_lower:
                    crit_type = "contraindication"
                elif "documentation" in sec_heading or "prior authorization request must include" in para_lower:
                    crit_type = "documentation"
                elif "conservative" in para_lower or "step therapy" in para_lower or "physical therapy" in para_lower or "trial of" in para_lower:
                    crit_type = "prior_treatment"
                elif "age" in para_lower and ("years of age" in para_lower or "adolescent" in para_lower):
                    crit_type = "age_requirement"
                elif "diagnosis" in para_lower or "indication" in sec_heading or "spondylolisthesis" in para_lower or "osteoarthritis" in para_lower:
                    crit_type = "diagnosis"
                elif "cpt" in para_lower or "hcpcs" in para_lower or "procedure" in para_lower or "arthroplasty" in para_lower or "fusion" in para_lower:
                    crit_type = "procedure"
                elif "medical necessity" in sec_heading or "criteria" in sec_heading or "indicated" in para_lower:
                    crit_type = "medical_necessity"
                else:
                    crit_type = "eligibility"
                    
                all_chunks.append({
                    "policy_id": policy_id,
                    "chunk_id": chunk_id,
                    "section": sec["heading"],
                    "page_start": sec["page_start"],
                    "page_end": sec["page_end"],
                    "text": para,
                    "criterion_type": crit_type,
                    "classification_method": "deterministic_rule_based",
                    "source_url": source_url
                })
                
    chunks_df = pd.DataFrame(all_chunks)
    chunks_csv_path = os.path.join(PROCESSED_CHUNKS_DIR, "policy_chunks.csv")
    chunks_json_path = os.path.join(PROCESSED_CHUNKS_DIR, "policy_chunks.json")
    
    chunks_df.to_csv(chunks_csv_path, index=False)
    with open(chunks_json_path, "w", encoding="utf-8") as f:
        json.dump(all_chunks, f, indent=2)
        
    print(f"Extracted {len(registry_df)} policies to {INTERIM_POLICY_DIR}")
    print(f"Generated {len(all_chunks)} semantic policy chunks saved to {PROCESSED_CHUNKS_DIR}")

if __name__ == "__main__":
    extract_and_chunk()
