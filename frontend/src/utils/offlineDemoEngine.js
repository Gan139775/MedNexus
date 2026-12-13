/**
 * Local offline educational engine mirroring backend/app/services/*.py
 * Ensures all 5 interactive demonstrations remain 100% functional even if the FastAPI backend is offline.
 */

export const LOCAL_MEDICINES = [
  {
    id: 'med-ref-01',
    brand_name: 'ParaCare 500 (Sample Brand)',
    generic_name: 'Paracetamol / Acetaminophen 500 mg',
    therapeutic_class: 'Analgesic & Antipyretic',
    common_uses: 'Educational reference: mild-to-moderate fever and pain management.',
    standard_notes: 'Review total daily intake across combination cold/flu products.',
    safety_warnings: [
      'Excess cumulative dosing may strain liver function.',
      'Avoid combining multiple products containing the same active salt.',
      'Consult a physician if fever persists beyond 48–72 hours.',
    ],
    reference_prices_fictional: [
      { label: 'Sample Brand Pack (10 tabs)', price_inr: '₹28.00 (Fictional Sample)' },
      { label: 'Generic Reference A (10 tabs)', price_inr: '₹11.00 (Fictional Sample)' },
      { label: 'Generic Reference B (10 tabs)', price_inr: '₹13.50 (Fictional Sample)' },
    ],
    generic_alternatives: [
      {
        name: 'Acetaminophen 500 mg USP (Reference)',
        equivalence: 'Same active salt & strength',
        note: 'Verify manufacturer quality with pharmacist',
      },
      {
        name: 'Paracetamol IP 500 mg (Reference)',
        equivalence: 'Same active salt & strength',
        note: 'Check excipient allergies if sensitive',
      },
    ],
    interactions: ['Warfarin (monitor INR on prolonged high-dose use)', 'Alcohol (increases hepatic risk)'],
    keywords: ['paracetamol', 'acetaminophen', 'paracare', 'pcm', '500'],
  },
  {
    id: 'med-ref-02',
    brand_name: 'AmoxiSafe 500 (Sample Brand)',
    generic_name: 'Amoxicillin 500 mg',
    therapeutic_class: 'Beta-Lactam Antibiotic (Penicillin)',
    common_uses: 'Educational reference: clinician-prescribed bacterial infections.',
    standard_notes: 'Prescription-only antibiotic; complete prescribed duration only under doctor advice.',
    safety_warnings: [
      'Strictly contraindicated in patients with penicillin hypersensitivity.',
      'Do not self-medicate antibiotics for viral colds or sore throats.',
      'Seek immediate care if rash, wheezing, or facial swelling develops.',
    ],
    reference_prices_fictional: [
      { label: 'Sample Brand Strip (10 caps)', price_inr: '₹94.00 (Fictional Sample)' },
      { label: 'Generic Reference A (10 caps)', price_inr: '₹42.00 (Fictional Sample)' },
      { label: 'Generic Reference B (10 caps)', price_inr: '₹48.00 (Fictional Sample)' },
    ],
    generic_alternatives: [
      {
        name: 'Amoxicillin Trihydrate 500 mg (Reference)',
        equivalence: 'Same active salt & strength',
        note: 'Requires valid prescription',
      },
    ],
    interactions: ['Methotrexate (reduced renal clearance)', 'Oral anticoagulants (monitor bleeding parameters)'],
    keywords: ['amoxicillin', 'amoxisafe', 'amox', 'antibiotic'],
  },
  {
    id: 'med-ref-03',
    brand_name: 'MetoNorm 500 SR (Sample Brand)',
    generic_name: 'Metformin Hydrochloride 500 mg (Sustained Release)',
    therapeutic_class: 'Biguanide Antihyperglycemic',
    common_uses: 'Educational reference: blood glucose regulation in type 2 diabetes management.',
    standard_notes: 'Usually taken with meals as directed by an endocrinologist or physician.',
    safety_warnings: [
      'Assess renal function (eGFR) periodically before and during therapy.',
      'Inform radiology teams prior to iodinated contrast imaging procedures.',
      'Report persistent GI upset, unusual fatigue, or dizziness to your doctor.',
    ],
    reference_prices_fictional: [
      { label: 'Sample Brand SR (15 tabs)', price_inr: '₹62.00 (Fictional Sample)' },
      { label: 'Generic SR Reference A (15 tabs)', price_inr: '₹24.00 (Fictional Sample)' },
      { label: 'Generic SR Reference B (15 tabs)', price_inr: '₹29.00 (Fictional Sample)' },
    ],
    generic_alternatives: [
      {
        name: 'Metformin SR 500 mg (Reference)',
        equivalence: 'Same sustained-release salt',
        note: 'Do not crush or split SR tablets',
      },
    ],
    interactions: ['Iodinated contrast media (temporary hold protocol)', 'Excess alcohol (lactic acidosis risk)'],
    keywords: ['metformin', 'metonorm', 'diabetes', 'sr'],
  },
  {
    id: 'med-ref-04',
    brand_name: 'AtorvaShield 10 (Sample Brand)',
    generic_name: 'Atorvastatin 10 mg',
    therapeutic_class: 'HMG-CoA Reductase Inhibitor (Statin)',
    common_uses: 'Educational reference: lipid profile and cardiovascular risk management.',
    standard_notes: 'Typically taken once daily alongside lifestyle and dietary guidance.',
    safety_warnings: [
      'Report unexplained muscle pain, tenderness, or weakness promptly.',
      'Contraindicated during pregnancy and breastfeeding.',
      'Limit large quantities of grapefruit juice due to metabolism effects.',
    ],
    reference_prices_fictional: [
      { label: 'Sample Brand (15 tabs)', price_inr: '₹110.00 (Fictional Sample)' },
      { label: 'Generic Reference A (15 tabs)', price_inr: '₹36.00 (Fictional Sample)' },
      { label: 'Generic Reference B (15 tabs)', price_inr: '₹41.00 (Fictional Sample)' },
    ],
    generic_alternatives: [
      {
        name: 'Atorvastatin Calcium 10 mg (Reference)',
        equivalence: 'Same active salt & strength',
        note: 'Confirm dose strength on label',
      },
    ],
    interactions: ['Clarithromycin / strong CYP3A4 inhibitors', 'Gemfibrozil (myopathy risk)'],
    keywords: ['atorvastatin', 'atorvashield', 'statin', 'cholesterol'],
  },
];

