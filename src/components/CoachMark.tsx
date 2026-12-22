import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

interface CoachMarkProps {
  open: boolean;
  onDismiss: () => void;
}

const CUES = [
  {
    id: 0,
    title: 'Tap Numbered Pins to Zoom',
    text: 'Tap any numbered pin or organ chip to smoothly zoom in — or swap to real close-ups like Neuron, Alveoli, Nephron & Placenta!',
    positionClass: 'top-[250px] inset-x-4 mx-auto',
    ringClass: 'top-[175px] left-1/2 -ml-8'
  },
  {
    id: 1,
    title: 'Switch 3D-Feel / Book View',
    text: 'Toggle between shaded 3D-feel medical illustrations and the exact SEBA/NCERT textbook diagram anytime.',
    positionClass: 'top-[230px] inset-x-4 mx-auto',
    ringClass: 'top-[136px] left-6'
  },
  {
    id: 2,
    title: 'Unfold Mind-Map Branches',
    text: 'Tap any branch in the Mind-Map Callout Tree for Simple Definition, How It Works, Real-Life Example, and SEBA Exam Traps.',
    positionClass: 'bottom-[150px] inset-x-4 mx-auto',
    ringClass: 'bottom-[70px] right-10'
  }
];

export function CoachMark({ open, onDismiss }: CoachMarkProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (open) setStep(0);
  }, [open]);

  if (!open) return null;

  const cue = CUES[step];
  const isLast = step === CUES.length - 1;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 mx-auto max-w-[480px] bg-slate-950/75 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-label="Interactive Lab Visual Guide"
      >
        {/* Glowing Pulsing Spotlight Ring + Animated Pointing Hand SVG */}
        <motion.div
          key={`ring-${cue.id}`}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className={`pointer-events-none absolute ${cue.ringClass} flex flex-col items-center`}
        >
          <span className="relative flex h-16 w-16 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400/50" />
            <span className="relative inline-flex h-12 w-12 rounded-full border-2 border-sky-300 bg-sky-400/20 shadow-[0_0_24px_rgba(56,189,248,0.85)]" />
          </span>
          <svg
            viewBox="0 0 40 40"
            className="-mt-3 h-10 w-10 animate-bounce text-amber-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
            aria-hidden="true"
          >
            <path
              d="M20 5c1.6 0 3 1.4 3 3v10h2.5a3 3 0 0 1 2.9 2.2l1.8 6.8a6 6 0 0 1-5.8 7.5H17a6 6 0 0 1-5.4-3.4l-4.2-8.7a2.5 2.5 0 0 1 4.2-2.6l2.4 2.4V8a3 3 0 0 1 3-3h3z"
              fill="#FDE68A"
              stroke="#0F172A"
              strokeWidth="2"
            />
          </svg>
        </motion.div>

        {/* Tooltip Card */}
        <motion.div
          key={`card-${cue.id}`}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className={`absolute ${cue.positionClass} max-w-[358px] rounded-2xl border border-sky-400/60 bg-[#131B2E] p-4 text-white shadow-2xl`}
        >
          <div className="mb-1.5 flex items-center justify-between">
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

          <h4 className="text-[16px] font-extrabold text-white">{cue.title}</h4>
          <p className="mt-1 text-[14px] leading-snug text-slate-200">{cue.text}</p>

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
