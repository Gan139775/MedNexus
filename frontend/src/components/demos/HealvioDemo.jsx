import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ChartLine,
  CheckCircle2,
  CircleAlert,
  FileHeart,
  FileSearch,
  FileText,
  LoaderCircle,
  MessageCircle,
  RotateCcw,
  UploadCloud,
} from 'lucide-react';
import { runReportAnalysisDemo } from '../../services/apiClient';

const ALLOWED_EXT = ['.pdf', '.jpg', '.jpeg', '.png'];

export default function HealvioDemo({ resetSignal }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileMeta, setFileMeta] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isPdf, setIsPdf] = useState(false);
  const [sampleId, setSampleId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [response, setResponse] = useState(null);

  useEffect(() => {
    handleReset();
  }, [resetSignal]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const lower = file.name.toLowerCase();
    if (!ALLOWED_EXT.some((ext) => lower.endsWith(ext))) {
      setError('Unsupported report format. Upload PDF, JPG, JPEG, or PNG.');
      return;
    }

    setError('');
    setSampleId('');
    setSelectedFile(file);
    setResponse(null);
    const pdfFlag = lower.endsWith('.pdf');
    setIsPdf(pdfFlag);
    setPreviewUrl(URL.createObjectURL(file));
    setFileMeta({
      name: file.name,
      sizeKb: Math.round((file.size / 1024) * 100) / 100,
      isPdf: pdfFlag,
    });
  };

  const loadSample = async (id) => {
    setSelectedFile(null);
    setFileMeta(null);
    setPreviewUrl('');
    setIsPdf(false);
    setSampleId(id);
    setError('');
    setLoading(true);
    try {
      const res = await runReportAnalysisDemo({ sampleId: id });
      setResponse(res);
    } catch (err) {
      setError(err.message || 'Could not load sample report.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile && !sampleId) {
      setError('Upload a PDF/JPG/PNG report or choose a fictional sample report.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await runReportAnalysisDemo({
        file: selectedFile,
        fileMeta,
        sampleId,
      });
      setResponse(res);
    } catch (err) {
      setError(err.message || 'Report processing failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setFileMeta(null);
    setPreviewUrl('');
    setIsPdf(false);
    setSampleId('');
    setError('');
    setResponse(null);
  };

  const result = response?.data?.result;

  const computeMarkerPercent = (val, low, high) => {
    const span = Math.max(high - low, 1);
    const extendedLow = Math.max(0, low - span * 0.4);
    const extendedHigh = high + span * 0.4;
    const pct = ((val - extendedLow) / (extendedHigh - extendedLow)) * 100;
    return Math.max(4, Math.min(96, pct));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-[#2764D8] border border-indigo-200">
            <FileHeart className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#142B4A]">
              Healvio — AI Medical Report Analysis Interface
            </h2>
            <p className="text-xs text-[#718096]">
              Upload PDF/JPG/PNG reports or test fictional lab panels with range bars and doctor discussion prompts.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => loadSample('sample-cbc-panel')}
            className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-[#2764D8] hover:bg-indigo-100"
          >
            Fictional Sample: CBC &amp; Glucose
          </button>
          <button
            type="button"
            onClick={() => loadSample('sample-metabolic-thyroid')}
            className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-[#2764D8] hover:bg-indigo-100"
          >
            Fictional Sample: Lipid &amp; Thyroid
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Upload & Preview Column */}
        <div className="lg:col-span-5 space-y-4">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-[#F4F8FC] p-5 text-center hover:border-[#2764D8] hover:bg-blue-50/40 transition-colors">
            <UploadCloud className="h-8 w-8 text-[#2764D8]" />
            <span className="mt-2 text-sm font-semibold text-[#142B4A]">
              Upload Lab Report (PDF, JPG, or PNG)
            </span>
            <span className="mt-1 text-xs text-[#718096]">
              Text-based PDFs extract via FastAPI pypdf; images show honest OCR simulation notice
            </span>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {/* Report Preview */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#142B4A]">
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-[#2764D8]" />
                <span>Report Preview</span>
              </span>
              {fileMeta && <span className="text-[#718096]">{fileMeta.sizeKb} KB</span>}
            </div>

            {previewUrl ? (
              isPdf ? (
                <object
                  data={previewUrl}
                  type="application/pdf"
                  className="h-64 w-full rounded-xl border border-slate-200"
                >
                  <div className="p-6 text-center text-xs text-[#718096]">
                    PDF loaded ({fileMeta?.name}). Inline PDF preview is unavailable in this browser frame,
                    but you can still run text extraction.
                  </div>
                </object>
              ) : (
                <img
                  src={previewUrl}
                  alt="Uploaded lab report preview"
                  className="max-h-64 w-full rounded-xl border border-slate-200 object-contain bg-[#F4F8FC]"
                />
              )
            ) : (
              <div className="flex h-44 items-center justify-center rounded-xl bg-[#F4F8FC] border border-slate-200 text-xs text-[#718096] p-4 text-center">
                {result?.report_title
                  ? `Active Preset: ${result.report_title}`
                  : 'Upload a PDF/image or click a fictional sample report above.'}
              </div>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
              <CircleAlert className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex gap-2.5">
            <button type="button" onClick={handleAnalyze} disabled={loading} className="btn-primary flex-1">
              {loading ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  <span>Processing Report...</span>
                </>
              ) : (
                <>
                  <FileSearch className="h-4 w-4" />
                  <span>Extract &amp; Analyze Report</span>
                </>
              )}
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* OCR Workflow & Biomarker Visualization */}
        <div className="lg:col-span-7 space-y-4">
          {!result ? (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F4F8FC] p-8 text-center">
              <ChartLine className="h-10 w-10 text-[#2764D8] opacity-70" />
              <h3 className="mt-3 text-base font-bold text-[#142B4A]">
                Lab Extraction &amp; Reference-Range Visualizer
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#718096] max-w-md">
                Extracted PDF text vs. simulated fictional reports are always clearly separated.
                Missing values are never invented.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* OCR Status Banner */}
              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#142B4A]">{result.extraction_mode}</span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#2764D8] border border-blue-200">
                    Abnormal Flags: {result.abnormal_count}
                  </span>
                </div>
                <p className="text-xs text-[#172B4D]">{result.ocr_status}</p>
              </div>

              {/* Extracted Text Snippet */}
              {result.extracted_text && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Extracted / Sample Report Text
                  </div>
                  <pre className="max-h-32 overflow-y-auto whitespace-pre-wrap rounded-xl bg-[#F4F8FC] p-3 text-xs text-[#172B4D] font-mono">
                    {result.extracted_text}
                  </pre>
                </div>
              )}

              {/* Biomarkers with Reference Range Bars */}
              {result.biomarkers?.length > 0 && (
                <div className="space-y-3">
                  {result.biomarkers.map((marker) => {
                    const isAbnormal = marker.status !== 'Within Reference';
                    const pct = computeMarkerPercent(marker.value, marker.ref_low, marker.ref_high);
                    return (
                      <div
                        key={marker.key}
                        className={`rounded-2xl border p-4 space-y-2.5 ${
                          isAbnormal ? 'border-amber-300 bg-amber-50/40' : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="text-sm font-bold text-[#142B4A]">{marker.label}</div>
                            <div className="text-[11px] text-[#718096]">
                              Source: {marker.source_tag} • Ref: {marker.ref_low} – {marker.ref_high}{' '}
                              {marker.unit}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-extrabold text-[#142B4A]">
                              {marker.value} {marker.unit}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                isAbnormal
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {isAbnormal ? (
                                <AlertTriangle className="h-3 w-3" />
                              ) : (
                                <CheckCircle2 className="h-3 w-3" />
                              )}
                              <span>{marker.status}</span>
                            </span>
                          </div>
                        </div>

                        {/* Reference Bar */}
                        <div className="relative h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className="absolute inset-y-0 bg-emerald-200"
                            style={{ left: '22%', right: '22%' }}
                          />
                          <div
                            className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow ${
                              isAbnormal ? 'bg-amber-600' : 'bg-[#0F9F92]'
                            }`}
                            style={{ left: `${pct}%` }}
                          />
                        </div>

                        <p className="text-xs text-[#172B4D]">
                          <strong>Plain-Language Note:</strong> {marker.plain_explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Doctor Discussion Questions */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F9F92]">
                  <MessageCircle className="h-4 w-4" />
                  <span>Questions to Discuss With Your Doctor</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#172B4D]">
                  {result.doctor_questions.map((q) => (
                    <li key={q} className="rounded-lg bg-[#F4F8FC] px-3 py-2">
                      • {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
