import { BotAvatar } from './BrandEmblem';

export function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 animate-spring-in" role="status" aria-live="polite" aria-label="Assistant is typing">
      <BotAvatar />
      <div className="bg-white border border-slate-200/90 rounded-[18px] rounded-tl-[6px] px-4 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.12)] flex items-center gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span
            className="w-2 h-2 rounded-full bg-indigo-500 animate-wave-dot"
            style={{ animationDelay: '0ms' }}
          />
          <span
            className="w-2 h-2 rounded-full bg-blue-500 animate-wave-dot"
            style={{ animationDelay: '150ms' }}
          />
          <span
            className="w-2 h-2 rounded-full bg-cyan-500 animate-wave-dot"
            style={{ animationDelay: '300ms' }}
          />
        </div>
        <span className="text-[12.5px] font-medium text-slate-400">Checking campus index…</span>
      </div>
    </div>
  );
}
