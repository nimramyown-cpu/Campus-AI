import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Info,
  SearchX,
} from 'lucide-react';
import { useState } from 'react';
import { getEntryById, TOPIC_CATEGORIES } from '../data/knowledgeBase';
import type { ChatMessage, KnowledgeEntry, PortalInfo } from '../types/chat';
import { BotAvatar } from './BrandEmblem';
import { IconResolver } from './IconResolver';

interface RichMessageCardProps {
  message: ChatMessage;
  onAskQuestion: (entry: KnowledgeEntry) => void;
  onOpenPortal: (portal: PortalInfo) => void;
  onCopy: (text: string) => void;
}

export function RichMessageCard({
  message,
  onAskQuestion,
  onOpenPortal,
  onCopy,
}: RichMessageCardProps) {
  const [copied, setCopied] = useState(false);

  const entry = message.entry;
  const categoryMeta = entry
    ? TOPIC_CATEGORIES.find((c) => c.id === entry.category)
    : undefined;

  const followUps = entry
    ? entry.followUpIds
        .map((id) => getEntryById(id))
        .filter((item): item is KnowledgeEntry => Boolean(item))
    : [];

  const handleCopy = () => {
    let payload = message.text;
    if (entry) {
      const badgeLines = entry.badges.map((b) => `${b.label}: ${b.value}`).join('\n');
      const portalLine = entry.portal ? `\nPortal: ${entry.portal.url}` : '';
      const noteLine = entry.note ? `\nNote: ${entry.note}` : '';
      payload = `${entry.answerTitle}\n\n${entry.answerBody}\n\n${badgeLines}${portalLine}${noteLine}`;
    }
    onCopy(payload);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex items-start gap-3 animate-spring-in max-w-2xl">
      <BotAvatar />

      <div className="flex-1 min-w-0">
        {/* Elevated Pure White Bot Card */}
        <article className="group bg-white border border-slate-200/90 rounded-[18px] rounded-tl-[6px] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-14px_rgba(15,23,42,0.14)] overflow-hidden">
          {/* Card Header Bar */}
          <div className="px-5 pt-4 pb-3 flex items-start justify-between gap-4 border-b border-slate-100">
            <div className="min-w-0">
              {entry ? (
                <>
                  <div className="flex items-center gap-2 text-[12px] text-slate-500 mb-1">
                    <span className="font-medium text-indigo-700">{categoryMeta?.name}</span>
                    {message.matchedByKeyword && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Matched query</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px] tabular-nums text-slate-400">
                      {message.timestamp}
                    </span>
                  </div>
                  <h3 className="font-display text-[16px] font-semibold text-slate-900 leading-snug tracking-[-0.01em]">
                    {entry.answerTitle}
                  </h3>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-[12px] text-slate-500 mb-1">
                    <span className="font-medium text-slate-700">CampusPulse Assistant</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px] tabular-nums text-slate-400">
                      {message.timestamp}
                    </span>
                  </div>
                  <h3 className="font-display text-[15.5px] font-semibold text-slate-900 leading-snug flex items-center gap-2">
                    {message.isFallback && <SearchX className="w-4 h-4 text-amber-600 shrink-0" />}
                    {message.isFallback ? 'No exact campus topic matched' : 'Welcome to CampusPulse'}
                  </h3>
                </>
              )}
            </div>

            {/* 1-Click Copy Button */}
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? 'Copied reply' : 'Copy reply'}
              title={copied ? 'Copied' : 'Copy answer'}
              className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] font-medium border transition-all duration-150 cursor-pointer ${
                copied
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-slate-50/80 border-slate-200/80 text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" strokeWidth={2.2} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" strokeWidth={1.9} />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Card Body */}
          <div className="px-5 py-4 space-y-4">
            <p className="text-[14.5px] leading-[1.6] text-slate-600">
              {entry ? entry.answerBody : message.text}
            </p>

            {/* Structured Data Badges Grid */}
            {entry && entry.badges.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {entry.badges.map((badge) => (
                  <div
                    key={badge.label}
                    className={`rounded-xl px-3.5 py-2.5 border transition-colors ${
                      badge.highlight
                        ? 'bg-indigo-50/75 border-indigo-200/80'
                        : 'bg-slate-50/85 border-slate-200/75'
                    }`}
                  >
                    <div
                      className={`text-[11.5px] font-medium ${
                        badge.highlight ? 'text-indigo-700/80' : 'text-slate-500'
                      }`}
                    >
                      {badge.label}
                    </div>
                    <div
                      className={`font-mono text-[13px] font-medium mt-0.5 tabular-nums break-words ${
                        badge.highlight ? 'text-indigo-950' : 'text-slate-900'
                      }`}
                    >
                      {badge.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Optional Note + Portal Action Row */}
            {entry && (entry.portal || entry.note) && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                {entry.note ? (
                  <div className="flex items-start gap-2 text-[12.5px] text-slate-500 leading-snug">
                    <Info className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                    <span>{entry.note}</span>
                  </div>
                ) : (
                  <span />
                )}

                {entry.portal && (
                  <button
                    type="button"
                    onClick={() => onOpenPortal(entry.portal!)}
                    className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-[12.5px] font-semibold text-white bg-[#0F172A] hover:bg-indigo-900 active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer shadow-xs"
                  >
                    <span>{entry.portal.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-blue-300" />
                  </button>
                )}
              </div>
            )}

            {/* Fallback Suggested Topics */}
            {message.isFallback && message.suggestions && message.suggestions.length > 0 && (
              <div className="pt-2 border-t border-slate-100">
                <div className="text-[12px] font-medium text-slate-500 mb-2.5">
                  Try one of these campus topics instead
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {message.suggestions.map((suggestion) => (
                    <button
                      key={suggestion.id}
                      type="button"
                      onClick={() => onAskQuestion(suggestion)}
                      className="group/sug flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50/70 border border-slate-200/80 hover:border-indigo-300 text-left transition-all duration-150 cursor-pointer"
                    >
                      <span className="w-7 h-7 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center text-indigo-600 shrink-0 group-hover/sug:border-indigo-200">
                        <IconResolver name={suggestion.icon} className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-[12.5px] font-medium text-slate-800 group-hover/sug:text-indigo-900 leading-tight truncate">
                        {suggestion.shortLabel}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 2 Contextual Follow-up Question Chips right inside the reply */}
            {followUps.length > 0 && (
              <div className="pt-3 border-t border-slate-100">
                <div className="text-[12px] font-medium text-slate-400 mb-2">
                  Follow-up questions
                </div>
                <div className="flex flex-wrap gap-2">
                  {followUps.map((followUp) => (
                    <button
                      key={followUp.id}
                      type="button"
                      onClick={() => onAskQuestion(followUp)}
                      className="group/chip inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200/90 hover:border-indigo-300 text-[12.5px] font-medium text-slate-700 hover:text-indigo-900 transition-all duration-150 cursor-pointer active:scale-[0.98]"
                    >
                      <IconResolver
                        name={followUp.icon}
                        className="w-3.5 h-3.5 text-slate-400 group-hover/chip:text-indigo-600 transition-colors"
                      />
                      <span>{followUp.shortLabel}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400 group-hover/chip:text-indigo-600 group-hover/chip:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
