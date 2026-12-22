import { motion } from 'framer-motion';
import { ArrowDown, Check, ChevronRight } from 'lucide-react';
import { TRACK_1_STATIONS } from '../data/track1Human';
import type { BiologicalSex, StationData, StationProgress } from '../types/biology';

interface TrackPathProps {
  sex: BiologicalSex;
  onSexChange: (sex: BiologicalSex) => void;
  stationsProgress: Record<string, StationProgress>;
  onSelectStation: (stationId: string) => void;
}

const REGION_LABELS: { id: StationData['bodyRegion']; label: string }[] = [
  { id: 'head', label: 'Head' },
  { id: 'chest', label: 'Chest' },
  { id: 'belly', label: 'Belly' },
  { id: 'lower', label: 'Lower' }
];

export function TrackPath({
  sex,
  onSexChange,
  stationsProgress,
  onSelectStation
}: TrackPathProps) {
  const masteredCount = TRACK_1_STATIONS.filter((s) => stationsProgress[s.id]?.mastered).length;

  return (
    <div className="pb-10">
      {/* Sticky Sub-Header Bar: Master Male/Female Toggle + Mini Silhouette Preview */}
      <div className="sticky top-14 z-30 border-b border-slate-200 bg-white/95 px-3.5 py-2.5 backdrop-blur-md dark:border-[#24304A] dark:bg-[#0B0F19]/95">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">
              Track 1 • {masteredCount}/8 Mastered
            </span>
            <h2 className="truncate text-[14px] font-extrabold text-slate-900 dark:text-white">
              Human Body (Top-to-Bottom)
            </h2>
          </div>

          {/* Master Male / Female Segmented Toggle */}
          <div
            className="flex h-10 shrink-0 rounded-xl border border-slate-300 bg-slate-100 p-0.5 dark:border-[#24304A] dark:bg-[#131B2E]"
            role="group"
            aria-label="Global anatomical sex mode"
          >
            {(['female', 'male'] as const).map((option) => {
              const active = sex === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onSexChange(option)}
                  aria-pressed={active}
                  className={`rounded-lg px-2.5 text-[12px] font-bold transition ${
                    active
                      ? option === 'female'
                        ? 'bg-pink-500 text-white shadow-sm'
                        : 'bg-[#38BDF8] text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {option === 'female' ? 'Female' : 'Male'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mini Silhouette Preview Strip */}
        <div className="mt-2 flex items-center justify-between gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 dark:bg-[#131B2E]">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Flow:
          </span>
          <div className="flex flex-1 items-center justify-between gap-1">
            {REGION_LABELS.map((r, i) => (
              <div key={r.id} className="flex items-center gap-1">
                <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-[#0B0F19] dark:text-sky-300">
                  {r.label}
                </span>
                {i < REGION_LABELS.length - 1 && (
                  <span className="text-[10px] text-slate-400">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vertical Timeline Spine */}
      <div className="px-3.5 pt-4">
        <div className="mb-3 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-[12px] text-sky-900 dark:text-sky-200">
          Updates <strong>Station 02</strong> puberty hormones &amp; <strong>Station 07</strong> reproductive anatomy globally ({sex === 'female' ? 'Female: Ovaries & Uterus' : 'Male: Testes & Vas deferens'}).
        </div>

        {TRACK_1_STATIONS.map((station, idx) => {
          const prog = stationsProgress[station.id];
          const isMastered = Boolean(prog?.mastered);
          const isVisited = Boolean(prog?.visited);

          return (
            <div key={station.id} className="flex flex-col items-stretch">
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                onClick={() => onSelectStation(station.id)}
                className={`group relative flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition active:scale-[0.98] ${
                  isMastered
                    ? 'border-emerald-500/50 bg-white dark:bg-[#131B2E]'
                    : isVisited
                    ? 'border-amber-500/45 bg-white dark:bg-[#131B2E]'
                    : 'border-slate-200 bg-white hover:border-[#38BDF8] dark:border-[#24304A] dark:bg-[#131B2E]'
                }`}
              >
                {/* Mastery Ring Badge */}
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 font-mono text-[14px] font-extrabold transition ${
                    isMastered
                      ? 'border-[#22C55E] bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : isVisited
                      ? 'border-[#F59E0B] bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      : 'border-slate-300 bg-slate-100 text-slate-500 dark:border-slate-600 dark:bg-[#0B0F19] dark:text-slate-300'
                  }`}
                >
                  {isMastered ? <Check className="h-6 w-6 stroke-[2.5]" /> : station.number}
                </div>

                {/* Station Info */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600 dark:bg-[#0B0F19] dark:text-[#38BDF8]">
                      {station.badgeText}
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        isMastered
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : isVisited
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {isMastered
                        ? 'Mastered'
                        : isVisited
                        ? `In progress (${prog?.bestScore ?? 0}/4)`
                        : 'Not started'}
                    </span>
                  </div>

                  <h3 className="mt-1 text-[16px] font-extrabold leading-snug text-slate-900 dark:text-white">
                    {station.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-slate-600 dark:text-slate-300">
                    {station.chronologicalRole}
                  </p>
                </div>

                {/* Start / Resume Chevron */}
                <div className="flex shrink-0 flex-col items-center gap-0.5 text-[#38BDF8]">
                  <ChevronRight className="h-5 w-5 transition group-hover:translate-x-0.5" />
                  <span className="text-[10px] font-bold uppercase">
                    {isVisited ? 'Resume' : 'Start'}
                  </span>
                </div>
              </motion.button>

              {/* Animated Dotted Vertical Flow Line + Cause-and-Effect Bridge Label */}
              {station.bridgeToNext && (
                <div className="flex items-center gap-3 py-1 pl-6">
                  <div className="flex flex-col items-center">
                    <svg width="16" height="40" viewBox="0 0 16 40" aria-hidden="true">
                      <line
                        x1="8"
                        y1="0"
                        x2="8"
                        y2="34"
                        stroke="#38BDF8"
                        strokeWidth="2.5"
                        strokeDasharray="4 4"
                        className="animate-dash-flow"
                      />
                    </svg>
                    <ArrowDown className="-mt-2 h-4 w-4 text-[#38BDF8]" />
                  </div>
                  <p className="rounded-lg border border-dashed border-sky-500/35 bg-sky-500/5 px-2.5 py-1.5 text-[12px] leading-snug text-slate-600 dark:text-slate-300">
                    {station.bridgeToNext.teaser}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
