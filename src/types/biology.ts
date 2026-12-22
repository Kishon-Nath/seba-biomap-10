export type BiologicalSex = 'male' | 'female';
export type ThemeMode = 'dark' | 'light';
export type LabId =
  | 'brain'
  | 'hormone'
  | 'digestion'
  | 'respiration'
  | 'heart'
  | 'kidney'
  | 'repro'
  | 'sexdet';

export interface GlossaryEntry {
  term: string;
  meaning: string;
  example: string;
  pageRef: string;
}

export interface LabStep {
  id: number;
  shortTitle: string;
  title: string;
  body: string; // Max 3–4 short lines, with {{term}} markers for glossary popovers
  realLifeLink: string;
  highlightPart: string; // Passed to SVG lab component
}

export interface WhatIfToggle {
  id: string;
  label: string;
  activeLabel: string;
  brokenSummary: string;
  sebaQuestion: string;
  kind?: 'toggle' | 'cycle';
  options?: { value: string; label: string; summary: string; question: string }[];
}

export interface FlashcardItem {
  id: string;
  question: string;
  answer: string;
  pageRef: string;
}

export interface MCQItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface DoodleSheetData {
  title: string;
  stamp: string;
  subtitle: string;
  table: ComparisonTable;
  secondaryTable?: ComparisonTable;
  examTraps: string[];
}

export interface StationData {
  id: string;
  trackId: string;
  number: string; // "01" .. "08"
  title: string;
  shortTitle: string;
  chapter: string; // e.g., "SEBA Ch 7, Sec 7.1"
  pages: string; // e.g., "pp. 115–120"
  badgeText: string; // e.g., "Ch 7 • pp. 115–120"
  bodyRegion: 'head' | 'chest' | 'belly' | 'lower';
  chronologicalRole: string;
  bridgeToNext?: {
    targetStationId: string;
    label: string;
    teaser: string;
  };
  labId: LabId;
  steps: LabStep[];
  whatIfs: WhatIfToggle[];
  doodle: DoodleSheetData;
  bullets: string[];
  flashcards: FlashcardItem[];
  mcqs: MCQItem[];
  searchKeywords: string[];
}

export interface TrackMeta {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  chapters: string;
  badge: string;
  locked: boolean;
  totalStations: number;
  accentColor: string;
  iconName: 'activity' | 'sprout' | 'dna' | 'globe';
}

export interface StationProgress {
  visited: boolean;
  bestScore: number;
  totalQuestions: number;
  mastered: boolean;
  flashcardStatus: Record<string, 'review' | 'mastered'>;
}

export interface ProgressState {
  theme: ThemeMode;
  examNightMode: boolean;
  sex: BiologicalSex;
  coachMarkSeen: boolean;
  lastVisitedStationId: string | null;
  stations: Record<string, StationProgress>;
}

export interface InteractiveLabProps {
  activeStep: number;
  playing: boolean;
  whatIfState: Record<string, boolean>;
  contraceptiveMode: string;
  sex: BiologicalSex;
  selectedHotspot: string | null;
  onSelectHotspot: (id: string | null, label?: string, detail?: string) => void;
  onToggleWhatIf?: (id: string) => void;
  onSetContraceptiveMode?: (mode: string) => void;
  onSexChange?: (sex: BiologicalSex) => void;
}
