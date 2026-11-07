import os
import hashlib
import json
from pathlib import Path
import csv

def compute_sha256(filepath):
    sha256_hash = hashlib.sha256()
    try:
        with open(filepath, "rb") as f:
            for byte_block in iter(lambda: f.read(4096), b""):
                sha256_hash.update(byte_block)
        return sha256_hash.hexdigest()
    except Exception:
        return "UNKNOWN"

def guess_metadata(filepath):
    filename = filepath.name.lower()
    meta = {
        "filename": filepath.name,
        "content_hash": compute_sha256(filepath),
        "file_type": filepath.suffix.lower(),
        "approx_size_metric": 0,
        "description": "",
        "source": "UNKNOWN",
        "country": "UNKNOWN",
        "organization": "UNKNOWN",
        "structured": "UNSTRUCTURED",
        "licensing": "UNKNOWN - needs manual confirmation"
    }
    
    # Guessing approx size
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            lines = f.readlines()
            if meta["file_type"] == ".csv":
                meta["approx_size_metric"] = f"{len(lines)} rows"
                meta["structured"] = "STRUCTURED"
            else:
                meta["approx_size_metric"] = f"{len(lines) // 40 + 1} pages"
    except Exception:
        meta["approx_size_metric"] = "UNKNOWN"

    # Guessing content
    if "cms" in filename:
        meta["source"] = "CMS"
        meta["country"] = "USA"
        meta["organization"] = "CMS"
    elif "aetna" in filename:
        meta["source"] = "Aetna"
        meta["country"] = "USA"
        meta["organization"] = "Aetna"
    elif "cigna" in filename:
        meta["source"] = "Cigna"
        meta["country"] = "USA"
        meta["organization"] = "Cigna"
    elif "uhc" in filename:
        meta["source"] = "UHC"
        meta["country"] = "USA"
        meta["organization"] = "UnitedHealthcare"
    elif "humana" in filename:
        meta["source"] = "Humana"
        meta["country"] = "USA"
        meta["organization"] = "Humana"
        
    meta["description"] = f"Inferred policy/data file for {meta['organization']} regarding {filename.split('_')[-1].split('.')[0]}"
    
    return meta

def build_registry(raw_dir, output_file):
    registry = []
    raw_path = Path(raw_dir)
    
    if not raw_path.exists():
        print(f"Warning: {raw_dir} does not exist.")
        return registry
        
    for root, _, files in os.walk(raw_path):
        for file in files:
            file_path = Path(root) / file
            meta = guess_metadata(file_path)
            registry.append(meta)
            
    os.makedirs(Path(output_file).parent, exist_ok=True)
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(registry, f, indent=4)
        
    return registry

if __name__ == "__main__":
    build_registry("data/raw", "data/registry/source_registry.json")
    print("Registry built successfully.")
