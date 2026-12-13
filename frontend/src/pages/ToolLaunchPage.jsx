import { MEDICAL_TOOLS } from '../data/toolsData';
import DoctorIllustration from '../components/DoctorIllustration';
import { ToolIcon } from '../utils/iconRegistry';

export default function ToolLaunchPage() {
  return (
    <main className="space-y-6">
      <header className="launch-hero relative isolate overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EAF3FF] via-white to-[#E7FAF6] px-6 py-7 shadow-card sm:px-9 sm:py-8">
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-teal-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="relative grid items-center gap-4 md:grid-cols-[1fr_280px]">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-blue-200 bg-white/80 px-3 py-1 text-xs font-semibold text-[#2764D8]">
              Healthcare AI Directory
            </span>
            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#142B4A] sm:text-3xl">
              Explore Medical AI Tools
            </h1>
            <blockquote className="mt-4 max-w-xl border-l-4 border-[#0F9F92] pl-4 text-sm leading-relaxed text-[#52657D] sm:text-base">
              “Good health begins with informed choices, and technology works best alongside human care.”
            </blockquote>
          </div>
          <div className="mx-auto w-full max-w-[250px] md:max-w-none">
            <DoctorIllustration />
          </div>
        </div>
      </header>

      <section
        aria-label="Official AI tool websites"
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 xl:grid-cols-5"
      >
        {MEDICAL_TOOLS.map((tool) => (
          <a
            key={tool.id}
            href={tool.website}
            aria-label={`Open ${tool.name} website`}
            className="group flex min-h-44 flex-col items-center justify-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-card transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-card-hover focus:outline-none focus:ring-2 focus:ring-[#2764D8]/50"
          >
            <span
              className={`flex h-24 w-24 items-center justify-center rounded-3xl border shadow-sm transition-transform group-hover:scale-105 ${tool.accentBg} ${tool.accentText} ${tool.accentBorder}`}
            >
              <ToolIcon name={tool.primaryIcon} className="h-14 w-14" strokeWidth={1.7} />
            </span>
            <span className="text-sm font-bold text-[#142B4A] sm:text-base">{tool.name}</span>
          </a>
        ))}
      </section>
    </main>
  );
}
