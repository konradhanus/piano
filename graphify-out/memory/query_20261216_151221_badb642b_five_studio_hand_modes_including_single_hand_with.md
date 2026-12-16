---
type: "query"
date: "2026-12-16T15:12:21.445520+00:00"
question: "Five Studio hand modes including single-hand with automatic opposite-hand accompaniment"
contributor: "graphify"
outcome: "useful"
source_nodes: ["StudioView", "FallingNotesStage"]
---

# Q: Five Studio hand modes including single-hand with automatic opposite-hand accompaniment

## Answer

Added direct 5-option hand mode selector on Studio transport bar in frontend/src/views/StudioView.jsx: Obie ręce, Prawa, Prawa + Lewa auto (RH played, LH automatic), Lewa, and Lewa + Prawa auto (LH played, RH automatic). Upgraded frontend/src/studio/FallingNotesStage.jsx so Wait Mode holds automatic companion notes until the player strikes the waiting beat (perfectly synchronous accompaniment on Casio LK-280 Ch 1 or browser synth), distinguishes auto-hand visual opacity (0.62 vs 0.28 muted), and keeps Casio LED guide strictly on the player's target hand. Verified 19/19 tests, Vite build, and 1280/1440/1920 Studio layout QA.

## Outcome

- Signal: useful

## Source Nodes

- StudioView
- FallingNotesStage