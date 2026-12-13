"""Catalog of the five medical AI tools featured in MedNexus AI."""

TOOLS_CATALOG: list[dict] = [
    {
        "id": "onegram-ai",
        "name": "OneGram AI",
        "category": "Medicine Information & Safety",
        "website": "https://onegram.ai/",
        "purpose": "Medicine information and safety assistant.",
        "short_description": (
            "Helps users understand prescriptions, check potential drug interactions, "
            "explore generic equivalents, and compare medicine pricing and safety guidance."
        ),
        "functional_areas": [
            "Prescription reading",
            "Drug interaction checking",
            "Generic medicine alternatives",
            "Medicine price comparison",
            "Medicine information and safety",
        ],
        "demo_title": "Medicine Information Assistant",
        "primary_icon": "Pill",
        "supporting_icons": ["Tablets", "ShieldCheck", "Search", "Tags"],
        "accent_color": "#2764D8",
        "overview": (
            "OneGram AI focuses on medication literacy and pharmacy transparency. "
            "It assists patients and caregivers in decoding prescription terms, checking "
            "known active-ingredient interactions, and reviewing generic composition options."
        ),
        "how_it_works": [
            "Parses medicine names or prescription text into standardized active ingredients.",
            "Cross-references structured pharmacology knowledge bases for contraindications and warnings.",
            "Maps branded formulations to equivalent generic salt compositions.",
            "Presents safety checklists and cost-comparison context for pharmacist verification.",
        ],
        "healthcare_applications": [
            "Improving patient adherence through clear medication instructions.",
            "Reducing avoidable polypharmacy risks by flagging overlapping active salts.",
            "Supporting affordable care discussions via generic bioequivalent awareness.",
        ],
        "benefits": [
            "Makes complex prescription abbreviations easier to read.",
            "Highlights high-level safety precautions before pharmacy pickup.",
            "Encourages informed conversations with doctors and pharmacists.",
        ],
        "limitations": [
            "Cannot replace licensed pharmacist verification of prescription authenticity.",
            "Regional brand availability and real-time pharmacy prices vary continuously.",
            "Individual allergy and organ-function context must be evaluated by a clinician.",
        ],
        "verified_capabilities": [
            "Medicine information and safety reference",
            "Prescription reading assistance",
            "Drug interaction & generic alternative exploration",
        ],
        "mednexus_demo_features": [
            "Fictional/reference medicine search & prescription text parser",
            "Simulated generic comparison & reference cost table",
            "Rule-based interaction alert & safety guidance card",
        ],
    },
    {
        "id": "medthinks",
        "name": "medThinks",
        "category": "Clinical Decision Support",
        "website": "https://medthinks.com/",
        "purpose": "Clinical decision-support platform.",
        "short_description": (
            "Supports structured prescription safety reviews, drug interaction analysis, "
            "transparent dose calculations, and clinical risk assessment workflows."
        ),
        "functional_areas": [
            "Prescription safety checks",
            "Drug interaction analysis",
            "Dose calculations",
            "Clinical risk assessment",
            "Treatment-planning support",
        ],
        "demo_title": "Clinical Decision Support Dashboard",
        "primary_icon": "Stethoscope",
        "supporting_icons": ["BrainCircuit", "ClipboardCheck", "Activity", "Calculator"],
        "accent_color": "#0F9F92",
        "overview": (
            "medThinks is oriented toward structured clinical decision support. "
            "By combining patient parameters, medication lists, and established clinical formulas, "
            "decision-support tools help clinicians spot dosing outliers and risk factors early."
        ),
        "how_it_works": [
            "Collects structured clinical inputs such as age, weight, renal markers, and current drugs.",
            "Applies transparent physiological equations (e.g., renal clearance estimation) and rule checks.",
            "Evaluates proposed medications against active regimens for interaction patterns.",
            "Generates a structured review summary for clinician sign-off.",
        ],
        "healthcare_applications": [
            "Pre-prescribing safety double-checks in outpatient and ward settings.",
            "Weight-based and renal-adjusted dose awareness training.",
            "Standardizing clinical risk communication across care teams.",
        ],
        "benefits": [
            "Makes calculation formulas and safety rules explicit and auditable.",
            "Reduces manual arithmetic errors during clinical reviews.",
            "Organizes multi-factor patient risk signals into one view.",
        ],
        "limitations": [
            "Decision-support outputs are advisory and never override physician judgment.",
            "Formulas like Cockcroft-Gault have known limitations in extreme body weights or acute kidney injury.",
            "Requires accurate, up-to-date laboratory and clinical history inputs.",
        ],
        "verified_capabilities": [
            "Prescription safety & drug interaction analysis",
            "Dose calculation & clinical risk assessment concepts",
            "Treatment-planning support workflow",
        ],
        "mednexus_demo_features": [
            "Fictional patient scenario & symptom/clinical parameter form",
            "Transparent Cockcroft-Gault CrCl & sample mg/kg dose math display",
            "Rule-based risk stratification & structured decision-support brief",
        ],
    },
    {
        "id": "xray-ai-analyzer",
        "name": "X-Ray AI Analyzer",
        "category": "Medical Imaging AI",
        "website": "https://x-rayanalyzer.com/",
        "purpose": "AI-based medical image analysis.",
        "short_description": (
            "Demonstrates AI-assisted interpretation workflows across X-ray, CT, MRI, and "
            "ultrasound imaging with structured visualization and educational explanations."
        ),
        "functional_areas": [
            "X-ray analysis",
            "CT scan analysis",
            "MRI analysis",
            "Ultrasound analysis",
            "Medical image visualization",
            "Structured findings and explanations",
        ],
        "demo_title": "Medical Image Analysis Interface",
        "primary_icon": "ScanLine",
        "supporting_icons": ["Scan", "Image", "Microscope", "Layers"],
        "accent_color": "#142B4A",
        "overview": (
            "X-Ray AI Analyzer illustrates how computer vision models assist radiology workflows. "
            "Modern imaging AI highlights regions of interest, extracts image quality metrics, "
            "and formats structured observations to support radiologist review."
        ),
        "how_it_works": [
            "Accepts standard medical or raster image formats (JPG, PNG, and DICOM header inspection).",
            "Validates image dimensions, contrast range, and modality metadata.",
            "Runs multi-stage visual feature extraction in real clinical deployments (simulated here).",
            "Outputs structured region observations with plain-language educational context.",
        ],
        "healthcare_applications": [
            "Radiology triage and queue prioritization in high-volume clinics.",
            "Medical student education on anatomical landmarks and imaging modalities.",
            "Second-reader visual aids paired with certified radiologist sign-off.",
        ],
        "benefits": [
            "Accelerates structured reporting terminology understanding.",
            "Helps visualize how AI pipelines inspect pixel metadata and regions.",
            "Supports teaching scenarios without exposing real patient scans.",
        ],
        "limitations": [
            "Unvalidated educational demos must never be used for clinical diagnosis.",
            "Standard JPG/PNG screenshots lose 12–16 bit DICOM grayscale diagnostic depth.",
            "AI models can miss subtle lesions or produce false positives without clinical context.",
        ],
        "verified_capabilities": [
            "X-ray, CT, MRI, and Ultrasound AI analysis focus",
            "Medical image visualization & structured explanations",
        ],
        "mednexus_demo_features": [
            "Real JPG/PNG/DICOM file validation and pixel metadata inspection",
            "Interactive scan preview with contrast/zoom controls",
            "Clearly labelled Educational Simulation findings & modality walkthrough",
        ],
    },
    {
        "id": "healvio",
        "name": "Healvio",
        "category": "Medical Report & Lab Analysis",
        "website": "https://www.healvio.app/",
        "purpose": "Medical report analysis platform.",
        "short_description": (
            "Extracts laboratory values from blood and diagnostic reports, highlights out-of-range "
            "biomarkers, and translates results into plain-language summaries and doctor questions."
        ),
        "functional_areas": [
            "Blood report analysis",
            "Laboratory report analysis",
            "Highlight abnormal values",
            "Explain laboratory results",
            "Present medical information in simple language",
        ],
        "demo_title": "AI Medical Report Analysis Interface",
        "primary_icon": "FileHeart",
        "supporting_icons": ["FileText", "FileSearch", "ChartLine", "Activity"],
        "accent_color": "#2764D8",
        "overview": (
            "Healvio bridges the gap between dense diagnostic PDFs and patient comprehension. "
            "By combining OCR text extraction with reference-range comparison, it helps patients "
            "prepare meaningful questions before their follow-up consultation."
        ),
        "how_it_works": [
            "Ingests uploaded PDF or image laboratory reports.",
            "Extracts text via PDF text parsing or OCR workflows.",
            "Matches recognized test names against standard reference intervals.",
            "Generates visual range bars, plain-language biomarker notes, and doctor discussion prompts.",
        ],
        "healthcare_applications": [
            "Empowering patients to read routine CBC, lipid, or metabolic panels.",
            "Highlighting out-of-range metrics that warrant timely clinician review.",
            "Improving consultation efficiency with structured follow-up questions.",
        ],
        "benefits": [
            "Transforms intimidating lab tables into clear visual range indicators.",
            "Clearly separates what was extracted from what requires clinical correlation.",
            "Encourages proactive, prepared doctor-patient conversations.",
        ],
        "limitations": [
            "Reference ranges differ across laboratories, ages, and testing assays.",
            "OCR can misread smudged scans, tables, or handwritten annotations.",
            "A single out-of-range lab value is never a standalone diagnosis.",
        ],
        "verified_capabilities": [
            "Blood and laboratory report analysis",
            "Abnormal value highlighting & simple-language explanations",
        ],
        "mednexus_demo_features": [
            "Real PDF text extraction (via pypdf) + honest OCR simulation for images",
            "Fictional sample lab report presets with reference-range bar charts",
            "Clear distinction between extracted vs. simulated values + doctor questions",
        ],
    },
    {
        "id": "medimatch-ai",
        "name": "MediMatch AI",
        "category": "Medicine & Health Assistant",
        "website": "https://medimatchai.in/",
        "purpose": "Medicine and health assistant.",
        "short_description": (
            "Combines prescription reading, medicine reference lookup, generic comparison, "
            "sample lab review, and symptom-based educational health guidance."
        ),
        "functional_areas": [
            "Prescription reading",
            "Medicine identification",
            "Generic medicine comparison",
            "Laboratory report analysis",
            "Symptom-based information",
            "Health assistance",
        ],
        "demo_title": "Medicine and Health Assistant",
        "primary_icon": "HeartPulse",
        "supporting_icons": ["Pill", "Search", "MessageCircle", "ClipboardList"],
        "accent_color": "#0F9F92",
        "overview": (
            "MediMatch AI brings together consumer medication guidance and general health literacy "
            "in one assistant experience—covering prescription comprehension, generic comparison, "
            "sample report context, and symptom-related educational topics."
        ),
        "how_it_works": [
            "Accepts medicine queries, prescription text, packaging images, or symptom selections.",
            "Retrieves verified educational medication monographs and generic equivalents.",
            "Pairs uploaded package image checks with strict label-verification warnings.",
            "Organizes symptom context and red-flag care-seeking guidance responsibly.",
        ],
        "healthcare_applications": [
            "Patient-facing medication education and caregiver support.",
            "Pre-visit symptom organization and health literacy.",
            "Comparing active-ingredient equivalents across generic formulations.",
        ],
        "benefits": [
            "Unifies medicine, lab, and symptom education in a single guided workflow.",
            "Reinforces safe verification habits rather than guesswork.",
            "Promotes timely professional care for red-flag symptoms.",
        ],
        "limitations": [
            "Medicine identity must NEVER be confirmed from pill or package appearance alone.",
            "Does not provide autonomous medical diagnosis or treatment prescriptions.",
            "Emergency symptoms always require immediate urgent medical attention.",
        ],
        "verified_capabilities": [
            "Prescription reading & medicine information",
            "Generic medicine comparison & lab/symptom health assistance",
        ],
        "mednexus_demo_features": [
            "Multi-tab assistant: Medicine Lookup, Prescription/Image Check, Sample Lab & Symptom Info",
            "Explicit safety guardrails refusing autonomous diagnosis or visual-only pill ID",
            "Structured care-preparation summary for patients",
        ],
    },
]
