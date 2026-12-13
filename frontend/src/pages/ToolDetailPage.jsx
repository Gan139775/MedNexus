import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import SafetyBanner from '../components/SafetyBanner';
import { MEDICAL_TOOLS } from '../data/toolsData';
import { ToolIcon } from '../utils/iconRegistry';

export default function ToolDetailPage() {
  const { toolId } = useParams();
  const currentIndex = MEDICAL_TOOLS.findIndex((t) => t.id === toolId);
  const tool = currentIndex >= 0 ? MEDICAL_TOOLS[currentIndex] : null;

  if (!tool) {
    return (
      <div className="med-card p-10 text-center bg-white space-y-4">
        <h1 className="text-xl font-bold text-[#142B4A]">Tool Not Found</h1>
        <p className="text-sm text-[#718096]">
          The requested medical AI tool could not be found in the MedNexus AI catalog.
        </p>
        <Link to="/explore" className="btn-primary text-xs">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Explore Tools</span>
        </Link>
      </div>
    );
  }

  const prevTool = MEDICAL_TOOLS[(currentIndex - 1 + MEDICAL_TOOLS.length) % MEDICAL_TOOLS.length];
  const nextTool = MEDICAL_TOOLS[(currentIndex + 1) % MEDICAL_TOOLS.length];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/explore" className="btn-secondary text-xs">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Tools</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link to={`/tools/${prevTool.id}`} className="btn-secondary text-xs px-3 py-1.5">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{prevTool.name}</span>
          </Link>
          <Link to={`/tools/${nextTool.id}`} className="btn-secondary text-xs px-3 py-1.5">
            <span>{nextTool.name}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Header Overview Card */}
      <section className="med-card p-6 sm:p-8 bg-white">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border ${tool.accentBg} ${tool.accentText} ${tool.accentBorder}`}
            >
              <ToolIcon name={tool.primaryIcon} className="h-8 w-8" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-semibold text-[#142B4A]">
                  {tool.category}
                </span>
                <span className="text-xs font-medium text-[#0F9F92]">{tool.purpose}</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                {tool.name}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-[#718096] leading-relaxed max-w-3xl">
                {tool.overview}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {tool.supportingIcons.map((iconName) => (
                  <span
                    key={iconName}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4F8FC] border border-slate-200 px-2.5 py-1 text-xs font-medium text-[#172B4D]"
                  >
                    <ToolIcon name={iconName} className="h-3.5 w-3.5 text-[#2764D8]" />
                    <span>{iconName}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            <Link to={tool.demoRoute} className="btn-primary">
              <FlaskConical className="h-4 w-4" />
              <span>Try Interactive Demo</span>
            </Link>
            <a
              href={tool.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <span>Visit Original Website</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Key Features & How It Works */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="med-card p-6 bg-white space-y-4">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-[#2764D8]" />
            <h2 className="text-lg font-bold text-[#142B4A]">Key Features & Functional Areas</h2>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {tool.functionalAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F4F8FC] px-3.5 py-2.5 text-sm font-medium text-[#172B4D]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F9F92]" />
                <span>{area}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Healthcare Applications
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm text-[#172B4D]">
              {tool.healthcareApplications.map((app) => (
                <li key={app} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#2764D8] shrink-0" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="med-card p-6 bg-white space-y-4">
          <div className="flex items-center gap-2.5">
            <ToolIcon name={tool.primaryIcon} className="h-5 w-5 text-[#0F9F92]" />
            <h2 className="text-lg font-bold text-[#142B4A]">How It Works</h2>
          </div>
          <ol className="space-y-3">
            {tool.howItWorks.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-[#F4F8FC] p-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#142B4A] text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span className="text-sm text-[#172B4D] leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Benefits, Limitations, and Transparency */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="med-card p-6 bg-white space-y-3">
          <div className="flex items-center gap-2 text-[#0F9F92]">
            <CheckCircle2 className="h-5 w-5" />
            <h2 className="text-base font-bold text-[#142B4A]">Benefits</h2>
          </div>
          <ul className="space-y-2.5 text-sm text-[#172B4D]">
            {tool.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F92]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="med-card p-6 bg-white space-y-3">
          <div className="flex items-center gap-2 text-amber-600">
            <AlertTriangle className="h-5 w-5" />
            <h2 className="text-base font-bold text-[#142B4A]">Limitations & Safety</h2>
          </div>
          <ul className="space-y-2.5 text-sm text-[#172B4D]">
            {tool.limitations.map((lim) => (
              <li key={lim} className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="med-card p-6 bg-white space-y-3">
          <div className="flex items-center gap-2 text-[#2764D8]">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="text-base font-bold text-[#142B4A]">Original vs. MedNexus Demo</h2>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Original Platform Focus
            </p>
            <ul className="mt-1.5 space-y-1 text-xs text-[#172B4D]">
              {tool.verifiedCapabilities.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="pt-2 border-t border-slate-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              MedNexus AI Educational Demo
            </p>
            <ul className="mt-1.5 space-y-1 text-xs text-[#718096]">
              {tool.mednexusDemoFeatures.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <SafetyBanner compact />
    </div>
  );
}
