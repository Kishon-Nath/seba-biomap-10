import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Sparkles, X } from 'lucide-react';
import { GLOSSARY } from '../data/glossary';
import type { GlossaryEntry } from '../types/biology';

interface GlossaryPopoverProps {
  entry: GlossaryEntry | null;
  onClose: () => void;
}

export function GlossaryPopover({ entry, onClose }: GlossaryPopoverProps) {
  return (
    <AnimatePresence>
      {entry && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-[2px]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Glossary definition for ${entry.term}`}
        >
          <motion.div
            initial={{ y: '100%', opacity: 0.7 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] rounded-t-3xl border-t border-amber-400/50 bg-white p-5 pb-7 shadow-2xl dark:bg-[#131B2E]"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400">
                  <BookOpen className="h-3 w-3" />
                  {entry.pageRef}
                </span>
                <h3 className="mt-1.5 text-[19px] font-extrabold text-slate-900 dark:text-white">
                  {entry.term}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close glossary popover"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 dark:border-[#24304A] dark:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-[15px] leading-[1.6] text-slate-700 dark:text-slate-200">
              {entry.meaning}
            </p>

            <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <p className="text-[14px] leading-[1.5] text-amber-900 dark:text-amber-100">
                <strong className="font-bold">Real-life link: </strong>
                {entry.example}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface GlossaryTextProps {
  text: string;
  onSelectTerm: (entry: GlossaryEntry) => void;
}

export function GlossaryText({ text, onSelectTerm }: GlossaryTextProps) {
  const parts = text.split(/(\{\{[^}]+\}\})/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('{{') && part.endsWith('}}')) {
          const key = part.slice(2, -2).trim().toLowerCase();
          const entry = GLOSSARY[key];
          if (!entry) {
            return <span key={idx}>{part.slice(2, -2)}</span>;
          }
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectTerm(entry)}
              className="inline border-b-2 border-dotted border-amber-500 px-0.5 font-semibold text-amber-700 transition hover:bg-amber-500/15 dark:text-amber-300"
            >
              {entry.term.split(' (')[0]}
            </button>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}
