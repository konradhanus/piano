---
type: "query"
date: "2026-12-16T11:47:00.263682+00:00"
question: "Full-width edge-to-edge Studio piano stage"
contributor: "graphify"
outcome: "useful"
source_nodes: ["FallingNotesStage", "StudioView", "App"]
---

# Q: Full-width edge-to-edge Studio piano stage

## Answer

Updated Studio view (.main-content--studio, .studio-stage-shell, .studio-song-row, .transport-bar, .topbar--studio in frontend/src/styles/app.css and frontend/src/App.jsx) to span 100% full viewport width (max-width: none, zero side gutters, flush edge-to-edge canvas). Unified keyboard height & hit-testing metrics in frontend/src/studio/FallingNotesStage.jsx (computeKeyboardMetrics) so white/black key proportions and pointer clicks scale identically across 1440px, 1920px, and ultrawide screens. Verified 14/14 tests, Vite build, and 1440x900 + 1920x1080 Chrome screenshots (canvasLeft=0, canvasW=100vw).

## Outcome

- Signal: useful

## Source Nodes

- FallingNotesStage
- StudioView
- App