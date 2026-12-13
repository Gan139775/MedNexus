import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  GitCompareArrows,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SafetyBanner from '../components/SafetyBanner';
import { MEDICAL_TOOLS } from '../data/toolsData';
import { ToolIcon } from '../utils/iconRegistry';

export default function CompareToolsPage() {
  const [selectedIds, setSelectedIds] = useState(MEDICAL_TOOLS.map((t) => t.id));

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const visibleTools = MEDICAL_TOOLS.filter((t) => selectedIds.includes(t.id));

  return (
    <div className="space-y-6">
      <section className="med-card p-6 bg-white space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2764D8] border border-blue-200">
              <GitCompareArrows className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#142B4A]">Compare Medical AI Tools</h1>
              <p className="text-sm text-[#718096]">
                Side-by-side comparison of purpose, inputs, outputs, AI mechanisms, and boundaries.
              </p>
            </div>
          </div>
        </div>

        {/* Tool Filter Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#718096] mr-1">Include in comparison:</span>
          {MEDICAL_TOOLS.map((tool) => {
            const active = selectedIds.includes(tool.id);
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => toggleSelect(tool.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-[#142B4A] text-white border-[#142B4A]'
                    : 'bg-[#F4F8FC] text-[#172B4D] border-slate-200 hover:bg-slate-100'
                }`}
              >
                <ToolIcon name={tool.primaryIcon} className="h-3.5 w-3.5" />
                <span>{tool.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Comparison Matrix */}
      <section className="med-card overflow-hidden bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#142B4A] text-white">
                <th className="p-4 font-bold w-44">Dimension</th>
                {visibleTools.map((tool) => (
                  <th key={tool.id} className="p-4 font-bold align-top">
                    <div className="flex items-center gap-2">
                      <ToolIcon name={tool.primaryIcon} className="h-4 w-4 text-[#0F9F92]" />
                      <span>{tool.name}</span>
                    </div>
                    <div className="mt-1 text-[11px] font-normal text-slate-300">{tool.category}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              <tr>
                <td className="p-4 font-bold text-[#142B4A] bg-[#F4F8FC]">Main Purpose</td>
                {visibleTools.map((tool) => (
                  <td key={tool.id} className="p-4 text-[#172B4D] align-top">
                    {tool.purpose}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#142B4A] bg-[#F4F8FC]">Input Type</td>
                {visibleTools.map((tool) => (
                  <td key={tool.id} className="p-4 text-[#172B4D] align-top">
                    {tool.inputType}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#142B4A] bg-[#F4F8FC]">Key Features</td>
                {visibleTools.map((tool) => (
                  <td key={tool.id} className="p-4 text-[#172B4D] align-top">
                    <ul className="space-y-1 text-xs">
                      {tool.functionalAreas.map((f) => (
                        <li key={f}>• {f}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#142B4A] bg-[#F4F8FC]">Expected Output</td>
                {visibleTools.map((tool) => (
                  <td key={tool.id} className="p-4 text-[#172B4D] align-top">
                    {tool.expectedOutput}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#142B4A] bg-[#F4F8FC]">Healthcare Application</td>
                {visibleTools.map((tool) => (
                  <td key={tool.id} className="p-4 text-[#172B4D] align-top text-xs">
                    {tool.healthcareApplications[0]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#142B4A] bg-[#F4F8FC]">AI Functionality</td>
                {visibleTools.map((tool) => (
                  <td key={tool.id} className="p-4 text-[#0F9F92] font-medium align-top text-xs">
                    {tool.aiFunctionality}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#142B4A] bg-[#F4F8FC]">Limitations</td>
                {visibleTools.map((tool) => (
                  <td key={tool.id} className="p-4 text-[#718096] align-top text-xs">
                    {tool.limitations[0]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-bold text-[#142B4A] bg-[#F4F8FC]">Actions</td>
                {visibleTools.map((tool) => (
                  <td key={tool.id} className="p-4 align-top">
                    <div className="flex flex-col gap-2">
                      <Link to={tool.demoRoute} className="btn-primary py-1.5 px-3 text-xs">
                        <FlaskConical className="h-3.5 w-3.5" />
                        <span>Try Demo</span>
                      </Link>
                      <a
                        href={tool.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary py-1.5 px-3 text-xs"
                      >
                        <span>Original Site</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Distinction: Original Platform Capabilities vs MedNexus AI Demos */}
      <section className="med-card p-6 bg-white space-y-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-[#2764D8]" />
          <h2 className="text-lg font-bold text-[#142B4A]">
            Transparency: Original Platform Capabilities vs. MedNexus AI Educational Demos
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleTools.map((tool) => (
            <div key={tool.id} className="rounded-2xl border border-slate-200 bg-[#F4F8FC] p-4 space-y-3">
              <div className="flex items-center gap-2">
                <ToolIcon name={tool.primaryIcon} className="h-4 w-4 text-[#2764D8]" />
                <h3 className="text-sm font-bold text-[#142B4A]">{tool.name}</h3>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F9F92]">
                  Original Platform Focus
                </div>
                <ul className="mt-1 space-y-1 text-xs text-[#172B4D]">
                  {tool.verifiedCapabilities.map((c) => (
                    <li key={c} className="flex items-start gap-1.5">
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#0F9F92]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 border-t border-slate-200/80">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2764D8]">
                  MedNexus AI Built Demo
                </div>
                <ul className="mt-1 space-y-1 text-xs text-[#718096]">
                  {tool.mednexusDemoFeatures.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SafetyBanner compact />
    </div>
  );
}
