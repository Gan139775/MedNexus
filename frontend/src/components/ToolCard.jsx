import { ArrowRight, ExternalLink, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ToolIcon } from '../utils/iconRegistry';

export default function ToolCard({ tool, compact = false }) {
  return (
    <div className="med-card-interactive flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${tool.accentBg} ${tool.accentText} ${tool.accentBorder}`}
          >
            <ToolIcon name={tool.primaryIcon} className="h-6 w-6" />
          </div>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-[#142B4A]">
            {tool.category}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#142B4A]">{tool.name}</h3>
        <p className="mt-1 text-xs font-medium text-[#0F9F92]">{tool.purpose}</p>

        <p className="mt-2.5 text-sm leading-relaxed text-[#718096]">
          {tool.shortDescription}
        </p>

        {!compact && (
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Key Functionality
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {tool.functionalAreas.slice(0, 4).map((area) => (
                <span
                  key={area}
                  className="rounded-lg bg-[#F4F8FC] px-2.5 py-1 text-xs font-medium text-[#172B4D] border border-slate-200/70"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
          {tool.supportingIcons.map((iconName) => (
            <span
              key={iconName}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-50 border border-slate-200/70 text-[#718096]"
              title={iconName}
            >
              <ToolIcon name={iconName} className="h-3.5 w-3.5" />
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
        <Link
          to={`/tools/${tool.id}`}
          className="btn-secondary flex-1 min-w-[120px] px-3 py-2 text-xs"
        >
          <span>Explore Details</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          to={tool.demoRoute}
          className="btn-primary flex-1 min-w-[105px] px-3 py-2 text-xs"
        >
          <FlaskConical className="h-3.5 w-3.5" />
          <span>Try Demo</span>
        </Link>
        <a
          href={tool.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#142B4A] transition-colors hover:bg-slate-100 w-full sm:w-auto"
          title={`Visit ${tool.name} official website`}
        >
          <span>Visit Original Website</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
