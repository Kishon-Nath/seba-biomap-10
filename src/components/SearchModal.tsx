import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { DIAGRAM_ATLAS } from '../data/diagramAtlas';
import { TRACK_1_STATIONS } from '../data/track1Human';
import type { BiologicalSex, StationData } from '../types/biology';

export interface SearchJumpTarget {
  stationId: string;
  partIndex?: number;
  subIndex?: number;
  query?: string;
}

interface SearchModalProps {
  open: boolean;
  sex: BiologicalSex;
  onClose: () => void;
  onJumpToStation: (target: SearchJumpTarget) => void;
}

interface SearchHit {
  key: string;
  station: StationData;
  partIndex?: number;
  subIndex?: number;
  matchReason: string;
  breadcrumb?: string;
}

export function SearchModal({ open, sex, onClose, onJumpToStation }: SearchModalProps) {
  const [query, setQuery] = useState('');

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return TRACK_1_STATIONS.map((station) => ({
        key: station.id,
        station,
        matchReason: station.badgeText
      }));
    }

    const hits: SearchHit[] = [];
    for (const station of TRACK_1_STATIONS) {
      const atlas = DIAGRAM_ATLAS[station.labId];
      const parts = sex === 'male' && atlas.maleParts ? atlas.maleParts : atlas.parts;

      // 1. Deep-search inside every Major Part & Sub-Component of DIAGRAM_ATLAS
      let foundDeepHit = false;
      for (let pIdx = 0; pIdx < parts.length; pIdx++) {
        const part = parts[pIdx];
        for (let sIdx = 0; sIdx < part.subComponents.length; sIdx++) {
          const sub = part.subComponents[sIdx];
          const haystack = [
            sub.label,
            sub.definition,
            sub.howItWorks,
            sub.realLifeExample,
            sub.whatIfFails,
            sub.pageRef,
            ...(sub.keySteps ?? []),
            sub.activityBox ? `${sub.activityBox.title} ${sub.activityBox.setup} ${sub.activityBox.observation} ${sub.activityBox.conclusion}` : '',
            sub.comparisonTable ? `${sub.comparisonTable.title} ${sub.comparisonTable.rows.flat().join(' ')}` : '',
            ...(sub.boardQA ? sub.boardQA.map((qa) => `${qa.question} ${qa.answer}`) : [])
          ]
            .join(' ')
            .toLowerCase();

          if (haystack.includes(q)) {
            foundDeepHit = true;
            hits.push({
              key: `${station.id}-${pIdx}-${sIdx}`,
              station,
              partIndex: pIdx,
              subIndex: sIdx,
              breadcrumb: `${part.shortLabel} → ${sub.label}`,
              matchReason: sub.pageRef
            });
            break; // One best sub-component hit per major part to keep results crisp
          }
        }
        if (!foundDeepHit && (part.label.toLowerCase().includes(q) || part.summary.toLowerCase().includes(q))) {
          foundDeepHit = true;
          hits.push({
            key: `${station.id}-${pIdx}-0`,
            station,
            partIndex: pIdx,
            subIndex: 0,
            breadcrumb: `${part.shortLabel} → ${part.subComponents[0]?.label ?? ''}`,
            matchReason: part.summary.slice(0, 62) + '…'
          });
        }
      }

      if (foundDeepHit) continue;

      // 2. Fallback match against station metadata, bullets, flashcards & keywords
      const inTitle = station.title.toLowerCase().includes(q);
      const inPages =
        station.pages.toLowerCase().includes(q) || station.badgeText.toLowerCase().includes(q);
      const matchedKeyword = station.searchKeywords.find((k) => k.toLowerCase().includes(q));
      const matchedBullet = station.bullets.find((b) => b.toLowerCase().includes(q));
      const matchedCard = station.flashcards.find(
        (c) => c.question.toLowerCase().includes(q) || c.answer.toLowerCase().includes(q)
      );

      if (inTitle || inPages || matchedKeyword || matchedBullet || matchedCard) {
        let matchReason = station.badgeText;
        if (inPages) matchReason = `Page match • ${station.badgeText}`;
        else if (matchedKeyword) matchReason = `Keyword: "${matchedKeyword}"`;
        else if (matchedCard) matchReason = `Flashcard: ${matchedCard.question.slice(0, 50)}…`;
        else if (matchedBullet) matchReason = matchedBullet.slice(0, 56) + '…';
        hits.push({
          key: station.id,
          station,
          partIndex: 0,
          subIndex: 0,
          matchReason
        });
      }
    }
    return hits.slice(0, 20);
  }, [query, sex]);

  const quickChips = ['agarbatti', 'hypertension', '180', 'puberty', 'synapse', 'bile', 'alveoli', 'XY'];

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
                placeholder="Search organ, agarbatti, hypertension, 180, p. 99..."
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
          <div className="flex-1 overflow-y-auto p-3 pb-10">
            {results.length === 0 ? (
              <div className="mt-10 text-center text-[15px] text-slate-500 dark:text-slate-400">
                No SEBA Track 1 match for &ldquo;{query}&rdquo;. Try &ldquo;agarbatti&rdquo;, &ldquo;hypertension&rdquo;, &ldquo;180&rdquo;, or &ldquo;puberty&rdquo;.
              </div>
            ) : (
              <div className="space-y-2.5">
                {results.map((hit) => (
                  <button
                    key={hit.key}
                    type="button"
                    onClick={() => {
                      onJumpToStation({
                        stationId: hit.station.id,
                        partIndex: hit.partIndex,
                        subIndex: hit.subIndex,
                        query: query.trim() || undefined
                      });
                      setQuery('');
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left transition active:scale-[0.98] dark:border-[#24304A] dark:bg-[#131B2E]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-sky-500/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-sky-600 dark:text-sky-400">
                          {hit.station.number}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          <BookOpen className="h-3 w-3" />
                          {hit.station.badgeText}
                        </span>
                      </div>
                      <h4 className="mt-1 truncate text-[15px] font-bold text-slate-900 dark:text-white">
                        {hit.station.title}
                      </h4>
                      {hit.breadcrumb && (
                        <p className="mt-0.5 truncate text-[12px] font-bold text-sky-700 dark:text-[#38BDF8]">
                          Jump: {hit.breadcrumb}
                        </p>
                      )}
                      <p className="mt-0.5 truncate text-[12px] text-amber-600 dark:text-amber-400">
                        {hit.matchReason}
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
