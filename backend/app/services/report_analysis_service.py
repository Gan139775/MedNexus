"""Healvio educational service: PDF extraction / honest OCR simulation & lab range analysis."""

from io import BytesIO
import re
from typing import Any
from PIL import Image
from pypdf import PdfReader

REFERENCE_LAB_RANGES: dict[str, dict[str, Any]] = {
    "hemoglobin": {
        "label": "Hemoglobin (Hb)",
        "unit": "g/dL",
        "low": 12.0,
        "high": 16.5,
        "plain_explanation": "Oxygen-carrying protein inside red blood cells.",
        "doctor_question": "Does my hemoglobin level fit my age, sex, and recent symptoms like fatigue?",
    },
    "wbc": {
        "label": "White Blood Cell Count (WBC)",
        "unit": "×10³/µL",
        "low": 4.0,
        "high": 11.0,
        "plain_explanation": "Immune cells that respond to infection or inflammation.",
        "doctor_question": "Are any WBC subtype shifts clinically meaningful in my current context?",
    },
    "platelets": {
        "label": "Platelet Count",
        "unit": "×10³/µL",
        "low": 150.0,
        "high": 450.0,
        "plain_explanation": "Cell fragments that help blood clot normally.",
        "doctor_question": "Should this platelet reading be rechecked or correlated with medications?",
    },
    "glucose": {
        "label": "Fasting Blood Glucose",
        "unit": "mg/dL",
        "low": 70.0,
        "high": 99.0,
        "plain_explanation": "Primary sugar measured in the bloodstream after fasting.",
        "doctor_question": "Was this sample fasting, and would an HbA1c test give fuller context?",
    },
    "ldl": {
        "label": "LDL Cholesterol",
        "unit": "mg/dL",
        "low": 0.0,
        "high": 100.0,
        "plain_explanation": "Low-density lipoprotein cholesterol monitored for cardiovascular health.",
        "doctor_question": "What target LDL range applies based on my overall cardiovascular profile?",
    },
    "tsh": {
        "label": "Thyroid Stimulating Hormone (TSH)",
        "unit": "mIU/L",
        "low": 0.4,
        "high": 4.5,
        "plain_explanation": "Pituitary signal that regulates thyroid gland hormone production.",
        "doctor_question": "Do I need free T4 testing alongside this TSH value?",
    },
}

FICTIONAL_SAMPLE_REPORTS: dict[str, dict[str, Any]] = {
    "sample-cbc-panel": {
        "title": "Fictional Sample Report A – Routine CBC & Glucose Panel",
        "raw_text": (
            "SAMPLE EDUCATIONAL LAB REPORT (FICTIONAL)\n"
            "Hemoglobin: 11.2 g/dL (Ref: 12.0 - 16.5)\n"
            "WBC: 7.4 x10^3/uL (Ref: 4.0 - 11.0)\n"
            "Platelets: 235 x10^3/uL (Ref: 150 - 450)\n"
            "Glucose: 108 mg/dL (Ref: 70 - 99)\n"
        ),
        "values": [
            {"key": "hemoglobin", "value": 11.2},
            {"key": "wbc", "value": 7.4},
            {"key": "platelets", "value": 235.0},
            {"key": "glucose", "value": 108.0},
        ],
    },
    "sample-metabolic-thyroid": {
        "title": "Fictional Sample Report B – Lipid & Thyroid Check",
        "raw_text": (
            "SAMPLE EDUCATIONAL LAB REPORT (FICTIONAL)\n"
            "Glucose: 92 mg/dL (Ref: 70 - 99)\n"
            "LDL: 138 mg/dL (Ref: < 100)\n"
            "TSH: 5.4 mIU/L (Ref: 0.4 - 4.5)\n"
        ),
        "values": [
            {"key": "glucose", "value": 92.0},
            {"key": "ldl", "value": 138.0},
            {"key": "tsh", "value": 5.4},
        ],
    },
}


def _evaluate_biomarker(key: str, value: float, source_tag: str) -> dict[str, Any]:
    ref = REFERENCE_LAB_RANGES[key]
    if value < ref["low"]:
        status = "Below Reference"
    elif value > ref["high"]:
        status = "Above Reference"
    else:
        status = "Within Reference"

    return {
        "key": key,
        "label": ref["label"],
        "value": value,
        "unit": ref["unit"],
        "ref_low": ref["low"],
        "ref_high": ref["high"],
        "status": status,
        "source_tag": source_tag,
        "plain_explanation": ref["plain_explanation"],
        "doctor_question": ref["doctor_question"],
    }


