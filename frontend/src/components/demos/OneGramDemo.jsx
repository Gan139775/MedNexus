import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleAlert,
  LoaderCircle,
  Pill,
  RotateCcw,
  Search,
  ShieldCheck,
  Tablets,
  Tags,
} from 'lucide-react';
import { runMedicineInfoDemo } from '../../services/apiClient';

const SAMPLE_PRESCRIPTIONS = [
  {
    label: 'Fever + Anticoagulant Check',
    query: 'Paracetamol 500',
    rx: 'Rx:\n1. ParaCare 500 (Paracetamol 500 mg) - 1 tab SOS\n2. Note: Patient takes Warfarin 5 mg daily',
  },
  {
    label: 'Diabetes + Lipid Ref',
    query: 'Metformin',
    rx: 'Rx:\n1. MetoNorm 500 SR (Metformin 500 mg) - 1 tab after dinner\n2. AtorvaShield 10 (Atorvastatin 10 mg) - 1 tab HS',
  },
  {
    label: 'Antibiotic Safety Ref',
    query: 'Amoxicillin',
    rx: 'Rx:\n1. AmoxiSafe 500 (Amoxicillin 500 mg) - 1 cap TDS x 5 days',
  },
];

export default function OneGramDemo({ resetSignal }) {
  const [medicineQuery, setMedicineQuery] = useState('');
  const [prescriptionText, setPrescriptionText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [response, setResponse] = useState(null);

  useEffect(() => {
    setMedicineQuery('');
    setPrescriptionText('');
    setError('');
    setResponse(null);
  }, [resetSignal]);

  const handleAnalyze = async (e) => {
    e?.preventDefault();
    if (!medicineQuery.trim() && !prescriptionText.trim()) {
      setError('Please enter a medicine name or paste sample prescription text.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await runMedicineInfoDemo({
        medicine_query: medicineQuery,
        prescription_text: prescriptionText,
      });
      setResponse(res);
    } catch (err) {
      setError(err.message || 'Could not process medicine query.');
    } finally {
      setLoading(false);
    }
  };

  const loadSample = (sample) => {
    setMedicineQuery(sample.query);
    setPrescriptionText(sample.rx);
    setError('');
  };

  const handleReset = () => {
    setMedicineQuery('');
    setPrescriptionText('');
    setError('');
    setResponse(null);
  };

  const data = response?.data?.result;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2764D8] border border-blue-200">
            <Pill className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#142B4A]">
              OneGram AI — Medicine Information Assistant
            </h2>
            <p className="text-xs text-[#718096]">
              Explore prescription parsing, generic comparisons, fictional reference prices, and safety alerts.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_PRESCRIPTIONS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => loadSample(sample)}
              className="rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-xs font-semibold text-[#2764D8] hover:bg-blue-100 transition-colors"
            >
              Sample: {sample.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Workspace */}
      <form onSubmit={handleAnalyze} className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#142B4A] mb-1.5">
              Medicine Name Search
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718096]" />
              <input
                type="text"
                value={medicineQuery}
                onChange={(e) => setMedicineQuery(e.target.value)}
                placeholder="Try: Paracetamol, Amoxicillin, Metformin, Atorvastatin"
                className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] py-2.5 pl-10 pr-3 text-sm focus:border-[#2764D8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2764D8]/20"
              />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['Paracetamol', 'Amoxicillin', 'Metformin', 'Atorvastatin'].map((med) => (
                <button
                  key={med}
                  type="button"
                  onClick={() => setMedicineQuery(med)}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-[#172B4D] hover:bg-slate-200"
                >
                  {med}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#142B4A] mb-1.5">
              Prescription Text Input
            </label>
            <textarea
              rows={4}
              value={prescriptionText}
              onChange={(e) => setPrescriptionText(e.target.value)}
              placeholder="Paste sample prescription lines (e.g., Metformin 500 SR + Atorvastatin 10)..."
              className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] p-3 text-sm focus:border-[#2764D8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2764D8]/20"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              <CircleAlert className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5">
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  <span>Analyze Medicine & Rx</span>
                </>
              )}
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-7">
          {!data ? (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F4F8FC] p-8 text-center">
              <Tablets className="h-10 w-10 text-[#2764D8] opacity-70" />
              <h3 className="mt-3 text-base font-bold text-[#142B4A]">
                Ready for Medicine & Prescription Review
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#718096] max-w-md">
                Enter a reference medicine name or click one of the sample prescriptions above to inspect
                generic equivalents, fictional reference prices, and safety warnings.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-blue-50/70 border border-blue-200 px-3.5 py-2 text-xs">
                <span className="font-semibold text-[#142B4A]">
                  {response.data.data_classification}
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-medium text-[#2764D8] border border-blue-200">
                  Source: {response.source === 'fastapi' ? 'FastAPI Backend' : 'Local Offline Engine'}
                </span>
              </div>

              {data.interaction_alerts?.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                    <span>Interaction & Safety Alerts</span>
                  </div>
                  {data.interaction_alerts.map((alert) => (
                    <p key={alert} className="text-xs text-amber-900">
                      • {alert}
                    </p>
                  ))}
                </div>
              )}

              {data.medicines?.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-[#F4F8FC] p-6 text-center space-y-2">
                  <p className="text-sm font-semibold text-[#142B4A]">
                    No matching entries found in the educational reference dataset.
                  </p>
                  <p className="text-xs text-[#718096]">
                    This demo intentionally restricts lookups to verified educational entries (Paracetamol,
                    Amoxicillin, Metformin, Atorvastatin) rather than inventing unverified drug data.
                  </p>
                </div>
              ) : (
                data.medicines.map((med) => (
                  <div key={med.id} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold text-[#0F9F92]">
                          {med.therapeutic_class}
                        </span>
                        <h3 className="text-lg font-bold text-[#142B4A]">{med.brand_name}</h3>
                        <p className="text-xs text-[#718096]">Active Salt: {med.generic_name}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Reference Entry</span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#172B4D] bg-[#F4F8FC] rounded-xl p-3">
                      <strong>Overview:</strong> {med.common_uses} {med.standard_notes}
                    </p>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* Generic Alternatives */}
                      <div className="rounded-xl border border-slate-200 p-3.5 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#142B4A]">
                          <Tablets className="h-4 w-4 text-[#2764D8]" />
                          <span>Generic Alternative Comparison</span>
                        </div>
                        {med.generic_alternatives.map((alt) => (
                          <div key={alt.name} className="rounded-lg bg-[#F4F8FC] p-2 text-xs">
                            <div className="font-semibold text-[#142B4A]">{alt.name}</div>
                            <div className="text-[#0F9F92]">{alt.equivalence}</div>
                            <div className="text-[#718096]">{alt.note}</div>
                          </div>
                        ))}
                      </div>

                      {/* Fictional Price Comparison */}
                      <div className="rounded-xl border border-slate-200 p-3.5 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#142B4A]">
                          <Tags className="h-4 w-4 text-[#0F9F92]" />
                          <span>Sample Price Comparison (Fictional)</span>
                        </div>
                        <div className="space-y-1.5">
                          {med.reference_prices_fictional.map((p) => (
                            <div
                              key={p.label}
                              className="flex items-center justify-between rounded-lg bg-[#F4F8FC] px-2.5 py-1.5 text-xs"
                            >
                              <span className="text-[#172B4D]">{p.label}</span>
                              <span className="font-bold text-[#142B4A]">{p.price_inr}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Safety Information */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#142B4A]">
                        <ShieldCheck className="h-4 w-4 text-[#2764D8]" />
                        <span>Medicine Safety & Known Interactions</span>
                      </div>
                      <ul className="space-y-1 text-xs text-[#172B4D]">
                        {med.safety_warnings.map((w) => (
                          <li key={w}>• {w}</li>
                        ))}
                      </ul>
                      <div className="pt-1 text-xs text-[#718096]">
                        <strong>Key Interaction Topics:</strong> {med.interactions.join(' • ')}
                      </div>
                    </div>
                  </div>
                ))
              )}

              <p className="text-[11px] text-[#718096] italic">{data.note}</p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
