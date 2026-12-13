import { useEffect, useState } from 'react';
import { ExternalLink, FlaskConical } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import SafetyBanner from '../components/SafetyBanner';
import HealvioDemo from '../components/demos/HealvioDemo';
import MediMatchDemo from '../components/demos/MediMatchDemo';
import MedThinksDemo from '../components/demos/MedThinksDemo';
import OneGramDemo from '../components/demos/OneGramDemo';
import XRayAnalyzerDemo from '../components/demos/XRayAnalyzerDemo';
import { MEDICAL_TOOLS } from '../data/toolsData';
import { ToolIcon } from '../utils/iconRegistry';

export default function InteractiveDemosPage({ resetSignal }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTool = searchParams.get('tool');
  const validToolIds = MEDICAL_TOOLS.map((t) => t.id);
  const [activeToolId, setActiveToolId] = useState(
    validToolIds.includes(paramTool) ? paramTool : 'onegram-ai'
  );

  useEffect(() => {
    if (paramTool && validToolIds.includes(paramTool)) {
      setActiveToolId(paramTool);
    }
  }, [paramTool]);

  const activeTool = MEDICAL_TOOLS.find((t) => t.id === activeToolId) || MEDICAL_TOOLS[0];

  const handleSelectTool = (id) => {
    setActiveToolId(id);
    setSearchParams({ tool: id });
  };

  return (
    <div className="space-y-6">
      {/* Workbench Header */}
      <section className="med-card p-6 bg-white space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-[#0F9F92] border border-teal-200">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#142B4A]">
                Interactive Medical AI Demonstrations
              </h1>
              <p className="text-sm text-[#718096]">
                Select any of the five independent demonstration modules below. Works both online and offline.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link to={`/tools/${activeTool.id}`} className="btn-secondary text-xs">
              View Tool Details
            </Link>
            <a
              href={activeTool.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs"
            >
              <span>Official {activeTool.name}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* 5 Distinct Demo Module Switcher */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {MEDICAL_TOOLS.map((tool) => {
            const isSelected = tool.id === activeToolId;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => handleSelectTool(tool.id)}
                className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                  isSelected
                    ? 'border-[#2764D8] bg-blue-50/70 shadow-sm'
                    : 'border-slate-200 bg-[#F4F8FC] hover:bg-white'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${tool.accentBg} ${tool.accentText} ${tool.accentBorder}`}
                >
                  <ToolIcon name={tool.primaryIcon} className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#142B4A] truncate">{tool.name}</div>
                  <div className="text-[11px] text-[#718096] truncate">{tool.demoTitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Demo Module Container */}
      <section className="med-card p-5 sm:p-7 bg-white">
        {activeToolId === 'onegram-ai' && <OneGramDemo resetSignal={resetSignal} />}
        {activeToolId === 'medthinks' && <MedThinksDemo resetSignal={resetSignal} />}
        {activeToolId === 'xray-ai-analyzer' && <XRayAnalyzerDemo resetSignal={resetSignal} />}
        {activeToolId === 'healvio' && <HealvioDemo resetSignal={resetSignal} />}
        {activeToolId === 'medimatch-ai' && <MediMatchDemo resetSignal={resetSignal} />}
      </section>

      <SafetyBanner variant="warning" />
    </div>
  );
}
