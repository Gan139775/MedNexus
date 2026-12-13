import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  Pill,
  ShieldCheck,
  Stethoscope,
  UserCheck,
} from 'lucide-react';

const SAFETY_SECTIONS = [
  {
    title: 'Educational Demonstrations — Not Diagnosis or Treatment',
    icon: ShieldCheck,
    color: 'text-[#2764D8] bg-blue-50 border-blue-200',
    points: [
      'MedNexus AI is an academic exhibition platform built to demonstrate how medical AI tools work.',
      'None of the five interactive demonstrations provide medical diagnosis, prognosis, prescribing, or treatment services.',
      'Outputs marked as Simulated or Reference Data must never be used to make personal or clinical health decisions.',
    ],
  },
  {
    title: 'Medical AI Limitations & Accuracy Considerations',
    icon: AlertTriangle,
    color: 'text-amber-700 bg-amber-50 border-amber-200',
    points: [
      'Automated OCR can misread blurry scans, complex multi-column lab tables, or handwritten prescriptions.',
      'Computer vision demonstrations without calibrated clinical models cannot detect pathology from arbitrary JPG/PNG images.',
      'Clinical equations (such as Cockcroft-Gault) require clinical interpretation and have known edge cases.',
    ],
  },
  {
    title: 'Importance of Qualified Medical Professionals',
    icon: Stethoscope,
    color: 'text-[#0F9F92] bg-teal-50 border-teal-200',
    points: [
      'Always consult licensed physicians, radiologists, or pharmacists regarding symptoms, lab values, imaging, or prescriptions.',
      'Seek immediate emergency medical services for urgent red-flag symptoms such as chest pain, breathing difficulty, or sudden neurological changes.',
    ],
  },
  {
    title: 'Safe Medicine Information Practices',
    icon: Pill,
    color: 'text-[#142B4A] bg-slate-100 border-slate-300',
    points: [
      'Medicine identity must NEVER be confirmed from tablet shape, color, or package appearance alone.',
      'Always check printed blister labels, active ingredient names, strength, expiry date, and pharmacist instructions.',
      'Sample medicine prices shown in OneGram AI demo are strictly fictional reference values.',
    ],
  },
  {
    title: 'Data Privacy & Responsible Exhibition Use',
    icon: Lock,
    color: 'text-[#2764D8] bg-indigo-50 border-indigo-200',
    points: [
      'Do not upload real personal medical records containing personally identifiable patient information (PII) during public exhibitions.',
      'MedNexus AI processes demo inputs ephemerally and does not store uploaded patient images, PDFs, or prescriptions in the database.',
      'In Exhibition Mode, use the "Reset Demo Data" button between visitors to clear all on-screen state.',
    ],
  },
  {
    title: 'Mandatory Human Verification',
    icon: UserCheck,
    color: 'text-[#0F9F92] bg-emerald-50 border-emerald-200',
    points: [
      'Every AI-assisted summary—whether from a lab report, imaging viewer, or interaction checker—requires human clinical verification.',
      'Transparent source labelling (Extracted vs. Simulated) is enforced across MedNexus AI to prevent over-reliance.',
    ],
  },
];

export default function SafetyDisclaimerPage() {
  return (
    <div className="space-y-6">
      <section className="med-card p-6 sm:p-8 bg-white space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 border border-amber-200">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
              Medical AI Safety &amp; Disclaimer
            </h1>
            <p className="text-sm text-[#718096]">
              Responsible healthcare AI principles, privacy commitments, and exhibition guardrails.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950 leading-relaxed">
          <strong>Important Notice:</strong> MedNexus AI is developed strictly for academic exploration
          under the Department of Computer Science and Design (BCS515B). Its demonstrations are{' '}
          <strong>not</strong> medical devices, clinical diagnostic tools, or treatment recommendation
          services.
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {SAFETY_SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <div key={sec.title} className="med-card p-6 bg-white space-y-3">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl border ${sec.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-base font-bold text-[#142B4A]">{sec.title}</h2>
              </div>
              <ul className="space-y-2 text-sm text-[#172B4D]">
                {sec.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F92]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
    </div>
  );
}