def _parse_known_markers_from_text(text: str) -> list[dict[str, Any]]:
    """Extract only clearly matched numeric lab values from real extracted PDF text."""
    patterns = {
        "hemoglobin": r"hemoglobin(?:\s*\(hb\))?\s*[:\-]?\s*(\d+(?:\.\d+)?)",
        "wbc": r"(?:wbc|white blood cell(?:s)?)\s*[:\-]?\s*(\d+(?:\.\d+)?)",
        "platelets": r"platelet(?:s| count)?\s*[:\-]?\s*(\d+(?:\.\d+)?)",
        "glucose": r"(?:fasting\s+)?(?:blood\s+)?glucose\s*[:\-]?\s*(\d+(?:\.\d+)?)",
        "ldl": r"ldl(?:\s+cholesterol)?\s*[:\-]?\s*(\d+(?:\.\d+)?)",
        "tsh": r"tsh\s*[:\-]?\s*(\d+(?:\.\d+)?)",
    }
    found = []
    lower_text = text.lower()
    for key, pattern in patterns.items():
        match = re.search(pattern, lower_text)
        if match:
            try:
                val = float(match.group(1))
                found.append(_evaluate_biomarker(key, val, "Extracted from PDF text"))
            except ValueError:
                continue
    return found


def analyze_medical_report(file_bytes: bytes | None, filename: str, sample_id: str | None = None) -> dict[str, Any]:
    """Analyze a fictional sample report or inspect an uploaded PDF/image report honestly."""
    if sample_id and sample_id in FICTIONAL_SAMPLE_REPORTS and not file_bytes:
        sample = FICTIONAL_SAMPLE_REPORTS[sample_id]
        biomarkers = [_evaluate_biomarker(v["key"], v["value"], "Simulated Sample Data") for v in sample["values"]]
        abnormal = [b for b in biomarkers if b["status"] != "Within Reference"]
        return {
            "report_title": sample["title"],
            "extraction_mode": "Fictional Sample Preset",
            "ocr_status": "Simulated sample text loaded (no OCR needed)",
            "extracted_text": sample["raw_text"],
            "biomarkers": biomarkers,
            "abnormal_count": len(abnormal),
            "doctor_questions": [b["doctor_question"] for b in (abnormal or biomarkers)],
        }

    if not file_bytes:
        raise ValueError("Please upload a PDF/JPG/PNG report or choose a fictional sample report.")

    lower_name = filename.lower()

    if lower_name.endswith(".pdf"):
        try:
            reader = PdfReader(BytesIO(file_bytes))
            pages_text = [page.extract_text() or "" for page in reader.pages]
            extracted_text = "\n".join(pages_text).strip()
        except Exception as exc:
            raise ValueError(f"Could not read PDF file '{filename}': {exc}") from exc

        if not extracted_text:
            return {
                "report_title": filename,
                "extraction_mode": "PDF Uploaded (Scanned / No Embedded Text)",
                "ocr_status": (
                    "No selectable text was found inside this PDF, and server-side image OCR is not "
                    "enabled in offline exhibition mode. No lab values were fabricated."
                ),
                "extracted_text": "",
                "biomarkers": [],
                "abnormal_count": 0,
                "doctor_questions": [
                    "Upload a text-based PDF or select one of the fictional sample reports to preview automated range visualization."
                ],
            }

        biomarkers = _parse_known_markers_from_text(extracted_text)
        abnormal = [b for b in biomarkers if b["status"] != "Within Reference"]
        return {
            "report_title": filename,
            "extraction_mode": "Real PDF Text Extraction (pypdf)",
            "ocr_status": f"Extracted {len(extracted_text)} characters from {len(reader.pages)} PDF page(s).",
            "extracted_text": extracted_text[:3000],
            "biomarkers": biomarkers,
            "abnormal_count": len(abnormal),
            "doctor_questions": (
                [b["doctor_question"] for b in abnormal]
                if abnormal
                else [
                    "No recognized sample biomarkers crossed reference limits in extracted text; review the full report with your clinician."
                ]
            ),
        }

    # Image upload (JPG / PNG)
    try:
        with Image.open(BytesIO(file_bytes)) as img:
            width, height = img.size
            img_format = img.format or "Image"
    except Exception as exc:
        raise ValueError(f"Could not read uploaded report image '{filename}': {exc}") from exc

    return {
        "report_title": filename,
        "extraction_mode": "Image Uploaded (OCR Engine Not Active)",
        "ocr_status": (
            f"Verified {img_format} report image ({width}×{height} px). Automated image OCR is not "
            "enabled in this local exhibition environment, so no laboratory values were invented."
        ),
        "extracted_text": "",
        "biomarkers": [],
        "abnormal_count": 0,
        "doctor_questions": [
            "Try a text-based PDF report or load one of the fictional sample reports above to explore range highlighting."
        ],
    }
