import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  FlaskConical,
  GitCompareArrows,
  Grid2X2,
  HeartPulse,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SafetyBanner from '../components/SafetyBanner';
import { EXHIBITION_CONFIG } from '../data/exhibitionConfig';
import { MEDICAL_TOOLS } from '../data/toolsData';
import { ToolIcon } from '../utils/iconRegistry';

const APPLICATION_CATEGORIES = [
  {
    title: 'Medication Literacy & Safety',
    desc: 'Decoding prescriptions, checking active ingredients, and comparing generic options.',
    icon: 'Pill',
    color: 'text-[#2764D8] bg-blue-50 border-blue-200',
    toolId: 'onegram-ai',
  },
  {
    title: 'Clinical Decision Support',
    desc: 'Transparent physiological dosing formulas, renal clearance checks, and risk alerts.',
    icon: 'Stethoscope',
    color: 'text-[#0F9F92] bg-teal-50 border-teal-200',
    toolId: 'medthinks',
  },
  {
    title: 'Medical Imaging AI',
    desc: 'Understanding how computer vision assists X-ray, CT, MRI, and ultrasound workflows.',
    icon: 'ScanLine',
    color: 'text-[#142B4A] bg-slate-100 border-slate-300',
    toolId: 'xray-ai-analyzer',
  },
  {
    title: 'Diagnostic Lab Interpretation',
    desc: 'Extracting blood panel markers, flagging abnormal ranges, and preparing doctor questions.',
    icon: 'FileHeart',
    color: 'text-[#2764D8] bg-indigo-50 border-indigo-200',
    toolId: 'healvio',
  },
];

