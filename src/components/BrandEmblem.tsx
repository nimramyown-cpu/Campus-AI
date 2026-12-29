import { useId } from 'react';

export function BrandEmblem({ size = 'lg' }: { size?: 'lg' | 'md' }) {
  const gradientId = useId();
  const dimension = size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const svgSize = size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';

  return (
    <div className={`relative ${dimension} shrink-0 flex items-center justify-center`}>
      {/* Ambient pulsing aura */}
      <div
        aria-hidden="true"
        className="animate-emblem-glow absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-indigo-600/50 via-blue-500/40 to-cyan-400/45 blur-md"
      />
      {/* Rotating precision orbital ring */}
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="animate-orbit-slow absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)] text-cyan-300/35"
        fill="none"
      >
        <circle
          cx="24"
          cy="24"
          r="22"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="4 6"
        />
      </svg>
      {/* Core obsidian emblem plate */}
      <div className="relative w-full h-full rounded-[13px] bg-gradient-to-br from-[#161F35] via-[#0F172A] to-[#0B0F19] border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_-4px_rgba(30,58,138,0.65)] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className={`${svgSize}`} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.75L20 7.35V16.65L12 21.25L4 16.65V7.35L12 2.75Z"
            stroke={`url(#${gradientId})`}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7.2 12.2H9.6L11.1 8.8L13.1 15.2L14.5 12.2H16.8"
            stroke="#F8FAFC"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function BotAvatar() {
  return (
    <div
      aria-hidden="true"
      className="w-8 h-8 rounded-[10px] shrink-0 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#1E3A8A] border border-slate-900/10 shadow-[0_2px_8px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.2)] flex items-center justify-center"
    >
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path
          d="M12 3.2L19.4 7.5V16.5L12 20.8L4.6 16.5V7.5L12 3.2Z"
          stroke="#93C5FD"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M7.6 12.1H9.7L11 9.2L12.9 14.8L14.2 12.1H16.4"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
