"""medThinks educational service: transparent clinical decision-support rules."""

from typing import Any


def evaluate_clinical_support(
    patient_age_years: int,
    weight_kg: float,
    serum_creatinine_mg_dl: float,
    sex: str,
    symptoms: list[str],
    current_medications: list[str],
    proposed_medicine: str,
    clinical_notes: str,
) -> dict[str, Any]:
    """Run transparent educational formulas (Cockcroft-Gault & sample mg/kg math) and rule checks."""
    # Transparent Cockcroft-Gault Creatinine Clearance formula:
    # CrCl = ((140 - age) * weight_kg) / (72 * SCr) * (0.85 if female else 1.0)
    sex_factor = 0.85 if sex == "female" else 1.0
    raw_crcl = ((140 - patient_age_years) * weight_kg) / (72.0 * serum_creatinine_mg_dl)
    crcl_ml_min = round(raw_crcl * sex_factor, 1)

    if crcl_ml_min >= 60:
        renal_band = "Normal / Mildly Reduced (>= 60 mL/min)"
        renal_risk = "Low"
    elif crcl_ml_min >= 30:
        renal_band = "Moderate Reduction (30–59 mL/min)"
        renal_risk = "Moderate"
    else:
        renal_band = "Severe Reduction (< 30 mL/min)"
        renal_risk = "High"

    # Transparent sample weight-based reference dose illustration (educational only)
    # Example reference rule: 15 mg/kg single-dose educational calculation capped at 1000 mg
    sample_mg_per_kg = 15.0
    uncapped_dose = round(weight_kg * sample_mg_per_kg, 1)
    capped_dose = min(uncapped_dose, 1000.0)

    meds_lower = [m.lower() for m in current_medications]
    proposed_lower = proposed_medicine.lower()
    interaction_flags: list[dict[str, str]] = []

    if "warfarin" in " ".join(meds_lower) and ("nsaid" in proposed_lower or "ibuprofen" in proposed_lower):
        interaction_flags.append({
            "severity": "High",
            "pair": f"Current Warfarin + {proposed_medicine}",
            "rationale": "Combined anticoagulant and NSAID exposure elevates gastrointestinal bleeding risk.",
        })
    if "metformin" in " ".join(meds_lower) and crcl_ml_min < 30:
        interaction_flags.append({
            "severity": "High",
            "pair": "Metformin + CrCl < 30 mL/min",
            "rationale": "Standard clinical guidelines contraindicate metformin in severe renal impairment.",
        })
    if "amoxicillin" in proposed_lower and any("penicillin" in m or "allergy" in m for m in meds_lower):
        interaction_flags.append({
            "severity": "Critical",
            "pair": "Penicillin-class allergy note + Amoxicillin",
            "rationale": "Potential beta-lactam hypersensitivity cross-reactivity.",
        })
    if not interaction_flags:
        interaction_flags.append({
            "severity": "Info",
            "pair": "Sample Rule Set",
            "rationale": "No predefined sample rule conflicts triggered for the selected educational items; clinician verification still required.",
        })

    # Overall educational risk level
    risk_score = 1
    if renal_risk == "Moderate":
        risk_score += 1
    elif renal_risk == "High":
        risk_score += 2
    if any(f["severity"] in ("High", "Critical") for f in interaction_flags):
        risk_score += 2
    if any(s.lower() in ("chest pain", "shortness of breath", "confusion") for s in symptoms):
        risk_score += 2

    if risk_score >= 4:
        overall_risk = "High Review Priority"
    elif risk_score >= 2:
        overall_risk = "Moderate Review Priority"
    else:
        overall_risk = "Standard Review Priority"

    return {
        "patient_summary": {
            "age_years": patient_age_years,
            "weight_kg": weight_kg,
            "sex": sex,
            "serum_creatinine_mg_dl": serum_creatinine_mg_dl,
            "symptoms": symptoms,
            "current_medications": current_medications,
            "proposed_medicine": proposed_medicine,
            "clinical_notes": clinical_notes,
        },
        "calculations": {
            "cockcroft_gault": {
                "formula": "CrCl = [((140 - Age) × Weight_kg) / (72 × SCr)] × SexFactor",
                "sex_factor": sex_factor,
                "result_ml_min": crcl_ml_min,
                "renal_band": renal_band,
                "renal_risk": renal_risk,
            },
            "sample_weight_dose": {
                "formula": "Sample Reference Dose = min(Weight_kg × 15 mg/kg, 1000 mg cap)",
                "uncapped_mg": uncapped_dose,
                "capped_mg": capped_dose,
                "note": "Transparent arithmetic illustration only; not an individualized prescribing order.",
            },
        },
        "interaction_flags": interaction_flags,
        "overall_risk": overall_risk,
        "decision_support_checklist": [
            "Confirm weight, height, and current renal lab date before dosing.",
            "Verify complete allergy history and over-the-counter supplements.",
            "Apply institutional antimicrobial or formulary stewardship guidelines.",
        ],
    }