export function offlineMedicineInfo(medicineQuery = '', prescriptionText = '') {
  const combined = `${medicineQuery} ${prescriptionText}`.toLowerCase().trim();
  const medicines = LOCAL_MEDICINES.filter((item) => item.keywords.some((kw) => combined.includes(kw)));
  const parsed_prescription_lines = prescriptionText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const interaction_alerts = [];
  if (medicines.length >= 2) {
    interaction_alerts.push(
      'Multiple reference medicines detected in input. Always verify active ingredients and spacing instructions with a licensed pharmacist or physician.'
    );
  }
  if (combined.includes('warfarin') && medicines.some((m) => m.id === 'med-ref-01')) {
    interaction_alerts.push('Educational Flag: Prolonged high-dose Paracetamol + Warfarin requires INR monitoring.');
  }
  if (combined.includes('alcohol') && medicines.some((m) => m.id === 'med-ref-01' || m.id === 'med-ref-03')) {
    interaction_alerts.push('Educational Flag: Alcohol combined with hepatic or metabolic medications increases adverse-event risk.');
  }

  return {
    tool_id: 'onegram-ai',
    is_educational_simulation: true,
    data_classification: 'Fictional / Educational Reference Data (Offline Mode)',
    disclaimer:
      'Educational demonstration using fictional sample pricing and reference entries. Always confirm prescriptions and interactions with a licensed pharmacist or physician.',
    warnings: interaction_alerts,
    result: {
      query: medicineQuery,
      parsed_prescription_lines,
      matched_count: medicines.length,
      medicines,
      interaction_alerts,
      note: 'All prices, brand names, and comparisons above use fictional/reference educational data to demonstrate OneGram AI workflows without fabricating real pharmacy pricing.',
    },
  };
}

