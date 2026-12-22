import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Layers, RotateCcw, Sparkles, ZoomIn } from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  BiologicalSex,
  DiagramMajorPart,
  DiagramZoomView,
  StationDiagramAtlas
} from '../types/biology';

export type DiagramRenderMode = '3d' | 'book';

interface DiagramExplorerProps {
  atlas: StationDiagramAtlas;
  sex: BiologicalSex;
  onSexChange: (sex: BiologicalSex) => void;
  parts: DiagramMajorPart[];
  activePartIndex: number;
  isZoomed: boolean;
  onSelectPart: (index: number) => void;
  onResetOverview: () => void;
  renderMode: DiagramRenderMode;
  onChangeRenderMode: (mode: DiagramRenderMode) => void;
}

export function DiagramExplorer({
  atlas,
  sex,
  onSexChange,
  parts,
  activePartIndex,
  isZoomed,
  onSelectPart,
  onResetOverview,
  renderMode,
  onChangeRenderMode
}: DiagramExplorerProps) {
  const activePart = parts[activePartIndex] ?? parts[0];
  const basePrimaryView: DiagramZoomView =
    sex === 'male' && atlas.malePrimaryView ? atlas.malePrimaryView : atlas.primaryView;

  const isCloseupSwap = Boolean(isZoomed && activePart?.swapToView);
  const currentView: DiagramZoomView =
    isCloseupSwap && activePart?.swapToView ? activePart.swapToView : basePrimaryView;

  const [imgError, setImgError] = useState(false);
  const imgSrc = renderMode === 'book' ? currentView.srcBook : currentView.src3d;
  const sourceCredit =
    renderMode === 'book' ? currentView.sourceCreditBook : currentView.sourceCredit3d;

  useEffect(() => {
    setImgError(false);
  }, [imgSrc]);

  // Show pins on primary 3D view (or NCERT SexDet where book image IS the exact gridded primary view)
  const showPins =
    !isCloseupSwap && (renderMode === '3d' || Boolean(currentView.pinOnBook));

  // Smooth 2D zoom transform math (locked strictly inside image-sized wrapper so pins never drift!)
  const shouldZoom = isZoomed && !isCloseupSwap && activePart && activePart.scale > 1.01;
  const zx = shouldZoom ? activePart.zoomX : 50;
  const zy = shouldZoom ? activePart.zoomY : 50;
  const scale = shouldZoom ? activePart.scale : 1;

  // Slightly clamp translation so large zooms keep plenty of anatomy visible
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const tx = shouldZoom ? clamp(50 - zx, -34, 34) : 0;
  const ty = shouldZoom ? clamp(50 - zy, -34, 34) : 0;
  const hasSexToggle = Boolean(atlas.malePrimaryView);

  return (
    <div className="space-y-2.5">
      {/* Compact Top Canvas Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* 3D-Feel / Book Diagram Toggle */}
        <div
          className="inline-flex h-9 rounded-xl border border-slate-300 bg-slate-200/80 p-0.5 dark:border-[#24304A] dark:bg-[#131B2E]"
          role="group"
          aria-label="Diagram view style"
        >
          <button
            type="button"
            onClick={() => onChangeRenderMode('3d')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold transition ${
              renderMode === '3d'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-[#38BDF8] dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            3D-Feel
          </button>
          <button
            type="button"
            onClick={() => onChangeRenderMode('book')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold transition ${
              renderMode === 'book'
                ? 'bg-white text-slate-950 shadow-sm dark:bg-[#F59E0B] dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Book
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Global Male / Female Toggle (Stations 02 & 07) */}
          {hasSexToggle && (
            <div
              className="inline-flex h-9 rounded-xl border border-slate-300 bg-slate-200/80 p-0.5 dark:border-[#24304A] dark:bg-[#131B2E]"
              role="group"
              aria-label="Biological sex diagram"
            >
              {(['female', 'male'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => onSexChange(option)}
                  aria-pressed={sex === option}
                  className={`rounded-lg px-2 text-[11px] font-bold transition ${
                    sex === option
                      ? option === 'female'
                        ? 'bg-pink-500 text-white shadow-sm'
                        : 'bg-[#38BDF8] text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {option === 'female' ? 'Female' : 'Male'}
                </button>
              ))}
            </div>
          )}

          {/* Reset Zoom / Back to Full View */}
          {isZoomed && (
            <button
              type="button"
              onClick={onResetOverview}
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-sky-500/50 bg-sky-500/15 px-2.5 text-[11px] font-extrabold text-sky-700 active:scale-95 dark:text-[#38BDF8]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isCloseupSwap ? 'Full View' : 'Reset'}
            </button>
          )}
        </div>
      </div>

      {/* Main Real Diagram Viewport (~50vh on mobile, crisp white medical backdrop) */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm dark:border-[#24304A]">
        {/* Viewport Status Pill */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px]">
          <span className="flex min-w-0 items-center gap-1.5 truncate font-bold text-slate-800">
            {isCloseupSwap ? (
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500" />
            ) : (
              <ZoomIn className="h-3.5 w-3.5 shrink-0 text-sky-600" />
            )}
            <span className="truncate">
              {isCloseupSwap
                ? `Close-Up: ${currentView.label}`
                : isZoomed
                ? `Zoomed: ${activePart.shortLabel} (${scale.toFixed(1)}×)`
                : `${currentView.label} — Tap a numbered pin`}
            </span>
          </span>
          <span className="shrink-0 rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
            {renderMode === 'book' ? 'NCERT/SEBA' : '3D Atlas'}
          </span>
        </div>

        {/* Zoomable Stage */}
        <div className="relative flex h-[45vh] min-h-[300px] max-h-[395px] w-full items-center justify-center overflow-hidden bg-white p-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentView.id}-${renderMode}`}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.2 }}
              className="flex h-full w-full items-center justify-center"
            >
              <div
                className="relative inline-block max-h-full max-w-full leading-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  transformOrigin: `${zx}% ${zy}%`,
                  transform: `translate(${tx}%, ${ty}%) scale(${scale})`
                }}
              >
                {imgError ? (
                  <div className="flex h-[240px] w-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-red-300 bg-red-50 p-4 text-center text-[13px] font-semibold text-red-700">
                    Diagram failed to load ({imgSrc}). Check connection or refresh.
                  </div>
                ) : (
                  <img
                    src={imgSrc}
                    alt={`${currentView.label} (${renderMode === 'book' ? 'SEBA Book Diagram' : '3D-Feel Medical Illustration'})`}
                    width={currentView.width}
                    height={currentView.height}
                    draggable={false}
                    onError={() => setImgError(true)}
                    className="block max-h-[calc(45vh-16px)] max-w-full select-none object-contain"
                    style={{ maxHeight: 'min(379px, calc(45vh - 16px))', width: 'auto', height: 'auto' }}
                  />
                )}

                {/* Pulsing Non-Overlapping Hotspot Pins (Locked 1:1 inside image wrapper!) */}
                {showPins &&
                  !imgError &&
                  parts.map((part, idx) => {
                    const selected = idx === activePartIndex;
                    const invScale = 1 / Math.sqrt(scale);
                    return (
                      <button
                        key={part.id}
                        type="button"
                        onClick={() => onSelectPart(idx)}
                        aria-label={`Inspect ${part.label}`}
                        aria-pressed={selected}
                        style={{
                          left: `${part.pinX}%`,
                          top: `${part.pinY}%`,
                          transform: `translate(-50%, -50%) scale(${invScale})`,
                          backgroundColor: selected ? part.accentColor : '#0F172A',
                          borderColor: '#FFFFFF'
                        }}
                        className={`hotspot-pin absolute z-10 flex h-7 w-7 items-center justify-center rounded-full border-2 font-mono text-[11px] font-extrabold text-white shadow-[0_2px_8px_rgba(15,23,42,0.45)] transition-colors focus-visible:ring-2 focus-visible:ring-sky-400 ${
                          selected ? 'ring-2 ring-slate-950/30' : 'opacity-90 hover:opacity-100'
                        }`}
                      >
                        {/* Subtle pulse ring around active pin */}
                        {selected && (
                          <span
                            className="pointer-events-none absolute -inset-1.5 rounded-full border-2 opacity-75 animate-ping"
                            style={{ borderColor: part.accentColor }}
                          />
                        )}
                        <span className="relative z-10">{part.badgeNum}</span>
                      </button>
                    );
                  })}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Gentle hint badge when viewing Book Diagram without overlay pins */}
          {!showPins && !isCloseupSwap && (
            <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-900/85 px-3 py-1 text-[10px] font-semibold text-white shadow backdrop-blur">
              Official NCERT/SEBA Sketch • Tap chips below
            </div>
          )}
        </div>

        {/* Crisp Medical Source Attribution Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-3 py-1 text-[10px] text-slate-500">
          <span className="truncate">Source: {sourceCredit}</span>
          <span className="shrink-0 font-mono text-slate-400">
            {isCloseupSwap ? 'Close-up' : `${activePartIndex + 1}/${parts.length}`}
          </span>
        </div>
      </div>

      {/* Quick-Select Horizontal Organ Chips */}
      <div
        className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Major organs and regions"
      >
        {parts.map((part, idx) => {
          const active = idx === activePartIndex && isZoomed;
          const highlighted = idx === activePartIndex;
          return (
            <button
              key={part.id}
              type="button"
              role="tab"
              aria-selected={highlighted}
              onClick={() => onSelectPart(idx)}
              className={`flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[12px] font-bold transition active:scale-95 ${
                highlighted
                  ? 'border-transparent text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-sky-400 dark:border-[#24304A] dark:bg-[#131B2E] dark:text-slate-200'
              }`}
              style={
                highlighted
                  ? { backgroundColor: part.accentColor, boxShadow: active ? `0 0 0 2px ${part.accentColor}44` : undefined }
                  : undefined
              }
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-extrabold ${
                  highlighted ? 'bg-black/25 text-white' : 'bg-slate-100 text-slate-600 dark:bg-[#0B0F19] dark:text-slate-300'
                }`}
              >
                {part.badgeNum}
              </span>
              <span className="whitespace-nowrap">{part.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
