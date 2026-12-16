---
type: "query"
date: "2026-12-16T14:56:40.505146+00:00"
question: "Odkrywaj Instagram/TikTok infinite-scroll Reels feed with real-time recommendation algorithm"
contributor: "graphify"
outcome: "useful"
source_nodes: ["ReelsFeedView", "ReelPreviewCanvas", "generateReelsBatch", "recordReelSignal", "MasteryTracker"]
---

# Q: Odkrywaj Instagram/TikTok infinite-scroll Reels feed with real-time recommendation algorithm

## Answer

Built new Odkrywaj tab (#odkrywaj) featuring an Instagram Reels / TikTok style vertical snap-scroll infinite feed of square live falling-notes + piano keyboard cards in Piano Studio Atelier v2 design. Implemented 3-stage TikTok Monolith + Instagram Reels recommendation engine in frontend/src/retention/reelsFeedEngine.js: real-time online taste vector updates (watch time, completion rate, rewatches/loops, fast skips <2.4s, favorites +2.2, Studio launches +3.0, not interested -2.6, 21-day expirable embedding decay), 75% exploitation / 25% exploration wildcard slots (every 4th card), and sliding-window diversity constraints (no repeated artist within 4 cards) across infinite wrapped batches. Added per-song practice time tracking (songPracticeSeconds) in frontend/src/utils/storage.js and frontend/src/utils/masteryTracker.js. Created frontend/src/components/ReelPreviewCanvas.jsx (live 60 FPS square Synthesia preview with Casio LK-280 USB MIDI Ch 1 audio + Ch 3/4 LED lighting or Web Audio fallback) and frontend/src/views/ReelsFeedView.jsx, wired into frontend/src/App.jsx with full browser Back history and frontend/src/styles/app.css. Verified 19/19 unit tests (including frontend/tests/reelsFeed.test.mjs), Vite build, and headless Chrome E2E + visual QA across 1440x900, 1280x720, and 1920x1080.

## Outcome

- Signal: useful

## Source Nodes

- ReelsFeedView
- ReelPreviewCanvas
- generateReelsBatch
- recordReelSignal
- MasteryTracker