export function offlineClinicalSupport(payload) {
  const age = Number(payload.patient_age_years);
  const weight = Number(payload.weight_kg);
  const scr = Number(payload.serum_creatinine_mg_dl);
  const sex = payload.sex === 'male' ? 'male' : 'female';
  const sexFactor = sex === 'female' ? 0.85 : 1.0;

  const rawCrcl = ((140 - age) * weight) / (72.0 * scr);
  const crcl = Math.round(rawCrcl * sexFactor * 10) / 10;

  let renalBand = 'Normal / Mildly Reduced (>= 60 mL/min)';
  let renalRisk = 'Low';
  if (crcl < 30) {
    renalBand = 'Severe Reduction (< 30 mL/min)';
    renalRisk = 'High';
  } else if (crcl < 60) {
    renalBand = 'Moderate Reduction (30–59 mL/min)';
    renalRisk = 'Moderate';
  }

  const uncapped = Math.round(weight * 15 * 10) / 10;
  const capped = Math.min(uncapped, 1000);
  const medsJoined = (payload.current_medications || []).join(' ').toLowerCase();
  const proposedLower = (payload.proposed_medicine || '').toLowerCase();
  const flags = [];

  if (medsJoined.includes('warfarin') && (proposedLower.includes('nsaid') || proposedLower.includes('ibuprofen'))) {
    flags.push({
      severity: 'High',
      pair: `Current Warfarin + ${payload.proposed_medicine}`,
      rationale: 'Combined anticoagulant and NSAID exposure elevates gastrointestinal bleeding risk.',
    });
  }
  if (medsJoined.includes('metformin') && crcl < 30) {
    flags.push({
      severity: 'High',
      pair: 'Metformin + CrCl < 30 mL/min',
      rationale: 'Standard clinical guidelines contraindicate metformin in severe renal impairment.',
    });
  }
  if (proposedLower.includes('amoxicillin') && (medsJoined.includes('penicillin') || medsJoined.includes('allergy'))) {
    flags.push({
      severity: 'Critical',
      pair: 'Penicillin-class allergy note + Amoxicillin',
      rationale: 'Potential beta-lactam hypersensitivity cross-reactivity.',
    });
  }
  if (!flags.length) {
    flags.push({
      severity: 'Info',
      pair: 'Sample Rule Set',
      rationale: 'No predefined sample rule conflicts triggered for the selected educational items; clinician verification still required.',
    });
  }

  let score = 1;
  if (renalRisk === 'Moderate') score += 1;
  if (renalRisk === 'High') score += 2;
  if (flags.some((f) => f.severity === 'High' || f.severity === 'Critical')) score += 2;
  if ((payload.symptoms || []).some((s) => ['chest pain', 'shortness of breath', 'confusion'].includes(s.toLowerCase()))) {
    score += 2;
  }

  const overallRisk = score >= 4 ? 'High Review Priority' : score >= 2 ? 'Moderate Review Priority' : 'Standard Review Priority';

  return {
    tool_id: 'medthinks',
    is_educational_simulation: true,
    data_classification: 'Transparent Sample Formulas & Educational Rules (Offline Mode)',
    disclaimer:
      'Decision-support calculations are provided for academic demonstration only and must not replace qualified clinical evaluation or prescribing authority.',
    warnings: flags.filter((f) => f.severity === 'High' || f.severity === 'Critical').map((f) => f.rationale),
    result: {
      patient_summary: payload,
      calculations: {
        cockcroft_gault: {
          formula: 'CrCl = [((140 - Age) × Weight_kg) / (72 × SCr)] × SexFactor',
          sex_factor: sexFactor,
          result_ml_min: crcl,
          renal_band: renalBand,
          renal_risk: renalRisk,
        },
        sample_weight_dose: {
          formula: 'Sample Reference Dose = min(Weight_kg × 15 mg/kg, 1000 mg cap)',
          uncapped_mg: uncapped,
          capped_mg: capped,
          note: 'Transparent arithmetic illustration only; not an individualized prescribing order.',
        },
      },
      interaction_flags: flags,
      overall_risk: overallRisk,
      decision_support_checklist: [
        'Confirm weight, height, and current renal lab date before dosing.',
        'Verify complete allergy history and over-the-counter supplements.',
        'Apply institutional antimicrobial or formulary stewardship guidelines.',
      ],
    },
  };
}

