/**
 * Complete catalog & educational metadata for the five featured medical AI tools.
 * Synced with backend/app/services/tools_catalog.py for seamless offline & online behavior.
 */

export const MEDICAL_TOOLS = [
  {
    id: 'onegram-ai',
    name: 'OneGram AI',
    category: 'Medicine Information & Safety',
    website: 'https://onegram.ai/',
    purpose: 'Medicine information and safety assistant.',
    shortDescription:
      'Helps users read prescriptions, check potential drug interactions, compare generic alternatives, and understand medicine safety guidance.',
    functionalAreas: [
      'Prescription reading',
      'Drug interaction checking',
      'Generic medicine alternatives',
      'Medicine price comparison',
      'Medicine information and safety',
    ],
    demoTitle: 'Medicine Information Assistant',
    demoRoute: '/demos?tool=onegram-ai',
    primaryIcon: 'Pill',
    supportingIcons: ['Tablets', 'ShieldCheck', 'Search', 'Tags'],
    accentColor: '#2764D8',
    accentBg: 'bg-blue-50',
    accentText: 'text-[#2764D8]',
    accentBorder: 'border-blue-200',
    inputType: 'Medicine Name / Prescription Text',
    expectedOutput: 'Active salt breakdown, interaction alerts, generic comparison & safety checklist',
    aiFunctionality: 'Medical entity extraction + pharmacology knowledge graph lookup',
    overview:
      'OneGram AI focuses on medication literacy and pharmacy transparency. It assists patients and caregivers in decoding prescription terms, checking known active-ingredient interactions, and reviewing generic composition options.',
    howItWorks: [
      'Parses medicine names or prescription text into standardized active ingredients.',
      'Cross-references structured pharmacology knowledge bases for contraindications and warnings.',
      'Maps branded formulations to equivalent generic salt compositions.',
      'Presents safety checklists and cost-comparison context for pharmacist verification.',
    ],
    healthcareApplications: [
      'Improving patient adherence through clear medication instructions.',
      'Reducing avoidable polypharmacy risks by flagging overlapping active salts.',
      'Supporting affordable care discussions via generic bioequivalent awareness.',
    ],
    benefits: [
      'Makes complex prescription abbreviations easier to read.',
      'Highlights high-level safety precautions before pharmacy pickup.',
      'Encourages informed conversations with doctors and pharmacists.',
    ],
    limitations: [
      'Cannot replace licensed pharmacist verification of prescription authenticity.',
      'Regional brand availability and real-time pharmacy prices vary continuously.',
      'Individual allergy and organ-function context must be evaluated by a clinician.',
    ],
    verifiedCapabilities: [
      'Medicine information and safety reference',
      'Prescription reading assistance',
      'Drug interaction & generic alternative exploration',
    ],
    mednexusDemoFeatures: [
      'Fictional/reference medicine search & prescription text parser',
      'Simulated generic comparison & clearly labelled fictional sample cost table',
      'Rule-based interaction alert & safety guidance card',
    ],
  },
  {
    id: 'medthinks',
    name: 'medThinks',
    category: 'Clinical Decision Support',
    website: 'https://medthinks.com/',
    purpose: 'Clinical decision-support platform.',
    shortDescription:
      'Supports prescription safety checks, drug interaction analysis, transparent dose calculations, and structured clinical risk assessment.',
    functionalAreas: [
      'Prescription safety checks',
      'Drug interaction analysis',
      'Dose calculations',
      'Clinical risk assessment',
      'Treatment-planning support',
    ],
    demoTitle: 'Clinical Decision Support Dashboard',
    demoRoute: '/demos?tool=medthinks',
    primaryIcon: 'Stethoscope',
    supportingIcons: ['BrainCircuit', 'ClipboardCheck', 'Activity', 'Calculator'],
    accentColor: '#0F9F92',
    accentBg: 'bg-teal-50',
    accentText: 'text-[#0F9F92]',
    accentBorder: 'border-teal-200',
    inputType: 'Patient Parameters, Symptoms & Medication Regimen',
    expectedOutput: 'Transparent Cockcroft-Gault / weight calculations, interaction flags & risk summary',
    aiFunctionality: 'Clinical rules engine + physiological calculation workflows',
    overview:
      'medThinks is oriented toward structured clinical decision support. By combining patient parameters, medication lists, and established clinical formulas, decision-support tools help clinicians spot dosing outliers and risk factors early.',
    howItWorks: [
      'Collects structured clinical inputs such as age, weight, renal markers, and current drugs.',
      'Applies transparent physiological equations (e.g., renal clearance estimation) and rule checks.',
      'Evaluates proposed medications against active regimens for interaction patterns.',
      'Generates a structured review summary for clinician sign-off.',
    ],
    healthcareApplications: [
      'Pre-prescribing safety double-checks in outpatient and ward settings.',
      'Weight-based and renal-adjusted dose awareness training.',
      'Standardizing clinical risk communication across care teams.',
    ],
    benefits: [
      'Makes calculation formulas and safety rules explicit and auditable.',
      'Reduces manual arithmetic errors during clinical reviews.',
      'Organizes multi-factor patient risk signals into one view.',
    ],
    limitations: [
      'Decision-support outputs are advisory and never override physician judgment.',
      'Formulas like Cockcroft-Gault have limitations in extreme body weights or acute kidney injury.',
      'Requires accurate, up-to-date laboratory and clinical history inputs.',
    ],
    verifiedCapabilities: [
      'Prescription safety & drug interaction analysis',
      'Dose calculation & clinical risk assessment concepts',
      'Treatment-planning support workflow',
    ],
    mednexusDemoFeatures: [
      'Fictional patient scenario & symptom/clinical parameter form',
      'Transparent Cockcroft-Gault CrCl & sample mg/kg dose math display',
      'Rule-based risk stratification & structured decision-support brief',
    ],
  },
  {
    id: 'xray-ai-analyzer',
    name: 'X-Ray AI Analyzer',
    category: 'Medical Imaging AI',
    website: 'https://x-rayanalyzer.com/',
    purpose: 'AI-based medical image analysis.',
    shortDescription:
      'Illustrates AI-assisted analysis across X-ray, CT, MRI, and ultrasound imaging with visualization tools and structured educational explanations.',
    functionalAreas: [
      'X-ray analysis',
      'CT scan analysis',
      'MRI analysis',
      'Ultrasound analysis',
      'Medical image visualization',
      'Structured findings and explanations',
    ],
    demoTitle: 'Medical Image Analysis Interface',
    demoRoute: '/demos?tool=xray-ai-analyzer',
    primaryIcon: 'ScanLine',
    supportingIcons: ['Scan', 'Image', 'Microscope', 'Layers'],
    accentColor: '#142B4A',
    accentBg: 'bg-slate-100',
    accentText: 'text-[#142B4A]',
    accentBorder: 'border-slate-300',
    inputType: 'JPG, JPEG, PNG, or DICOM (.dcm) Scan Upload / Sample Case',
    expectedOutput: 'Verified image metadata, contrast preview & clearly labelled Educational Simulation',
    aiFunctionality: 'Computer vision pipeline simulation + real image/DICOM header inspection',
    overview:
      'X-Ray AI Analyzer illustrates how computer vision models assist radiology workflows. Modern imaging AI highlights regions of interest, extracts image quality metrics, and formats structured observations to support radiologist review.',
    howItWorks: [
      'Accepts standard medical or raster image formats (JPG, PNG, and DICOM header inspection).',
      'Validates image dimensions, contrast range, and modality metadata.',
      'Runs multi-stage visual feature extraction in clinical deployments (educational simulation here).',
      'Outputs structured region observations with plain-language educational context.',
    ],
    healthcareApplications: [
      'Radiology triage and queue prioritization in high-volume clinics.',
      'Medical student education on anatomical landmarks and imaging modalities.',
      'Second-reader visual aids paired with certified radiologist sign-off.',
    ],
    benefits: [
      'Accelerates structured reporting terminology understanding.',
      'Helps visualize how AI pipelines inspect pixel metadata and regions.',
      'Supports teaching scenarios without exposing real patient scans.',
    ],
    limitations: [
      'Unvalidated educational demos must never be used for clinical diagnosis.',
      'Standard JPG/PNG screenshots lose 12–16 bit DICOM grayscale diagnostic depth.',
      'AI models can miss subtle lesions or produce false positives without clinical context.',
    ],
    verifiedCapabilities: [
      'X-ray, CT, MRI, and Ultrasound AI analysis focus',
      'Medical image visualization & structured explanations',
    ],
    mednexusDemoFeatures: [
      'Real JPG/PNG/DICOM file validation and pixel/header metadata inspection',
      'Interactive scan viewer with brightness/contrast & zoom controls',
      'Clearly labelled Educational Simulation findings & modality walkthrough',
    ],
  },
  {
    id: 'healvio',
    name: 'Healvio',
    category: 'Medical Report & Lab Analysis',
    website: 'https://www.healvio.app/',
    purpose: 'Medical report analysis platform.',
    shortDescription:
      'Extracts blood and lab report metrics, highlights out-of-range values, and translates clinical biomarkers into clear patient-friendly language.',
    functionalAreas: [
      'Blood report analysis',
      'Laboratory report analysis',
      'Highlight abnormal values',
      'Explain laboratory results',
      'Present medical information in simple language',
    ],
    demoTitle: 'AI Medical Report Analysis Interface',
    demoRoute: '/demos?tool=healvio',
    primaryIcon: 'FileHeart',
    supportingIcons: ['FileText', 'FileSearch', 'ChartLine', 'Activity'],
    accentColor: '#2764D8',
    accentBg: 'bg-indigo-50',
    accentText: 'text-[#2764D8]',
    accentBorder: 'border-indigo-200',
    inputType: 'PDF, JPG, PNG Lab Report Upload / Fictional Sample Panel',
    expectedOutput: 'Extracted/simulated biomarkers, reference range bars, doctor discussion questions',
    aiFunctionality: 'PDF/OCR text extraction + reference interval comparison + plain-language mapping',
    overview:
      'Healvio bridges the gap between dense diagnostic PDFs and patient comprehension. By combining OCR text extraction with reference-range comparison, it helps patients prepare meaningful questions before their follow-up consultation.',
    howItWorks: [
      'Ingests uploaded PDF or image laboratory reports.',
      'Extracts text via PDF text parsing or OCR workflows.',
      'Matches recognized test names against standard reference intervals.',
      'Generates visual range bars, plain-language biomarker notes, and doctor discussion prompts.',
    ],
    healthcareApplications: [
      'Empowering patients to read routine CBC, lipid, or metabolic panels.',
      'Highlighting out-of-range metrics that warrant timely clinician review.',
      'Improving consultation efficiency with structured follow-up questions.',
    ],
    benefits: [
      'Transforms intimidating lab tables into clear visual range indicators.',
      'Clearly separates what was extracted from what requires clinical correlation.',
      'Encourages proactive, prepared doctor-patient conversations.',
    ],
    limitations: [
      'Reference ranges differ across laboratories, ages, and testing assays.',
      'OCR can misread smudged scans, tables, or handwritten annotations.',
      'A single out-of-range lab value is never a standalone diagnosis.',
    ],
    verifiedCapabilities: [
      'Blood and laboratory report analysis',
      'Abnormal value highlighting & simple-language explanations',
    ],
    mednexusDemoFeatures: [
      'Real PDF preview & text extraction (via backend pypdf) + honest OCR simulation notice',
      'Fictional sample lab report presets with visual reference-range bars',
      'Strict separation of extracted vs. simulated values + doctor questions',
    ],
  },
  {
    id: 'medimatch-ai',
    name: 'MediMatch AI',
    category: 'Medicine & Health Assistant',
    website: 'https://medimatchai.in/',
    purpose: 'Medicine and health assistant.',
    shortDescription:
      'Combines prescription reading, medicine reference lookup, generic comparison, sample lab review, and symptom-based health education.',
    functionalAreas: [
      'Prescription reading',
      'Medicine identification',
      'Generic medicine comparison',
      'Laboratory report analysis',
      'Symptom-based information',
      'Health assistance',
    ],
    demoTitle: 'Medicine and Health Assistant',
    demoRoute: '/demos?tool=medimatch-ai',
    primaryIcon: 'HeartPulse',
    supportingIcons: ['Pill', 'Search', 'MessageCircle', 'ClipboardList'],
    accentColor: '#0F9F92',
    accentBg: 'bg-emerald-50',
    accentText: 'text-[#0F9F92]',
    accentBorder: 'border-emerald-200',
    inputType: 'Medicine Search, Prescription Text, Package Image, Sample Lab, Symptoms',
    expectedOutput: 'Educational monograph, generic comparison, label-safety notice & symptom guide',
    aiFunctionality: 'Multi-modal health assistant workflow with strict non-diagnosis guardrails',
    overview:
      'MediMatch AI brings together consumer medication guidance and general health literacy in one assistant experience—covering prescription comprehension, generic comparison, sample report context, and symptom-related educational topics.',
    howItWorks: [
      'Accepts medicine queries, prescription text, packaging images, or symptom selections.',
      'Retrieves verified educational medication monographs and generic equivalents.',
      'Pairs uploaded package image checks with strict label-verification warnings.',
      'Organizes symptom context and red-flag care-seeking guidance responsibly.',
    ],
    healthcareApplications: [
      'Patient-facing medication education and caregiver support.',
      'Pre-visit symptom organization and health literacy.',
      'Comparing active-ingredient equivalents across generic formulations.',
    ],
    benefits: [
      'Unifies medicine, lab, and symptom education in a single guided workflow.',
      'Reinforces safe verification habits rather than guesswork.',
      'Promotes timely professional care for red-flag symptoms.',
    ],
    limitations: [
      'Medicine identity must NEVER be confirmed from pill or package appearance alone.',
      'Does not provide autonomous medical diagnosis or treatment prescriptions.',
      'Emergency symptoms always require immediate urgent medical attention.',
    ],
    verifiedCapabilities: [
      'Prescription reading & medicine information',
      'Generic medicine comparison & lab/symptom health assistance',
    ],
    mednexusDemoFeatures: [
      'Unified multi-module assistant: Medicine Search, Image Safety Guard, Sample Lab & Symptoms',
      'Explicit safety guardrails refusing autonomous diagnosis or visual-only pill ID',
      'Structured consultation-preparation summary',
    ],
  },
];