export default function HomeDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : '/explore');
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="med-card overflow-hidden bg-white">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-[#2764D8]">
              <HeartPulse className="h-3.5 w-3.5" />
              <span>{EXHIBITION_CONFIG.brandName} • {EXHIBITION_CONFIG.tagline}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#142B4A] leading-tight">
              Explore the Future of AI-Powered Healthcare
            </h1>

            <p className="text-sm sm:text-base text-[#718096] leading-relaxed max-w-2xl">
              {EXHIBITION_CONFIG.visionTagline} Built for the{' '}
              <strong className="text-[#142B4A]">{EXHIBITION_CONFIG.exhibitionType}</strong> at{' '}
              {EXHIBITION_CONFIG.institution} ({EXHIBITION_CONFIG.subjectCode}), MedNexus AI brings
              five healthcare AI tools together with transparent, educational demonstrations.
            </p>

            {/* Hero Search Bar */}
            <form onSubmit={handleHeroSearch} className="flex flex-col sm:flex-row gap-2.5 pt-1 max-w-xl">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718096]" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search OneGram AI, medThinks, X-Ray, Healvio, MediMatch..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] py-2.5 pl-10 pr-4 text-sm text-[#172B4D] placeholder:text-[#718096] focus:border-[#2764D8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2764D8]/20"
                />
              </div>
              <button type="submit" className="btn-primary px-5">
                <Search className="h-4 w-4" />
                <span>Search Tools</span>
              </button>
            </form>

            {/* Primary Hero CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/explore" className="btn-primary">
                <Grid2X2 className="h-4 w-4" />
                <span>Explore All Tools</span>
              </Link>
              <Link to="/demos" className="btn-teal">
                <FlaskConical className="h-4 w-4" />
                <span>Launch Interactive Demos</span>
              </Link>
              <Link to="/compare" className="btn-secondary">
                <GitCompareArrows className="h-4 w-4" />
                <span>Compare 5 Platforms</span>
              </Link>
            </div>
          </div>

          {/* Main Hero Illustration (Lucide 64-100px icon container) */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <div className="relative flex flex-col items-center rounded-3xl border border-slate-200/80 bg-[#F4F8FC] p-6 w-full max-w-xs text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-[#142B4A] text-white shadow-md">
                <BrainCircuit className="h-16 w-16 text-[#0F9F92]" strokeWidth={1.6} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 w-full">
                <div className="rounded-xl bg-white p-2.5 border border-slate-200/70">
                  <div className="text-lg font-extrabold text-[#142B4A]">5</div>
                  <div className="text-[11px] text-[#718096]">AI Tools</div>
                </div>
                <div className="rounded-xl bg-white p-2.5 border border-slate-200/70">
                  <div className="text-lg font-extrabold text-[#2764D8]">5</div>
                  <div className="text-[11px] text-[#718096]">Live Demos</div>
                </div>
                <div className="rounded-xl bg-white p-2.5 border border-slate-200/70">
                  <div className="text-lg font-extrabold text-[#0F9F92]">8</div>
                  <div className="text-[11px] text-[#718096]">Modules</div>
                </div>
              </div>
              <p className="mt-3 text-xs text-[#718096]">
                Academic AI Showcase • Safe Offline & FastAPI Architecture
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Safety Notice */}
      <SafetyBanner />

      {/* Five Featured Medical AI Tools */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#142B4A]">
              Five Featured Medical AI Tools
            </h2>
            <p className="text-sm text-[#718096]">
              Inspect each platform&apos;s verified focus, open its official website, or test our independent educational demo.
            </p>
          </div>
          <Link to="/explore" className="btn-secondary text-xs self-start sm:self-auto">
            <span>Explore All Tools</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {MEDICAL_TOOLS.map((tool) => (
            <article
              key={tool.id}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-card-hover"
            >
              <Link to={`/tools/${tool.id}`} className="block">
                <div className="flex min-h-40 flex-col items-center justify-center rounded-2xl bg-[#F4F8FC] p-4 text-center">
                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-3xl border shadow-sm transition-transform group-hover:scale-105 ${tool.accentBg} ${tool.accentText} ${tool.accentBorder}`}
                  >
                    <ToolIcon name={tool.primaryIcon} className="h-11 w-11" strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#142B4A]">{tool.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#718096]">{tool.purpose}</p>
                </div>
              </Link>
              <Link
                to={tool.demoRoute}
                className="mt-4 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#2764D8] hover:underline"
              >
                Try demo
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Demonstrations Quick Launcher */}
      <section className="med-card p-6 sm:p-7 bg-white space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-[#0F9F92] border border-teal-200">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#142B4A]">
                Interactive Demonstrations
              </h2>
              <p className="text-xs sm:text-sm text-[#718096]">
                Five uniquely designed educational interfaces—no generic duplicate forms.
              </p>
            </div>
          </div>
          <Link to="/demos" className="btn-primary text-xs self-start sm:self-auto">
            <span>Open Demo Workbench</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {MEDICAL_TOOLS.map((tool) => (
            <Link
              key={tool.id}
              to={tool.demoRoute}
              className="group rounded-2xl border border-slate-200 bg-[#F4F8FC] p-4 transition-all hover:bg-white hover:border-[#2764D8] hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border ${tool.accentBg} ${tool.accentText} ${tool.accentBorder}`}
                >
                  <ToolIcon name={tool.primaryIcon} className="h-4 w-4" />
                </div>
                <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#2764D8]" />
              </div>
              <div className="mt-3 text-sm font-bold text-[#142B4A]">{tool.name}</div>
              <div className="mt-0.5 text-xs text-[#718096]">{tool.demoTitle}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Project Objectives & Healthcare AI Application Categories */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Objectives */}
        <div className="med-card p-6 bg-white space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2764D8]">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#142B4A]">Project Objectives</h2>
              <p className="text-xs text-[#718096]">
                {EXHIBITION_CONFIG.department} • {EXHIBITION_CONFIG.subjectCode}
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {EXHIBITION_CONFIG.objectives.map((objective) => (
              <li key={objective} className="flex items-start gap-2.5 text-sm text-[#172B4D]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F9F92]" />
                <span>{objective}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap gap-2">
            <Link to="/how-it-works" className="btn-secondary text-xs">
              How Medical AI Works
            </Link>
          </div>
        </div>

        {/* Healthcare AI Application Categories */}
        <div className="med-card p-6 bg-white space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-[#0F9F92]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#142B4A]">
                Healthcare AI Application Categories
              </h2>
              <p className="text-xs text-[#718096]">
                Core domains demonstrated across our unified platform
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {APPLICATION_CATEGORIES.map((cat) => (
              <Link
                key={cat.title}
                to={`/tools/${cat.toolId}`}
                className="rounded-xl border border-slate-200 bg-[#F4F8FC] p-3.5 transition-colors hover:bg-white hover:border-blue-200"
              >
                <div
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${cat.color}`}
                >
                  <ToolIcon name={cat.icon} className="h-4 w-4" />
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-[#142B4A]">{cat.title}</h3>
                <p className="mt-1 text-xs text-[#718096] leading-relaxed">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