export function offlineMedicalImageAnalysis({ fileMeta, sampleId }) {
  const sampleMap = {
    'sample-chest-xray': {
      modality: 'Chest X-Ray (PA View – Educational Sample)',
      dimensions: '1024 × 1024 px',
      format: 'SVG/PNG Teaching Schematic',
      simulated_observations: [
        { region: 'Lung Fields', observation: 'Educational demonstration of symmetric aeration markers.', confidence_label: 'Simulated Teaching Overlay' },
        { region: 'Cardiac Silhouette', observation: 'Demonstrates cardiothoracic ratio measurement landmarks.', confidence_label: 'Simulated Teaching Overlay' },
        { region: 'Costophrenic Angles', observation: 'Shows anatomical landmark segmentation boundaries.', confidence_label: 'Simulated Teaching Overlay' },
      ],
      explanation:
        'In clinical radiology AI, convolutional or vision-transformer models inspect grayscale pixel distributions across lung zones and mediastinal borders to flag regions for radiologist review.',
    },
    'sample-brain-mri': {
      modality: 'Brain MRI (Axial T2 – Educational Sample)',
      dimensions: '512 × 512 px',
      format: 'SVG/PNG Teaching Schematic',
      simulated_observations: [
        { region: 'Ventricular System', observation: 'Illustrates CSF space symmetry comparison in axial slices.', confidence_label: 'Simulated Teaching Overlay' },
        { region: 'Cortical Sulci', observation: 'Demonstrates tissue contrast segmentation between gray and white matter.', confidence_label: 'Simulated Teaching Overlay' },
      ],
      explanation:
        'MRI AI pipelines analyze multi-sequence volumetric slices (T1, T2, FLAIR) and rely on DICOM metadata for slice thickness and orientation.',
    },
  };

  if (sampleId && sampleMap[sampleId] && !fileMeta) {
    const s = sampleMap[sampleId];
    return {
      tool_id: 'xray-ai-analyzer',
      is_educational_simulation: true,
      data_classification: 'Educational Sample Case (Offline Mode)',
      disclaimer:
        'Educational Simulation Only: No validated clinical radiology AI model is attached. Never treat simulated overlays as a medical diagnosis.',
      warnings: [],
      result: {
        source_type: 'sample_case',
        filename: sampleId,
        metadata: {
          format: s.format,
          dimensions: s.dimensions,
          modality_hint: s.modality,
          dicom_header_detected: false,
        },
        simulated_observations: s.simulated_observations,
        explanation: s.explanation,
        pipeline_stages: [
          '1. Input validation & metadata inspection',
          '2. Grayscale normalization & orientation check',
          '3. Educational simulation overlay (no live diagnostic model loaded)',
        ],
      },
    };
  }

  return {
    tool_id: 'xray-ai-analyzer',
    is_educational_simulation: true,
    data_classification: 'Real Browser Image Metadata + Educational Simulation (Offline Mode)',
    disclaimer:
      'Educational Simulation Only: No validated clinical radiology AI model is attached. Never treat simulated overlays as a medical diagnosis.',
    warnings: [],
    result: {
      source_type: fileMeta?.isDicom ? 'uploaded_dicom' : 'uploaded_raster',
      filename: fileMeta?.name || 'uploaded-image',
      metadata: {
        format: fileMeta?.type || 'Image',
        dimensions: fileMeta?.dimensions || 'Inspected in browser',
        file_size_kb: fileMeta?.sizeKb || 0,
        dicom_header_detected: Boolean(fileMeta?.dicomMagic),
      },
      simulated_observations: [
        {
          region: 'Image Quality & Format Inspection',
          observation: `Verified ${fileMeta?.name} (${fileMeta?.dimensions || 'DICOM container'}, ${fileMeta?.sizeKb} KB).`,
          confidence_label: 'Real File Metadata',
        },
        {
          region: 'Educational Simulation Notice',
          observation:
            'No clinical radiology neural network is running in this demo; anatomical findings are never fabricated from arbitrary uploaded images.',
          confidence_label: 'Educational Simulation',
        },
      ],
      explanation:
        'This demonstration reads genuine image dimensions and file metadata locally, then explains why clinical imaging AI requires validated DICOM datasets and radiologist supervision.',
      pipeline_stages: [
        '1. Verified file format & dimensions locally',
        '2. Checked DICOM/raster characteristics',
        '3. Displayed educational simulation guardrails (never fabricates diagnoses)',
      ],
    },
  };
}

