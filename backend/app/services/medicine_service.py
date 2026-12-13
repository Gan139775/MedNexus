"""OneGram AI educational service: fictional/reference medicine & safety assistant."""

from typing import Any

# Fictional / educational reference medicine catalog (clearly marked non-real pricing)
REFERENCE_MEDICINES: list[dict[str, Any]] = [
    {
        "id": "med-ref-01",
        "brand_name": "ParaCare 500 (Sample Brand)",
        "generic_name": "Paracetamol / Acetaminophen 500 mg",
        "therapeutic_class": "Analgesic & Antipyretic",
        "common_uses": "Educational reference: mild-to-moderate fever and pain management.",
        "standard_notes": "Review total daily intake across combination cold/flu products.",
        "safety_warnings": [
            "Excess cumulative dosing may strain liver function.",
            "Avoid combining multiple products containing the same active salt.",
            "Consult a physician if fever persists beyond 48–72 hours.",
        ],
        "reference_prices_fictional": [
            {"label": "Sample Brand Pack (10 tabs)", "price_inr": "₹28.00 (Fictional Sample)"},
            {"label": "Generic Reference A (10 tabs)", "price_inr": "₹11.00 (Fictional Sample)"},
            {"label": "Generic Reference B (10 tabs)", "price_inr": "₹13.50 (Fictional Sample)"},
        ],
        "generic_alternatives": [
            {"name": "Acetaminophen 500 mg USP (Reference)", "equivalence": "Same active salt & strength", "note": "Verify manufacturer quality with pharmacist"},
            {"name": "Paracetamol IP 500 mg (Reference)", "equivalence": "Same active salt & strength", "note": "Check excipient allergies if sensitive"},
        ],
        "interactions": ["Warfarin (monitor INR on prolonged high-dose use)", "Alcohol (increases hepatic risk)"],
        "keywords": ["paracetamol", "acetaminophen", "paracare", "pcm", "500"],
    },
    {
        "id": "med-ref-02",
        "brand_name": "AmoxiSafe 500 (Sample Brand)",
        "generic_name": "Amoxicillin 500 mg",
        "therapeutic_class": "Beta-Lactam Antibiotic (Penicillin)",
        "common_uses": "Educational reference: clinician-prescribed bacterial infections.",
        "standard_notes": "Prescription-only antibiotic; complete prescribed duration only under doctor advice.",
        "safety_warnings": [
            "Strictly contraindicated in patients with penicillin hypersensitivity.",
            "Do not self-medicate antibiotics for viral colds or sore throats.",
            "Seek immediate care if rash, wheezing, or facial swelling develops.",
        ],
        "reference_prices_fictional": [
            {"label": "Sample Brand Strip (10 caps)", "price_inr": "₹94.00 (Fictional Sample)"},
            {"label": "Generic Reference A (10 caps)", "price_inr": "₹42.00 (Fictional Sample)"},
            {"label": "Generic Reference B (10 caps)", "price_inr": "₹48.00 (Fictional Sample)"},
        ],
        "generic_alternatives": [
            {"name": "Amoxicillin Trihydrate 500 mg (Reference)", "equivalence": "Same active salt & strength", "note": "Requires valid prescription"},
        ],
        "interactions": ["Methotrexate (reduced renal clearance)", "Oral anticoagulants (monitor bleeding parameters)"],
        "keywords": ["amoxicillin", "amoxisafe", "amox", "antibiotic"],
    },
    {
        "id": "med-ref-03",
        "brand_name": "MetoNorm 500 SR (Sample Brand)",
        "generic_name": "Metformin Hydrochloride 500 mg (Sustained Release)",
        "therapeutic_class": "Biguanide Antihyperglycemic",
        "common_uses": "Educational reference: blood glucose regulation in type 2 diabetes management.",
        "standard_notes": "Usually taken with meals as directed by an endocrinologist or physician.",
        "safety_warnings": [
            "Assess renal function (eGFR) periodically before and during therapy.",
            "Inform radiology teams prior to iodinated contrast imaging procedures.",
            "Report persistent GI upset, unusual fatigue, or dizziness to your doctor.",
        ],
        "reference_prices_fictional": [
            {"label": "Sample Brand SR (15 tabs)", "price_inr": "₹62.00 (Fictional Sample)"},
            {"label": "Generic SR Reference A (15 tabs)", "price_inr": "₹24.00 (Fictional Sample)"},
            {"label": "Generic SR Reference B (15 tabs)", "price_inr": "₹29.00 (Fictional Sample)"},
        ],
        "generic_alternatives": [
            {"name": "Metformin SR 500 mg (Reference)", "equivalence": "Same sustained-release salt", "note": "Do not crush or split SR tablets"},
        ],
        "interactions": ["Iodinated contrast media (temporary hold protocol)", "Excess alcohol (lactic acidosis risk)"],
        "keywords": ["metformin", "metonorm", "diabetes", "sr"],
    },
    {
        "id": "med-ref-04",
        "brand_name": "AtorvaShield 10 (Sample Brand)",
        "generic_name": "Atorvastatin 10 mg",
        "therapeutic_class": "HMG-CoA Reductase Inhibitor (Statin)",
        "common_uses": "Educational reference: lipid profile and cardiovascular risk management.",
        "standard_notes": "Typically taken once daily alongside lifestyle and dietary guidance.",
        "safety_warnings": [
            "Report unexplained muscle pain, tenderness, or weakness promptly.",
            "Contraindicated during pregnancy and breastfeeding.",
            "Limit large quantities of grapefruit juice due to metabolism effects.",
        ],
        "reference_prices_fictional": [
            {"label": "Sample Brand (15 tabs)", "price_inr": "₹110.00 (Fictional Sample)"},
            {"label": "Generic Reference A (15 tabs)", "price_inr": "₹36.00 (Fictional Sample)"},
            {"label": "Generic Reference B (15 tabs)", "price_inr": "₹41.00 (Fictional Sample)"},
        ],
        "generic_alternatives": [
            {"name": "Atorvastatin Calcium 10 mg (Reference)", "equivalence": "Same active salt & strength", "note": "Confirm dose strength on label"},
        ],
        "interactions": ["Clarithromycin / strong CYP3A4 inhibitors", "Gemfibrozil (myopathy risk)"],
        "keywords": ["atorvastatin", "atorvashield", "statin", "cholesterol"],
    },
]


