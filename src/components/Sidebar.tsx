import {
  Activity,
  BookOpen,
  Compass,
  CreditCard,
  Headphones,
  LayoutGrid,
  X,
} from 'lucide-react';
import { KNOWLEDGE_BASE, TOPIC_CATEGORIES } from '../data/knowledgeBase';
import type { CategoryId } from '../types/chat';
import { BrandEmblem } from './BrandEmblem';

interface SidebarProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  questionsAnswered: number;
  topicsExplored: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

function CategoryGlyph({ id, active }: { id: CategoryId; active: boolean }) {
  const cls = `w-4 h-4 transition-colors duration-150 ${
    active ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
  }`;
  switch (id) {
    case 'academics':
      return <BookOpen className={cls} strokeWidth={1.8} />;
    case 'fees':
      return <CreditCard className={cls} strokeWidth={1.8} />;
    case 'campus':
      return <Compass className={cls} strokeWidth={1.8} />;
    case 'tech':
      return <Headphones className={cls} strokeWidth={1.8} />;
    default:
      return <LayoutGrid className={cls} strokeWidth={1.8} />;
  }
}

export function Sidebar({
  activeCategory,
  onSelectCategory,
  questionsAnswered,
  topicsExplored,
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (id: CategoryId) => {
    onSelectCategory(id);
    onCloseMobile();
  };

  const getCount = (id: CategoryId) => {
    if (id === 'all') return 5;
    return KNOWLEDGE_BASE.filter((item) => item.category === id).length;
  };

  const sidebarContent = (
    <div className="relative h-full w-full flex flex-col bg-[#0B0F19] text-slate-100 sidebar-grid border-r border-white/[0.08] overflow-hidden">
      {/* Subtle architectural radial glow in upper corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 w-72 h-72 rounded-full bg-indigo-600/20 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -right-24 w-60 h-60 rounded-full bg-cyan-500/10 blur-[85px]"
      />

      {/* Scrollable Inner Area */}
      <div className="relative z-10 flex-1 overflow-y-auto sidebar-scroll px-6 pt-6 pb-5 flex flex-col gap-7">
        {/* Brand Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <BrandEmblem size="lg" />
            <div className="min-w-0">
              <h1 className="font-display text-[19px] font-bold tracking-[-0.02em] text-white leading-tight truncate">
                CampusPulse AI
              </h1>
              <p className="text-[12.5px] text-slate-400 mt-0.5 truncate">
                Spring Term · Student Concierge
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation panel"
            className="lg:hidden p-2 -mr-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live System Operational pulsing badge (explicitly requested) */}
        <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.035] border border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            </span>
            <span className="text-[13px] font-medium text-emerald-100 tracking-[0.005em]">
              System Operational
            </span>
          </div>
          <span className="font-mono text-[11px] text-slate-400 tabular-nums">
            {KNOWLEDGE_BASE.length} topics
          </span>
        </div>

        {/* Topic Categories Filter Section */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="font-display text-[12px] font-semibold text-slate-400 tracking-[0.02em]">
              Topic Categories
            </h2>
            {activeCategory !== 'all' && (
              <button
                type="button"
                onClick={() => handleSelect('all')}
                className="text-[11.5px] font-medium text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
              >
                Show Featured
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2">
            {/* All / Featured selector */}
            <button
              type="button"
              onClick={() => handleSelect('all')}
              className={`group w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-gradient-to-r from-indigo-600/25 via-blue-600/18 to-transparent border-blue-400/45 shadow-[0_0_24px_-10px_rgba(59,130,246,0.7)]'
                  : 'bg-white/[0.025] border-white/[0.06] hover:bg-white/[0.055] hover:border-white/[0.14]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    activeCategory === 'all'
                      ? 'bg-blue-500/25 border border-blue-400/40'
                      : 'bg-white/[0.04] border border-white/[0.06]'
                  }`}
                >
                  <CategoryGlyph id="all" active={activeCategory === 'all'} />
                </div>
                <div className="min-w-0">
                  <div
                    className={`text-[13.5px] font-medium truncate ${
                      activeCategory === 'all' ? 'text-white' : 'text-slate-200'
                    }`}
                  >
                    All Featured
                  </div>
                  <div className="text-[11.5px] text-slate-400 truncate">
                    Most requested quick answers
                  </div>
                </div>
              </div>
              <span
                className={`font-mono text-[11px] tabular-nums shrink-0 ${
                  activeCategory === 'all' ? 'text-blue-300' : 'text-slate-500'
                }`}
              >
                {getCount('all')}
              </span>
            </button>

            {/* 4 Core Category Cards */}
            {TOPIC_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleSelect(category.id)}
                  className={`group w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600/25 via-blue-600/18 to-transparent border-blue-400/45 shadow-[0_0_24px_-10px_rgba(59,130,246,0.7)]'
                      : 'bg-white/[0.025] border-white/[0.06] hover:bg-white/[0.055] hover:border-white/[0.14]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-blue-500/25 border border-blue-400/40'
                          : 'bg-white/[0.04] border border-white/[0.06]'
                      }`}
                    >
                      <CategoryGlyph id={category.id} active={isActive} />
                    </div>
                    <div className="min-w-0">
                      <div
                        className={`text-[13.5px] font-medium truncate ${
                          isActive ? 'text-white' : 'text-slate-200'
                        }`}
                      >
                        {category.name}
                      </div>
                      <div className="text-[11.5px] text-slate-400 truncate">
                        {category.subtitle}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[11px] tabular-nums shrink-0 ${
                      isActive ? 'text-blue-300' : 'text-slate-500'
                    }`}
                  >
                    {getCount(category.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Session Stats Mini-Widget */}
        <section className="mt-auto pt-2">
          <div className="rounded-2xl bg-gradient-to-b from-white/[0.045] to-white/[0.02] border border-white/[0.08] p-4">
            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-cyan-400" strokeWidth={2} />
                <span className="font-display text-[12px] font-semibold text-slate-300">
                  Session Stats
                </span>
              </div>
              <span className="text-[11px] text-slate-500">Live</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="font-mono text-[26px] font-semibold leading-none text-white tabular-nums tracking-tight">
                  {questionsAnswered.toString().padStart(2, '0')}
                </div>
                <div className="text-[11.5px] text-slate-400 mt-1.5">
                  Questions answered
                </div>
              </div>
              <div className="pl-4 border-l border-white/[0.08]">
                <div className="font-mono text-[26px] font-semibold leading-none text-cyan-300 tabular-nums tracking-tight">
                  {topicsExplored.toString().padStart(2, '0')}
                  <span className="text-[14px] text-slate-500 font-normal"> / 4</span>
                </div>
                <div className="text-[11.5px] text-slate-400 mt-1.5">
                  Categories explored
                </div>
              </div>
            </div>

            {/* Subtle progress track representing category coverage */}
            <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
              <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${Math.max(questionsAnswered > 0 ? 12 : 0, (topicsExplored / 4) * 100)}%` }}
                />
              </div>
              <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                0.6s avg
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Subtle Footer Shortcut Hint */}
      <div className="relative z-10 px-6 py-3.5 border-t border-white/[0.06] flex items-center justify-between text-[11.5px] text-slate-500">
        <span>Instant campus index</span>
        <span className="flex items-center gap-1.5">
          Press
          <kbd className="font-mono text-[10.5px] px-1.5 py-0.5 rounded bg-white/[0.07] border border-white/[0.1] text-slate-300">
            /
          </kbd>
          to ask
        </span>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed-Proportion Split Panel (~30%) */}
      <aside className="hidden lg:block lg:w-[30%] lg:min-w-[296px] lg:max-w-[392px] shrink-0 h-full">
        {sidebarContent}
      </aside>

      {/* Mobile Collapsible Drawer */}
      <div
        aria-hidden={!isOpenMobile}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          isOpenMobile ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
          onClick={onCloseMobile}
        />
        <aside
          className={`relative h-full w-[86%] max-w-[340px] shadow-2xl transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isOpenMobile ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {sidebarContent}
        </aside>
      </div>
    </>
  );
}
