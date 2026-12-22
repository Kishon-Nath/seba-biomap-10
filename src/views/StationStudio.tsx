import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  XCircle
} from 'lucide-react';
import { CoachMark } from '../components/CoachMark';
import { GlossaryPopover, GlossaryText } from '../components/GlossaryPopover';
import { DoodleDiagram } from '../components/svg/DoodleDiagram';
import { LabStage } from '../components/svg/LabStage';
import type {
  BiologicalSex,
  GlossaryEntry,
  StationData,
  StationProgress
} from '../types/biology';

type StudioTab = 'lab' | 'doodle' | 'vault';

interface StationStudioProps {
  station: StationData;
  sex: BiologicalSex;
  onSexChange: (sex: BiologicalSex) => void;
  examNightMode: boolean;
  coachMarkSeen: boolean;
  onMarkCoachMarkSeen: () => void;
  progress: StationProgress;
  onRecordFlashcard: (cardId: string, status: 'review' | 'mastered') => void;
  onRecordMcqScore: (score: number, total: number) => void;
  onNavigateStation: (stationId: string) => void;
  highlightQuery?: string;
}

export function StationStudio({
  station,
  sex,
  onSexChange,
  examNightMode,
  coachMarkSeen,
  onMarkCoachMarkSeen,
  progress,
  onRecordFlashcard,
  onRecordMcqScore,
  onNavigateStation,
  highlightQuery
}: StationStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>(examNightMode ? 'vault' : 'lab');
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [whatIfState, setWhatIfState] = useState<Record<string, boolean>>({});
  const [contraceptiveMode, setContraceptiveMode] = useState<string>('condom');
  const [selectedHotspot, setSelectedHotspot] = useState<{
    id: string;
    label: string;
    detail: string;
  } | null>(null);
  const [glossaryEntry, setGlossaryEntry] = useState<GlossaryEntry | null>(null);
  const [showCoachMark, setShowCoachMark] = useState(false);

  // Doodle Sheet state
  const [hideLabels, setHideLabels] = useState(false);

  // Revision Vault state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  // Reset per-station state whenever station changes
  useEffect(() => {
    setActiveTab(examNightMode ? 'vault' : 'lab');
    setActiveStep(0);
    setPlaying(true);
    setWhatIfState({});
    setContraceptiveMode('condom');
    setSelectedHotspot(null);
    setHideLabels(false);
    setCardIndex(0);
    setFlipped(false);
    setMcqAnswers({});
  }, [station.id, examNightMode]);

  // Show Coach-Mark automatically ONLY on first-ever open of Interactive Lab
  useEffect(() => {
    if (!coachMarkSeen && activeTab === 'lab') {
      const timer = window.setTimeout(() => setShowCoachMark(true), 250);
      return () => window.clearTimeout(timer);
    }
  }, [coachMarkSeen, activeTab]);

  // Auto-advance playback gently when playing & user hasn't broken a switch
  const anyBroken = Object.values(whatIfState).some(Boolean);
  useEffect(() => {
    if (!playing || activeTab !== 'lab') return;
    const interval = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % station.steps.length);
    }, 5200);
    return () => window.clearInterval(interval);
  }, [playing, activeTab, station.steps.length]);

  const handleDismissCoach = () => {
    setShowCoachMark(false);
    onMarkCoachMarkSeen();
  };

  const toggleWhatIf = (id: string) => {
    setWhatIfState((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (next[id]) setPlaying(false);
      return next;
    });
  };

  const resetHealthy = () => {
    setWhatIfState({});
    setSelectedHotspot(null);
    setPlaying(true);
  };

  const currentStep = station.steps[activeStep] ?? station.steps[0];
  const currentCard = station.flashcards[cardIndex] ?? station.flashcards[0];

  const answeredCount = Object.keys(mcqAnswers).length;
  const currentScore = station.mcqs.reduce(
    (sum, q) => sum + (mcqAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleAnswerMcq = (questionId: string, optionIdx: number) => {
    if (mcqAnswers[questionId] !== undefined) return;
    const next = { ...mcqAnswers, [questionId]: optionIdx };
    setMcqAnswers(next);
    const nextAnswered = Object.keys(next).length;
    if (nextAnswered === station.mcqs.length) {
      const score = station.mcqs.reduce(
        (sum, q) => sum + (next[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      onRecordMcqScore(score, station.mcqs.length);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-56px)] flex-col">
      {/* Top Compact Bar (48px) */}
      <div className="flex h-12 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 dark:border-[#24304A] dark:bg-[#0B0F19]">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-sky-600 dark:text-[#38BDF8]">
              {station.number}
            </span>
            <h1 className="truncate text-[14px] font-extrabold text-slate-900 dark:text-white">
              {station.shortTitle}
            </h1>
            <span className="hidden shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 sm:inline dark:bg-[#131B2E] dark:text-slate-300">
              {station.badgeText}
            </span>
          </div>
          <p className="truncate font-mono text-[10px] text-slate-500 sm:hidden dark:text-slate-400">
            {station.chapter} • {station.pages}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveTab('lab');
            setShowCoachMark(true);
          }}
          aria-label="Replay visual tutorial guide"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#38BDF8] hover:bg-sky-500/10"
        >
          <HelpCircle className="h-5 w-5" />
        </button>
      </div>

      {/* 3-Tab Segmented Control (44px) */}
      <div className="border-b border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-[#24304A] dark:bg-[#0B0F19]">
        <div className="grid h-11 grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-200/70 p-1 dark:border-[#24304A] dark:bg-[#131B2E]">
          {(
            [
              { id: 'lab', label: 'Interactive Lab' },
              { id: 'doodle', label: 'Doodle Sheet' },
              { id: 'vault', label: 'Revision Vault' }
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg text-[12px] font-bold transition ${
                  active
                    ? tab.id === 'vault' && examNightMode
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'bg-white text-slate-950 shadow-sm dark:bg-[#38BDF8] dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search highlight banner when jumped from SearchModal */}
      {highlightQuery && (
        <div className="border-b border-amber-400/40 bg-amber-500/10 px-3 py-1.5 text-[12px] text-amber-800 dark:text-amber-200">
          Jumped from search match: <strong className="font-mono">{highlightQuery}</strong>
        </div>
      )}

      {/* ==================== TAB 1: INTERACTIVE LAB ==================== */}
      {activeTab === 'lab' && (
        <div className="flex flex-1 flex-col">
          {/* TOP HALF (Sticky SVG Stage: ~42% viewport, min 280px, max 340px) */}
          <div className="sticky top-14 z-20 border-b border-slate-200 bg-slate-100/95 px-2.5 pb-2 pt-2 backdrop-blur-md dark:border-[#24304A] dark:bg-[#0B0F19]/95">
            <div className="relative flex h-[296px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-300 bg-[#0F172A] shadow-inner dark:border-[#24304A]">
              {/* Clean non-overlapping Stage Header Row */}
              {(station.labId === 'hormone' || station.labId === 'repro' || anyBroken) && (
                <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-950/80 px-2.5 py-1.5">
                  <div>
                    {(station.labId === 'hormone' || station.labId === 'repro') && (
                      <div className="flex rounded-lg border border-slate-600/70 bg-slate-900 p-0.5">
                        {(['female', 'male'] as const).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => onSexChange(s)}
                            className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold transition ${
                              sex === s
                                ? s === 'female'
                                  ? 'bg-pink-500 text-white'
                                  : 'bg-[#38BDF8] text-slate-950'
                                : 'text-slate-300'
                            }`}
                          >
                            {s === 'female' ? 'Female' : 'Male'}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {anyBroken && (
                    <div className="flex items-center gap-1 rounded-full border border-red-400/70 bg-red-600/90 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white shadow">
                      <AlertTriangle className="h-3 w-3" />
                      System Broken
                    </div>
                  )}
                </div>
              )}

              {/* Main Animated SVG */}
              <div className="min-h-0 flex-1 w-full p-1 pb-11">
                <LabStage
                  labId={station.labId}
                  activeStep={activeStep}
                  playing={playing}
                  whatIfState={whatIfState}
                  contraceptiveMode={contraceptiveMode}
                  sex={sex}
                  selectedHotspot={selectedHotspot?.id ?? null}
                  onSelectHotspot={(id, label, detail) => {
                    if (!id) setSelectedHotspot(null);
                    else
                      setSelectedHotspot({
                        id,
                        label: label ?? id,
                        detail: detail ?? ''
                      });
                  }}
                  onToggleWhatIf={toggleWhatIf}
                  onSetContraceptiveMode={setContraceptiveMode}
                  onSexChange={onSexChange}
                />
              </div>

              {/* Tappable Hotspot Tooltip */}
              <AnimatePresence>
                {selectedHotspot && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    onClick={() => setSelectedHotspot(null)}
                    className="absolute bottom-12 left-2 right-2 z-20 cursor-pointer rounded-xl border border-[#38BDF8]/80 bg-slate-950/95 px-3 py-2 text-white shadow-lg"
                  >
                    <p className="text-[12px] font-extrabold text-[#38BDF8]">
                      {selectedHotspot.label}
                    </p>
                    <p className="text-[11px] leading-snug text-slate-200">
                      {selectedHotspot.detail}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Built-in Floating Mini-Controls at Bottom Corners */}
              <div className="pointer-events-none absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="pointer-events-auto flex h-9 items-center gap-1.5 rounded-xl border border-slate-500/50 bg-slate-900/90 px-3 text-[12px] font-bold text-white shadow backdrop-blur active:scale-95"
                >
                  {playing ? <Pause className="h-3.5 w-3.5 text-[#38BDF8]" /> : <Play className="h-3.5 w-3.5 text-[#22C55E]" />}
                  {playing ? 'Pause Flow' : 'Play Flow'}
                </button>

                {anyBroken && (
                  <button
                    type="button"
                    onClick={resetHealthy}
                    className="pointer-events-auto flex h-9 items-center gap-1.5 rounded-xl border border-emerald-400/70 bg-emerald-600/95 px-3 text-[12px] font-bold text-white shadow active:scale-95"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset to Healthy
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* BOTTOM HALF (Scrollable beneath sticky SVG stage) */}
          <div className="space-y-5 px-3.5 pb-10 pt-4">
            {/* SECTION A: STEP-BY-STEP STORY */}
            <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#24304A] dark:bg-[#131B2E]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                  Section A • Step-by-Step Story
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {activeStep + 1}/{station.steps.length}
                </span>
              </div>

              {/* Horizontal Pill Stepper */}
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
                {station.steps.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setActiveStep(idx);
                      setPlaying(false);
                    }}
                    className={`h-9 shrink-0 rounded-full border px-3 text-[12px] font-bold transition ${
                      idx === activeStep
                        ? 'border-[#38BDF8] bg-[#38BDF8] text-slate-950'
                        : 'border-slate-200 bg-slate-100 text-slate-600 dark:border-[#24304A] dark:bg-[#0B0F19] dark:text-slate-300'
                    }`}
                  >
                    Step {s.id}: {s.shortTitle}
                  </button>
                ))}
              </div>

              {/* Active Step Card */}
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="text-[17px] font-extrabold text-slate-900 dark:text-white">
                  {currentStep.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-slate-700 dark:text-slate-200">
                  <GlossaryText text={currentStep.body} onSelectTerm={setGlossaryEntry} />
                </p>

                {/* Dedicated Real-Life Link Pill Card */}
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 p-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <p className="text-[13px] leading-snug text-amber-900 dark:text-amber-100">
                    <strong className="font-bold">Real-Life Link: </strong>
                    {currentStep.realLifeLink}
                  </p>
                </div>
              </motion.div>

              {/* Prev / Next Step Thumb Buttons (48px) */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={activeStep === 0}
                  onClick={() => {
                    setActiveStep((p) => Math.max(0, p - 1));
                    setPlaying(false);
                  }}
                  className="flex h-12 items-center justify-center gap-1 rounded-xl border border-slate-300 bg-slate-100 text-[14px] font-bold text-slate-700 disabled:opacity-40 dark:border-[#24304A] dark:bg-[#0B0F19] dark:text-slate-200"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveStep((p) => (p + 1) % station.steps.length);
                    setPlaying(false);
                  }}
                  className="flex h-12 items-center justify-center gap-1 rounded-xl bg-[#38BDF8] text-[14px] font-bold text-slate-950 active:scale-[0.98]"
                >
                  Next Step
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </section>

            {/* SECTION B: BREAK IT / WHAT-IF LAB */}
            <section className="space-y-3 rounded-2xl border border-red-500/30 bg-white p-4 dark:bg-[#131B2E]">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-red-500">
                  Section B • Break-It / What-If Lab
                </span>
                <h3 className="mt-0.5 text-[16px] font-extrabold text-slate-900 dark:text-white">
                  Tap a switch to BREAK this system and see what happens!
                </h3>
              </div>

              <div className="space-y-2.5">
                {station.whatIfs.map((item) => {
                  const isOn = Boolean(whatIfState[item.id]);
                  const selectedOpt =
                    item.kind === 'cycle'
                      ? item.options?.find((o) => o.value === contraceptiveMode)
                      : undefined;

                  return (
                    <div key={item.id} className="space-y-2">
                      {item.kind === 'cycle' && item.options ? (
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#24304A] dark:bg-[#0B0F19]">
                          <p className="mb-2 text-[14px] font-bold text-slate-800 dark:text-slate-100">
                            {item.label}
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            {item.options.map((opt) => {
                              const active = contraceptiveMode === opt.value && isOn;
                              return (
                                <button
                                  key={opt.value}
                                  type="button"
                                  onClick={() => {
                                    setContraceptiveMode(opt.value);
                                    setWhatIfState((prev) => ({ ...prev, [item.id]: true }));
                                    setPlaying(false);
                                  }}
                                  className={`h-12 rounded-xl border text-[13px] font-bold transition ${
                                    active
                                      ? 'border-[#38BDF8] bg-[#38BDF8] text-slate-950'
                                      : 'border-slate-300 bg-white text-slate-700 dark:border-[#24304A] dark:bg-[#131B2E] dark:text-slate-200'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleWhatIf(item.id)}
                          aria-pressed={isOn}
                          className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition active:scale-[0.99] ${
                            isOn
                              ? 'border-red-500 bg-red-500/15 text-red-700 dark:text-red-200'
                              : 'border-emerald-500/40 bg-emerald-500/5 text-slate-900 dark:text-white'
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="block text-[14px] font-bold leading-snug">
                              {isOn ? item.activeLabel : item.label}
                            </span>
                            <span className="block text-[11px] font-semibold opacity-75">
                              {isOn ? 'BROKEN — tap to restore healthy' : 'HEALTHY — tap to break it'}
                            </span>
                          </div>
                          {/* Tactile Switch Visual */}
                          <span
                            className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition ${
                              isOn ? 'justify-end bg-red-500' : 'justify-start bg-[#22C55E]'
                            }`}
                          >
                            <span className="h-5 w-5 rounded-full bg-white shadow" />
                          </span>
                        </button>
                      )}

                      {/* Consequence Card */}
                      <AnimatePresence>
                        {isOn && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="rounded-xl border border-red-500/50 bg-red-500/10 p-3 text-[13px] leading-snug text-red-950 dark:text-red-100">
                              <p className="flex items-center gap-1.5 font-extrabold text-red-600 dark:text-red-300">
                                <AlertTriangle className="h-4 w-4 shrink-0" />
                                What just broke?
                              </p>
                              <p className="mt-1">
                                {selectedOpt ? selectedOpt.summary : item.brokenSummary}
                              </p>
                              <p className="mt-2 border-t border-red-500/25 pt-2 font-semibold text-red-800 dark:text-red-200">
                                {selectedOpt ? selectedOpt.question : item.sebaQuestion}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* SECTION C: CHRONOLOGICAL BRIDGE FOOTER */}
            {station.bridgeToNext && (
              <button
                type="button"
                onClick={() => onNavigateStation(station.bridgeToNext!.targetStationId)}
                className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#38BDF8]/60 bg-gradient-to-r from-sky-500/20 to-emerald-500/15 p-4 text-left shadow-[0_0_20px_rgba(56,189,248,0.18)] transition active:scale-[0.98]"
              >
                <div className="min-w-0">
                  <span className="block text-[14px] font-extrabold text-slate-900 dark:text-white">
                    {station.bridgeToNext.label}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-slate-700 dark:text-slate-200">
                    {station.bridgeToNext.teaser}
                  </span>
                </div>
                <ArrowRight className="h-6 w-6 shrink-0 text-[#38BDF8]" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: DOODLE SHEET ==================== */}
      {activeTab === 'doodle' && (
        <div className="px-3 pb-10 pt-3">
          <div className="doodle-paper overflow-hidden rounded-2xl border-2 border-slate-300 shadow-lg">
            <div className="py-5 pl-12 pr-4">
              {/* Stamp & Title */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded border-2 border-red-400/70 bg-red-50 px-2 py-0.5 font-mono text-[11px] font-bold text-red-600">
                  <BookOpen className="h-3 w-3" />
                  {station.doodle.stamp}
                </span>
                <button
                  type="button"
                  onClick={() => setHideLabels((h) => !h)}
                  className="flex h-10 items-center gap-1.5 rounded-xl border-2 border-slate-800 bg-white px-3 text-[12px] font-extrabold text-slate-900 shadow-[2px_2px_0_#0f172a] active:translate-y-0.5"
                >
                  {hideLabels ? <Eye className="h-4 w-4 text-emerald-600" /> : <EyeOff className="h-4 w-4 text-red-500" />}
                  {hideLabels ? 'Show Labels' : 'Hide Labels'}
                </button>
              </div>

              <h2 className="mt-2 font-doodle text-[30px] font-bold leading-tight text-slate-900">
                {station.doodle.title}
              </h2>
              <p className="text-[13px] font-medium text-slate-600">{station.doodle.subtitle}</p>

              {/* Exam-Ready Labeled SVG Diagram */}
              <div className="mt-3 rounded-xl border-2 border-dashed border-slate-400 bg-white/90 p-2">
                <DoodleDiagram labId={station.labId} sex={sex} hideLabels={hideLabels} />
              </div>

              {/* Structured Comparison Table */}
              <div className="mt-4">
                <h3 className="font-doodle text-[22px] font-bold text-sky-900">
                  {station.doodle.table.title}
                </h3>
                <div className="mt-1.5 overflow-x-auto rounded-lg border border-slate-300 bg-white">
                  <table className="w-full text-left text-[12px]">
                    <thead className="bg-sky-100 text-slate-900">
                      <tr>
                        {station.doodle.table.headers.map((h) => (
                          <th key={h} className="border-b border-slate-300 px-2 py-1.5 font-extrabold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {station.doodle.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-slate-200 last:border-b-0">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-2 py-1.5 align-top text-slate-800">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {station.doodle.secondaryTable && (
                <div className="mt-4">
                  <h3 className="font-doodle text-[21px] font-bold text-emerald-900">
                    {station.doodle.secondaryTable.title}
                  </h3>
                  <div className="mt-1 overflow-x-auto rounded-lg border border-slate-300 bg-white">
                    <table className="w-full text-left text-[12px]">
                      <thead className="bg-emerald-100 text-slate-900">
                        <tr>
                          {station.doodle.secondaryTable.headers.map((h) => (
                            <th key={h} className="border-b border-slate-300 px-2 py-1.5 font-extrabold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {station.doodle.secondaryTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="border-b border-slate-200 last:border-b-0">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-2 py-1.5 align-top text-slate-800">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Prominent Red-Bordered SEBA Board Exam Trap Box */}
              <div className="mt-5 rounded-xl border-2 border-red-500 bg-red-50 p-3.5 shadow-[3px_3px_0_#ef4444]">
                <p className="flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-red-700">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  SEBA Board Exam Trap
                </p>
                <ul className="mt-1.5 space-y-1.5 text-[13px] font-semibold leading-snug text-red-900">
                  {station.doodle.examTraps.map((trap, i) => (
                    <li key={i}>• {trap}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: REVISION VAULT ==================== */}
      {activeTab === 'vault' && (
        <div className="space-y-5 px-3.5 pb-10 pt-3.5">
          {/* Sub-section 1: 1-Minute SEBA Board Bullets */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#24304A] dark:bg-[#131B2E]">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-extrabold text-slate-900 dark:text-white">
                1-Minute SEBA Board Bullets
              </h2>
              <span className="rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-600 dark:text-[#38BDF8]">
                2–3 Mark Keys
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-[14px] leading-snug text-slate-700 dark:text-slate-200">
              {station.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#38BDF8]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Sub-section 2: 3D Flip Flashcards (5 per station) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#24304A] dark:bg-[#131B2E]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[16px] font-extrabold text-slate-900 dark:text-white">
                3D Flip Flashcards
              </h2>
              <span className="font-mono text-[12px] font-bold text-slate-500 dark:text-slate-400">
                Card {cardIndex + 1} / {station.flashcards.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="flashcard-scene block w-full text-left"
              aria-label="Flip flashcard"
            >
              <div className={`flashcard-inner ${flipped ? 'is-flipped' : ''}`}>
                {/* Front */}
                <div className="flashcard-face rounded-2xl border-2 border-sky-500/40 bg-sky-50 p-4 dark:bg-[#0B0F19]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase text-sky-600 dark:text-[#38BDF8]">
                      SEBA Board Question
                    </span>
                    <span className="text-[11px] text-slate-500">Tap to flip</span>
                  </div>
                  <p className="my-3 text-[16px] font-bold leading-snug text-slate-900 dark:text-white">
                    {currentCard.question}
                  </p>
                  <span className="font-mono text-[11px] text-slate-500">{currentCard.pageRef}</span>
                </div>

                {/* Back */}
                <div className="flashcard-face flashcard-back rounded-2xl border-2 border-emerald-500/50 bg-emerald-50 p-4 dark:bg-[#0E241C]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                      Keyword Answer
                    </span>
                    <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                      {currentCard.pageRef}
                    </span>
                  </div>
                  <p className="my-2 text-[14px] font-medium leading-snug text-slate-900 dark:text-emerald-50">
                    {currentCard.answer}
                  </p>
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-300">
                    Tap to see question again
                  </span>
                </div>
              </div>
            </button>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onRecordFlashcard(currentCard.id, 'review');
                  setFlipped(false);
                  setCardIndex((i) => (i + 1) % station.flashcards.length);
                }}
                className="flex h-12 items-center justify-center rounded-xl border border-amber-500/50 bg-amber-500/15 text-[14px] font-bold text-amber-700 dark:text-amber-300"
              >
                Review Again
              </button>
              <button
                type="button"
                onClick={() => {
                  onRecordFlashcard(currentCard.id, 'mastered');
                  setFlipped(false);
                  setCardIndex((i) => (i + 1) % station.flashcards.length);
                }}
                className="flex h-12 items-center justify-center rounded-xl bg-[#22C55E] text-[14px] font-bold text-slate-950"
              >
                Mastered ✓
              </button>
            </div>
            <div className="mt-2.5 flex justify-center gap-1.5">
              {station.flashcards.map((c, idx) => {
                const status = progress.flashcardStatus[c.id];
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={`Jump to flashcard ${idx + 1}`}
                    onClick={() => {
                      setCardIndex(idx);
                      setFlipped(false);
                    }}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === cardIndex ? 'w-6' : 'w-2.5'
                    } ${
                      status === 'mastered'
                        ? 'bg-[#22C55E]'
                        : status === 'review'
                        ? 'bg-[#F59E0B]'
                        : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                  />
                );
              })}
            </div>
          </section>

          {/* Sub-section 3: Quick Board Self-Check (4 MCQs) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#24304A] dark:bg-[#131B2E]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[16px] font-extrabold text-slate-900 dark:text-white">
                Quick Board Self-Check
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  progress.mastered || (answeredCount === station.mcqs.length && currentScore >= 3)
                    ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-[#0B0F19] dark:text-slate-300'
                }`}
              >
                {progress.mastered ? `Best: ${progress.bestScore}/4 ★` : `Score: ${currentScore}/4`}
              </span>
            </div>

            <div className="space-y-4">
              {station.mcqs.map((q, qIdx) => {
                const picked = mcqAnswers[q.id];
                const isAnswered = picked !== undefined;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-[#24304A] dark:bg-[#0B0F19]"
                  >
                    <p className="text-[14px] font-bold text-slate-900 dark:text-white">
                      Q{qIdx + 1}. {q.question}
                    </p>
                    <div className="mt-2.5 space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const isPicked = picked === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        let cls =
                          'border-slate-300 bg-white text-slate-800 dark:border-[#24304A] dark:bg-[#131B2E] dark:text-slate-200';
                        if (isAnswered) {
                          if (isCorrect) {
                            cls =
                              'border-emerald-500 bg-emerald-500/20 text-emerald-900 dark:text-emerald-200';
                          } else if (isPicked && !isCorrect) {
                            cls =
                              'border-red-500 bg-red-500/20 text-red-900 dark:text-red-200';
                          }
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleAnswerMcq(q.id, optIdx)}
                            className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[14px] font-medium transition ${cls}`}
                          >
                            <span>{opt}</span>
                            {isAnswered && isCorrect && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22C55E]" />
                            )}
                            {isAnswered && isPicked && !isCorrect && (
                              <XCircle className="h-4 w-4 shrink-0 text-[#EF4444]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <p className="mt-2 text-[12px] leading-snug text-slate-600 dark:text-slate-300">
                        <strong className="text-sky-600 dark:text-[#38BDF8]">Why: </strong>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {answeredCount === station.mcqs.length && (
              <div
                className={`mt-4 flex items-center justify-between rounded-xl border p-3 ${
                  currentScore >= 3
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
                    : 'border-amber-500 bg-amber-500/15 text-amber-900 dark:text-amber-200'
                }`}
              >
                <div>
                  <p className="text-[14px] font-extrabold">
                    {currentScore >= 3
                      ? `Station Mastered! (${currentScore}/4)`
                      : `Good try! (${currentScore}/4) — Score 3/4 to Master`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMcqAnswers({})}
                  className="h-10 shrink-0 rounded-lg bg-slate-900 px-3 text-[12px] font-bold text-white dark:bg-white dark:text-slate-950"
                >
                  Retry
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Overlays */}
      <GlossaryPopover entry={glossaryEntry} onClose={() => setGlossaryEntry(null)} />
      <CoachMark open={showCoachMark} onDismiss={handleDismissCoach} />
    </div>
  );
}
