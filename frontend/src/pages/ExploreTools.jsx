import { useEffect, useMemo, useState } from 'react';
import { Grid2X2, RotateCcw, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import SafetyBanner from '../components/SafetyBanner';
import ToolCard from '../components/ToolCard';
import { MEDICAL_TOOLS, TOOL_CATEGORIES } from '../data/toolsData';

export default function ExploreTools() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEDICAL_TOOLS.filter((tool) => {
      const matchesCat =
        selectedCategory === 'All Categories' || tool.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.purpose.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.functionalAreas.some((area) => area.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('All Categories');
    setSearchParams({});
  };

  return (
    <div className="space-y-6">
      <div className="med-card p-6 bg-white space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-[#2764D8] border border-blue-200">
              <Grid2X2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#142B4A]">Explore All Medical AI Tools</h1>
              <p className="text-sm text-[#718096]">
                Discover all five healthcare AI platforms, filter by domain, or jump into an interactive demo.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center rounded-full bg-[#F4F8FC] px-3.5 py-1.5 text-xs font-semibold text-[#142B4A] border border-slate-200">
            Showing {filteredTools.length} of {MEDICAL_TOOLS.length} tools
          </span>
        </div>

        {/* Search & Category Filters */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718096]" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                const next = e.target.value;
                setQuery(next);
                setSearchParams(next.trim() ? { q: next } : {});
              }}
              placeholder="Filter by tool name, feature, or medical task..."
              className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] py-2.5 pl-10 pr-4 text-sm text-[#172B4D] placeholder:text-[#718096] focus:border-[#2764D8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2764D8]/20"
            />
          </div>

          {(query || selectedCategory !== 'All Categories') && (
            <button type="button" onClick={handleReset} className="btn-secondary text-xs self-start">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {TOOL_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#142B4A] text-white shadow-sm'
                    : 'bg-[#F4F8FC] text-[#172B4D] border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="med-card p-10 text-center bg-white space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-[#718096]">
            <Search className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold text-[#142B4A]">No matching medical AI tools found</h2>
          <p className="text-sm text-[#718096] max-w-md mx-auto">
            Try clearing your search filter or selecting &ldquo;All Categories&rdquo; to view all five tools.
          </p>
          <button type="button" onClick={handleReset} className="btn-primary text-xs">
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Show All Five Tools</span>
          </button>
        </div>
      )}

      <SafetyBanner compact />
    </div>
  );
}
