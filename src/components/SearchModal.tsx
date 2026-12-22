import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { TRACK_1_STATIONS } from '../data/track1Human';
import type { StationData } from '../types/biology';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToStation: (stationId: string, highlightQuery?: string) => void;
}

interface SearchHit {
  station: StationData;
  matchReason: string;
}

export function SearchModal({ open, onClose, onJumpToStation }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return TRACK_1_STATIONS.map((station) => ({
        station,
        matchReason: station.badgeText
      }));
    }

    const hits: SearchHit[] = [];
    for (const station of TRACK_1_STATIONS) {
      const inTitle = station.title.toLowerCase().includes(q);
      const inPages =
        station.pages.toLowerCase().includes(q) || station.badgeText.toLowerCase().includes(q);
      const matchedKeyword = station.searchKeywords.find((k) => k.toLowerCase().includes(q));
      const matchedBullet = station.bullets.find((b) => b.toLowerCase().includes(q));
      const matchedStep = station.steps.find(
        (s) => s.title.toLowerCase().includes(q) || s.body.toLowerCase().includes(q)
      );

      if (inTitle || inPages || matchedKeyword || matchedBullet || matchedStep) {
        let matchReason = station.badgeText;
        if (inPages) matchReason = `Page match • ${station.badgeText}`;
        else if (matchedStep) matchReason = `Step ${matchedStep.id}: ${matchedStep.title}`;
        else if (matchedKeyword) matchReason = `Keyword: "${matchedKeyword}"`;
        else if (matchedBullet) matchReason = matchedBullet.slice(0, 56) + '…';
        hits.push({ station, matchReason });
      }
    }
    return hits;
  }, [query]);

  const quickChips = ['p. 99', 'synapse', 'adrenaline', 'bile', 'alveoli', 'nephron', 'placenta', 'XY'];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 mx-auto flex max-w-[480px] flex-col bg-slate-50 dark:bg-[#0B0F19]"
          role="dialog"
          aria-modal="true"
          aria-label="Search BioMap 10"
        >
          {/* Top Search Bar */}
          <div className="flex items-center gap-2 border-b border-slate-200 px-3 py-2.5 dark:border-[#24304A]">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="biomap-search-input"
                name="biomap-search"
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search organ, enzyme, hormone, p. 99..."
                className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-[15px] text-slate-900 placeholder:text-slate-400 dark:border-[#24304A] dark:bg-[#131B2E] dark:text-white"
              />
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 dark:border-[#24304A] dark:bg-[#131B2E] dark:text-slate-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Quick filter chips */}
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-slate-200 px-3 py-2.5 dark:border-[#24304A]">
            {quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip)}
                className="h-9 shrink-0 rounded-full border border-sky-500/35 bg-sky-500/10 px-3 font-mono text-[12px] font-semibold text-sky-700 dark:text-sky-300"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="flex-1 overflow-y-auto p-3">
            {results.length === 0 ? (
              <div className="mt-10 text-center text-[15px] text-slate-500 dark:text-slate-400">
                No SEBA Track 1 match for &ldquo;{query}&rdquo;. Try &ldquo;bile&rdquo;, &ldquo;nephron&rdquo;, or &ldquo;p. 115&rdquo;.
              </div>
            ) : (
              <div className="space-y-2.5">
                {results.map(({ station, matchReason }) => (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => {
                      onJumpToStation(station.id, query.trim() || undefined);
                      setQuery('');
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left transition active:scale-[0.98] dark:border-[#24304A] dark:bg-[#131B2E]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-sky-500/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-sky-600 dark:text-sky-400">
                          {station.number}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          <BookOpen className="h-3 w-3" />
                          {station.badgeText}
                        </span>
                      </div>
                      <h4 className="mt-1 truncate text-[15px] font-bold text-slate-900 dark:text-white">
                        {station.title}
                      </h4>
                      <p className="mt-0.5 truncate text-[13px] text-amber-600 dark:text-amber-400">
                        {matchReason}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-sky-500" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
