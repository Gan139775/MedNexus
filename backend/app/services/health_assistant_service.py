"""MediMatch AI educational service: unified medicine, sample lab, and symptom info."""

from typing import Any
from app.services.medicine_service import analyze_medicine_info
from app.services.report_analysis_service import analyze_medical_report

SYMPTOM_EDUCATIONAL_TOPICS: dict[str, dict[str, Any]] = {
    "fever": {
        "topic": "Fever & Body Temperature Elevation",
        "general_context": "Fever is commonly an immune response to viral or bacterial triggers.",
        "red_flags": "Seek urgent medical care for fever > 39.4°C (103°F), stiff neck, confusion, rash, or persistent fever > 3 days.",
        "prep_questions": "Note peak temperature, duration, and any medicines already taken.",
    },
    "cough": {
        "topic": "Cough & Respiratory Symptoms",
        "general_context": "Can accompany upper respiratory infections, allergies, reflux, or airway irritation.",
        "red_flags": "Seek urgent care for shortness of breath, chest pain, coughing blood, or bluish lips.",
        "prep_questions": "Track whether cough is dry or productive and whether triggers vary day vs. night.",
    },
    "headache": {
        "topic": "Headache",
        "general_context": "Often tension-related, dehydration-related, or migraine, though secondary causes exist.",
        "red_flags": "Seek emergency care for sudden 'thunderclap' headache, vision loss, weakness, or fever with neck stiffness.",
        "prep_questions": "Record onset pattern, location, hydration, and light/sound sensitivity.",
    },
    "fatigue": {
        "topic": "Persistent Fatigue",
        "general_context": "May relate to sleep quality, anemia, thyroid balance, stress, or metabolic factors.",
        "red_flags": "Seek prompt evaluation if accompanied by fainting, chest discomfort, or unexplained weight change.",
        "prep_questions": "Discuss sleep duration, diet, and recent lab panels (such as CBC or TSH) with your physician.",
    },
}


def run_health_assistant(
    medicine_query: str,
    prescription_text: str,
    symptoms: list[str],
    sample_lab_id: str,
    image_filename: str,
) -> dict[str, Any]:
    """Combine medicine info, image-identification safety guard, sample lab context, and symptom education."""
    med_result = (
        analyze_medicine_info(medicine_query, prescription_text)
        if (medicine_query.strip() or prescription_text.strip())
        else None
    )

    lab_result = (
        analyze_medical_report(None, "", sample_lab_id)
        if sample_lab_id
        else None
    )

    symptom_guides = [
        SYMPTOM_EDUCATIONAL_TOPICS[s.lower()]
        for s in symptoms
        if s.lower() in SYMPTOM_EDUCATIONAL_TOPICS
    ]

    image_safety_notice = None
    if image_filename.strip():
        image_safety_notice = (
            f"Uploaded image '{image_filename}' recorded for workflow preview only. "
            "CRITICAL SAFETY RULE: Medicine identity must NEVER be confirmed from tablet, capsule, "
            "or package appearance alone—always verify printed batch labels, blister strip text, and "
            "pharmacy dispensing records."
        )

    return {
        "medicine_section": med_result,
        "image_safety_notice": image_safety_notice,
        "sample_lab_section": lab_result,
        "symptom_education": symptom_guides,
        "autonomous_diagnosis_policy": (
            "MediMatch AI demonstration provides educational health literacy only. It does not diagnose "
            "conditions or recommend treatments."
        ),
    }
