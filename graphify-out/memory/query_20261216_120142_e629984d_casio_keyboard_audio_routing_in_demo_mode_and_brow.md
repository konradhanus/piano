---
type: "query"
date: "2026-12-16T12:01:42.212264+00:00"
question: "Casio keyboard audio routing in Demo mode and browser Back history navigation"
contributor: "graphify"
outcome: "useful"
source_nodes: ["CasioMidiController", "FallingNotesStage", "App", "MidiModal"]
---

# Q: Casio keyboard audio routing in Demo mode and browser Back history navigation

## Answer

1) Routed Odsłuch/Demo and accompaniment playback directly to connected hardware MIDI keyboards on Channel 1 Grand Piano (Program 0, CC7=112, CC11=127) with tracked Note Off timers, repeat re-triggering, and automatic laptop Web Audio suppression in frontend/src/midi/casioMidi.js (v4 settings migration with sendAudioToCasio:true default), frontend/src/studio/FallingNotesStage.jsx, frontend/src/components/MidiModal.jsx, and frontend/src/views/StudioView.jsx. 2) Replaced history.replaceState with full pushState + popstate + deep-link ancestor seeding in frontend/src/App.jsx and frontend/src/views/ProgressView.jsx so browser Back steps cleanly through modals, sub-tabs, songs, Import->Repertuar, and sections instead of leaving the site. Verified 16/16 unit tests (midi.test.mjs + songs.test.mjs + retention.test.mjs), Vite build, and 18/18 Chrome real Browser Back E2E assertions.

## Outcome

- Signal: useful

## Source Nodes

- CasioMidiController
- FallingNotesStage
- App
- MidiModal