export const SAMPLE_REPORTS_LOCAL = {
  'sample-cbc-panel': {
    report_title: 'Fictional Sample Report A – Routine CBC & Glucose Panel',
    extraction_mode: 'Fictional Sample Preset (Offline Mode)',
    ocr_status: 'Simulated sample text loaded (no OCR needed)',
    extracted_text:
      'SAMPLE EDUCATIONAL LAB REPORT (FICTIONAL)\nHemoglobin: 11.2 g/dL (Ref: 12.0 - 16.5)\nWBC: 7.4 x10^3/uL (Ref: 4.0 - 11.0)\nPlatelets: 235 x10^3/uL (Ref: 150 - 450)\nGlucose: 108 mg/dL (Ref: 70 - 99)',
    biomarkers: [
      {
        key: 'hemoglobin',
        label: 'Hemoglobin (Hb)',
        value: 11.2,
        unit: 'g/dL',
        ref_low: 12.0,
        ref_high: 16.5,
        status: 'Below Reference',
        source_tag: 'Simulated Sample Data',
        plain_explanation: 'Oxygen-carrying protein inside red blood cells.',
        doctor_question: 'Does my hemoglobin level fit my age, sex, and recent symptoms like fatigue?',
      },
      {
        key: 'wbc',
        label: 'White Blood Cell Count (WBC)',
        value: 7.4,
        unit: '×10³/µL',
        ref_low: 4.0,
        ref_high: 11.0,
        status: 'Within Reference',
        source_tag: 'Simulated Sample Data',
        plain_explanation: 'Immune cells that respond to infection or inflammation.',
        doctor_question: 'Are any WBC subtype shifts clinically meaningful in my current context?',
      },
      {
        key: 'platelets',
        label: 'Platelet Count',
        value: 235,
        unit: '×10³/µL',
        ref_low: 150,
        ref_high: 450,
        status: 'Within Reference',
        source_tag: 'Simulated Sample Data',
        plain_explanation: 'Cell fragments that help blood clot normally.',
        doctor_question: 'Should this platelet reading be rechecked or correlated with medications?',
      },
      {
        key: 'glucose',
        label: 'Fasting Blood Glucose',
        value: 108,
        unit: 'mg/dL',
        ref_low: 70,
        ref_high: 99,
        status: 'Above Reference',
        source_tag: 'Simulated Sample Data',
        plain_explanation: 'Primary sugar measured in the bloodstream after fasting.',
        doctor_question: 'Was this sample fasting, and would an HbA1c test give fuller context?',
      },
    ],
    abnormal_count: 2,
    doctor_questions: [
      'Does my hemoglobin level fit my age, sex, and recent symptoms like fatigue?',
      'Was this sample fasting, and would an HbA1c test give fuller context?',
    ],
  },
  'sample-metabolic-thyroid': {
    report_title: 'Fictional Sample Report B – Lipid & Thyroid Check',
    extraction_mode: 'Fictional Sample Preset (Offline Mode)',
    ocr_status: 'Simulated sample text loaded (no OCR needed)',
    extracted_text:
      'SAMPLE EDUCATIONAL LAB REPORT (FICTIONAL)\nGlucose: 92 mg/dL (Ref: 70 - 99)\nLDL: 138 mg/dL (Ref: < 100)\nTSH: 5.4 mIU/L (Ref: 0.4 - 4.5)',
    biomarkers: [
      {
        key: 'glucose',
        label: 'Fasting Blood Glucose',
        value: 92,
        unit: 'mg/dL',
        ref_low: 70,
        ref_high: 99,
        status: 'Within Reference',
        source_tag: 'Simulated Sample Data',
        plain_explanation: 'Primary sugar measured in the bloodstream after fasting.',
        doctor_question: 'Was this sample fasting, and would an HbA1c test give fuller context?',
      },
      {
        key: 'ldl',
        label: 'LDL Cholesterol',
        value: 138,
        unit: 'mg/dL',
        ref_low: 0,
        ref_high: 100,
        status: 'Above Reference',
        source_tag: 'Simulated Sample Data',
        plain_explanation: 'Low-density lipoprotein cholesterol monitored for cardiovascular health.',
        doctor_question: 'What target LDL range applies based on my overall cardiovascular profile?',
      },
      {
        key: 'tsh',
        label: 'Thyroid Stimulating Hormone (TSH)',
        value: 5.4,
        unit: 'mIU/L',
        ref_low: 0.4,
        ref_high: 4.5,
        status: 'Above Reference',
        source_tag: 'Simulated Sample Data',
        plain_explanation: 'Pituitary signal that regulates thyroid gland hormone production.',
        doctor_question: 'Do I need free T4 testing alongside this TSH value?',
      },
    ],
    abnormal_count: 2,
    doctor_questions: [
      'What target LDL range applies based on my overall cardiovascular profile?',
      'Do I need free T4 testing alongside this TSH value?',
    ],
  },
};

