---
type: "query"
date: "2026-12-16T16:57:23.368756+00:00"
question: "Restart same song from completion summary by pressing any piano note"
contributor: "graphify"
outcome: "useful"
source_nodes: ["StudioView", "CasioMidiController"]
---

# Q: Restart same song from completion summary by pressing any piano note

## Answer

Added MIDI noteon (Casio LK-280 USB MIDI) and QWERTY_TO_MIDI keydown listener to the Session Summary overlay in frontend/src/views/StudioView.jsx with an 850ms grace window after completion to prevent accidental dismissal from final-chord trailing fingers. Pressing any note immediately closes the summary, restarts the same song from 0:00, and begins playback. Added subtle Atelier hint line (.summary-piano-hint) in frontend/src/styles/app.css. Verified 21/21 unit tests, Vite build, and headless Chrome E2E confirming grace-window protection + instant note-triggered restart.

## Outcome

- Signal: useful

## Source Nodes

- StudioView
- CasioMidiController