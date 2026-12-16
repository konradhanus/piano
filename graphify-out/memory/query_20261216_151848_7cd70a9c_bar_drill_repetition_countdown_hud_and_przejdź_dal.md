---
type: "query"
date: "2026-12-16T15:18:48.970413+00:00"
question: "Bar-drill repetition countdown HUD and Przejdź dalej bar stepping in Studio"
contributor: "graphify"
outcome: "useful"
source_nodes: ["StudioView", "FallingNotesStage", "computeSongBarBlocks", "getDrillCountdownState"]
---

# Q: Bar-drill repetition countdown HUD and Przejdź dalej bar stepping in Studio

## Answer

Added measure-aligned Bar Drill engine in frontend/src/retention/barDrillEngine.js (computeSongBarBlocks, findBarBlockIndex, getDrillCountdownState) with unit tests in frontend/tests/barDrill.test.mjs. Wired 1-click Takty button on Studio transport bar and floating live repetition countdown HUD (.drill-hud) in frontend/src/views/StudioView.jsx and frontend/src/styles/app.css showing current bars (e.g. Takty 1–2 z 16), live repetition countdown (Zagrano X/Y · zostało Z×) + visual pips, configurable target reps (3x/5x/8x/10x) & block size (1t/2t/4t), previous/next bar stepping (Przejdź dalej → / Zagraj całość →), and loop exit. Scoped Wait Mode note lookup strictly to [loopA, loopB) in frontend/src/studio/FallingNotesStage.jsx so bar loops never freeze on boundary downbeats. Verified 21/21 unit tests, Vite build, and headless Chrome live pass-increment + Przejdź dalej E2E.

## Outcome

- Signal: useful

## Source Nodes

- StudioView
- FallingNotesStage
- computeSongBarBlocks
- getDrillCountdownState