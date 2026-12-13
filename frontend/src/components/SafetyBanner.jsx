import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SafetyBanner({ variant = 'info', compact = false }) {
  const isWarn = variant === 'warning';

  return (
    <div
      className={`rounded-2xl border px-4 py-3.5 ${
        isWarn
          ? 'border-amber-200 bg-amber-50/80 text-amber-950'
          : 'border-blue-200/80 bg-blue-50/70 text-[#142B4A]'
      }`}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
              isWarn ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-[#2764D8]'
            }`}
          >
            {isWarn ? <AlertTriangle className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
          </div>
          <div className="text-xs sm:text-sm leading-relaxed">
            <span className="font-semibold">Educational Medical AI Notice: </span>
            {compact
              ? 'Demonstrations use simulated or reference data for academic exploration only and are not medical diagnosis or treatment services.'
              : 'MedNexus AI is an academic AI Explore Exhibition platform. All interactive demonstrations use fictional, reference, or clearly labelled simulated outputs—never genuine clinical diagnoses or treatment prescriptions. Always consult qualified healthcare professionals.'}
          </div>
        </div>
        <Link
          to="/safety"
          className="shrink-0 text-xs font-semibold text-[#2764D8] hover:underline whitespace-nowrap"
        >
          Read Safety Guidelines
        </Link>
      </div>
    </div>
  );
}
