import {
  Check,
  Menu,
  RotateCcw,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BrandEmblem } from './components/BrandEmblem';
import { PortalModal } from './components/PortalModal';
import { QuestionDock } from './components/QuestionDock';
import { RichMessageCard } from './components/RichMessageCard';
import { Sidebar } from './components/Sidebar';
import { TypingIndicator } from './components/TypingIndicator';
import {
  FEATURED_ENTRIES,
  getEntriesByCategory,
  TOPIC_CATEGORIES,
} from './data/knowledgeBase';
import type {
  CategoryId,
  ChatMessage,
  KnowledgeEntry,
  PortalInfo,
} from './types/chat';
import { matchUserQuery } from './utils/matcher';
import { soundFX } from './utils/sound';

const TYPING_DELAY_MS = 600;

function formatTimestamp(date: Date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDockExpanded, setIsDockExpanded] = useState(true);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [exploredCategories, setExploredCategories] = useState<Set<string>>(() => new Set());
  const [activePortal, setActivePortal] = useState<PortalInfo | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const visibleDockEntries = useMemo(
    () => getEntriesByCategory(activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => TOPIC_CATEGORIES.find((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  const headerTitle = activeCategoryMeta ? activeCategoryMeta.name : 'All Campus Topics';
  const headerSubtitle = activeCategoryMeta
    ? activeCategoryMeta.subtitle
    : 'Ask a question or pick a quick card below';

  const showToast = useCallback((label: string) => {
    setToastText(label);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToastText(null), 1900);
  }, []);

  const copyToClipboard = useCallback(
    (text: string, label = 'Copied to clipboard') => {
      if (soundEnabled) soundFX.copy();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {
          // Graceful no-op fallback if clipboard permissions are restricted
        });
      }
      showToast(label);
    },
    [showToast, soundEnabled]
  );

  // Auto-scroll smoothly when new messages appear or typing starts
  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({
      behavior: motionEnabled ? 'smooth' : 'auto',
      block: 'end',
    });
  }, [messages, isTyping, motionEnabled]);

  // Global "/" shortcut to focus chat input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        !activePortal
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePortal]);

  // Clean up pending timers on unmount
  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const queueBotResponse = useCallback(
    (
      userText: string,
      options: { entry?: KnowledgeEntry; matchedByKeyword?: boolean } = {}
    ) => {
      if (replyTimerRef.current) {
        window.clearTimeout(replyTimerRef.current);
      }

      const timestamp = formatTimestamp();
      const userMessage: ChatMessage = {
        id: createId('user'),
        role: 'user',
        text: userText,
        timestamp,
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);
      if (soundEnabled) soundFX.send();

      replyTimerRef.current = window.setTimeout(() => {
        const replyTime = formatTimestamp();

        if (options.entry) {
          const matchedEntry = options.entry;
          setMessages((prev) => [
            ...prev,
            {
              id: createId('bot'),
              role: 'bot',
              text: matchedEntry.answerBody,
              timestamp: replyTime,
              entry: matchedEntry,
              matchedByKeyword: options.matchedByKeyword,
            },
          ]);
          setQuestionsAnswered((count) => count + 1);
          setExploredCategories((prev) => {
            const next = new Set(prev);
            next.add(matchedEntry.category);
            return next;
          });
        } else {
          const result = matchUserQuery(userText);
          if (result.entry) {
            const matchedEntry = result.entry;
            setMessages((prev) => [
              ...prev,
              {
                id: createId('bot'),
                role: 'bot',
                text: matchedEntry.answerBody,
                timestamp: replyTime,
                entry: matchedEntry,
                matchedByKeyword: true,
              },
            ]);
            setQuestionsAnswered((count) => count + 1);
            setExploredCategories((prev) => {
              const next = new Set(prev);
              next.add(matchedEntry.category);
              return next;
            });
          } else {
            setMessages((prev) => [
              ...prev,
              {
                id: createId('bot'),
                role: 'bot',
                text: 'I could not find an exact match for that phrasing in the current campus index. Try asking about exams, tuition fees, library hours, Wi-Fi setup, or pick one of the related topics below.',
                timestamp: replyTime,
                isFallback: true,
                suggestions: result.suggestions,
              },
            ]);
            setQuestionsAnswered((count) => count + 1);
          }
        }

        setIsTyping(false);
        if (soundEnabled) soundFX.receive();
      }, TYPING_DELAY_MS);
    },
    [soundEnabled]
  );

  const handleSelectEntry = useCallback(
    (entry: KnowledgeEntry) => {
      if (isTyping) return;
      queueBotResponse(entry.question, { entry, matchedByKeyword: false });
    },
    [isTyping, queueBotResponse]
  );

  const handleSubmitText = useCallback(() => {
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;
    setInputValue('');
    queueBotResponse(trimmed);
  }, [inputValue, isTyping, queueBotResponse]);

  const handleSelectCategory = useCallback(
    (category: CategoryId) => {
      if (soundEnabled) soundFX.select();
      setActiveCategory(category);
      setIsDockExpanded(true);
    },
    [soundEnabled]
  );

  const handleResetChat = useCallback(() => {
    if (replyTimerRef.current) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    if (soundEnabled) soundFX.reset();
    setMessages([]);
    setIsTyping(false);
    setInputValue('');
    setQuestionsAnswered(0);
    setExploredCategories(new Set());
    setIsDockExpanded(true);
    showToast('Conversation cleared');
  }, [showToast, soundEnabled]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) soundFX.select();
    showToast(next ? 'Sound cues on' : 'Sound cues muted');
  };

  const handleToggleMotion = () => {
    const next = !motionEnabled;
    setMotionEnabled(next);
    if (soundEnabled) soundFX.select();
    showToast(next ? 'Animations enabled' : 'Reduced motion enabled');
  };

  return (
    <div
      className={`h-dvh w-full flex overflow-hidden bg-[#0B0F19] ${
        motionEnabled ? '' : 'motion-reduced'
      }`}
    >
      {/* Left Context Sidebar (30% width on desktop, collapsible drawer on mobile) */}
      <Sidebar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        questionsAnswered={questionsAnswered}
        topicsExplored={exploredCategories.size}
        isOpenMobile={isSidebarOpen}
        onCloseMobile={() => setIsSidebarOpen(false)}
      />

      {/* Right Main Chat Stage (~70% width) */}
      <main className="relative flex-1 min-w-0 h-full flex flex-col campus-dot-grid overflow-hidden">
        {/* Soft Ambient Indigo / Cyan Radial Light Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[420px] rounded-full bg-indigo-400/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 -left-16 w-[440px] h-[380px] rounded-full bg-cyan-400/12 blur-[105px]"
        />

        {/* Floating Glassmorphic Top Bar */}
        <header className="sticky top-0 z-30 shrink-0 px-4 sm:px-6 lg:px-10 py-3 bg-white/75 backdrop-blur-md border-b border-slate-200/75 flex items-center justify-between gap-4">
          {/* Left: Mobile drawer trigger + Active topic title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open campus topics menu"
              className="lg:hidden p-2 -ml-1 rounded-xl bg-slate-100/90 hover:bg-slate-200/80 text-slate-700 border border-slate-200/80 transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-[15.5px] sm:text-[16.5px] font-bold tracking-[-0.015em] text-slate-900 truncate">
                  {headerTitle}
                </h2>
              </div>
              <p className="text-[12px] text-slate-500 truncate hidden sm:block">
                {headerSubtitle}
              </p>
            </div>
          </div>

          {/* Right: Sound toggle, Motion toggle, Reset Chat button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={soundEnabled ? 'Mute sound cues' : 'Enable sound cues'}
              title={soundEnabled ? 'Sound cues on' : 'Sound cues muted'}
              className={`h-9 w-9 rounded-xl border flex items-center justify-center transition-all duration-150 cursor-pointer ${
                soundEnabled
                  ? 'bg-white border-slate-200/90 text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
                  : 'bg-slate-100 border-slate-200/70 text-slate-400 hover:text-slate-600'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" strokeWidth={1.9} />
              ) : (
                <VolumeX className="w-4 h-4" strokeWidth={1.9} />
              )}
            </button>

            <button
              type="button"
              onClick={handleToggleMotion}
              aria-label={motionEnabled ? 'Reduce animations' : 'Enable animations'}
              title={motionEnabled ? 'Animations enabled' : 'Reduced motion'}
              className={`h-9 w-9 rounded-xl border flex items-center justify-center transition-all duration-150 cursor-pointer ${
                motionEnabled
                  ? 'bg-white border-slate-200/90 text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
                  : 'bg-slate-100 border-slate-200/70 text-slate-400 hover:text-slate-600'
              }`}
            >
              <Wind className="w-4 h-4" strokeWidth={1.9} />
            </button>

            <button
              type="button"
              onClick={handleResetChat}
              className="h-9 px-3.5 rounded-xl border border-slate-200/90 bg-white hover:bg-slate-50 hover:border-slate-300 text-[12.5px] font-semibold text-slate-700 hover:text-slate-950 inline-flex items-center gap-1.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98]"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Reset Chat</span>
            </button>
          </div>
        </header>

        {/* Subtle Non-Blocking Toast Feedback */}
        <div
          aria-live="polite"
          className={`pointer-events-none fixed top-16 right-6 z-40 transition-all duration-200 ${
            toastText
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-2'
          }`}
        >
          {toastText && (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0F172A] text-white text-[12.5px] font-medium shadow-lg border border-white/10">
              <Check className="w-3.5 h-3.5 text-emerald-400" strokeWidth={2.5} />
              <span>{toastText}</span>
            </div>
          )}
        </div>

        {/* Scrollable Chat Transcript Area */}
        <div className="relative z-10 flex-1 overflow-y-auto chat-scroll px-4 sm:px-6 lg:px-10 py-6">
          <div className="max-w-3xl mx-auto flex flex-col gap-5">
            {messages.length === 0 && !isTyping ? (
              /* Refined Initial Welcome Canvas */
              <div className="animate-spring-in py-6 sm:py-10 flex flex-col items-center text-center">
                <div className="mb-5">
                  <BrandEmblem size="lg" />
                </div>
                <div className="flex items-center gap-2 text-[12.5px] font-medium text-slate-500 mb-2.5">
                  <span>CampusPulse AI</span>
                  <span aria-hidden="true">·</span>
                  <span>Spring 2027</span>
                  <span aria-hidden="true">·</span>
                  <span>Instant Student Answers</span>
                </div>
                <h2 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-slate-900 leading-[1.15] max-w-xl text-balance">
                  What can we help you navigate on campus today?
                </h2>
                <p className="mt-3 text-[15px] text-slate-600 leading-relaxed max-w-lg">
                  Select a category on the left, tap any quick card below, or ask a question in your own words for structured dates, room numbers, and portal links.
                </p>

                {/* Subtle divider + quick starter strip */}
                <div className="mt-7 w-full max-w-xl grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                  <button
                    type="button"
                    onClick={() => handleSelectEntry(FEATURED_ENTRIES[0])}
                    className="group p-3.5 rounded-xl bg-white/85 hover:bg-white border border-slate-200/85 hover:border-indigo-300 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:shadow-[0_10px_24px_-12px_rgba(30,58,138,0.25)] transition-all duration-150 cursor-pointer"
                  >
                    <div className="text-[11.5px] font-medium text-indigo-700 mb-1">
                      Academics
                    </div>
                    <div className="font-display text-[14px] font-semibold text-slate-900 group-hover:text-indigo-950">
                      When do mid-semester exams start?
                    </div>
                    <div className="text-[12px] text-slate-500 mt-0.5">
                      Dates, morning/afternoon slots & hall ticket
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSelectEntry(FEATURED_ENTRIES[1])}
                    className="group p-3.5 rounded-xl bg-white/85 hover:bg-white border border-slate-200/85 hover:border-indigo-300 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:shadow-[0_10px_24px_-12px_rgba(30,58,138,0.25)] transition-all duration-150 cursor-pointer"
                  >
                    <div className="text-[11.5px] font-medium text-sky-700 mb-1">
                      Fees & Finance
                    </div>
                    <div className="font-display text-[14px] font-semibold text-slate-900 group-hover:text-indigo-950">
                      Where do I pay my semester fee?
                    </div>
                    <div className="text-[12px] text-slate-500 mt-0.5">
                      CampusPay portal URL, deadline & receipt info
                    </div>
                  </button>
                </div>
              </div>
            ) : (
              /* Active Conversation Stream */
              messages.map((message) =>
                message.role === 'user' ? (
                  <div
                    key={message.id}
                    className="flex flex-col items-end animate-spring-in"
                  >
                    <div className="max-w-[85%] sm:max-w-[72%] px-4 py-3 rounded-[18px] rounded-br-[6px] bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] text-white shadow-[0_10px_24px_-10px_rgba(30,58,138,0.55),inset_0_1px_0_rgba(255,255,255,0.22)]">
                      <p className="text-[14.5px] leading-[1.5] font-medium">
                        {message.text}
                      </p>
                    </div>
                    <span className="mt-1.5 mr-1 font-mono text-[11px] tabular-nums text-slate-400">
                      {message.timestamp}
                    </span>
                  </div>
                ) : (
                  <RichMessageCard
                    key={message.id}
                    message={message}
                    onAskQuestion={handleSelectEntry}
                    onOpenPortal={(portal) => {
                      if (soundEnabled) soundFX.select();
                      setActivePortal(portal);
                    }}
                    onCopy={(text) => copyToClipboard(text, 'Answer copied')}
                  />
                )
              )
            )}

            {/* 3-Dot Wave Typing Indicator */}
            {isTyping && <TypingIndicator />}

            <div ref={scrollEndRef} className="h-2 shrink-0" />
          </div>
        </div>

        {/* Bottom Interactive Bento Question Dock & Floating Input Bar */}
        <QuestionDock
          activeCategory={activeCategory}
          entries={visibleDockEntries}
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSubmitText={handleSubmitText}
          onSelectEntry={handleSelectEntry}
          onResetCategory={() => handleSelectCategory('all')}
          isTyping={isTyping}
          isDockExpanded={isDockExpanded}
          onToggleDock={() => {
            if (soundEnabled) soundFX.select();
            setIsDockExpanded((prev) => !prev);
          }}
          inputRef={inputRef}
        />
      </main>

      {/* In-App Campus Portal Preview Modal (no window.open / window.alert) */}
      <PortalModal
        portal={activePortal}
        onClose={() => setActivePortal(null)}
        onCopyUrl={(url) => copyToClipboard(url, 'Portal URL copied')}
      />
    </div>
  );
}
