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

export interface ActivityBox {
  title: string;
  setup: string;
  observation: string;
  conclusion: string;
}

export interface BoardQA {
  question: string;
  answer: string;
}

export interface RecallPrompt {
  prompt: string;
  answer: string;
}

export interface DoodleSheetData {
  title: string;
  stamp: string;
  subtitle: string;
  table: ComparisonTable;
  secondaryTable?: ComparisonTable;
  examTraps: string[];
}

/* ==================== REAL-DIAGRAM + MIND-MAP ATLAS TYPES ==================== */

export interface DiagramSubComponent {
  id: string;
  label: string;
  shortTag?: string;
  definition: string; // Simple definition from scratch (supports {{glossary}} tokens)
  howItWorks: string; // Mechanism strictly SEBA Class 10 level (supports {{glossary}} tokens)
  realLifeExample: string; // (supports {{glossary}} tokens)
  whatIfFails: string; // Failure / board question angle (supports {{glossary}} tokens)
  keySteps?: string[]; // Numbered chronological steps (supports {{glossary}} tokens)
  comparisonTable?: ComparisonTable; // Structured SEBA comparison table
  activityBox?: ActivityBox; // SEBA textbook activity box
  boardQA?: BoardQA[]; // Exact SEBA Intext & Exercise Q&A
  pageRef: string; // e.g., "SEBA Ch 7 • p. 118"
}

export interface DiagramZoomView {
  id: string;
  label: string;
  src3d: string;
  srcBook: string;
  sourceCredit3d: string;
  sourceCreditBook: string;
  width: number;
  height: number;
  pinOnBook?: boolean; // true only when book image is the exact coordinate map (e.g. SexDet)
}

export interface DiagramMajorPart {
  id: string;
  label: string;
  shortLabel: string;
  pinX: number; // % of rendered image width (0..100)
  pinY: number; // % of rendered image height (0..100)
  zoomX: number; // % target center X
  zoomY: number; // % target center Y
  scale: number; // CSS zoom scale (1.0 = overview)
  badgeNum: number;
  accentColor: string;
  summary: string;
  swapToView?: DiagramZoomView; // Real close-up swap (Neuron, Reflex Arc, Alveoli, Pathways, Double Circ., Nephron, Dialysis, Placenta)
  subComponents: DiagramSubComponent[];
}

export interface RevisionDiagramTab {
  id: string;
  label: string;
  src: string;
  credit: string;
  width: number;
  height: number;
}

export interface StationDiagramAtlas {
  labId: LabId;
  primaryView: DiagramZoomView;
  malePrimaryView?: DiagramZoomView; // Used for Station 02 (Hormones) & Station 07 (Reproduction)
  bookRecallLabels: string[]; // Key SEBA diagram labels for Tab 2
  recallPrompts?: RecallPrompt[]; // Active Recall Exam Drill prompts in Tab 2
  revisionTabs?: RevisionDiagramTab[]; // Extra textbook diagram tabs shown in Tab 2
  parts: DiagramMajorPart[]; // Female (or unisex) major parts
  maleParts?: DiagramMajorPart[]; // Male-specific hotspots & sub-components for St 02 & St 07
}

export interface StationData {
  id: string;
  trackId: string;
  number: string; // "01" .. "08"
  title: string;
  shortTitle: string;
  chapter: string;
  pages: string;
  badgeText: string;
  bodyRegion: 'head' | 'chest' | 'belly' | 'lower';
  chronologicalRole: string;
  bridgeToNext?: {
    targetStationId: string;
    label: string;
    teaser: string;
  };
  labId: LabId;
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
