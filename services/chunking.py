from typing import List
from langchain_text_splitters import RecursiveCharacterTextSplitter
import uuid
from app.database import SessionLocal
from app.staging_models import ChunkStagingModel
import json

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200,
    separators=["\n\n", "\n", " ", ""]
)

def determine_section_label(text: str) -> str:
    """Heuristic to guess section label from the chunk's leading text."""
    lines = text.strip().split("\n")
    if lines and len(lines[0]) < 100 and lines[0].isupper():
        return lines[0]
    return "UNKNOWN"

def chunk_document(pages: List[dict], policy_id: str, file_hash: str) -> int:
    """
    Chunks document pages and persists to staging DB.
    Idempotent: skips if file_hash already exists in DB.
    """
    session = SessionLocal()
    
    # Check idempotency
    existing = session.query(ChunkStagingModel).filter(ChunkStagingModel.file_hash == file_hash).first()
    if existing:
        session.close()
        return 0 # Already chunked

    chunks_created = 0
    chunk_index = 0
    
    for page in pages:
        page_text = page["text"]
        if not page_text.strip():
            continue
            
        splits = text_splitter.split_text(page_text)
        for split in splits:
            section_label = determine_section_label(split)
            
            staging_chunk = ChunkStagingModel(
                id=str(uuid.uuid4()),
                policy_id=policy_id,
                file_hash=file_hash,
                page_number=page["page_number"],
                chunk_index=chunk_index,
                text=split,
                section_label=section_label
            )
            session.add(staging_chunk)
            chunk_index += 1
            chunks_created += 1
            
    session.commit()
    session.close()
    return chunks_created

def process_registry_documents():
    """Reads registry and processes all Tier-1 documents."""
    from services.ingestion import extract_pdf_pages, extract_txt_pages
    import os
    
    registry_path = "data/registry/source_registry.json"
    if not os.path.exists(registry_path):
        return 0, 0
        
    with open(registry_path, "r", encoding="utf-8") as f:
        registry = json.load(f)
        
    docs_processed = 0
    total_chunks = 0
    
    for entry in registry:
        filepath = os.path.join("data/raw", entry.get("source", "").lower() if entry.get("source") != "UNKNOWN" else "", entry["filename"])
        # Finding the actual path is tricky if nested, let's just search the filename in data/raw
        actual_path = None
        for root, _, files in os.walk("data/raw"):
            if entry["filename"] in files:
                actual_path = os.path.join(root, entry["filename"])
                break
                
        if not actual_path:
            continue
            
        # Extract based on file type
        if entry["file_type"] == ".pdf":
            pages = extract_pdf_pages(actual_path)
        elif entry["file_type"] == ".txt":
            pages = extract_txt_pages(actual_path)
        else:
            continue # Skip csv or unsupported
            
        # We need a policy_id, if none, use hash
        policy_id = f"POL_{entry['content_hash'][:8]}"
        
        chunks = chunk_document(pages, policy_id, entry["content_hash"])
        if chunks > 0:
            docs_processed += 1
            total_chunks += chunks
            
    return docs_processed, total_chunks

if __name__ == "__main__":
    docs, chunks = process_registry_documents()
    print(f"Processed {docs} documents, created {chunks} chunks.")
