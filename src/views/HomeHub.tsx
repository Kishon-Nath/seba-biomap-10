import { motion } from 'framer-motion';
import { Activity, ArrowRight, ChevronRight, Dna, Globe, Lock, Sprout } from 'lucide-react';
import { TRACKS } from '../data/tracks';
import { TRACK_1_STATIONS } from '../data/track1Human';
import type { StationProgress, TrackMeta } from '../types/biology';

interface HomeHubProps {
  stationsProgress: Record<string, StationProgress>;
  lastVisitedStationId: string | null;
  onOpenTrack: (trackId: string) => void;
  onResumeStation: (stationId: string) => void;
}

function CircularRing({
  done,
  total,
  size = 54,
  stroke = 5,
  color = '#22C55E',
  locked = false
}: {
  done: number;
  total: number;
  size?: number;
  stroke?: number;
  color?: string;
  locked?: boolean;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = total > 0 ? Math.min(1, done / total) : 0;
  const offset = circumference * (1 - pct);

  return (
    <div className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-slate-200 dark:text-[#24304A]"
        />
        {!locked && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-500"
          />
        )}
      </svg>
      <span className="absolute font-mono text-[11px] font-bold text-slate-800 dark:text-slate-100">
        {locked ? <Lock className="h-4 w-4 text-slate-400" /> : `${done}/${total}`}
      </span>
    </div>
  );
}

function TrackIcon({ iconName }: { iconName: TrackMeta['iconName'] }) {
  switch (iconName) {
    case 'activity':
      return <Activity className="h-5 w-5 text-[#38BDF8]" />;
    case 'sprout':
      return <Sprout className="h-5 w-5 text-[#22C55E]" />;
    case 'dna':
      return <Dna className="h-5 w-5 text-[#F59E0B]" />;
    case 'globe':
      return <Globe className="h-5 w-5 text-purple-400" />;
  }
}

export function HomeHub({
  stationsProgress,
  lastVisitedStationId,
  onOpenTrack,
  onResumeStation
}: HomeHubProps) {
  const masteredCount = TRACK_1_STATIONS.filter((s) => stationsProgress[s.id]?.mastered).length;
  const visitedCount = TRACK_1_STATIONS.filter((s) => stationsProgress[s.id]?.visited).length;
  const totalTrack1 = TRACK_1_STATIONS.length;
  const overallPct = Math.round((masteredCount / totalTrack1) * 100);

  const resumeStation =
    TRACK_1_STATIONS.find((s) => s.id === lastVisitedStationId) ?? TRACK_1_STATIONS[0];

  return (
    <div className="space-y-4 px-3.5 pb-24 pt-3.5">
      {/* Top Summary Strip */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-[#24304A] dark:bg-[#131B2E]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
              SEBA (Assam) • Class 10
            </p>
            <h1 className="mt-0.5 text-[20px] font-extrabold tracking-tight text-slate-900 dark:text-white">
              Visual Biology Mastery
            </h1>
          </div>
          <span className="rounded-xl bg-emerald-500/15 px-2.5 py-1 font-mono text-[15px] font-extrabold text-emerald-600 dark:text-emerald-400">
            {overallPct}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#0B0F19]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${overallPct}%` }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#22C55E]"
          />
        </div>
        <p className="mt-1.5 text-[12px] text-slate-500 dark:text-slate-400">
          {masteredCount} mastered • {visitedCount} explored • Score ≥3/4 on Quick Check to earn green rings
        </p>

        {/* Continue Learning Quick-Resume Button */}
        <button
          type="button"
          onClick={() => onResumeStation(resumeStation.id)}
          className="mt-3.5 flex h-12 w-full items-center justify-between rounded-xl bg-[#38BDF8] px-3.5 text-left font-bold text-slate-950 shadow-sm transition active:scale-[0.98]"
        >
          <div className="min-w-0 pr-2">
            <span className="block text-[11px] font-extrabold uppercase tracking-wide opacity-80">
              {lastVisitedStationId ? 'Continue Learning' : 'Start First Lab'}
            </span>
            <span className="block truncate text-[14px]">
              {resumeStation.number}. {resumeStation.shortTitle} · {resumeStation.pages}
            </span>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0" />
        </button>
      </section>

      {/* Section Title */}
      <div className="flex items-center justify-between px-0.5">
        <h2 className="text-[14px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          4-Track Biology Architecture
        </h2>
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          1 of 4 Live
        </span>
      </div>

      {/* 4 Vertical Track Cards */}
      <div className="space-y-3">
        {TRACKS.map((track, idx) => {
          const isActive = !track.locked;
          return (
            <motion.button
              key={track.id}
              type="button"
              disabled={track.locked}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => isActive && onOpenTrack(track.id)}
              className={`group flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition ${
                isActive
                  ? 'border-[#38BDF8]/50 bg-white shadow-[0_0_0_1px_rgba(56,189,248,0.12)] hover:border-[#38BDF8] active:scale-[0.98] dark:bg-[#131B2E]'
                  : 'cursor-not-allowed border-slate-200/80 bg-slate-100/70 opacity-75 dark:border-[#24304A]/80 dark:bg-[#131B2E]/50'
              }`}
            >
              <CircularRing
                done={isActive ? masteredCount : 0}
                total={track.totalStations}
                color="#22C55E"
                locked={track.locked}
              />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <TrackIcon iconName={track.iconName} />
                    Track {track.order}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${
                      isActive
                        ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                        : 'bg-slate-200 text-slate-600 dark:bg-[#0B0F19] dark:text-slate-400'
                    }`}
                  >
                    {track.badge}
                  </span>
                </div>

                <h3 className="mt-1 text-[16px] font-extrabold leading-snug text-slate-900 dark:text-white">
                  {track.title}
                </h3>
                <p className="mt-1 text-[13px] leading-snug text-slate-600 dark:text-slate-300">
                  {track.subtitle}
                </p>
                <p className="mt-1.5 font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {track.chapters}
                </p>
              </div>

              {isActive && (
                <ChevronRight className="h-5 w-5 shrink-0 text-[#38BDF8] transition group-hover:translate-x-0.5" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Offline PWA Tip Footer */}
      <div className="rounded-xl border border-dashed border-slate-300 px-3.5 py-2.5 text-center text-[12px] text-slate-500 dark:border-[#24304A] dark:text-slate-400">
        Installable Offline PWA • Tap Chrome menu → <strong className="text-slate-700 dark:text-slate-200">Add to Home Screen</strong>
      </div>
    </div>
  );
}
