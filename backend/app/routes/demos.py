"""API routes for the five interactive educational demonstrations."""

from fastapi import APIRouter, File, Form, HTTPException, UploadFile
from app.models.database import log_demo_run
from app.schemas.tool_schemas import (
    ClinicalSupportRequest,
    DemoResponse,
    HealthAssistantRequest,
    MedicineInfoRequest,
)
from app.services.clinical_support_service import evaluate_clinical_support
from app.services.health_assistant_service import run_health_assistant
from app.services.image_analysis_service import inspect_medical_image
from app.services.medicine_service import analyze_medicine_info
from app.services.report_analysis_service import analyze_medical_report
from app.utils.config import settings

router = APIRouter(prefix="/api", tags=["Interactive Demos"])

ALLOWED_IMAGE_EXTENSIONS = (".jpg", ".jpeg", ".png", ".dcm")
ALLOWED_REPORT_EXTENSIONS = (".pdf", ".jpg", ".jpeg", ".png")


@router.post("/medicine-information", response_model=DemoResponse)
def demo_medicine_information(payload: MedicineInfoRequest) -> DemoResponse:
    """OneGram AI educational demo endpoint."""
    if not payload.medicine_query.strip() and not payload.prescription_text.strip():
        raise HTTPException(status_code=400, detail="Enter a medicine name or prescription text.")

    result = analyze_medicine_info(payload.medicine_query, payload.prescription_text)
    log_demo_run("onegram-ai", "medicine-information")
    return DemoResponse(
        tool_id="onegram-ai",
        is_educational_simulation=True,
        data_classification="Fictional / Educational Reference Data",
        disclaimer=(
            "Educational demonstration using fictional sample pricing and reference entries. "
            "Always confirm prescriptions and interactions with a licensed pharmacist or physician."
        ),
        result=result,
        warnings=result.get("interaction_alerts", []),
    )


@router.post("/clinical-support", response_model=DemoResponse)
def demo_clinical_support(payload: ClinicalSupportRequest) -> DemoResponse:
    """medThinks educational clinical decision-support endpoint."""
    result = evaluate_clinical_support(
        patient_age_years=payload.patient_age_years,
        weight_kg=payload.weight_kg,
        serum_creatinine_mg_dl=payload.serum_creatinine_mg_dl,
        sex=payload.sex,
        symptoms=payload.symptoms,
        current_medications=payload.current_medications,
        proposed_medicine=payload.proposed_medicine,
        clinical_notes=payload.clinical_notes,
    )
    log_demo_run("medthinks", "clinical-support")
    return DemoResponse(
        tool_id="medthinks",
        is_educational_simulation=True,
        data_classification="Transparent Sample Formulas & Educational Rules",
        disclaimer=(
            "Decision-support calculations are provided for academic demonstration only and must "
            "not replace qualified clinical evaluation or prescribing authority."
        ),
        result=result,
        warnings=[
            flag["rationale"]
            for flag in result["interaction_flags"]
            if flag["severity"] in ("High", "Critical")
        ],
    )


@router.post("/medical-image-analysis", response_model=DemoResponse)
async def demo_medical_image_analysis(
    file: UploadFile | None = File(default=None),
    sample_id: str | None = Form(default=None),
) -> DemoResponse:
    """X-Ray AI Analyzer educational demo endpoint."""
    file_bytes: bytes | None = None
    filename = ""

    if file is not None and file.filename:
        filename = file.filename
        if not filename.lower().endswith(ALLOWED_IMAGE_EXTENSIONS):
            raise HTTPException(
                status_code=400,
                detail="Unsupported image format. Please upload JPG, JPEG, PNG, or DICOM (.dcm).",
            )
        file_bytes = await file.read()
        if len(file_bytes) > settings.MAX_UPLOAD_BYTES:
            raise HTTPException(status_code=413, detail="Uploaded file exceeds 10 MB limit.")

    try:
        result = inspect_medical_image(file_bytes, filename, sample_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    log_demo_run("xray-ai-analyzer", "medical-image-analysis")
    return DemoResponse(
        tool_id="xray-ai-analyzer",
        is_educational_simulation=True,
        data_classification="Real File Metadata + Educational Simulation Overlay",
        disclaimer=(
            "Educational Simulation Only: No validated clinical radiology AI model is attached. "
            "Never treat simulated overlays as a medical diagnosis."
        ),
        result=result,
        warnings=[],
    )


@router.post("/report-analysis", response_model=DemoResponse)
async def demo_report_analysis(
    file: UploadFile | None = File(default=None),
    sample_id: str | None = Form(default=None),
) -> DemoResponse:
    """Healvio educational report analysis endpoint."""
    file_bytes: bytes | None = None
    filename = ""

    if file is not None and file.filename:
        filename = file.filename
        if not filename.lower().endswith(ALLOWED_REPORT_EXTENSIONS):
            raise HTTPException(
                status_code=400,
                detail="Unsupported report format. Please upload PDF, JPG, JPEG, or PNG.",
            )
        file_bytes = await file.read()
        if len(file_bytes) > settings.MAX_UPLOAD_BYTES:
            raise HTTPException(status_code=413, detail="Uploaded file exceeds 10 MB limit.")

    try:
        result = analyze_medical_report(file_bytes, filename, sample_id)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    log_demo_run("healvio", "report-analysis")
    return DemoResponse(
        tool_id="healvio",
        is_educational_simulation=result.get("extraction_mode") != "Real PDF Text Extraction (pypdf)",
        data_classification=result.get("extraction_mode", "Educational Simulation"),
        disclaimer=(
            "Extracted PDF text vs. fictional sample data are explicitly labelled. "
            "Discuss all laboratory results with a qualified physician."
        ),
        result=result,
        warnings=[],
    )


@router.post("/health-assistant", response_model=DemoResponse)
def demo_health_assistant(payload: HealthAssistantRequest) -> DemoResponse:
    """MediMatch AI educational medicine and health assistant endpoint."""
    if (
        not payload.medicine_query.strip()
        and not payload.prescription_text.strip()
        and not payload.symptoms
        and not payload.sample_lab_id
        and not payload.image_filename.strip()
    ):
        raise HTTPException(
            status_code=400,
            detail="Provide a medicine search, prescription text, image, sample lab, or symptom selection.",
        )

    result = run_health_assistant(
        medicine_query=payload.medicine_query,
        prescription_text=payload.prescription_text,
        symptoms=payload.symptoms,
        sample_lab_id=payload.sample_lab_id,
        image_filename=payload.image_filename,
    )
    log_demo_run("medimatch-ai", "health-assistant")
    warnings = []
    if result.get("image_safety_notice"):
        warnings.append(result["image_safety_notice"])

    return DemoResponse(
        tool_id="medimatch-ai",
        is_educational_simulation=True,
        data_classification="Educational Health Literacy Simulation",
        disclaimer=(
            "This assistant does not provide autonomous medical diagnosis or treatment plans, "
            "and never identifies medicines from appearance alone."
        ),
        result=result,
        warnings=warnings,
    )
