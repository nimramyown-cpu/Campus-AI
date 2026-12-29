import { ArrowUp, ChevronDown, ChevronUp } from 'lucide-react';
import type { FormEvent, RefObject } from 'react';
import { TOPIC_CATEGORIES } from '../data/knowledgeBase';
import type { CategoryId, KnowledgeEntry } from '../types/chat';
import { IconResolver } from './IconResolver';

interface QuestionDockProps {
  activeCategory: CategoryId;
  entries: KnowledgeEntry[];
  inputValue: string;
  onInputChange: (val: string) => void;
  onSubmitText: () => void;
  onSelectEntry: (entry: KnowledgeEntry) => void;
  onResetCategory: () => void;
  isTyping: boolean;
  isDockExpanded: boolean;
  onToggleDock: () => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

export function QuestionDock({
  activeCategory,
  entries,
  inputValue,
  onInputChange,
  onSubmitText,
  onSelectEntry,
  onResetCategory,
  isTyping,
  isDockExpanded,
  onToggleDock,
  inputRef,
}: QuestionDockProps) {
  const categoryName =
    activeCategory === 'all'
      ? 'Quick Actions'
      : TOPIC_CATEGORIES.find((c) => c.id === activeCategory)?.name ?? 'Topics';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;
    onSubmitText();
  };

  return (
    <div className="relative z-20 shrink-0 px-4 sm:px-6 lg:px-10 pb-4 pt-2 bg-gradient-to-t from-[#F8FAFC] via-[#F8FAFC]/95 to-transparent">
      <div className="max-w-3xl mx-auto">
        {/* Bento Dock Header Row */}
        <div className="flex items-center justify-between gap-3 mb-2 px-0.5">
          <div className="flex items-center gap-2 text-[12px] text-slate-500">
            <span className="font-display font-semibold text-slate-700">{categoryName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{entries.length} prompts</span>
            {activeCategory !== 'all' && (
              <button
                type="button"
                onClick={onResetCategory}
                className="ml-1 text-indigo-600 hover:text-indigo-800 font-medium transition-colors cursor-pointer"
              >
                Show all
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleDock}
            aria-expanded={isDockExpanded}
            className="inline-flex items-center gap-1 text-[12px] font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            <span>{isDockExpanded ? 'Hide prompts' : 'Show prompts'}</span>
            {isDockExpanded ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Bento-Style Question Grid */}
        {isDockExpanded && (
          <div
            key={activeCategory}
            className={`grid gap-2 mb-3 ${
              entries.length === 5
                ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                : entries.length === 4
                  ? 'grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-1 sm:grid-cols-3'
            }`}
          >
            {entries.map((entry, idx) => {
              // When 5 featured items are shown on desktop, arrange into an intentional 2-on-top + 3-below or 3+2 Bento layout
              const spanClass =
                entries.length === 5
                  ? idx < 2
                    ? 'lg:col-span-3'
                    : idx === 4
                      ? 'col-span-2 sm:col-span-1 lg:col-span-2'
                      : 'lg:col-span-2'
                  : '';

              return (
                <button
                  key={entry.id}
                  type="button"
                  disabled={isTyping}
                  onClick={() => onSelectEntry(entry)}
                  style={{ animationDelay: `${idx * 35}ms` }}
                  className={`animate-dock-in group relative flex items-center gap-2.5 p-2.5 sm:px-3 sm:py-2.5 rounded-xl bg-white/90 hover:bg-white border border-slate-200/90 hover:border-indigo-300 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:shadow-[0_10px_24px_-12px_rgba(30,58,138,0.28),0_0_0_1px_rgba(99,102,241,0.16)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 text-left disabled:opacity-55 disabled:pointer-events-none cursor-pointer ${spanClass}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-50 group-hover:bg-gradient-to-br group-hover:from-indigo-900 group-hover:to-blue-600 border border-slate-200/80 group-hover:border-transparent flex items-center justify-center shrink-0 text-indigo-700 group-hover:text-white transition-all duration-150">
                    <IconResolver name={entry.icon} className="w-4 h-4" strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-[12.5px] font-semibold text-slate-800 group-hover:text-slate-950 truncate leading-tight">
                      {entry.shortLabel}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate mt-0.5 hidden sm:block">
                      {entry.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Sleek Floating Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center gap-2 p-1.5 pl-4 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/95 shadow-[0_2px_6px_rgba(15,23,42,0.04),0_16px_36px_-14px_rgba(15,23,42,0.16)] focus-within:border-indigo-400 focus-within:shadow-[0_0_0_3px_rgba(59,130,246,0.12),0_16px_36px_-14px_rgba(30,58,138,0.2)] transition-all duration-150"
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder="Ask about exam dates, fee portal, Wi-Fi, library hours…"
            aria-label="Ask a campus question"
            className="flex-1 bg-transparent border-0 outline-none focus-visible:outline-none text-[14.5px] text-slate-900 placeholder:text-slate-400 py-2 min-w-0"
          />

          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            aria-label="Send message"
            className="shrink-0 h-10 px-4 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] hover:from-[#172554] hover:to-[#2563EB] disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 shadow-[0_4px_12px_-4px_rgba(30,58,138,0.5)] disabled:shadow-none active:scale-[0.97] transition-all duration-150 cursor-pointer disabled:cursor-not-allowed"
          >
            <span className="hidden sm:inline">Send</span>
            <ArrowUp className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </form>

        {/* Quiet hint line */}
        <div className="mt-2 px-1 flex items-center justify-between text-[11px] text-slate-400">
          <span>Instant predefined answers · Smart keyword matching</span>
          <span className="hidden sm:inline">Enter to send</span>
        </div>
      </div>
    </div>
  );
}
