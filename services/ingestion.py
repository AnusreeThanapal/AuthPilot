import fitz  # PyMuPDF
import pytesseract
from pdf2image import convert_from_path
import logging

logger = logging.getLogger(__name__)

def extract_pdf_pages(filepath: str, use_ocr_fallback: bool = True) -> list[dict]:
    """
    Extracts text from a PDF, preserving page numbers.
    Falls back to OCR if text extraction yields < 50 chars per page.
    """
    pages_data = []
    try:
        doc = fitz.open(filepath)
    except Exception as e:
        logger.error(f"Failed to open PDF {filepath}: {e}")
        return pages_data

    for page_num in range(len(doc)):
        page = doc[page_num]
        text = page.get_text("text").strip()
        
        # OCR Fallback
        if len(text) < 50 and use_ocr_fallback:
            logger.info(f"Page {page_num + 1} of {filepath} has insufficient text, falling back to OCR.")
            try:
                images = convert_from_path(filepath, first_page=page_num+1, last_page=page_num+1)
                if images:
                    ocr_text = pytesseract.image_to_string(images[0]).strip()
                    if len(ocr_text) > 50:
                        text = ocr_text
                    else:
                        raise ValueError(f"OCR quality too poor for {filepath} on page {page_num + 1}.")
            except Exception as e:
                # If tesseract/poppler isn't installed or OCR fails completely.
                raise RuntimeError(f"OCR fallback failed on {filepath} page {page_num + 1}. Error: {e}")
                
        pages_data.append({
            "page_number": page_num + 1,
            "text": text
        })
        
    doc.close()
    return pages_data

def extract_txt_pages(filepath: str) -> list[dict]:
    """Fallback for .txt files already present."""
    with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
        text = f.read()
    # Treat entire txt as page 1
    return [{"page_number": 1, "text": text}]
