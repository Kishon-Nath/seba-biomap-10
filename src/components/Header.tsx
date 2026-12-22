import { ArrowLeft, Moon, Search, Sun, Zap } from 'lucide-react';
import type { ThemeMode } from '../types/biology';

interface HeaderProps {
  showBack: boolean;
  onBack: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  examNightMode: boolean;
  onToggleExamNightMode: () => void;
  onOpenSearch: () => void;
}

export function Header({
  showBack,
  onBack,
  theme,
  onToggleTheme,
  examNightMode,
  onToggleExamNightMode,
  onOpenSearch
}: HeaderProps) {
  return (
    <header
      className={`sticky top-0 z-40 h-14 w-full border-b px-2.5 backdrop-blur-md transition-colors duration-200 ${
        examNightMode
          ? 'border-amber-500/50 bg-[#1B120C]/95 shadow-[0_2px_18px_rgba(245,158,11,0.22)] dark:bg-[#1B120C]/95'
          : 'border-slate-200 bg-white/95 dark:border-[#24304A] dark:bg-[#0B0F19]/95'
      }`}
    >
      <div className="flex h-full items-center justify-between gap-1.5">
        {/* Left: Back button OR BioMap 10 logo */}
        <div className="flex min-w-0 items-center">
          {showBack ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:text-slate-100 dark:hover:bg-[#131B2E]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="flex h-11 items-center gap-2 rounded-xl px-1.5 text-left"
              aria-label="BioMap 10 Home"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/50 bg-[#131B2E]">
                <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
                  <circle cx="16" cy="9" r="4" fill="#38BDF8" />
                  <path
                    d="M16 13v8M16 16l-6-2M16 16l6-2M16 21l-5 6M16 21l5 6"
                    stroke="#38BDF8"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="16" cy="9" r="1.5" fill="#22C55E" />
                </svg>
              </span>
              <span className="truncate text-[16px] font-extrabold tracking-tight text-slate-900 dark:text-white">
                BioMap <span className="text-[#38BDF8]">10</span>
              </span>
            </button>
          )}
        </div>

        {/* Center-Right: Exam Night Mode Toggle Pill */}
        <button
          type="button"
          onClick={onToggleExamNightMode}
          aria-pressed={examNightMode}
          className={`flex h-9 shrink-0 items-center gap-1 rounded-full border px-2.5 text-[12px] font-bold transition active:scale-95 ${
            examNightMode
              ? 'border-amber-400/80 bg-gradient-to-r from-amber-500/25 to-red-500/25 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.35)]'
              : 'border-slate-300 bg-slate-100 text-slate-700 hover:border-amber-400/60 dark:border-[#24304A] dark:bg-[#131B2E] dark:text-slate-200'
          }`}
          title="Opens stations straight into Revision Vault & Doodle Sheet"
        >
          <Zap
            className={`h-3.5 w-3.5 ${
              examNightMode ? 'fill-amber-400 text-amber-400' : 'text-amber-500'
            }`}
          />
          <span className="whitespace-nowrap">{examNightMode ? 'Exam ON' : 'Exam Mode'}</span>
        </button>

        {/* Right: Search + Theme Toggle (44px tap targets) */}
        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search topics, enzymes, or SEBA pages"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:text-slate-200 dark:hover:bg-[#131B2E]"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 active:scale-95 dark:text-slate-200 dark:hover:bg-[#131B2E]"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 text-amber-400" />
            ) : (
              <Moon className="h-5 w-5 text-slate-700" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
