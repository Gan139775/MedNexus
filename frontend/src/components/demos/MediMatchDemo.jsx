import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleAlert,
  ClipboardList,
  HeartPulse,
  LoaderCircle,
  MessageCircle,
  Pill,
  RotateCcw,
  Search,
  ShieldCheck,
  UploadCloud,
} from 'lucide-react';
import { runHealthAssistantDemo } from '../../services/apiClient';

const SYMPTOMS = ['Fever', 'Cough', 'Headache', 'Fatigue'];
const SAMPLE_LABS = [
  { id: '', label: 'None selected' },
  { id: 'sample-cbc-panel', label: 'Fictional CBC & Glucose Panel' },
  { id: 'sample-metabolic-thyroid', label: 'Fictional Lipid & Thyroid Check' },
];

export default function MediMatchDemo({ resetSignal }) {
  const [activeTab, setActiveTab] = useState('medicine');
  const [medicineQuery, setMedicineQuery] = useState('');
  const [prescriptionText, setPrescriptionText] = useState('');
  const [imageFileName, setImageFileName] = useState('');
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');
  const [sampleLabId, setSampleLabId] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [response, setResponse] = useState(null);

  useEffect(() => {
    handleReset();
  }, [resetSignal]);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please upload a JPG or PNG medicine packaging photo for preview.');
      return;
    }
    setError('');
    setImageFileName(file.name);
    setImagePreviewUrl(URL.createObjectURL(file));
  };

  const toggleSymptom = (sym) => {
    setSelectedSymptoms((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym]
    );
  };

  const loadCompleteSample = () => {
    setMedicineQuery('Metformin');
    setPrescriptionText('MetoNorm 500 SR - 1 tab after evening meal');
    setSampleLabId('sample-cbc-panel');
    setSelectedSymptoms(['Fatigue', 'Fever']);
    setError('');
  };

  const handleRun = async () => {
    if (
      !medicineQuery.trim() &&
      !prescriptionText.trim() &&
      !imageFileName.trim() &&
      !sampleLabId &&
      selectedSymptoms.length === 0
    ) {
      setError('Add at least one input across medicine search, image preview, sample lab, or symptoms.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await runHealthAssistantDemo({
        medicine_query: medicineQuery,
        prescription_text: prescriptionText,
        symptoms: selectedSymptoms,
        sample_lab_id: sampleLabId,
        image_filename: imageFileName,
      });
      setResponse(res);
    } catch (err) {
      setError(err.message || 'Could not generate health assistant summary.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMedicineQuery('');
    setPrescriptionText('');
    setImageFileName('');
    setImagePreviewUrl('');
    setSampleLabId('');
    setSelectedSymptoms([]);
    setError('');
    setResponse(null);
  };

  const result = response?.data?.result;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-[#0F9F92] border border-emerald-200">
            <HeartPulse className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#142B4A]">
              MediMatch AI — Medicine and Health Assistant
            </h2>
            <p className="text-xs text-[#718096]">
              Unified medication reference, packaging safety guard, sample lab review, and symptom literacy.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={loadCompleteSample}
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-[#0F9F92] hover:bg-emerald-100 self-start"
        >
          Load Combined Sample Journey
        </button>
      </div>

      {/* Strict Non-Diagnosis & Appearance Policy */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs text-[#142B4A]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#2764D8] mt-0.5" />
        <span>
          <strong>Guardrails Active:</strong> This assistant never performs autonomous diagnosis or
          treatment prescribing, and <strong>never confirms medicine identity from pill or package appearance alone</strong>.
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Multi-Module Tabs */}
        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 rounded-2xl bg-[#F4F8FC] p-1.5 border border-slate-200">
            {[
              { id: 'medicine', label: 'Medicine', icon: Pill },
              { id: 'image', label: 'Med Image', icon: UploadCloud },
              { id: 'lab', label: 'Sample Lab', icon: ClipboardList },
              { id: 'symptoms', label: 'Symptoms', icon: MessageCircle },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl py-2 px-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#142B4A] shadow-sm'
                      : 'text-[#718096] hover:text-[#142B4A]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === 'medicine' && (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
              <div>
                <label className="block text-xs font-bold text-[#142B4A] mb-1">
                  Medicine Search
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718096]" />
                  <input
                    type="text"
                    value={medicineQuery}
                    onChange={(e) => setMedicineQuery(e.target.value)}
                    placeholder="e.g., Paracetamol, Metformin, Atorvastatin"
                    className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] py-2 pl-9 pr-3 text-sm focus:border-[#0F9F92] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#142B4A] mb-1">
                  Prescription Text
                </label>
                <textarea
                  rows={3}
                  value={prescriptionText}
                  onChange={(e) => setPrescriptionText(e.target.value)}
                  placeholder="Enter prescription line for reference comparison..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] p-3 text-sm focus:border-[#0F9F92] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'image' && (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F4F8FC] p-4 text-center hover:border-[#0F9F92]">
                <UploadCloud className="h-7 w-7 text-[#0F9F92]" />
                <span className="mt-1.5 text-xs font-semibold text-[#142B4A]">
                  Upload Medicine Strip / Package Photo (Preview Only)
                </span>
                <input type="file" accept="image/png,image/jpeg" onChange={handleImageUpload} className="hidden" />
              </label>
              {imagePreviewUrl && (
                <img
                  src={imagePreviewUrl}
                  alt="Uploaded medicine preview"
                  className="max-h-40 w-full rounded-xl border border-slate-200 object-contain bg-[#F4F8FC]"
                />
              )}
              <p className="text-[11px] text-amber-800 bg-amber-50 rounded-lg p-2.5 border border-amber-200">
                Visual appearance alone can never confirm a medicine&apos;s identity. Always read printed
                blister text and verify with your pharmacist.
              </p>
            </div>
          )}

          {activeTab === 'lab' && (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
              <label className="block text-xs font-bold text-[#142B4A]">
                Include Sample Laboratory Report Context
              </label>
              <select
                value={sampleLabId}
                onChange={(e) => setSampleLabId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] px-3 py-2.5 text-sm focus:border-[#0F9F92] focus:bg-white focus:outline-none"
              >
                {SAMPLE_LABS.map((lab) => (
                  <option key={lab.id} value={lab.id}>
                    {lab.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-[#718096]">
                Attaches fictional sample panel metrics for combined consultation preparation.
              </p>
            </div>
          )}

          {activeTab === 'symptoms' && (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
              <label className="block text-xs font-bold text-[#142B4A]">
                Select General Health Topics (Educational Info Only)
              </label>
              <div className="flex flex-wrap gap-2">
                {SYMPTOMS.map((sym) => {
                  const active = selectedSymptoms.includes(sym);
                  return (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => toggleSymptom(sym)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-[#0F9F92] text-white border-[#0F9F92]'
                          : 'bg-[#F4F8FC] text-[#172B4D] border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {sym}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Active Inputs Summary */}
          <div className="rounded-xl bg-[#F4F8FC] border border-slate-200 p-3 text-xs text-[#718096] space-y-1">
            <div>
              <strong className="text-[#142B4A]">Queued Context:</strong>{' '}
              {[
                medicineQuery && `Med: ${medicineQuery}`,
                imageFileName && `Image: ${imageFileName}`,
                sampleLabId && 'Sample Lab Attached',
                selectedSymptoms.length > 0 && `Symptoms: ${selectedSymptoms.join(', ')}`,
              ]
                .filter(Boolean)
                .join(' • ') || 'None yet'}
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              <CircleAlert className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex gap-2.5">
            <button type="button" onClick={handleRun} disabled={loading} className="btn-teal flex-1">
              {loading ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  <span>Preparing Guide...</span>
                </>
              ) : (
                <>
                  <HeartPulse className="h-4 w-4" />
                  <span>Generate Health Summary</span>
                </>
              )}
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Assistant Results Area */}
        <div className="lg:col-span-7">
          {!result ? (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F4F8FC] p-8 text-center">
              <HeartPulse className="h-10 w-10 text-[#0F9F92] opacity-75" />
              <h3 className="mt-3 text-base font-bold text-[#142B4A]">
                Medicine &amp; Health Information Workspace
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#718096] max-w-md">
                Use the four tabs on the left—or load the combined sample journey—to generate a unified
                patient education brief.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {result.image_safety_notice && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
                  <span>{result.image_safety_notice}</span>
                </div>
              )}

              {result.medicine_section && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#2764D8]">
                    Medicine &amp; Generic Comparison
                  </div>
                  {result.medicine_section.medicines?.length > 0 ? (
                    result.medicine_section.medicines.map((m) => (
                      <div key={m.id} className="rounded-xl bg-[#F4F8FC] p-3 text-xs space-y-1">
                        <div className="font-bold text-sm text-[#142B4A]">{m.brand_name}</div>
                        <div className="text-[#0F9F92] font-medium">{m.generic_name}</div>
                        <div className="text-[#172B4D]">{m.common_uses}</div>
                        <div className="text-[#718096]">
                          Generic Option: {m.generic_alternatives[0]?.name}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-[#718096]">
                      No matching reference medicine found. Try Paracetamol, Amoxicillin, Metformin, or Atorvastatin.
                    </p>
                  )}
                </div>
              )}

              {result.sample_lab_section && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0F9F92]">
                    Sample Lab Context ({result.sample_lab_section.report_title})
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {result.sample_lab_section.biomarkers.map((b) => (
                      <div key={b.key} className="rounded-xl bg-[#F4F8FC] p-2.5 text-xs">
                        <div className="font-bold text-[#142B4A]">{b.label}</div>
                        <div className="flex items-center justify-between mt-1">
                          <span>
                            {b.value} {b.unit}
                          </span>
                          <span
                            className={`font-semibold ${
                              b.status === 'Within Reference' ? 'text-emerald-700' : 'text-amber-700'
                            }`}
                          >
                            {b.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.symptom_education?.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                    Symptom Educational Guides &amp; Urgent Red Flags
                  </div>
                  {result.symptom_education.map((guide) => (
                    <div key={guide.topic} className="rounded-xl bg-[#F4F8FC] p-3 text-xs space-y-1">
                      <div className="font-bold text-[#142B4A]">{guide.topic}</div>
                      <div className="text-[#172B4D]">{guide.general_context}</div>
                      <div className="text-amber-800 font-medium">Red Flags: {guide.red_flags}</div>
                      <div className="text-[#718096]">Prep Tip: {guide.prep_questions}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-[#718096]">
                <CheckCircle2 className="h-4 w-4 text-[#0F9F92] shrink-0" />
                <span>{result.autonomous_diagnosis_policy}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
