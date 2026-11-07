import json
import pytest
from pathlib import Path

def test_registry_validity():
    registry_path = Path("data/registry/source_registry.json")
    assert registry_path.exists(), "Registry file was not created."
    
    with open(registry_path, "r", encoding="utf-8") as f:
        data = json.load(f)
        
    assert isinstance(data, list), "Registry should be a JSON array of objects."
    assert len(data) > 0, "Registry should contain at least one file entry."
    
    expected_keys = {
        "filename", "content_hash", "file_type", "approx_size_metric", 
        "description", "source", "country", "organization", 
        "structured", "licensing"
    }
    
    for entry in data:
        assert set(entry.keys()) == expected_keys, f"Entry {entry.get('filename')} is missing required fields."
        assert entry["licensing"] == "UNKNOWN - needs manual confirmation"
