import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleAlert,
  Image as ImageIcon,
  Layers,
  LoaderCircle,
  Microscope,
  RotateCcw,
  Scan,
  ScanLine,
  UploadCloud,
} from 'lucide-react';
import { SAMPLE_RADIOLOGY_IMAGES } from '../../data/toolsData';
import { runMedicalImageDemo } from '../../services/apiClient';

const ALLOWED_EXT = ['.jpg', '.jpeg', '.png', '.dcm'];

export default function XRayAnalyzerDemo({ resetSignal }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileMeta, setFileMeta] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [sampleId, setSampleId] = useState('');
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [invert, setInvert] = useState(false);
  const [progress, setProgress] = useState(0);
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
      setError('Unsupported file type. Upload JPG, JPEG, PNG, or DICOM (.dcm).');
      return;
    }

    setError('');
    setSampleId('');
    setSelectedFile(file);
    setResponse(null);
    const sizeKb = Math.round((file.size / 1024) * 100) / 100;

    if (lower.endsWith('.dcm')) {
      setPreviewUrl('');
      const reader = new FileReader();
      reader.onload = () => {
        const bytes = new Uint8Array(reader.result);
        const dicomMagic =
          bytes.length > 132 &&
          bytes[128] === 68 &&
          bytes[129] === 73 &&
          bytes[130] === 67 &&
          bytes[131] === 77;
        setFileMeta({
          name: file.name,
          sizeKb,
          type: 'DICOM (.dcm)',
          isDicom: true,
          dicomMagic,
          dimensions: 'DICOM PixelData Container',
        });
      };
      reader.readAsArrayBuffer(file.slice(0, 256));
    } else {
      const objUrl = URL.createObjectURL(file);
      setPreviewUrl(objUrl);
      const img = new window.Image();
      img.onload = () => {
        setFileMeta({
          name: file.name,
          sizeKb,
          type: file.type || 'Raster Image',
          isDicom: false,
          dimensions: `${img.width} × ${img.height} px`,
        });
      };
      img.src = objUrl;
    }
  };

  const handleLoadSample = (id) => {
    const sample = SAMPLE_RADIOLOGY_IMAGES[id];
    if (!sample) return;
    setSelectedFile(null);
    setFileMeta(null);
    setSampleId(id);
    setPreviewUrl(sample.dataUrl);
    setError('');
    setResponse(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile && !sampleId) {
      setError('Please upload a JPG/PNG/DICOM image or select a sample scan first.');
      return;
    }
    setError('');
    setLoading(true);
    setProgress(25);

    const timer = setInterval(() => {
      setProgress((prev) => (prev < 85 ? prev + 20 : prev));
    }, 180);

    try {
      const res = await runMedicalImageDemo({
        file: selectedFile,
        fileMeta,
        sampleId,
      });
      setProgress(100);
      setResponse(res);
    } catch (err) {
      setError(err.message || 'Image inspection failed.');
    } finally {
      clearInterval(timer);
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setFileMeta(null);
    setPreviewUrl('');
    setSampleId('');
    setBrightness(100);
    setContrast(100);
    setInvert(false);
    setProgress(0);
    setError('');
    setResponse(null);
  };

  const result = response?.data?.result;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-[#142B4A] border border-slate-300">
            <ScanLine className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#142B4A]">
              X-Ray AI Analyzer — Medical Image Analysis Interface
            </h2>
            <p className="text-xs text-[#718096]">
              Inspect JPG, JPEG, PNG, or DICOM (.dcm) headers with interactive viewing controls and educational simulation.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleLoadSample('sample-chest-xray')}
            className="rounded-xl border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-slate-200"
          >
            Load Chest X-Ray Sample
          </button>
          <button
            type="button"
            onClick={() => handleLoadSample('sample-brain-mri')}
            className="rounded-xl border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-[#142B4A] hover:bg-slate-200"
          >
            Load Brain MRI Sample
          </button>
        </div>
      </div>

      {/* Strict Educational Simulation Warning */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">
        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
        <span>
          <strong>Educational Simulation Notice:</strong> No validated clinical diagnostic imaging model is
          running in this demo. MedNexus AI inspects real file metadata and shows educational workflow
          explanations without fabricating genuine diagnoses.
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Upload & Viewer Column */}
        <div className="lg:col-span-6 space-y-4">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-[#F4F8FC] p-5 text-center hover:border-[#2764D8] hover:bg-blue-50/40 transition-colors">
            <UploadCloud className="h-8 w-8 text-[#2764D8]" />
            <span className="mt-2 text-sm font-semibold text-[#142B4A]">
              Upload Medical Image (JPG, JPEG, PNG, or DICOM .dcm)
            </span>
            <span className="mt-1 text-xs text-[#718096]">Max 10 MB • Local preview &amp; header check</span>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.dcm"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {/* Image Preview Box */}
          <div className="rounded-2xl border border-slate-200 bg-[#0B1320] p-4 text-white space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <ImageIcon className="h-4 w-4 text-[#0F9F92]" />
                <span>Radiology Preview Viewport</span>
              </span>
              {fileMeta && <span>{fileMeta.dimensions}</span>}
            </div>

            <div className="flex min-h-[250px] items-center justify-center overflow-hidden rounded-xl bg-[#070D17] border border-slate-800 p-2">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Medical image preview"
                  style={{
                    filter: `brightness(${brightness}%) contrast(${contrast}%) ${invert ? 'invert(1)' : ''}`,
                  }}
                  className="max-h-[280px] w-auto object-contain transition-all"
                />
              ) : fileMeta?.isDicom ? (
                <div className="p-6 text-center space-y-2">
                  <Scan className="mx-auto h-10 w-10 text-[#0F9F92]" />
                  <div className="text-sm font-semibold">DICOM File Loaded: {fileMeta.name}</div>
                  <div className="text-xs text-slate-400">
                    {fileMeta.dicomMagic
                      ? 'Valid DICM preamble verified at byte offset 128.'
                      : 'Raw .dcm container loaded (non-standard preamble).'}
                  </div>
                </div>
              ) : (
                <div className="text-center text-xs text-slate-400 p-6">
                  Upload a scan or choose one of the educational teaching schematics above.
                </div>
              )}
            </div>

            {/* Viewport Adjustments */}
            <div className="grid grid-cols-3 gap-3 pt-1 text-[11px]">
              <div>
                <label className="block text-slate-300 mb-1">Brightness ({brightness}%)</label>
                <input
                  type="range"
                  min={50}
                  max={175}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full accent-[#0F9F92]"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1">Contrast ({contrast}%)</label>
                <input
                  type="range"
                  min={50}
                  max={175}
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="w-full accent-[#2764D8]"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => setInvert((prev) => !prev)}
                  className={`w-full rounded-lg px-2.5 py-1.5 text-xs font-semibold border transition-colors ${
                    invert
                      ? 'bg-[#0F9F92] border-[#0F9F92] text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {invert ? 'Inverted' : 'Invert Grayscale'}
                </button>
              </div>
            </div>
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
                  <span>Inspecting Scan...</span>
                </>
              ) : (
                <>
                  <Microscope className="h-4 w-4" />
                  <span>Run Educational Inspection</span>
                </>
              )}
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              <span>Clear / Reset</span>
            </button>
          </div>
        </div>

        {/* Progress, Metadata & Findings Dashboard */}
        <div className="lg:col-span-6 space-y-4">
          {(loading || progress > 0) && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#142B4A]">
                <span>Imaging Pipeline Progress</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#2764D8] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {!result ? (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F4F8FC] p-8 text-center">
              <Layers className="h-10 w-10 text-[#142B4A] opacity-60" />
              <h3 className="mt-3 text-base font-bold text-[#142B4A]">
                Findings &amp; Metadata Dashboard
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#718096] max-w-md">
                Click &ldquo;Run Educational Inspection&rdquo; after selecting a sample or uploading an image to
                view verified image metadata and simulated workflow stages.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Image Information */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#2764D8]">
                    Verified Image Metadata
                  </span>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    Educational Simulation
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-[#F4F8FC] p-2.5">
                    <div className="text-[#718096]">File / Case</div>
                    <div className="font-semibold text-[#142B4A] truncate">{result.filename}</div>
                  </div>
                  <div className="rounded-xl bg-[#F4F8FC] p-2.5">
                    <div className="text-[#718096]">Format</div>
                    <div className="font-semibold text-[#142B4A]">{result.metadata.format}</div>
                  </div>
                  <div className="rounded-xl bg-[#F4F8FC] p-2.5">
                    <div className="text-[#718096]">Dimensions</div>
                    <div className="font-semibold text-[#142B4A]">{result.metadata.dimensions}</div>
                  </div>
                  <div className="rounded-xl bg-[#F4F8FC] p-2.5">
                    <div className="text-[#718096]">DICOM Header</div>
                    <div className="font-semibold text-[#142B4A]">
                      {result.metadata.dicom_header_detected ? 'Detected (DICM)' : 'Not Present'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Simulated Findings Dashboard */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                  Structured Observations (Educational Simulation)
                </div>
                {result.simulated_observations.map((obs) => (
                  <div
                    key={obs.region}
                    className="rounded-xl border border-slate-200 bg-[#F4F8FC] p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#142B4A]">{obs.region}</span>
                      <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-[#0F9F92] border border-slate-200">
                        {obs.confidence_label}
                      </span>
                    </div>
                    <p className="mt-1 text-[#172B4D]">{obs.observation}</p>
                  </div>
                ))}
              </div>

              {/* Explanation Panel */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0F9F92]">
                  How Medical Imaging AI Works Here
                </div>
                <p className="text-xs sm:text-sm text-[#172B4D] leading-relaxed">
                  {result.explanation}
                </p>
                <ul className="pt-1 space-y-1 text-xs text-[#718096]">
                  {result.pipeline_stages.map((stage) => (
                    <li key={stage} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0F9F92] shrink-0" />
                      <span>{stage}</span>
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
