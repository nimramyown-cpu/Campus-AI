import { Check, CheckCircle2, Clock, Copy, Globe, MapPin, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PortalInfo } from '../types/chat';

interface PortalModalProps {
  portal: PortalInfo | null;
  onClose: () => void;
  onCopyUrl: (url: string) => void;
}

export function PortalModal({ portal, onClose, onCopyUrl }: PortalModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!portal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [portal, onClose]);

  if (!portal) return null;

  const handleCopy = () => {
    onCopyUrl(portal.url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
    >
      <div
        className="animate-modal-in w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 pt-5 pb-4 bg-[#0B0F19] text-white flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-300 mb-1">
              <Globe className="w-3.5 h-3.5" />
              <span>Campus Portal Preview</span>
            </div>
            <h2
              id="portal-modal-title"
              className="font-display text-[19px] font-bold tracking-[-0.02em] leading-snug"
            >
              {portal.label}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close portal preview"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <p className="text-[14px] leading-relaxed text-slate-600">{portal.summary}</p>

          {/* Portal URL Copy Bar */}
          <div className="flex items-center gap-2 p-2 pl-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="flex-1 font-mono text-[12.5px] text-slate-800 truncate">
              {portal.url}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all duration-150 cursor-pointer ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0F172A] hover:bg-indigo-900 text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy URL
                </>
              )}
            </button>
          </div>

          {/* Office & Hours */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/80 border border-slate-200/75">
              <MapPin className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              <div>
                <div className="text-[11px] font-medium text-slate-500">Office Location</div>
                <div className="text-[13px] font-medium text-slate-900 mt-0.5">
                  {portal.office}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/80 border border-slate-200/75">
              <Clock className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
              <div>
                <div className="text-[11px] font-medium text-slate-500">Desk Hours</div>
                <div className="text-[13px] font-medium text-slate-900 mt-0.5">
                  {portal.hours}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Checklist */}
          <div>
            <h3 className="font-display text-[12.5px] font-semibold text-slate-700 mb-2.5">
              Before you proceed
            </h3>
            <ul className="space-y-2">
              {portal.checklist.map((step) => (
                <li key={step} className="flex items-start gap-2.5 text-[13.5px] text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
