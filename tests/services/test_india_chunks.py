import json
import pytest

def test_india_chunks_metadata():
    with open("data/processed/chunks_india.jsonl", "r", encoding="utf-8") as f:
        lines = f.readlines()
        
    assert len(lines) > 0, "chunks_india.jsonl must not be empty"
    
    required_keys = {
        "chunk_id", "source_id", "title", "issuer", "section", 
        "page", "effective_date", "jurisdiction", "procedure_codes", 
        "language", "text", "chunk_hash"
    }
    
    for line in lines:
        chunk = json.loads(line)
        for key in required_keys:
            assert key in chunk, f"Missing key {key} in chunk {chunk.get('chunk_id')}"
        assert chunk["jurisdiction"] == "IN", "Jurisdiction must be IN"
        assert len(chunk["text"].strip()) > 0, "Chunk text must not be empty"
        assert len(chunk["chunk_hash"]) == 64, "Chunk hash must be SHA256 (64 chars)"

def test_us_chunks_tagged():
    with open("data/processed/policy_chunks/policy_chunks.json", "r", encoding="utf-8") as f:
        chunks = json.load(f)
        
    assert len(chunks) == 100
    for chunk in chunks:
        assert chunk["jurisdiction"] == "US"
        assert "chunk_hash" in chunk