def analyze_medicine_info(medicine_query: str, prescription_text: str) -> dict[str, Any]:
    """Match medicine queries or prescription snippets against fictional reference data."""
    combined = f"{medicine_query} {prescription_text}".lower().strip()
    matches = []

    for item in REFERENCE_MEDICINES:
        if any(kw in combined for kw in item["keywords"]):
            matches.append(item)

    parsed_lines = [
        line.strip()
        for line in prescription_text.splitlines()
        if line.strip()
    ]

    interaction_alerts = []
    if len(matches) >= 2:
        interaction_alerts.append(
            "Multiple reference medicines detected in input. Always verify active ingredients "
            "and spacing instructions with a licensed pharmacist or physician."
        )
    if "warfarin" in combined and any(m["id"] == "med-ref-01" for m in matches):
        interaction_alerts.append(
            "Educational Flag: Prolonged high-dose Paracetamol + Warfarin requires INR monitoring."
        )
    if "alcohol" in combined and any(m["id"] in ("med-ref-01", "med-ref-03") for m in matches):
        interaction_alerts.append(
            "Educational Flag: Alcohol combined with hepatic or metabolic medications increases adverse-event risk."
        )

    return {
        "query": medicine_query,
        "parsed_prescription_lines": parsed_lines,
        "matched_count": len(matches),
        "medicines": matches,
        "interaction_alerts": interaction_alerts,
        "note": (
            "All prices, brand names, and comparisons above use fictional/reference educational data "
            "to demonstrate OneGram AI workflows without fabricating real pharmacy pricing."
        ),
    }
