import os
import re
import pytesseract
from pptx import Presentation
from PIL import Image
import comtypes.client
import pythoncom  # ADD THIS - for COM initialization
from ai import file_description_and_keyfindings

# ------------------- Configure Tesseract -------------------
pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"

# ------------------- PII Masking -------------------
pii_patterns = {
    "EMPLOYEE_ID": r'\bEMP\d+\b',                        
    "EMAIL": r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b',
    "TOKEN_SERIAL": r'\bHT-\d+-[A-Z]+\b',                
    "PHONE": r"\b(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}\b",
    "CREDIT_CARD": r"\b(?:\d[ -]*?){13,16}\b",
    "FULL_NAME": r'\b(?:Mr|Mrs|Ms|Dr)\.?\s+[A-Z][a-z]+(?:\s[A-Z][a-z]+)+\b',
}

def mask_pii(text: str) -> str:
    """Replaces PII patterns in text with placeholders."""
    if not text:
        return text
    masked_text = text
    for label, pattern in pii_patterns.items():
        masked_text = re.sub(pattern, f"<{label}>", masked_text)
    return masked_text

# ------------------- PPT Extraction -------------------
def extract_text_from_ppt(ppt_file: str) -> str:
    """Extract text from PPT/PPTX using python-pptx and OCR for images."""
    full_text = ""
    
    print(f"\n=== Starting PPT extraction for: {ppt_file} ===")

    # -------- Step 1: Direct text extraction --------
    try:
        prs = Presentation(ppt_file)
        total_slides = len(prs.slides)
        print(f"Total slides in PPT: {total_slides}")
        
        for slide_num, slide in enumerate(prs.slides, 1):
            slide_text = ""
            print(f"\nProcessing Slide {slide_num}...")
            
            for shape in slide.shapes:
                # Extract text from text boxes
                if hasattr(shape, "text") and shape.text.strip():
                    slide_text += shape.text + "\n"
                    
                # Extract text from tables
                elif shape.has_table:
                    for row in shape.table.rows:
                        row_text = "\t".join(cell.text.strip() for cell in row.cells)
                        if row_text.strip():
                            slide_text += row_text + "\n"
            
            if slide_text.strip():
                full_text += f"\n--- Slide {slide_num} ---\n{slide_text}"
                print(f"  → Extracted {len(slide_text)} characters of text")
            else:
                print(f"  → No text found (might be image-based)")
                
    except Exception as e:
        print(f"❌ Error extracting text directly: {e}")
        import traceback
        traceback.print_exc()

    # -------- Step 2: OCR fallback for image-based content --------
    powerpoint = None
    presentation = None
    
    try:
        print(f"\n=== Starting OCR extraction ===")
        
        # IMPORTANT: Initialize COM
        pythoncom.CoInitialize()
        
        out_dir = os.path.abspath("slides_temp")
        os.makedirs(out_dir, exist_ok=True)

        # Convert PPT to images
        powerpoint = comtypes.client.CreateObject("PowerPoint.Application")
        powerpoint.Visible = 0
        presentation = powerpoint.Presentations.Open(os.path.abspath(ppt_file))
        
        # Export as PNG (format 17)
        presentation.SaveAs(out_dir, 17)
        presentation.Close()
        powerpoint.Quit()

        # Get all PNG files and sort them properly
        image_files = [f for f in os.listdir(out_dir) if f.lower().endswith(".png")]
        
        # Sort by slide number
        def get_slide_number(filename):
            match = re.search(r'(\d+)', filename)
            return int(match.group(1)) if match else 0
        
        image_files.sort(key=get_slide_number)
        print(f"Found {len(image_files)} slide images: {image_files}")

        # OCR each slide image
        for img_file in image_files:
            img_path = os.path.join(out_dir, img_file)
            slide_num = get_slide_number(img_file)
            
            try:
                print(f"  OCR-ing {img_file}...")
                ocr_text = pytesseract.image_to_string(Image.open(img_path), lang='eng')
                ocr_length = len(ocr_text.strip())
                print(f"    → Extracted {ocr_length} characters")
                
                if ocr_text.strip():
                    full_text += f"\n--- Slide {slide_num} (OCR) ---\n{ocr_text}\n"
                    
            except Exception as e:
                print(f"    ❌ Error OCR-ing {img_file}: {e}")
                continue

        # Cleanup temp directory
        import shutil
        shutil.rmtree(out_dir, ignore_errors=True)
        print(f"Cleaned up temporary directory: {out_dir}")

    except Exception as e:
        print(f"❌ Error during OCR extraction: {e}")
        import traceback
        traceback.print_exc()
    
    finally:
        # Always cleanup COM objects and uninitialize
        try:
            if presentation is not None:
                presentation.Close()
            if powerpoint is not None:
                powerpoint.Quit()
        except:
            pass
        
        try:
            pythoncom.CoUninitialize()
        except:
            pass

    print(f"\n=== Final text length: {len(full_text.strip())} characters ===\n")
    
    if full_text.strip():
        print("First 500 characters of extracted text:")
        print(full_text[:500])
        print("...\n")
    
    return full_text.strip()

# ------------------- Main -------------------
def ppt_main(file_path: str):
    if not os.path.exists(file_path):
        return (
            "File Not Found",
            f"- The file path does not exist: {file_path}"
        )
    
    text_content = extract_text_from_ppt(file_path)
    
    if not text_content or len(text_content.strip()) < 10:
        return (
            "PPT Extraction Failed",
            "- Failed to extract text from the PPT file. The file may be empty, corrupted, or contain unsupported content."
        )
    
    # Mask PII AFTER extraction
    text_content_masked = mask_pii(text_content)
    
    prompt = f"""
    Analyze the following extracted presentation content. Generate a descriptive
    title and a file caption of about 30 words that summarizes the presentation's
    content, focusing on the security/IT-related context.
    
    Extracted Presentation Content:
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
    file_path = r"C:\Users\tejas\Documents\Optiv\optiv1\backend\Files\File_014.pptx"
    file_description, key_findings = ppt_main(file_path)
    print("\nFile Description:\n", file_description)
    print("\nKey Findings:\n", key_findings)