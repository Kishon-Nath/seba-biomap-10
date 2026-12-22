# BioMap 10 — SEBA Visual Biology

Mobile-first interactive PWA covering **SEBA (Assam) Class 10 General Science — Track 1: The Complete Human Machine (Top-to-Bottom)** with 8 custom animated SVG labs, What-If break switches, Doodle Sheets, 3D Flip Flashcards, and Quick Board Self-Check MCQs.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Architecture (Built for 4-Phase Expansion)
- `src/data/tracks.ts` — Metadata for Tracks 1–4
- `src/data/track1Human.ts` — Complete SEBA Ch 6, 7, 8, 9 syllabus-locked Human Biology stations
- `src/data/glossary.ts` — Tap-to-translate SEBA glossary terms
- `src/components/svg/` — 8 dedicated interactive SVG labs + exam-ready Doodle Sheet diagrams
- `src/views/` — HomeHub, TrackPath, StationStudio
- `src/store/useProgress.ts` — `localStorage` persistence for theme, Exam Night Mode, Male/Female toggle, flashcards & MCQ mastery
