import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  FileHeart,
  Pill,
  ScanLine,
  ShieldCheck,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SafetyBanner from '../components/SafetyBanner';

const AI_DOMAINS = [
  {
    title: 'AI in Medical Image Analysis',
    tool: 'X-Ray AI Analyzer',
    demoRoute: '/demos?tool=xray-ai-analyzer',
    icon: ScanLine,
    color: 'text-[#142B4A] bg-slate-100 border-slate-300',
    summary:
      'Deep learning vision models (CNNs and Vision Transformers) examine radiographs, CT slices, MRI volumes, and ultrasound frames to highlight anatomical regions of interest and assist triage.',
    pipeline: 'DICOM Pixel Matrix → Normalization & Resizing → Feature Extraction → Radiologist Review',
  },
  {
    title: 'AI in Medical Report Analysis',
    tool: 'Healvio',
    demoRoute: '/demos?tool=healvio',
    icon: FileHeart,
    color: 'text-[#2764D8] bg-indigo-50 border-indigo-200',
    summary:
      'Optical Character Recognition (OCR) and document-layout parsers convert PDFs or scanned blood reports into structured lab biomarkers, compare against reference intervals, and generate plain-language notes.',
    pipeline: 'PDF / Scan Upload → OCR Text Extraction → Reference Interval Mapping → Patient Summary',
  },
  {
    title: 'AI in Medicine Information',
    tool: 'OneGram AI & MediMatch AI',
    demoRoute: '/demos?tool=onegram-ai',
    icon: Pill,
    color: 'text-[#2764D8] bg-blue-50 border-blue-200',
    summary:
      'Natural Language Processing (NLP) extracts medication names and dosage frequencies from prescriptions, maps active salts to generic equivalents, and surfaces curated interaction warnings.',
    pipeline: 'Rx Text / Query → Drug Entity Recognition → Pharmacology Graph → Safety Checklist',
  },
  {
    title: 'AI in Clinical Decision Support',
    tool: 'medThinks',
    demoRoute: '/demos?tool=medthinks',
    icon: Stethoscope,
    color: 'text-[#0F9F92] bg-teal-50 border-teal-200',
    summary:
      'Clinical Decision Support Systems (CDSS) combine structured patient metrics (age, weight, renal function) with validated clinical equations and pharmacology rules to flag dosing or interaction risks.',
    pipeline: 'Clinical Vitals & Labs → Validated Equations + Rules → Risk Stratification → Clinician Sign-off',
  },
];

export default function HowMedicalAIWorksPage() {
  return (
    <div className="space-y-6">
      {/* Intro Hero */}
      <section className="med-card p-6 sm:p-8 bg-white space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#2764D8] border border-blue-200">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
              How Medical AI Works
            </h1>
            <p className="text-sm text-[#718096]">
              An educational walkthrough of healthcare AI architectures, capabilities, and safety boundaries.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-[#F4F8FC] p-5 space-y-2">
          <h2 className="text-base font-bold text-[#142B4A] flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-[#0F9F92]" />
            <span>What is Medical Artificial Intelligence?</span>
          </h2>
          <p className="text-sm text-[#172B4D] leading-relaxed">
            Medical AI refers to machine learning, computer vision, natural language processing, and
            rule-based decision systems designed to assist healthcare professionals and educate patients.
            Rather than acting autonomously, effective medical AI augments human clinical reasoning by
            organizing complex text, laboratory tables, and imaging data quickly and consistently.
          </p>
        </div>

        {/* High-Level Pipeline Diagram */}
        <div className="pt-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            End-to-End Human-in-the-Loop Medical AI Architecture
          </p>
          <div className="grid gap-3 sm:grid-cols-4">
            {[
              { step: '1. Clinical Input', desc: 'Rx text, lab PDFs, patient vitals, or DICOM scans' },
              { step: '2. Preprocessing', desc: 'OCR extraction, tokenization, or pixel normalization' },
              { step: '3. AI & Rules Layer', desc: 'Pattern recognition, range checks & validated math' },
              { step: '4. Human Oversight', desc: 'Licensed doctor or pharmacist verifies & decides' },
            ].map((node, idx) => (
              <div
                key={node.step}
                className="relative rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-lg bg-[#142B4A] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    Stage {idx + 1}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-[#142B4A]">{node.step}</h3>
                  <p className="mt-1 text-xs text-[#718096]">{node.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Functional Pillars */}
      <section className="grid gap-5 md:grid-cols-2">
        {AI_DOMAINS.map((domain) => {
          const Icon = domain.icon;
          return (
            <div key={domain.title} className="med-card p-6 bg-white flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${domain.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#F4F8FC] px-3 py-1 text-xs font-semibold text-[#142B4A] border border-slate-200">
                    Example: {domain.tool}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[#142B4A]">{domain.title}</h2>
                <p className="text-sm text-[#172B4D] leading-relaxed">{domain.summary}</p>
                <div className="rounded-xl bg-[#F4F8FC] border border-slate-200 p-3 text-xs font-medium text-[#142B4A]">
                  <strong>Workflow:</strong> {domain.pipeline}
                </div>
              </div>
              <div>
                <Link to={domain.demoRoute} className="btn-secondary text-xs">
                  <span>Try Related Interactive Demo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </section>

      {/* Benefits, Limitations, and Human Supervision */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="med-card p-6 bg-white space-y-3">
          <div className="flex items-center gap-2 text-[#0F9F92]">
            <CheckCircle2 className="h-5 w-5" />
            <h2 className="text-base font-bold text-[#142B4A]">Benefits of Medical AI</h2>
          </div>
          <ul className="space-y-2 text-sm text-[#172B4D]">
            <li>• Improves patient health literacy with clear explanations.</li>
            <li>• Reduces manual calculation errors and speeds up triage.</li>
            <li>• Flags potential drug interactions and abnormal lab values early.</li>
            <li>• Helps patients prepare informed questions before appointments.</li>
          </ul>
        </div>

        <div className="med-card p-6 bg-white space-y-3">
          <div className="flex items-center gap-2 text-amber-600">
            <AlertTriangle className="h-5 w-5" />
            <h2 className="text-base font-bold text-[#142B4A]">Limitations of Medical AI</h2>
          </div>
          <ul className="space-y-2 text-sm text-[#172B4D]">
            <li>• Models can hallucinate or misread noisy scans/handwriting.</li>
            <li>• Dataset bias can reduce accuracy across underrepresented groups.</li>
            <li>• Lacks full physical examination and lived patient context.</li>
            <li>• Unvalidated consumer demos are never regulatory-cleared devices.</li>
          </ul>
        </div>

        <div className="med-card p-6 bg-white space-y-3 border-blue-200">
          <div className="flex items-center gap-2 text-[#2764D8]">
            <UserCheck className="h-5 w-5" />
            <h2 className="text-base font-bold text-[#142B4A]">Importance of Human Supervision</h2>
          </div>
          <p className="text-sm text-[#172B4D] leading-relaxed">
            Safe healthcare AI always operates under a <strong>clinician-in-the-loop</strong> model.
            Physicians, radiologists, and pharmacists bear clinical responsibility for confirming
            diagnoses, checking allergies, and tailoring therapy to each individual patient.
          </p>
          <Link to="/safety" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2764D8] hover:underline">
            <ShieldCheck className="h-4 w-4" />
            <span>Read Full Safety &amp; Disclaimer Policy</span>
          </Link>
        </div>
      </section>

      <SafetyBanner compact />
    </div>
  );
}
