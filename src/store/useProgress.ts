import { useCallback, useEffect, useState } from 'react';
import type { BiologicalSex, ProgressState, StationProgress, ThemeMode } from '../types/biology';

const STORAGE_KEY = 'biomap10_seba_progress_v1';

const DEFAULT_STATE: ProgressState = {
  theme: 'dark',
  examNightMode: false,
  sex: 'female',
  coachMarkSeen: false,
  lastVisitedStationId: null,
  stations: {}
};

function loadInitialState(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      examNightMode: Boolean(parsed.examNightMode),
      sex: parsed.sex === 'male' ? 'male' : 'female',
      coachMarkSeen: Boolean(parsed.coachMarkSeen),
      lastVisitedStationId:
        typeof parsed.lastVisitedStationId === 'string' ? parsed.lastVisitedStationId : null,
      stations: parsed.stations && typeof parsed.stations === 'object' ? parsed.stations : {}
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useProgress() {
  const [state, setState] = useState<ProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#0B0F19');
    } else {
      root.classList.remove('dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#F8FAFC');
    }
  }, [state.theme]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const toggleExamNightMode = useCallback(() => {
    setState((prev) => ({ ...prev, examNightMode: !prev.examNightMode }));
  }, []);

  const setSex = useCallback((sex: BiologicalSex) => {
    setState((prev) => ({ ...prev, sex }));
  }, []);

  const markCoachMarkSeen = useCallback(() => {
    setState((prev) => ({ ...prev, coachMarkSeen: true }));
  }, []);

  const markStationVisited = useCallback((stationId: string) => {
    setState((prev) => {
      const existing: StationProgress = prev.stations[stationId] ?? {
        visited: false,
        bestScore: 0,
        totalQuestions: 4,
        mastered: false,
        flashcardStatus: {}
      };
      return {
        ...prev,
        lastVisitedStationId: stationId,
        stations: {
          ...prev.stations,
          [stationId]: {
            ...existing,
            visited: true
          }
        }
      };
    });
  }, []);

  const recordFlashcardStatus = useCallback(
    (stationId: string, cardId: string, status: 'review' | 'mastered') => {
      setState((prev) => {
        const existing: StationProgress = prev.stations[stationId] ?? {
          visited: true,
          bestScore: 0,
          totalQuestions: 4,
          mastered: false,
          flashcardStatus: {}
        };
        return {
          ...prev,
          stations: {
            ...prev.stations,
            [stationId]: {
              ...existing,
              visited: true,
              flashcardStatus: {
                ...existing.flashcardStatus,
                [cardId]: status
              }
            }
          }
        };
      });
    },
    []
  );

  const recordMcqScore = useCallback((stationId: string, score: number, total: number) => {
    setState((prev) => {
      const existing: StationProgress = prev.stations[stationId] ?? {
        visited: true,
        bestScore: 0,
        totalQuestions: total,
        mastered: false,
        flashcardStatus: {}
      };
      const bestScore = Math.max(existing.bestScore, score);
      const mastered = existing.mastered || bestScore >= 3;
      return {
        ...prev,
        stations: {
          ...prev.stations,
          [stationId]: {
            ...existing,
            visited: true,
            bestScore,
            totalQuestions: total,
            mastered
          }
        }
      };
    });
  }, []);

  const getStationProgress = useCallback(
    (stationId: string): StationProgress => {
      return (
        state.stations[stationId] ?? {
          visited: false,
          bestScore: 0,
          totalQuestions: 4,
          mastered: false,
          flashcardStatus: {}
        }
      );
    },
    [state.stations]
  );

  return {
    state,
    setTheme,
    toggleTheme,
    toggleExamNightMode,
    setSex,
    markCoachMarkSeen,
    markStationVisited,
    recordFlashcardStatus,
    recordMcqScore,
    getStationProgress
  };
}
