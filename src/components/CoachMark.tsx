import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Check, GitBranch, Layers, ZoomIn } from 'lucide-react';

interface CoachMarkProps {
  open: boolean;
  onDismiss: () => void;
}

const CUES = [
  {
    id: 0,
    icon: ZoomIn,
    accent: '#38BDF8',
    title: 'Tap Numbered Pins to Zoom',
    text: 'Tap any numbered pin or organ chip to zoom in — or open crisp close-ups like Neuron, Reflex Arc, Alveoli, Glucose Pathways, Nephron & Dialysis!',
    preview: (
      <div className="flex items-center justify-center gap-3 rounded-xl border border-sky-500/30 bg-slate-900/70 p-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-sky-500 font-mono text-[12px] font-extrabold text-white shadow">
          1
        </span>
        <span className="rounded-md bg-slate-800 px-2 py-1 text-[11px] font-bold text-sky-300">
          1 · Fore-brain
        </span>
        <span className="text-[11px] text-slate-400">→ Zoom</span>
      </div>
    )
  },
  {
    id: 1,
    icon: Layers,
    accent: '#F59E0B',
    title: 'Switch 3D-Feel / SEBA Book View',
    text: 'Flip cleanly between shaded 3D-feel medical illustrations and the exact full SEBA Class 10 textbook figure anytime — zero clipping!',
    preview: (
      <div className="flex items-center justify-center rounded-xl border border-amber-500/30 bg-slate-900/70 p-3">
        <div className="inline-flex rounded-xl border border-slate-700 bg-slate-800 p-1">
          <span className="inline-flex items-center gap-1 rounded-lg bg-sky-400 px-2.5 py-1 text-[11px] font-bold text-slate-950">
            <Layers className="h-3.5 w-3.5" /> 3D-Feel
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold text-amber-300">
            <BookOpen className="h-3.5 w-3.5" /> Book
          </span>
        </div>
      </div>
    )
  },
  {
    id: 2,
    icon: GitBranch,
    accent: '#22C55E',
    title: 'Tap Mind-Map Branches & Glossary Terms',
    text: 'Every branch holds Definitions, Key Steps, Comparison Tables, SEBA Activities & Board Q&A. Tap any dotted amber word for instant meaning!',
    preview: (
      <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-slate-900/70 p-3 text-[11px]">
        <span className="rounded-lg border border-emerald-400 bg-emerald-500/20 px-2 py-1 font-bold text-emerald-200">
          Stomach
        </span>
        <span className="text-emerald-400">──▶</span>
        <span className="rounded-lg border border-slate-600 bg-slate-800 px-2 py-1 font-semibold text-white">
          HCl + <span className="border-b border-dotted border-amber-400 text-amber-300">Pepsin</span>
        </span>
      </div>
    )
  }
];

export function CoachMark({ open, onDismiss }: CoachMarkProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (open) setStep(0);
  }, [open]);

  if (!open) return null;

  const cue = CUES[step];
  const Icon = cue.icon;
  const isLast = step === CUES.length - 1;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 mx-auto flex max-w-[480px] items-center justify-center bg-slate-950/75 p-4 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-label="Interactive Lab Visual Guide"
      >
        <motion.div
          key={cue.id}
          initial={{ scale: 0.94, y: 12, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-[360px] rounded-2xl border border-sky-400/50 bg-[#131B2E] p-5 text-white shadow-2xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-sky-300">
              TIP {step + 1} OF {CUES.length}
            </span>
            <div className="flex gap-1.5">
              {CUES.map((c) => (
                <span
                  key={c.id}
                  className={`h-1.5 rounded-full transition-all ${
                    c.id === step ? 'w-5 bg-sky-400' : 'w-1.5 bg-slate-600'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mb-3">{cue.preview}</div>

          <div className="flex items-center gap-2">
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: `${cue.accent}25`, color: cue.accent }}
            >
              <Icon className="h-4 w-4" />
            </span>
            <h4 className="text-[16px] font-extrabold text-white">{cue.title}</h4>
          </div>

          <p className="mt-2 text-[14px] leading-snug text-slate-200">{cue.text}</p>

          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onDismiss}
              className="h-11 rounded-xl px-3 text-[13px] font-semibold text-slate-300 hover:bg-white/10"
            >
              Skip
            </button>

            <button
              type="button"
              onClick={() => (isLast ? onDismiss() : setStep((s) => s + 1))}
              className="flex h-11 items-center gap-1.5 rounded-xl bg-[#38BDF8] px-4 text-[14px] font-bold text-slate-950 transition active:scale-95"
            >
              {isLast ? (
                <>
                  <Check className="h-4 w-4" />
                  Got it, Let&apos;s Go
                </>
              ) : (
                <>
                  Next Tip
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
