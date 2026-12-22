import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  XCircle
} from 'lucide-react';
import { CoachMark } from '../components/CoachMark';
import { DiagramExplorer, type DiagramRenderMode } from '../components/DiagramExplorer';
import { MindMapTree } from '../components/MindMapTree';
import { DIAGRAM_ATLAS } from '../data/diagramAtlas';
import type { BiologicalSex, StationData, StationProgress } from '../types/biology';

type StudioTab = 'explore' | 'revision';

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
  const atlas = DIAGRAM_ATLAS[station.labId];
  const parts = sex === 'male' && atlas.maleParts ? atlas.maleParts : atlas.parts;
  const bookView =
    sex === 'male' && atlas.malePrimaryView ? atlas.malePrimaryView : atlas.primaryView;

  const [activeTab, setActiveTab] = useState<StudioTab>(examNightMode ? 'revision' : 'explore');
  const [renderMode, setRenderMode] = useState<DiagramRenderMode>('3d');
  const [activePartIndex, setActivePartIndex] = useState(0);
  const [activeSubIndex, setActiveSubIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showCoachMark, setShowCoachMark] = useState(false);

  // Tab 2: Exam Revision state
  const [hideLabels, setHideLabels] = useState(false);
  const [revealedLabels, setRevealedLabels] = useState<Record<number, boolean>>({});
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  // Reset per-station state whenever station changes
  useEffect(() => {
    setActiveTab(examNightMode ? 'revision' : 'explore');
    setRenderMode('3d');
    setActivePartIndex(0);
    setActiveSubIndex(0);
    setIsZoomed(false);
    setHideLabels(false);
    setRevealedLabels({});
    setCardIndex(0);
    setFlipped(false);
    setMcqAnswers({});
  }, [station.id, examNightMode]);

  // Clamp part index when global Male/Female toggle switches
  useEffect(() => {
    setActivePartIndex(0);
    setActiveSubIndex(0);
    setIsZoomed(false);
    setRevealedLabels({});
  }, [sex]);

  // First-time coach mark
  useEffect(() => {
    if (!coachMarkSeen && activeTab === 'explore') {
      const timer = window.setTimeout(() => setShowCoachMark(true), 250);
      return () => window.clearTimeout(timer);
    }
  }, [coachMarkSeen, activeTab]);

  const handleDismissCoach = () => {
    setShowCoachMark(false);
    onMarkCoachMarkSeen();
  };

  const activePart = parts[activePartIndex] ?? parts[0];
  const currentCard = station.flashcards[cardIndex] ?? station.flashcards[0];

  const handleSelectPart = (idx: number) => {
    setActivePartIndex(idx);
    setActiveSubIndex(0);
    setIsZoomed(true);
  };

  const handleNextComponent = () => {
    if (activeSubIndex + 1 < activePart.subComponents.length) {
      setActiveSubIndex(activeSubIndex + 1);
    }
  };

  const handleNextPart = () => {
    if (activePartIndex + 1 < parts.length) {
      setActivePartIndex(activePartIndex + 1);
      setActiveSubIndex(0);
      setIsZoomed(true);
    }
  };

  const answeredCount = Object.keys(mcqAnswers).length;
  const currentScore = station.mcqs.reduce(
    (sum, q) => sum + (mcqAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleAnswerMcq = (questionId: string, optionIdx: number) => {
    if (mcqAnswers[questionId] !== undefined) return;
    const next = { ...mcqAnswers, [questionId]: optionIdx };
    setMcqAnswers(next);
    if (Object.keys(next).length === station.mcqs.length) {
      const score = station.mcqs.reduce(
        (sum, q) => sum + (next[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      onRecordMcqScore(score, station.mcqs.length);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-56px)] flex-col">
      {/* Compact Station Header Bar */}
      <div className="flex h-12 items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 dark:border-[#24304A] dark:bg-[#0B0F19]">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-sky-600 dark:text-[#38BDF8]">
              {station.number}
            </span>
            <h1 className="truncate text-[14px] font-extrabold text-slate-900 dark:text-white">
              {station.shortTitle}
            </h1>
          </div>
          <p className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
            {station.chapter} • {station.pages}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveTab('explore');
            setShowCoachMark(true);
          }}
          aria-label="Replay visual tutorial guide"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#38BDF8] hover:bg-sky-500/10"
        >
          <HelpCircle className="h-5 w-5" />
        </button>
      </div>

      {/* 2-Tab Segmented Control */}
      <div className="border-b border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-[#24304A] dark:bg-[#0B0F19]">
        <div className="grid h-11 grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-200/70 p-1 dark:border-[#24304A] dark:bg-[#131B2E]">
          {(
            [
              { id: 'explore', label: 'Explore Diagram' },
              { id: 'revision', label: 'Exam Revision' }
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg text-[13px] font-extrabold transition ${
                  active
                    ? tab.id === 'revision' && examNightMode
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

      {/* Search Match Banner */}
      {highlightQuery && (
        <div className="border-b border-amber-400/40 bg-amber-500/10 px-3 py-1.5 text-[12px] text-amber-800 dark:text-amber-200">
          Jumped from search match: <strong className="font-mono">{highlightQuery}</strong>
        </div>
      )}

      {/* ==================== TAB 1: EXPLORE DIAGRAM ==================== */}
      {activeTab === 'explore' && (
        <div className="space-y-3.5 px-3 pb-10 pt-3">
          <DiagramExplorer
            atlas={atlas}
            sex={sex}
            onSexChange={onSexChange}
            parts={parts}
            activePartIndex={activePartIndex}
            isZoomed={isZoomed}
            onSelectPart={handleSelectPart}
            onResetOverview={() => setIsZoomed(false)}
            renderMode={renderMode}
            onChangeRenderMode={setRenderMode}
          />

          <MindMapTree
            part={activePart}
            activeSubIndex={activeSubIndex}
            onSelectSub={setActiveSubIndex}
            hasNextSub={activeSubIndex + 1 < activePart.subComponents.length}
            hasNextPart={activePartIndex + 1 < parts.length}
            onNextComponent={handleNextComponent}
            onNextPart={handleNextPart}
            bridgeLabel={station.bridgeToNext?.label}
            bridgeTeaser={station.bridgeToNext?.teaser}
            onContinueDownBody={
              station.bridgeToNext
                ? () => onNavigateStation(station.bridgeToNext!.targetStationId)
                : undefined
            }
          />
        </div>
      )}

      {/* ==================== TAB 2: EXAM REVISION ==================== */}
      {activeTab === 'revision' && (
        <div className="space-y-4 px-3 pb-10 pt-3">
          {/* Exact SEBA Book Diagram with Hide Labels / Test Yourself */}
          <section className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-[#24304A] dark:bg-[#131B2E]">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-700 dark:text-[#38BDF8]">
                  <BookOpen className="h-3 w-3" />
                  {station.doodle.stamp}
                </span>
                <h2 className="mt-1 text-[16px] font-extrabold text-slate-900 dark:text-white">
                  {station.doodle.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = !hideLabels;
                  setHideLabels(next);
                  if (next) setRevealedLabels({});
                }}
                className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 px-3 text-[12px] font-extrabold text-slate-900 active:scale-95 dark:border-[#24304A] dark:bg-[#0B0F19] dark:text-white"
              >
                {hideLabels ? (
                  <Eye className="h-4 w-4 text-emerald-500" />
                ) : (
                  <EyeOff className="h-4 w-4 text-red-500" />
                )}
                {hideLabels ? 'Show Labels' : 'Hide Labels'}
              </button>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
              <img
                src={bookView.srcBook}
                alt={`SEBA Book Diagram — ${station.title}`}
                width={bookView.width}
                height={bookView.height}
                className={`mx-auto block max-h-[320px] w-auto max-w-full object-contain transition duration-300 ${
                  hideLabels ? 'blur-[6px] opacity-65 select-none' : ''
                }`}
              />
              {hideLabels && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
                  <div className="rounded-xl border-2 border-slate-900 bg-white/95 px-3.5 py-2 text-center shadow-lg">
                    <p className="text-[12px] font-extrabold text-slate-900">
                      Test Yourself Mode ON
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Recall each textbook label below, then tap to reveal!
                    </p>
                  </div>
                </div>
              )}
              <p className="mt-1.5 border-t border-slate-100 pt-1 text-center text-[10px] text-slate-500">
                Source: {bookView.sourceCreditBook}
              </p>
            </div>

            {/* Active Recall Checklist Chips */}
            <div className="mt-3">
              <p className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key SEBA Diagram Labels {hideLabels ? '(Tap to reveal)' : ''}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {atlas.bookRecallLabels.map((lbl, idx) => {
                  const hidden = hideLabels && !revealedLabels[idx];
                  return (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() =>
                        hideLabels &&
                        setRevealedLabels((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className={`flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2 py-1 text-left text-[11px] font-bold transition ${
                        hidden
                          ? 'border-dashed border-amber-500/60 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                          : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-[#24304A] dark:bg-[#0B0F19] dark:text-slate-200'
                      }`}
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-500/20 font-mono text-[9px] font-extrabold text-sky-700 dark:text-[#38BDF8]">
                        {idx + 1}
                      </span>
                      <span className="min-w-0 break-words">
                        {hidden ? 'Tap to reveal' : lbl}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Compact Comparison Table */}
            <div className="mt-4">
              <h3 className="text-[13px] font-extrabold text-slate-900 dark:text-white">
                {station.doodle.table.title}
              </h3>
              <div className="mt-1.5 overflow-x-auto rounded-xl border border-slate-200 dark:border-[#24304A]">
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-slate-100 text-slate-900 dark:bg-[#0B0F19] dark:text-sky-300">
                    <tr>
                      {station.doodle.table.headers.map((h) => (
                        <th key={h} className="border-b border-slate-200 px-2.5 py-2 font-extrabold dark:border-[#24304A]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-[#131B2E]">
                    {station.doodle.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="border-b border-slate-100 last:border-b-0 dark:border-[#24304A]">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-2.5 py-2 align-top text-slate-700 dark:text-slate-200">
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
              <div className="mt-3">
                <h3 className="text-[13px] font-extrabold text-slate-900 dark:text-white">
                  {station.doodle.secondaryTable.title}
                </h3>
                <div className="mt-1.5 overflow-x-auto rounded-xl border border-slate-200 dark:border-[#24304A]">
                  <table className="w-full text-left text-[12px]">
                    <thead className="bg-emerald-50 text-emerald-950 dark:bg-[#0E241C] dark:text-emerald-300">
                      <tr>
                        {station.doodle.secondaryTable.headers.map((h) => (
                          <th key={h} className="border-b border-slate-200 px-2.5 py-2 font-extrabold dark:border-[#24304A]">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-[#131B2E]">
                      {station.doodle.secondaryTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="border-b border-slate-100 last:border-b-0 dark:border-[#24304A]">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-2.5 py-2 align-top text-slate-700 dark:text-slate-200">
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
          </section>

          {/* Red SEBA Exam Trap Box */}
          <section className="rounded-2xl border-2 border-red-500 bg-red-50 p-4 dark:bg-red-950/35">
            <p className="flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-red-700 dark:text-red-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Red SEBA Exam Trap Box
            </p>
            <ul className="mt-2 space-y-1.5 text-[13px] font-semibold leading-snug text-red-950 dark:text-red-100">
              {station.doodle.examTraps.map((trap, i) => (
                <li key={i}>• {trap}</li>
              ))}
            </ul>
          </section>

          {/* 1-Minute Board Keywords */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#24304A] dark:bg-[#131B2E]">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-extrabold text-slate-900 dark:text-white">
                1-Minute Board Keywords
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

          {/* 5 Flip Flashcards */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#24304A] dark:bg-[#131B2E]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[16px] font-extrabold text-slate-900 dark:text-white">
                Flip Flashcards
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

          {/* 4 SEBA MCQs (>= 3/4 marks station Mastered) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#24304A] dark:bg-[#131B2E]">
            <div className="mb-3 flex items-center justify-between gap-2">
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
                {progress.mastered ? 'Mastered ✓' : `${currentScore}/${station.mcqs.length}`}
              </span>
            </div>

            <div className="space-y-4">
              {station.mcqs.map((q, qIdx) => {
                const chosen = mcqAnswers[q.id];
                const answered = chosen !== undefined;
                return (
                  <div key={q.id} className="space-y-2 border-t border-slate-100 pt-3 first:border-t-0 first:pt-0 dark:border-[#24304A]">
                    <p className="text-[14px] font-bold leading-snug text-slate-900 dark:text-white">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-1.5">
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = optIdx === q.correctIndex;
                        const isChosen = chosen === optIdx;
                        let cls =
                          'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-400 dark:border-[#24304A] dark:bg-[#0B0F19] dark:text-slate-200';
                        if (answered) {
                          if (isCorrect) {
                            cls =
                              'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
                          } else if (isChosen) {
                            cls = 'border-red-500 bg-red-500/15 text-red-900 dark:text-red-200';
                          } else {
                            cls =
                              'border-slate-200/60 bg-slate-50/50 text-slate-400 dark:border-[#24304A]/60 dark:bg-[#0B0F19]/60 dark:text-slate-500';
                          }
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={answered}
                            onClick={() => handleAnswerMcq(q.id, optIdx)}
                            className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[13px] font-semibold transition ${cls}`}
                          >
                            <span>{opt}</span>
                            {answered && isCorrect && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                            )}
                            {answered && isChosen && !isCorrect && (
                              <XCircle className="h-4 w-4 shrink-0 text-red-500" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="rounded-lg bg-sky-500/10 px-3 py-2 text-[12px] leading-snug text-sky-900 dark:text-sky-200">
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {answeredCount === station.mcqs.length && (
              <div
                className={`mt-4 rounded-xl border p-3 text-center text-[13px] font-extrabold ${
                  currentScore >= 3
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                    : 'border-amber-500/50 bg-amber-500/15 text-amber-800 dark:text-amber-200'
                }`}
              >
                {currentScore >= 3
                  ? `Score ${currentScore}/4 — Station Mastered! Green ring unlocked.`
                  : `Score ${currentScore}/4 — Review flashcards and retry for ≥3/4!`}
              </div>
            )}

            {station.bridgeToNext && (
              <button
                type="button"
                onClick={() => onNavigateStation(station.bridgeToNext!.targetStationId)}
                className="mt-4 flex w-full items-center justify-between gap-3 rounded-xl bg-[#38BDF8] p-3.5 text-left font-bold text-slate-950 active:scale-[0.98]"
              >
                <div className="min-w-0">
                  <span className="block text-[13px] font-extrabold">
                    {station.bridgeToNext.label}
                  </span>
                  <span className="block truncate text-[12px] opacity-80">
                    {station.bridgeToNext.teaser}
                  </span>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0" />
              </button>
            )}
          </section>
        </div>
      )}

      {/* Visual Guide Coach-Mark Modal */}
      <CoachMark open={showCoachMark} onDismiss={handleDismissCoach} />
    </div>
  );
}