export const TOOL_CATEGORIES = [
  'All Categories',
  'Medicine Information & Safety',
  'Clinical Decision Support',
  'Medical Imaging AI',
  'Medical Report & Lab Analysis',
  'Medicine & Health Assistant',
];

/**
 * Clean inline SVG data URLs for educational sample scans (no external dependencies)
 */
export const SAMPLE_RADIOLOGY_IMAGES = {
  'sample-chest-xray': {
    id: 'sample-chest-xray',
    title: 'Sample Chest X-Ray Schematic (PA View)',
    modality: 'X-Ray (Educational Vector Diagram)',
    dataUrl:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420" width="420" height="420">
        <rect width="420" height="420" fill="#0B1320"/>
        <rect x="16" y="16" width="388" height="388" rx="18" fill="#111C2E" stroke="#243B55" stroke-width="2"/>
        <text x="28" y="42" fill="#7DD3FC" font-family="sans-serif" font-size="12" font-weight="bold">EDUCATIONAL TEACHING SCHEMATIC • PA CHEST</text>
        <path d="M185 88 C145 90 105 135 98 205 C92 265 110 322 155 332 C178 336 188 312 188 265 Z" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
        <path d="M235 88 C275 90 315 135 322 205 C328 265 310 322 265 332 C242 336 232 312 232 265 Z" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
        <rect x="200" y="74" width="20" height="270" rx="8" fill="#CBD5E1" opacity="0.35"/>
        <ellipse cx="220" cy="245" rx="34" ry="48" fill="#94A3B8" opacity="0.45" stroke="#E2E8F0" stroke-width="1.5"/>
        <circle cx="145" cy="195" r="26" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 4"/>
        <circle cx="275" cy="195" r="26" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 4"/>
        <text x="28" y="388" fill="#94A3B8" font-family="sans-serif" font-size="11">Simulated anatomy landmarks • Not a clinical radiograph</text>
      </svg>`),
  },
  'sample-brain-mri': {
    id: 'sample-brain-mri',
    title: 'Sample Brain MRI Schematic (Axial T2)',
    modality: 'MRI (Educational Vector Diagram)',
    dataUrl:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420" width="420" height="420">
        <rect width="420" height="420" fill="#0B1320"/>
        <rect x="16" y="16" width="388" height="388" rx="18" fill="#111C2E" stroke="#243B55" stroke-width="2"/>
        <text x="28" y="42" fill="#5EEAD4" font-family="sans-serif" font-size="12" font-weight="bold">EDUCATIONAL TEACHING SCHEMATIC • AXIAL MRI</text>
        <ellipse cx="210" cy="215" rx="118" ry="136" fill="#1E293B" stroke="#CBD5E1" stroke-width="3"/>
        <ellipse cx="210" cy="215" rx="102" ry="120" fill="#334155" stroke="#64748B" stroke-width="1.5"/>
        <line x1="210" y1="95" x2="210" y2="335" stroke="#94A3B8" stroke-width="1.5"/>
        <path d="M188 180 Q210 205 188 242 Q175 215 188 180 Z" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
        <path d="M232 180 Q210 205 232 242 Q245 215 232 180 Z" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
        <text x="28" y="388" fill="#94A3B8" font-family="sans-serif" font-size="11">Simulated axial slice schematic • Not a diagnostic MRI</text>
      </svg>`),
  },
};
