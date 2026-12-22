import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronRight,
  FlaskConical,
  HelpCircle,
  ListOrdered,
  Sparkles,
  Table2,
  Wrench
} from 'lucide-react';
import type { DiagramMajorPart, GlossaryEntry } from '../types/biology';
import { GlossaryPopover, GlossaryText } from './GlossaryPopover';

interface MindMapTreeProps {
  part: DiagramMajorPart;
  activeSubIndex: number;
  onSelectSub: (idx: number) => void;
  hasNextSub: boolean;
  hasNextPart: boolean;
  onNextComponent: () => void;
  onNextPart: () => void;
  bridgeLabel?: string;
  bridgeTeaser?: string;
  onContinueDownBody?: () => void;
}

interface ArrowGeom {
  id: string;
  d: string;
  endX: number;
  endY: number;
  active: boolean;
}

export function MindMapTree({
  part,
  activeSubIndex,
  onSelectSub,
  hasNextSub,
  hasNextPart,
  onNextComponent,
  onNextPart,
  bridgeLabel,
  bridgeTeaser,
  onContinueDownBody
}: MindMapTreeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const childRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [arrows, setArrows] = useState<ArrowGeom[]>([]);
  const [boxSize, setBoxSize] = useState({ w: 340, h: 120 });
  const [glossaryEntry, setGlossaryEntry] = useState<GlossaryEntry | null>(null);

  const activeSub = part.subComponents[activeSubIndex] ?? part.subComponents[0];

  const computeArrows = useCallback(() => {
    const container = containerRef.current;
    const root = rootRef.current;
    if (!container || !root) return;

    // Trim stale refs before computing curved SVG arrows
    childRefs.current.length = part.subComponents.length;

    const cRect = container.getBoundingClientRect();
    const rRect = root.getBoundingClientRect();
    const sx = rRect.right - cRect.left;
    const sy = rRect.top + rRect.height / 2 - cRect.top;

    const nextArrows: ArrowGeom[] = [];
    part.subComponents.forEach((sub, idx) => {
      const btn = childRefs.current[idx];
      if (!btn) return;
      const bRect = btn.getBoundingClientRect();
      const ex = bRect.left - cRect.left - 2;
      const ey = bRect.top + bRect.height / 2 - cRect.top;
      const midX = sx + (ex - sx) * 0.52;
      const d = `M ${sx} ${sy} C ${midX} ${sy}, ${midX} ${ey}, ${ex} ${ey}`;
      nextArrows.push({
        id: sub.id,
        d,
        endX: ex,
        endY: ey,
        active: idx === activeSubIndex
      });
    });

    setBoxSize({ w: Math.max(1, cRect.width), h: Math.max(1, cRect.height) });
    setArrows(nextArrows);
  }, [part.subComponents, activeSubIndex]);

  useLayoutEffect(() => {
    computeArrows();
    const ro = new ResizeObserver(() => computeArrows());
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [computeArrows, part.id]);

  return (
    <div className="space-y-3">
      {/* Animated Mind-Map Callout Tree with Curved SVG Arrows */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-[#24304A] dark:bg-[#131B2E]">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-sky-600 dark:text-[#38BDF8]">
            Mind-Map Callouts • {part.subComponents.length} Sub-Part{part.subComponents.length > 1 ? 's' : ''}
          </span>
          <span className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
            Tap any branch
          </span>
        </div>

        <p className="mb-3 text-[13px] leading-snug text-slate-600 dark:text-slate-300">
          {part.summary}
        </p>

        {/* Mobile-Spacious Flex Tree Layout: w-[88px] Left Root + gap-5 + Right Branch Pills */}
        <div ref={containerRef} className="relative flex items-center gap-5 py-1">
          <svg
            width={boxSize.w}
            height={boxSize.h}
            viewBox={`0 0 ${boxSize.w} ${boxSize.h}`}
            className="pointer-events-none absolute inset-0 overflow-visible"
            aria-hidden="true"
          >
            {arrows.map((arrow) => (
              <g key={arrow.id}>
                <motion.path
                  d={arrow.d}
                  fill="none"
                  pathLength={1}
                  stroke={arrow.active ? part.accentColor : 'rgba(148,163,184,0.45)'}
                  strokeWidth={arrow.active ? 2.8 : 1.7}
                  strokeLinecap="round"
                  strokeDasharray="1"
                  initial={{ strokeDashoffset: 1, opacity: 0.4 }}
                  animate={{ strokeDashoffset: 0, opacity: arrow.active ? 1 : 0.7 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                />
                <circle
                  cx={arrow.endX}
                  cy={arrow.endY}
                  r={arrow.active ? 3.5 : 2.3}
                  fill={arrow.active ? part.accentColor : '#94A3B8'}
                />
              </g>
            ))}
          </svg>

          {/* Compact Left Root Node (88px for spacious mobile wrapping) */}
          <div
            ref={rootRef}
            className="relative z-10 flex w-[88px] shrink-0 flex-col items-center justify-center rounded-xl border-2 px-1.5 py-2.5 text-center shadow-sm"
            style={{
              borderColor: part.accentColor,
              backgroundColor: `${part.accentColor}1A`
            }}
          >
            <span
              className="mb-1 flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-extrabold text-white"
              style={{ backgroundColor: part.accentColor }}
            >
              {part.badgeNum}
            </span>
            <span className="text-[11px] font-extrabold leading-tight text-slate-900 dark:text-white">
              {part.shortLabel}
            </span>
          </div>

          {/* Right Stacked Sub-Component Pills */}
          <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-2">
            {part.subComponents.map((sub, idx) => {
              const selected = idx === activeSubIndex;
              return (
                <button
                  key={sub.id}
                  ref={(el) => {
                    childRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => onSelectSub(idx)}
                  aria-pressed={selected}
                  className={`flex min-h-[42px] w-full items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2 text-left text-[12px] font-bold leading-snug transition active:scale-[0.98] ${
                    selected
                      ? 'text-slate-950 shadow-sm dark:text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 dark:border-[#24304A] dark:bg-[#0B0F19] dark:text-slate-200'
                  }`}
                  style={
                    selected
                      ? {
                          borderColor: part.accentColor,
                          backgroundColor: `${part.accentColor}22`
                        }
                      : undefined
                  }
                >
                  <span className="min-w-0 break-words">{sub.label}</span>
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: selected ? part.accentColor : '#94A3B8' }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Rich Textbook-Replacing Detail Card */}
      <AnimatePresence mode="wait">
        {activeSub && (
          <motion.section
            key={activeSub.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-[#24304A] dark:bg-[#131B2E]"
          >
            {/* Card Header + SEBA Page Badge */}
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p
                  className="font-mono text-[10px] font-extrabold uppercase tracking-wider"
                  style={{ color: part.accentColor }}
                >
                  {part.label}
                </p>
                <h3 className="mt-0.5 text-[17px] font-extrabold leading-snug text-slate-900 dark:text-white">
                  {activeSub.label}
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-500/35 bg-sky-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-sky-700 dark:text-[#38BDF8]">
                <BookOpen className="h-3 w-3" />
                {activeSub.pageRef}
              </span>
            </div>

            {/* Tap-to-translate glossary cue */}
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Tip: Tap any <span className="border-b-2 border-dotted border-amber-500 font-semibold text-amber-700 dark:text-amber-300">amber dotted term</span> for a quick textbook meaning.
            </p>

            {/* 1. Simple Definition */}
            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 dark:border-[#24304A] dark:bg-[#0B0F19]">
              <span className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Simple Definition
              </span>
              <p className="mt-1 text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
                <GlossaryText text={activeSub.definition} onSelectTerm={setGlossaryEntry} />
              </p>
            </div>

            {/* 2. How It Works */}
            <div className="rounded-xl border border-sky-500/25 bg-sky-500/5 p-3">
              <span className="flex items-center gap-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-[#38BDF8]">
                <Wrench className="h-3 w-3" />
                How It Works
              </span>
              <p className="mt-1 text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
                <GlossaryText text={activeSub.howItWorks} onSelectTerm={setGlossaryEntry} />
              </p>
            </div>

            {/* Optional: Key Chronological Steps */}
            {activeSub.keySteps && activeSub.keySteps.length > 0 && (
              <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/5 p-3">
                <span className="flex items-center gap-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  <ListOrdered className="h-3.5 w-3.5" />
                  Key Steps (Board Order)
                </span>
                <ul className="mt-2 space-y-1.5 text-[15px] leading-snug text-slate-800 dark:text-slate-100">
                  {activeSub.keySteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 font-mono text-[10px] font-extrabold text-indigo-700 dark:text-indigo-300">
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <GlossaryText text={step.replace(/^\d+\.\s*/, '')} onSelectTerm={setGlossaryEntry} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Optional: Comparison Table */}
            {activeSub.comparisonTable && (
              <div className="space-y-1.5">
                <span className="flex items-center gap-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <Table2 className="h-3.5 w-3.5 text-sky-500" />
                  {activeSub.comparisonTable.title}
                </span>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#24304A]">
                  <table className="w-full text-left text-[13px]">
                    <thead className="bg-slate-100 text-slate-900 dark:bg-[#0B0F19] dark:text-sky-300">
                      <tr>
                        {activeSub.comparisonTable.headers.map((h) => (
                          <th
                            key={h}
                            className="border-b border-slate-200 px-2.5 py-2 font-extrabold dark:border-[#24304A]"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-[#131B2E]">
                      {activeSub.comparisonTable.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="border-b border-slate-100 last:border-b-0 dark:border-[#24304A]"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-2.5 py-2 align-top text-slate-700 dark:text-slate-200 ${
                                cIdx === 0 ? 'font-bold text-slate-900 dark:text-white' : ''
                              }`}
                            >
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

            {/* Optional: SEBA Activity Box */}
            {activeSub.activityBox && (
              <div className="space-y-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  <FlaskConical className="h-3.5 w-3.5" />
                  {activeSub.activityBox.title}
                </span>
                <div className="space-y-1.5 text-[14px] leading-snug text-emerald-950 dark:text-emerald-100">
                  <p>
                    <strong className="font-extrabold">Setup: </strong>
                    {activeSub.activityBox.setup}
                  </p>
                  <p>
                    <strong className="font-extrabold">Observation: </strong>
                    {activeSub.activityBox.observation}
                  </p>
                  <p>
                    <strong className="font-extrabold">Conclusion: </strong>
                    {activeSub.activityBox.conclusion}
                  </p>
                </div>
              </div>
            )}

            {/* 3. Real-Life Example */}
            <div className="flex items-start gap-2 rounded-xl border border-amber-400/40 bg-amber-500/10 p-3">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <div className="min-w-0 text-[15px] leading-snug text-amber-950 dark:text-amber-100">
                <strong className="font-extrabold">Real-Life Example: </strong>
                <GlossaryText text={activeSub.realLifeExample} onSelectTerm={setGlossaryEntry} />
              </div>
            </div>

            {/* 4. What If It Fails / SEBA Angle */}
            <div className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-3">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
              <div className="min-w-0 text-[15px] leading-snug text-red-950 dark:text-red-100">
                <strong className="font-extrabold">What If It Fails? </strong>
                <GlossaryText text={activeSub.whatIfFails} onSelectTerm={setGlossaryEntry} />
              </div>
            </div>

            {/* Optional: SEBA Intext & Exercise Q&A */}
            {activeSub.boardQA && activeSub.boardQA.length > 0 && (
              <div className="space-y-2 rounded-xl border border-purple-500/35 bg-purple-500/5 p-3">
                <span className="flex items-center gap-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                  <HelpCircle className="h-3.5 w-3.5" />
                  SEBA Intext &amp; Exercise Q&amp;A
                </span>
                <div className="space-y-2.5">
                  {activeSub.boardQA.map((qa, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-purple-500/20 bg-white/80 p-2.5 dark:bg-[#0B0F19]"
                    >
                      <p className="text-[14px] font-extrabold leading-snug text-slate-900 dark:text-white">
                        Q: {qa.question}
                      </p>
                      <p className="mt-1 text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
                        <strong className="text-purple-700 dark:text-purple-300">Ans: </strong>
                        {qa.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex flex-col gap-2 pt-1">
              <div className={`grid gap-2 ${hasNextSub && hasNextPart ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {hasNextSub && (
                  <button
                    type="button"
                    onClick={onNextComponent}
                    className="flex h-12 items-center justify-center gap-1 rounded-xl border border-sky-500/40 bg-sky-500/10 px-3 text-[13px] font-extrabold text-sky-700 active:scale-[0.98] dark:text-[#38BDF8]"
                  >
                    Next Component →
                  </button>
                )}
                {hasNextPart && (
                  <button
                    type="button"
                    onClick={onNextPart}
                    className="flex h-12 items-center justify-center gap-1 rounded-xl bg-[#38BDF8] px-3 text-[13px] font-extrabold text-slate-950 active:scale-[0.98]"
                  >
                    Next Major Part →
                  </button>
                )}
              </div>

              {onContinueDownBody && (
                <button
                  type="button"
                  onClick={onContinueDownBody}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-emerald-500/45 bg-gradient-to-r from-sky-500/15 to-emerald-500/15 p-3.5 text-left transition active:scale-[0.98]"
                >
                  <div className="min-w-0">
                    <span className="block text-[13px] font-extrabold text-slate-900 dark:text-white">
                      {bridgeLabel ?? 'Continue Down Body →'}
                    </span>
                    {bridgeTeaser && (
                      <span className="mt-0.5 block text-[12px] leading-snug text-slate-600 dark:text-slate-300">
                        {bridgeTeaser}
                      </span>
                    )}
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-emerald-500" />
                </button>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Inline Glossary Popover */}
      <GlossaryPopover entry={glossaryEntry} onClose={() => setGlossaryEntry(null)} />
    </div>
  );
}
