import os
import re
import fitz  # PyMuPDF - THIS IS THE KEY CHANGE
import pytesseract
from PIL import Image
import io
from ai import file_description_and_keyfindings

pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

# ------------------- PII Masking -------------------
pii_patterns = {
    "EMAIL": r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}",
    "PHONE": r"\b(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}\b",
    "IP": r"\b(?:\d{1,3}\.){3}\d{1,3}\b",
    "CREDIT_CARD": r"\b(?:\d[ -]*?){13,16}\b",
    "NAME_TITLE": r"\b(?:Mr|Mrs|Ms|Dr)\.?\s+[A-Z][a-z]+\b",
    "TOKEN_SERIAL": r'\bHT-\d+-[A-Z]+\b',
}

def mask_pii(text: str) -> str:
    """Replaces PII patterns in text with placeholders."""
    if not text:
        return text
    masked_text = text
    for label, pattern in pii_patterns.items():
        masked_text = re.sub(pattern, f"<{label}>", masked_text)
    return masked_text

# ------------------- PDF Extraction -------------------
def extract_text_from_pdf(file_path: str) -> str:
    """Extracts text from a PDF using PyMuPDF for both text and images with OCR."""
    full_text = ""
    
    print(f"\n=== Starting PDF extraction for: {file_path} ===")
    
    try:
        # Open PDF with PyMuPDF (fitz)
        doc = fitz.open(file_path)
        total_pages = len(doc)
        print(f"Total pages in PDF: {total_pages}")
        
        for page_num in range(total_pages):
            page = doc[page_num]
            
            # Extract text from page
            page_text = page.get_text()
            text_length = len(page_text.strip()) if page_text else 0
            print(f"Page {page_num + 1}: Extracted {text_length} characters of text")
            
            if page_text:
                full_text += page_text + "\n"
            
            # Extract and OCR images from page
            image_list = page.get_images()
            print(f"  → Found {len(image_list)} images on page {page_num + 1}")
            
            for img_index, img in enumerate(image_list):
                try:
                    xref = img[0]
                    base_image = doc.extract_image(xref)
                    image_bytes = base_image["image"]
                    
                    # Convert to PIL Image
                    image = Image.open(io.BytesIO(image_bytes))
                    
                    # OCR the image
                    print(f"    OCR-ing image {img_index + 1}...")
                    ocr_text = pytesseract.image_to_string(image, lang='eng')
                    ocr_length = len(ocr_text.strip())
                    print(f"    → Extracted {ocr_length} characters from image")
                    
                    if ocr_text.strip():
                        full_text += f"\n--- Image {img_index + 1} from Page {page_num + 1} ---\n"
                        full_text += ocr_text + "\n"
                        
                except Exception as e:
                    print(f"    ❌ Error processing image {img_index + 1}: {e}")
                    continue
        
        doc.close()
        
    except Exception as e:
        print(f"❌ Error extracting text with PyMuPDF: {e}")
        import traceback
        traceback.print_exc()
    
    print(f"\n=== Final text length: {len(full_text.strip())} characters ===\n")
    
    if full_text.strip():
        print("First 500 characters of extracted text:")
        print(full_text[:500])
        print("...\n")
    
    return full_text.strip()

# ------------------- Main -------------------
def pdf_main(file_path: str):
    if not os.path.exists(file_path):
        return (
            "File Not Found",
            f"- The file path does not exist: {file_path}"
        )
    
    text_content = extract_text_from_pdf(file_path)
    
    if not text_content or len(text_content.strip()) < 10:
        return (
            "PDF Extraction Failed",
            "- Failed to extract text from the PDF file. The file may be empty, corrupted, or contain unsupported content."
        )
    
    # Mask PII
    text_content_masked = mask_pii(text_content)
    
    prompt = f"""
    Analyze the following extracted PDF text content. Generate a descriptive
    title and a file caption of about 30 words that summarizes the document's
    content, focusing on the security/IT-related context.
    
    Extracted PDF Content:
    ---
    {text_content_masked}
    """
    
    try:
        file_description, key_findings = file_description_and_keyfindings(prompt)
        return file_description, key_findings
    except Exception as e:
        return (
            "AI Processing Error",
            f"- Error during analysis: {str(e)}"
        )

if __name__ == "__main__":
    file_path = r"C:\Users\tejas\Documents\Optiv\optiv1\backend\Files\File_012.pdf"
    file_description, key_findings = pdf_main(file_path)
    print("File Description:\n", file_description)
    print("\nKey Findings:\n", key_findings)