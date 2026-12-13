import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Maximize2,
  Minimize2,
  QrCode,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Link } from 'react-router-dom';
import { EXHIBITION_CONFIG } from '../data/exhibitionConfig';
import { MEDICAL_TOOLS } from '../data/toolsData';
import { ToolIcon } from '../utils/iconRegistry';

export default function ExhibitionMode({ isOpen, onClose, onResetVisitorSession }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  if (!isOpen) return null;

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be restricted by browser embedding; UI still remains full-viewport
    }
  };

  const handleReset = () => {
    onResetVisitorSession();
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F4F8FC] overflow-y-auto">
      {/* Kiosk Top Bar */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-[#142B4A] text-white px-4 sm:px-8 py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F9F92] text-white">
              <ToolIcon name="HeartPulse" className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-bold tracking-tight">
                  {EXHIBITION_CONFIG.brandName}
                </span>
                <span className="rounded-full bg-[#2764D8] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide">
                  Exhibition Kiosk Mode
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {EXHIBITION_CONFIG.institution} • {EXHIBITION_CONFIG.subjectCode} ({EXHIBITION_CONFIG.subject})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F9F92] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B8378] transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo Data (Next Visitor)</span>
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span>Exit Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Fullscreen Kiosk</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#142B4A] hover:bg-slate-100 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
              <span>Exit Exhibition Mode</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-8 py-6 space-y-6">
        {resetNotice && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>All interactive demonstration inputs and uploaded previews have been reset for the next visitor.</span>
          </div>
        )}

        {/* Banner + QR Access */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="med-card p-6 lg:col-span-2 flex flex-col justify-between bg-white">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2764D8]">
                <FlaskConical className="h-3.5 w-3.5" />
                <span>{EXHIBITION_CONFIG.exhibitionType} • {EXHIBITION_CONFIG.department}</span>
              </span>
              <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                {EXHIBITION_CONFIG.visionTagline}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#718096] leading-relaxed">
                Tap any of the five medical AI platforms below to launch its interactive demonstration
                or inspect its capabilities. Every demo is safe, offline-capable, and strictly educational.
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
              <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                <strong>Medical Safety Disclaimer:</strong> All demonstrations are academic simulations
                using reference or fictional datasets. They do not provide medical diagnosis, prescribing,
                or treatment advice.
              </p>
            </div>
          </div>

          <div className="med-card p-6 flex flex-col items-center justify-center text-center bg-white">
            <div className="flex items-center gap-2 text-sm font-bold text-[#142B4A]">
              <QrCode className="h-4 w-4 text-[#2764D8]" />
              <span>Scan to Open on Mobile</span>
            </div>
            <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <QRCodeSVG
                value={EXHIBITION_CONFIG.deployedUrl}
                size={132}
                fgColor="#142B4A"
                bgColor="#FFFFFF"
                level="M"
              />
            </div>
            <p className="mt-3 text-xs text-[#718096] break-all max-w-[240px]">
              {EXHIBITION_CONFIG.deployedUrl}
            </p>
          </div>
        </div>

        {/* 5 Prominent Tool Launchers */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {MEDICAL_TOOLS.map((tool) => (
            <div
              key={tool.id}
              className="med-card-interactive p-5 flex flex-col justify-between bg-white"
            >
              <div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${tool.accentBg} ${tool.accentText} ${tool.accentBorder}`}
                >
                  <ToolIcon name={tool.primaryIcon} className="h-6 w-6" />
                </div>
                <h2 className="mt-3.5 text-base font-bold text-[#142B4A]">{tool.name}</h2>
                <p className="mt-1 text-xs font-medium text-[#0F9F92]">{tool.category}</p>
                <p className="mt-2 text-xs text-[#718096] leading-relaxed">
                  {tool.purpose}
                </p>
              </div>

              <div className="mt-4 space-y-2">
                <Link
                  to={tool.demoRoute}
                  onClick={onClose}
                  className="btn-primary w-full py-2 text-xs"
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Launch Interactive Demo</span>
                </Link>
                <div className="flex gap-2">
                  <Link
                    to={`/tools/${tool.id}`}
                    onClick={onClose}
                    className="btn-secondary flex-1 py-1.5 px-2 text-[11px]"
                  >
                    Details
                  </Link>
                  <a
                    href={tool.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex-1 py-1.5 px-2 text-[11px]"
                  >
                    <span>Site</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Visitor Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/compare" onClick={onClose} className="btn-secondary text-xs">
            Compare All 5 Tools
          </Link>
          <Link to="/how-it-works" onClick={onClose} className="btn-secondary text-xs">
            How Medical AI Works
          </Link>
        </div>
      </main>
    </div>
  );
}
