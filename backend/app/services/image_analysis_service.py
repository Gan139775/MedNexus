"""X-Ray AI Analyzer educational service: real file/metadata inspection + labelled simulation."""

from io import BytesIO
from typing import Any
from PIL import Image

SAMPLE_IMAGING_CASES: dict[str, dict[str, Any]] = {
    "sample-chest-xray": {
        "modality": "Chest X-Ray (PA View – Educational Sample)",
        "dimensions": "1024 × 1024 px",
        "format": "PNG (Simulated Sample)",
        "simulated_observations": [
            {"region": "Lung Fields", "observation": "Educational demonstration of symmetric aeration markers.", "confidence_label": "Simulated Teaching Overlay"},
            {"region": "Cardiac Silhouette", "observation": "Demonstrates cardiothoracic ratio measurement landmarks.", "confidence_label": "Simulated Teaching Overlay"},
            {"region": "Costophrenic Angles", "observation": "Shows anatomical landmark segmentation boundaries.", "confidence_label": "Simulated Teaching Overlay"},
        ],
        "explanation": (
            "In clinical radiology AI, convolutional or vision-transformer models inspect grayscale pixel "
            "distributions across lung zones and mediastinal borders to flag regions for radiologist review."
        ),
    },
    "sample-brain-mri": {
        "modality": "Brain MRI (Axial T2 – Educational Sample)",
        "dimensions": "512 × 512 px",
        "format": "PNG (Simulated Sample)",
        "simulated_observations": [
            {"region": "Ventricular System", "observation": "Illustrates CSF space symmetry comparison in axial slices.", "confidence_label": "Simulated Teaching Overlay"},
            {"region": "Cortical Sulci", "observation": "Demonstrates tissue contrast segmentation between gray and white matter.", "confidence_label": "Simulated Teaching Overlay"},
        ],
        "explanation": (
            "MRI AI pipelines analyze multi-sequence volumetric slices (T1, T2, FLAIR) and rely on DICOM "
            "metadata for slice thickness and orientation."
        ),
    },
}


def inspect_medical_image(file_bytes: bytes | None, filename: str, sample_id: str | None = None) -> dict[str, Any]:
    """Validate uploaded image or sample ID, extract real metadata, and return educational simulation."""
    if sample_id and sample_id in SAMPLE_IMAGING_CASES and not file_bytes:
        sample = SAMPLE_IMAGING_CASES[sample_id]
        return {
            "source_type": "sample_case",
            "filename": sample_id,
            "metadata": {
                "format": sample["format"],
                "dimensions": sample["dimensions"],
                "modality_hint": sample["modality"],
                "dicom_header_detected": False,
            },
            "simulated_observations": sample["simulated_observations"],
            "explanation": sample["explanation"],
            "pipeline_stages": [
                "1. Input validation & metadata inspection",
                "2. Grayscale normalization & orientation check",
                "3. Educational simulation overlay (no live diagnostic model loaded)",
            ],
        }

    if not file_bytes:
        raise ValueError("No image file or sample scan was provided.")

    lower_name = filename.lower()
    size_kb = round(len(file_bytes) / 1024.0, 2)

    # Check DICOM (.dcm) magic header at byte offset 128 ("DICM")
    if lower_name.endswith(".dcm"):
        has_dicm_magic = len(file_bytes) > 132 and file_bytes[128:132] == b"DICM"
        return {
            "source_type": "uploaded_dicom",
            "filename": filename,
            "metadata": {
                "format": "DICOM (.dcm)",
                "file_size_kb": size_kb,
                "dicom_header_detected": has_dicm_magic,
                "dimensions": "Encoded inside DICOM PixelData tags",
                "modality_hint": "DICOM Medical Study",
            },
            "simulated_observations": [
                {
                    "region": "DICOM Container Check",
                    "observation": (
                        "Valid 'DICM' preamble detected at byte 128."
                        if has_dicm_magic
                        else "File has .dcm extension without standard 128-byte DICM preamble."
                    ),
                    "confidence_label": "Real File Header Check",
                },
                {
                    "region": "Educational AI Overlay",
                    "observation": "Pixel-level diagnostic inference is disabled in this exhibition environment.",
                    "confidence_label": "Educational Simulation",
                },
            ],
            "explanation": (
                "DICOM files store 12–16 bit grayscale pixel matrices alongside patient and scanner tags. "
                "This demo verifies the DICOM container signature without fabricating diagnostic findings."
            ),
            "pipeline_stages": [
                "1. Binary preamble check ('DICM' signature)",
                "2. File size & safety verification",
                "3. Educational simulation explanation (no clinical diagnosis generated)",
            ],
        }

    # Standard raster image inspection via Pillow
    try:
        with Image.open(BytesIO(file_bytes)) as img:
            img_format = img.format or "Unknown"
            width, height = img.size
            color_mode = img.mode
    except Exception as exc:
        raise ValueError(f"Unable to read uploaded image file '{filename}': {exc}") from exc

    return {
        "source_type": "uploaded_raster",
        "filename": filename,
        "metadata": {
            "format": img_format,
            "dimensions": f"{width} × {height} px",
            "color_mode": color_mode,
            "file_size_kb": size_kb,
            "dicom_header_detected": False,
        },
        "simulated_observations": [
            {
                "region": "Image Quality & Format Inspection",
                "observation": f"Verified {img_format} image ({width}×{height} px, mode {color_mode}, {size_kb} KB).",
                "confidence_label": "Real File Metadata",
            },
            {
                "region": "Educational Simulation Notice",
                "observation": (
                    "No clinical radiology neural network is running in this demo; anatomical findings "
                    "are not fabricated from arbitrary uploaded images."
                ),
                "confidence_label": "Educational Simulation",
            },
        ],
        "explanation": (
            "This MedNexus AI demonstration reads genuine image dimensions and color depth from your upload, "
            "then explains how validated medical imaging AI systems require calibrated DICOM datasets and "
            "radiologist supervision."
        ),
        "pipeline_stages": [
            "1. Verified raster image format & pixel dimensions via Pillow",
            "2. Checked grayscale/RGB channel characteristics",
            "3. Displayed educational simulation guardrails (never fabricates diagnoses)",
        ],
    }
