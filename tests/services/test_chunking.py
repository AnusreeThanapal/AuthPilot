import pytest
from services.chunking import chunk_document
from app.database import SessionLocal
from app.staging_models import ChunkStagingModel

def test_chunk_document_logic():
    # Setup dummy pages
    pages = [
        {"page_number": 1, "text": "INTRODUCTION\nThis is a test document covering health insurance rules.\n" * 20},
        {"page_number": 2, "text": "EXCLUSIONS\nNo coverage for cosmetic surgery.\n" * 20}
    ]
    
    policy_id = "POL_TEST_123"
    file_hash = "hash_test_12345"
    
    # Run chunking
    chunks_created = chunk_document(pages, policy_id, file_hash)
    assert chunks_created > 0
    
    # Verify DB insertion
    session = SessionLocal()
    db_chunks = session.query(ChunkStagingModel).filter_by(file_hash=file_hash).all()
    assert len(db_chunks) == chunks_created
    
    # Check metadata
    assert db_chunks[0].policy_id == policy_id
    assert db_chunks[0].page_number in [1, 2]
    assert db_chunks[0].section_label in ["INTRODUCTION", "EXCLUSIONS", "UNKNOWN"]
    
    # Test idempotency
    chunks_created_again = chunk_document(pages, policy_id, file_hash)
    assert chunks_created_again == 0 # Should skip
    
    # Cleanup
    session.query(ChunkStagingModel).filter_by(file_hash=file_hash).delete()
    session.commit()
    session.close()
