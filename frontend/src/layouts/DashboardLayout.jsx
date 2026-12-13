import { useEffect, useState } from 'react';
import {
  Bell,
  BookOpen,
  ExternalLink,
  FlaskConical,
  GitCompareArrows,
  Grid2X2,
  HeartPulse,
  LayoutDashboard,
  Maximize2,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { EXHIBITION_CONFIG } from '../data/exhibitionConfig';
import { checkBackendStatus } from '../services/apiClient';
import ExhibitionMode from '../components/ExhibitionMode';

const NAV_ITEMS = [
  { label: 'Official AI Tool Sites', to: '/original-tools', icon: ExternalLink },
  { label: 'Home Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Explore Tools', to: '/explore', icon: Grid2X2 },
  { label: 'Interactive Demos', to: '/demos', icon: FlaskConical },
  { label: 'Compare Tools', to: '/compare', icon: GitCompareArrows },
  { label: 'How Medical AI Works', to: '/how-it-works', icon: BookOpen },
  { label: 'Safety and Disclaimer', to: '/safety', icon: ShieldCheck },
];

export default function DashboardLayout({ onResetVisitorSession }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [exhibitionOpen, setExhibitionOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [headerQuery, setHeaderQuery] = useState('');
  const [backendOnline, setBackendOnline] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    checkBackendStatus().then((ok) => {
      if (mounted) setBackendOnline(ok);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = headerQuery.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore');
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#172B4D] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#142B4A]/40 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#142B4A] text-white flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand Logo */}
          <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F9F92] text-white shadow-sm">
                <HeartPulse className="h-5 w-5" />
              </div>
              <div>
                <div className="text-base font-bold tracking-tight leading-none">
                  {EXHIBITION_CONFIG.brandName}
                </div>
                <div className="mt-1 text-[11px] text-slate-300 leading-none">
                  Medical AI Platform
                </div>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="px-3 py-4 space-y-1" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2764D8] text-white shadow-sm'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-[19px] w-[19px] shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Exhibition Mode & Academic Info */}
        <div className="p-4 border-t border-white/10 space-y-3">
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(false);
              setExhibitionOpen(true);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F9F92] px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0B8378]"
          >
            <Maximize2 className="h-4 w-4" />
            <span>Launch Exhibition Mode</span>
          </button>

          <div className="rounded-xl bg-white/5 p-3 text-xs text-slate-300 space-y-1">
            <div className="font-semibold text-white">{EXHIBITION_CONFIG.exhibitionType}</div>
            <div>{EXHIBITION_CONFIG.subjectCode} • {EXHIBITION_CONFIG.subject}</div>
            <div className="text-[11px] text-slate-400">PESITM • Dept. of CSD</div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Header */}
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="rounded-xl border border-slate-200 p-2 text-[#142B4A] hover:bg-slate-50 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718096]" />
                <input
                  type="search"
                  value={headerQuery}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  placeholder="Search medical AI tools, demos, or features..."
                  className="w-full rounded-xl border border-slate-200 bg-[#F4F8FC] py-2 pl-9 pr-3 text-sm text-[#172B4D] placeholder:text-[#718096] focus:border-[#2764D8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2764D8]/20"
                />
              </form>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Backend Connectivity Indicator */}
              <div
                className={`hidden md:inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
                  backendOnline
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-slate-50 text-[#718096]'
                }`}
                title={
                  backendOnline
                    ? 'Connected to Python FastAPI backend'
                    : 'FastAPI backend not detected — using built-in offline simulation engine'
                }
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    backendOnline ? 'bg-emerald-500' : 'bg-[#0F9F92]'
                  }`}
                />
                <span>{backendOnline ? 'FastAPI Online' : 'Offline-Safe Mode'}</span>
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((prev) => !prev)}
                  className="relative rounded-xl border border-slate-200 bg-white p-2 text-[#142B4A] hover:bg-slate-50"
                  aria-label="Platform notices"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#2764D8]" />
                </button>
                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-4 shadow-card-hover z-30">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                        Exhibition Notices
                      </span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-xs text-[#718096] hover:text-[#142B4A]"
                      >
                        Close
                      </button>
                    </div>
                    <ul className="mt-2.5 space-y-2 text-xs text-[#718096]">
                      <li className="rounded-xl bg-[#F4F8FC] p-2.5">
                        All 5 interactive demos run seamlessly offline or with the FastAPI backend.
                      </li>
                      <li className="rounded-xl bg-amber-50 p-2.5 text-amber-900">
                        Educational showcase only — never use simulated outputs for diagnosis.
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Exhibition Kiosk Quick Button */}
              <button
                type="button"
                onClick={() => setExhibitionOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#0F9F92]/30 bg-teal-50 px-3 py-2 text-xs font-semibold text-[#0F9F92] hover:bg-teal-100/70 transition-colors"
              >
                <Settings className="h-3.5 w-3.5" />
                <span>Exhibition Mode</span>
              </button>

            </div>
          </div>
        </header>

        {/* Page Main Body */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 mx-auto w-full max-w-7xl">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200/80 bg-white px-4 sm:px-6 lg:px-8 py-5">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#718096]">
            <div>
              <span className="font-semibold text-[#142B4A]">{EXHIBITION_CONFIG.brandName}</span> —{' '}
              {EXHIBITION_CONFIG.tagline} • {EXHIBITION_CONFIG.institution}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/safety" className="hover:text-[#2764D8]">
                Safety & Disclaimer
              </Link>
              <button
                type="button"
                onClick={() => setExhibitionOpen(true)}
                className="font-semibold text-[#0F9F92] hover:underline"
              >
                Open Exhibition Mode
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Exhibition / Kiosk Mode Overlay */}
      <ExhibitionMode
        isOpen={exhibitionOpen}
        onClose={() => setExhibitionOpen(false)}
        onResetVisitorSession={onResetVisitorSession}
      />
    </div>
  );
}