export function offlineReportAnalysis({ fileMeta, sampleId }) {
  if (sampleId && SAMPLE_REPORTS_LOCAL[sampleId] && !fileMeta) {
    return {
      tool_id: 'healvio',
      is_educational_simulation: true,
      data_classification: SAMPLE_REPORTS_LOCAL[sampleId].extraction_mode,
      disclaimer:
        'Extracted PDF text vs. fictional sample data are explicitly labelled. Discuss all laboratory results with a qualified physician.',
      warnings: [],
      result: SAMPLE_REPORTS_LOCAL[sampleId],
    };
  }

  return {
    tool_id: 'healvio',
    is_educational_simulation: true,
    data_classification: 'Uploaded File Preview (Backend Offline — No OCR Active)',
    disclaimer:
      'Because the Python backend OCR/PDF parser is not running, MedNexus AI will not fabricate laboratory values from your uploaded file.',
    warnings: [],
    result: {
      report_title: fileMeta?.name || 'Uploaded Report',
      extraction_mode: 'Local Preview Only (No Values Fabricated)',
      ocr_status:
        'Previewed uploaded file in browser. Start the FastAPI backend for text-based PDF parsing, or select a fictional sample report above to explore reference-range visualizations.',
      extracted_text: '',
      biomarkers: [],
      abnormal_count: 0,
      doctor_questions: [
        'Load one of the fictional sample reports above or start the FastAPI backend to parse text-based PDFs.',
      ],
    },
  };
}

const SYMPTOM_GUIDES_LOCAL = {
  fever: {
    topic: 'Fever & Body Temperature Elevation',
    general_context: 'Fever is commonly an immune response to viral or bacterial triggers.',
    red_flags: 'Seek urgent medical care for fever > 39.4°C (103°F), stiff neck, confusion, rash, or persistent fever > 3 days.',
    prep_questions: 'Note peak temperature, duration, and any medicines already taken.',
  },
  cough: {
    topic: 'Cough & Respiratory Symptoms',
    general_context: 'Can accompany upper respiratory infections, allergies, reflux, or airway irritation.',
    red_flags: 'Seek urgent care for shortness of breath, chest pain, coughing blood, or bluish lips.',
    prep_questions: 'Track whether cough is dry or productive and whether triggers vary day vs. night.',
  },
  headache: {
    topic: 'Headache',
    general_context: 'Often tension-related, dehydration-related, or migraine, though secondary causes exist.',
    red_flags: "Seek emergency care for sudden 'thunderclap' headache, vision loss, weakness, or fever with neck stiffness.",
    prep_questions: 'Record onset pattern, location, hydration, and light/sound sensitivity.',
  },
  fatigue: {
    topic: 'Persistent Fatigue',
    general_context: 'May relate to sleep quality, anemia, thyroid balance, stress, or metabolic factors.',
    red_flags: 'Seek prompt evaluation if accompanied by fainting, chest discomfort, or unexplained weight change.',
    prep_questions: 'Discuss sleep duration, diet, and recent lab panels (such as CBC or TSH) with your physician.',
  },
};

export function offlineHealthAssistant(payload) {
  const medSection =
    payload.medicine_query?.trim() || payload.prescription_text?.trim()
      ? offlineMedicineInfo(payload.medicine_query, payload.prescription_text).result
      : null;

  const labSection = payload.sample_lab_id ? SAMPLE_REPORTS_LOCAL[payload.sample_lab_id] || null : null;

  const symptomGuides = (payload.symptoms || [])
    .map((s) => SYMPTOM_GUIDES_LOCAL[s.toLowerCase()])
    .filter(Boolean);

  const imageNotice = payload.image_filename?.trim()
    ? `Uploaded image '${payload.image_filename}' recorded for workflow preview only. CRITICAL SAFETY RULE: Medicine identity must NEVER be confirmed from tablet, capsule, or package appearance alone—always verify printed batch labels, blister strip text, and pharmacy dispensing records.`
    : null;

  return {
    tool_id: 'medimatch-ai',
    is_educational_simulation: true,
    data_classification: 'Educational Health Literacy Simulation (Offline Mode)',
    disclaimer:
      'This assistant does not provide autonomous medical diagnosis or treatment plans, and never identifies medicines from appearance alone.',
    warnings: imageNotice ? [imageNotice] : [],
    result: {
      medicine_section: medSection,
      image_safety_notice: imageNotice,
      sample_lab_section: labSection,
      symptom_education: symptomGuides,
      autonomous_diagnosis_policy:
        'MediMatch AI demonstration provides educational health literacy only. It does not diagnose conditions or recommend treatments.',
    },
  };
}
