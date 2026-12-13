import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BrainCircuit,
  Calculator,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  LoaderCircle,
  RotateCcw,
  Stethoscope,
} from 'lucide-react';
import { runClinicalSupportDemo } from '../../services/apiClient';

const SYMPTOM_OPTIONS = ['Fever', 'Fatigue', 'Chest Pain', 'Shortness of Breath', 'Confusion', 'Mild Infection'];
const MED_OPTIONS = ['Warfarin 5mg', 'Metformin 500mg', 'Lisinopril 10mg', 'Penicillin Allergy Note'];
const PROPOSED_OPTIONS = [
  'Amoxicillin Reference',
  'Ibuprofen (NSAID) Reference',
  'Paracetamol Reference',
  'Metformin Renal Check',
];

const PRESET_SCENARIOS = [
  {
    label: 'Renal & Metformin Check',
    age: 72,
    weight: 58,
    scr: 2.3,
    sex: 'female',
    symptoms: ['Fatigue'],
    meds: ['Metformin 500mg'],
    proposed: 'Metformin Renal Check',
    notes: 'Elderly fictional patient scenario with elevated serum creatinine.',
  },
  {
    label: 'Warfarin + NSAID Alert',
    age: 64,
    weight: 76,
    scr: 1.0,
    sex: 'male',
    symptoms: ['Fever'],
    meds: ['Warfarin 5mg'],
    proposed: 'Ibuprofen (NSAID) Reference',
    notes: 'Demonstrates rule-based bleeding interaction flag.',
  },
  {
    label: 'Standard Outpatient Check',
    age: 32,
    weight: 68,
    scr: 0.9,
    sex: 'female',
    symptoms: ['Fever', 'Mild Infection'],
    meds: ['Lisinopril 10mg'],
    proposed: 'Amoxicillin Reference',
    notes: 'Standard reference calculation scenario.',
  },
];

