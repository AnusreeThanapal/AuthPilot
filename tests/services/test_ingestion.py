import pytest
import os
from services.ingestion import extract_pdf_pages

def get_sample_pdf_paths():
    paths = []
    for root, _, files in os.walk("data/raw"):
        for file in files:
            if file.endswith(".pdf"):
                paths.append(os.path.join(root, file))
    return paths

def test_extract_pdf_pages():
    pdf_paths = get_sample_pdf_paths()
    if not pdf_paths:
        pytest.skip("No PDF files found in data/raw for testing.")
    
    # Test on the first available PDF
    target_pdf = pdf_paths[0]
    
    # We will test without OCR fallback to avoid dependency issues in CI, 
    # but the logic preserves page numbers.
    pages = extract_pdf_pages(target_pdf, use_ocr_fallback=False)
    
    assert isinstance(pages, list)
    if pages:
        assert "page_number" in pages[0]
        assert "text" in pages[0]
        assert pages[0]["page_number"] == 1
