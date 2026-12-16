---
type: "query"
date: "2026-12-16T17:11:24.007373+00:00"
question: "Auto-advance bar drill to next fragment when target repetitions are completed"
contributor: "graphify"
outcome: "useful"
source_nodes: ["StudioView", "computeSongBarBlocks", "getDrillCountdownState"]
---

# Q: Auto-advance bar drill to next fragment when target repetitions are completed

## Answer

Enabled automatic progression in Studio bar-drill mode (autoAdvanceDrill: true by default, toggleable via Auto-dalej chip in .drill-hud) in frontend/src/views/StudioView.jsx and frontend/src/styles/app.css. Upon completing the target repetition count (e.g. 5/5), plays a celebratory chime, displays a 3.4s Sage confirmation banner (✓ Takty 1–2 zaliczone (5/5) → teraz Takty 3–4), automatically advances to the next bar block with reset counter 0/5, or releases the loop into full-song playback after the final bar block. Verified 21/21 unit tests, Vite build, and headless Chrome E2E confirming zero-click auto-advance from Takt 1 (3/3) straight to Takt 2 (0/3).

## Outcome

- Signal: useful

## Source Nodes

- StudioView
- computeSongBarBlocks
- getDrillCountdownState