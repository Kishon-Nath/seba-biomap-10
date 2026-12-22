import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/Header';
import { SearchModal, type SearchJumpTarget } from './components/SearchModal';
import { TRACK_1_STATIONS } from './data/track1Human';
import { useProgress } from './store/useProgress';
import { HomeHub } from './views/HomeHub';
import { StationStudio } from './views/StationStudio';
import { TrackPath } from './views/TrackPath';

type RouteState =
  | { view: 'home' }
  | { view: 'track'; trackId: string }
  | {
      view: 'station';
      stationId: string;
      highlightQuery?: string;
      initialPartIndex?: number;
      initialSubIndex?: number;
      jumpToken?: number;
    };

export function App() {
  const {
    state,
    toggleTheme,
    toggleExamNightMode,
    setSex,
    markCoachMarkSeen,
    markStationVisited,
    recordFlashcardStatus,
    recordMcqScore,
    getStationProgress
  } = useProgress();

  const [route, setRoute] = useState<RouteState>({ view: 'home' });
  const [searchOpen, setSearchOpen] = useState(false);

  const openStation = (target: string | SearchJumpTarget) => {
    const t: SearchJumpTarget = typeof target === 'string' ? { stationId: target } : target;
    markStationVisited(t.stationId);
    setRoute({
      view: 'station',
      stationId: t.stationId,
      highlightQuery: t.query,
      initialPartIndex: t.partIndex,
      initialSubIndex: t.subIndex,
      jumpToken: Date.now()
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (route.view === 'station') {
      setRoute({ view: 'track', trackId: 'track-1-human' });
    } else if (route.view === 'track') {
      setRoute({ view: 'home' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentStation =
    route.view === 'station'
      ? TRACK_1_STATIONS.find((s) => s.id === route.stationId) ?? TRACK_1_STATIONS[0]
      : null;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-slate-200 transition-colors dark:bg-[#05080F]">
      <div className="mx-auto flex min-h-screen w-full max-w-[480px] flex-col bg-[#F8FAFC] shadow-2xl transition-colors dark:bg-[#0B0F19]">
        <Header
          showBack={route.view !== 'home'}
          onBack={handleBack}
          theme={state.theme}
          onToggleTheme={toggleTheme}
          examNightMode={state.examNightMode}
          onToggleExamNightMode={toggleExamNightMode}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {route.view === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.18 }}
              >
                <HomeHub
                  stationsProgress={state.stations}
                  lastVisitedStationId={state.lastVisitedStationId}
                  onOpenTrack={(trackId) => {
                    setRoute({ view: 'track', trackId });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onResumeStation={(stationId) => openStation(stationId)}
                />
              </motion.div>
            )}

            {route.view === 'track' && (
              <motion.div
                key="track"
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.18 }}
              >
                <TrackPath
                  sex={state.sex}
                  onSexChange={setSex}
                  stationsProgress={state.stations}
                  onSelectStation={(stationId) => openStation(stationId)}
                />
              </motion.div>
            )}

            {route.view === 'station' && currentStation && (
              <motion.div
                key={`station-${currentStation.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.18 }}
              >
                <StationStudio
                  station={currentStation}
                  sex={state.sex}
                  onSexChange={setSex}
                  examNightMode={state.examNightMode}
                  coachMarkSeen={state.coachMarkSeen}
                  onMarkCoachMarkSeen={markCoachMarkSeen}
                  progress={getStationProgress(currentStation.id)}
                  onRecordFlashcard={(cardId, status) =>
                    recordFlashcardStatus(currentStation.id, cardId, status)
                  }
                  onRecordMcqScore={(score, total) =>
                    recordMcqScore(currentStation.id, score, total)
                  }
                  onNavigateStation={(nextId) => openStation(nextId)}
                  highlightQuery={route.highlightQuery}
                  initialPartIndex={route.initialPartIndex}
                  initialSubIndex={route.initialSubIndex}
                  jumpToken={route.jumpToken}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <SearchModal
          open={searchOpen}
          sex={state.sex}
          onClose={() => setSearchOpen(false)}
          onJumpToStation={(target) => openStation(target)}
        />
      </div>
    </div>
  );
}

export default App;
