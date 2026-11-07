"""
AuthPilot Unit & Integration Test Suite for Data Foundation (Week 1)
Tests:
1. Source & dataset registry integrity.
2. Cryptographic checksums of raw files.
3. Strict non-PHI invariant verification.
4. Schema validation for clinical cases against schema.json.
5. No target leakage in classifier feature store.
6. Semantic policy chunks uniqueness and criterion type validation.
"""

import os
import json
import hashlib
import jsonschema
import pandas as pd
import pytest

METADATA_DIR = os.path.join("data", "metadata")
RAW_DIR = os.path.join("data", "raw")
PROCESSED_DIR = os.path.join("data", "processed")

def calculate_sha256(filepath: str) -> str:
    hasher = hashlib.sha256()
    with open(filepath, "rb") as f:
        while chunk := f.read(8192):
            hasher.update(chunk)
    return hasher.hexdigest()

def test_source_registry_integrity():
    path = os.path.join(METADATA_DIR, "source_registry.csv")
    assert os.path.exists(path), f"Missing {path}"
    df = pd.read_csv(path)
    assert len(df) >= 5, "Source registry should have at least 5 verified sources"
    assert df["source_id"].duplicated().sum() == 0, "Duplicate source_ids found"
    assert (df["contains_phi"] == True).sum() == 0, "CRITICAL: PHI found in source registry"

def test_dataset_registry_and_checksums():
    path = os.path.join(METADATA_DIR, "dataset_registry.csv")
    assert os.path.exists(path)
    df = pd.read_csv(path)
    assert len(df) >= 4
    for _, row in df.iterrows():
        loc_p = row["local_path"]
        assert os.path.exists(loc_p), f"Missing dataset file: {loc_p}"
        sha = calculate_sha256(loc_p)
        assert sha == row["sha256"], f"Checksum mismatch for {loc_p}"

def test_policy_registry_and_files():
    path = os.path.join(METADATA_DIR, "policy_registry.csv")
    assert os.path.exists(path)
    df = pd.read_csv(path)
    assert len(df) == 12, "Expected 12 curated policy documents"
    assert df["policy_id"].duplicated().sum() == 0
    for _, row in df.iterrows():
        loc_p = row["local_path"]
        assert os.path.exists(loc_p)
        assert os.path.getsize(loc_p) > 200, f"Policy file {loc_p} too small"
        sha = calculate_sha256(loc_p)
        assert sha == row["sha256"]

def test_policy_chunks_structure():
    chunks_path = os.path.join(PROCESSED_DIR, "policy_chunks", "policy_chunks.json")
    assert os.path.exists(chunks_path)
    with open(chunks_path, "r", encoding="utf-8") as f:
        chunks = json.load(f)
    assert len(chunks) >= 50
    valid_criterion_types = {
        "eligibility", "diagnosis", "procedure", "medical_necessity",
        "prior_treatment", "documentation", "exclusion", "contraindication",
        "age_requirement", "other"
    }
    chunk_ids = set()
    for chk in chunks:
        assert "policy_id" in chk
        assert "chunk_id" in chk
        assert "text" in chk
        assert len(chk["text"]) > 10
        assert chk["criterion_type"] in valid_criterion_types
        chunk_ids.add(chk["chunk_id"])
    assert len(chunk_ids) == len(chunks), "Duplicate chunk_ids detected"

def test_clinical_cases_schema_conformance():
    schema_path = os.path.join(PROCESSED_DIR, "clinical_cases", "schema.json")
    cases_path = os.path.join(PROCESSED_DIR, "clinical_cases", "cases.json")
    assert os.path.exists(schema_path)
    assert os.path.exists(cases_path)
    with open(schema_path, "r", encoding="utf-8") as f:
        schema = json.load(f)
    with open(cases_path, "r", encoding="utf-8") as f:
        cases = json.load(f)
    assert len(cases) == 30, "Expected 30 pilot cases"
    
    categories = set()
    for c in cases:
        jsonschema.validate(instance=c, schema=schema)
        assert c["metadata"]["synthetic"] is True
        assert c["patient_demographics"]["age"] >= 0
        assert len(c["expected_decision"]["evidence"]) > 0
        categories.add(c["metadata"]["category"])
        
    assert len(categories) == 6, f"Expected 6 categories, got {len(categories)}"

def test_classifier_features_anti_leakage():
    feat_path = os.path.join(PROCESSED_DIR, "classifier_features", "pilot_features.csv")
    assert os.path.exists(feat_path)
    df = pd.read_csv(feat_path)
    assert len(df) == 30
    
    # Target leakage checks
    forbidden = ["reviewer_notes", "appeal_outcome", "adjudication_timestamp", "payer_denial_reason_code"]
    for col in forbidden:
        assert col not in df.columns, f"Target leakage variable {col} present in feature store"
        
    # Check nulls
    assert df.isnull().sum().sum() == 0, "Null values found in feature store"