export default function MedThinksDemo({ resetSignal }) {
  const [age, setAge] = useState(45);
  const [weight, setWeight] = useState(70);
  const [scr, setScr] = useState(1.0);
  const [sex, setSex] = useState('female');
  const [symptoms, setSymptoms] = useState(['Fever']);
  const [currentMeds, setCurrentMeds] = useState(['Lisinopril 10mg']);
  const [proposedMedicine, setProposedMedicine] = useState('Amoxicillin Reference');
  const [clinicalNotes, setClinicalNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [response, setResponse] = useState(null);

  useEffect(() => {
    setAge(45);
    setWeight(70);
    setScr(1.0);
    setSex('female');
    setSymptoms(['Fever']);
    setCurrentMeds(['Lisinopril 10mg']);
    setProposedMedicine('Amoxicillin Reference');
    setClinicalNotes('');
    setError('');
    setResponse(null);
  }, [resetSignal]);

  const toggleItem = (item, list, setter) => {
    setter(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const loadScenario = (s) => {
    setAge(s.age);
    setWeight(s.weight);
    setScr(s.scr);
    setSex(s.sex);
    setSymptoms(s.symptoms);
    setCurrentMeds(s.meds);
    setProposedMedicine(s.proposed);
    setClinicalNotes(s.notes);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (age < 1 || age > 120 || weight <= 2 || scr <= 0.1) {
      setError('Enter valid physiological ranges (Age 1–120, Weight > 2 kg, SCr > 0.1 mg/dL).');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await runClinicalSupportDemo({
        patient_age_years: Number(age),
        weight_kg: Number(weight),
        serum_creatinine_mg_dl: Number(scr),
        sex,
        symptoms,
        current_medications: currentMeds,
        proposed_medicine: proposedMedicine,
        clinical_notes: clinicalNotes,
      });
      setResponse(res);
    } catch (err) {
      setError(err.message || 'Clinical calculation error.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAge(45);
    setWeight(70);
    setScr(1.0);
    setSex('female');
    setSymptoms([]);
    setCurrentMeds([]);
    setProposedMedicine('Amoxicillin Reference');
    setClinicalNotes('');
    setError('');
    setResponse(null);
  };

  const result = response?.data?.result;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-[#0F9F92] border border-teal-200">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#142B4A]">
              medThinks — Clinical Decision Support Dashboard
            </h2>
            <p className="text-xs text-[#718096]">
              Fictional patient scenarios with transparent Cockcroft-Gault renal clearance &amp; rule-based risk flags.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESET_SCENARIOS.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => loadScenario(s)}
              className="rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-1.5 text-xs font-semibold text-[#0F9F92] hover:bg-teal-100 transition-colors"
            >
              Preset: {s.label}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-12">
        {/* Clinical Input Form */}
        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#142B4A] mb-1">Age (years)</label>
              <input
                type="number"
                min={1}
                max={120}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#0F9F92] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#142B4A] mb-1">Weight (kg)</label>
              <input
                type="number"
                min={3}
                max={300}
                step="0.5"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#0F9F92] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#142B4A] mb-1">
                Serum Creatinine (mg/dL)
              </label>
              <input
                type="number"
                min={0.2}
                max={20}
                step="0.1"
                value={scr}
                onChange={(e) => setScr(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#0F9F92] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#142B4A] mb-1">Sex (Formula Factor)</label>
              <select
                value={sex}
                onChange={(e) => setSex(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#0F9F92] focus:bg-white focus:outline-none"
              >
                <option value="female">Female (×0.85)</option>
                <option value="male">Male (×1.00)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#142B4A] mb-1.5">
              Fictional Presenting Symptoms
            </label>
            <div className="flex flex-wrap gap-1.5">
              {SYMPTOM_OPTIONS.map((sym) => {
                const active = symptoms.includes(sym);
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => toggleItem(sym, symptoms, setSymptoms)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors ${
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

          <div>
            <label className="block text-xs font-bold text-[#142B4A] mb-1.5">
              Active Regimen &amp; Allergy Notes
            </label>
            <div className="flex flex-wrap gap-1.5">
              {MED_OPTIONS.map((med) => {
                const active = currentMeds.includes(med);
                return (
                  <button
                    key={med}
                    type="button"
                    onClick={() => toggleItem(med, currentMeds, setCurrentMeds)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-[#142B4A] text-white border-[#142B4A]'
                        : 'bg-[#F4F8FC] text-[#172B4D] border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {med}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#142B4A] mb-1">
              Proposed Reference Medication Review
            </label>
            <select
              value={proposedMedicine}
              onChange={(e) => setProposedMedicine(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#0F9F92] focus:bg-white focus:outline-none"
            >
              {PROPOSED_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#142B4A] mb-1">
              Scenario Notes (Optional)
            </label>
            <input
              type="text"
              value={clinicalNotes}
              onChange={(e) => setClinicalNotes(e.target.value)}
              placeholder="e.g., Fictional ward case study"
              className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#0F9F92] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              <CircleAlert className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex gap-2.5">
            <button type="submit" disabled={loading} className="btn-teal flex-1">
              {loading ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  <span>Computing...</span>
                </>
              ) : (
                <>
                  <BrainCircuit className="h-4 w-4" />
                  <span>Run Decision Support</span>
                </>
              )}
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Decision Support Output */}
        <div className="lg:col-span-7">
          {!result ? (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F4F8FC] p-8 text-center">
              <Calculator className="h-10 w-10 text-[#0F9F92] opacity-75" />
              <h3 className="mt-3 text-base font-bold text-[#142B4A]">
                Structured Clinical Review Workspace
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#718096] max-w-md">
                Configure a fictional scenario or pick a preset above to view transparent Cockcroft-Gault
                calculations, sample weight-based math, and rule-based interaction alerts.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Top Risk Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-[#F4F8FC] p-4">
                <div className="flex items-center gap-2.5">
                  <Activity className="h-5 w-5 text-[#0F9F92]" />
                  <div>
                    <div className="text-xs text-[#718096]">Overall Educational Priority</div>
                    <div className="text-base font-bold text-[#142B4A]">{result.overall_risk}</div>
                  </div>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#142B4A] border border-slate-200">
                  {response.source === 'fastapi' ? 'FastAPI Rules Engine' : 'Offline Rules Engine'}
                </span>
              </div>

              {/* Transparent Calculations */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2764D8]">
                      Cockcroft-Gault CrCl
                    </span>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#2764D8]">
                      {result.calculations.cockcroft_gault.renal_risk} Risk
                    </span>
                  </div>
                  <div className="text-2xl font-extrabold text-[#142B4A]">
                    {result.calculations.cockcroft_gault.result_ml_min}{' '}
                    <span className="text-xs font-medium text-[#718096]">mL/min</span>
                  </div>
                  <div className="text-xs font-medium text-[#0F9F92]">
                    {result.calculations.cockcroft_gault.renal_band}
                  </div>
                  <code className="block rounded-lg bg-[#F4F8FC] p-2 text-[11px] text-[#172B4D]">
                    {result.calculations.cockcroft_gault.formula}
                  </code>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0F9F92]">
                    Sample Weight-Based Illustration
                  </span>
                  <div className="text-2xl font-extrabold text-[#142B4A]">
                    {result.calculations.sample_weight_dose.capped_mg}{' '}
                    <span className="text-xs font-medium text-[#718096]">mg (capped)</span>
                  </div>
                  <div className="text-xs text-[#718096]">
                    Uncapped arithmetic: {result.calculations.sample_weight_dose.uncapped_mg} mg
                  </div>
                  <code className="block rounded-lg bg-[#F4F8FC] p-2 text-[11px] text-[#172B4D]">
                    {result.calculations.sample_weight_dose.formula}
                  </code>
                </div>
              </div>

              {/* Interaction Flags */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <span>Rule-Based Interaction &amp; Safety Analysis</span>
                </div>
                {result.interaction_flags.map((flag, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border p-3 text-xs ${
                      flag.severity === 'Critical' || flag.severity === 'High'
                        ? 'border-amber-200 bg-amber-50 text-amber-950'
                        : 'border-slate-200 bg-[#F4F8FC] text-[#172B4D]'
                    }`}
                  >
                    <div className="font-bold">
                      [{flag.severity}] {flag.pair}
                    </div>
                    <div className="mt-0.5">{flag.rationale}</div>
                  </div>
                ))}
              </div>

              {/* Decision Support Checklist */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                  <ClipboardCheck className="h-4 w-4 text-[#0F9F92]" />
                  <span>Clinician Verification Checklist</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#172B4D]">
                  {result.decision_support_checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F9F92]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
