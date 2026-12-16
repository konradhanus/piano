---
type: "query"
date: "2026-12-16T09:05:16.148155+00:00"
question: "Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["App()", "CasioMidiController", "AcousticPianoSynth", "FSRS Spaced Repetition (DSR Model)", "MasteryModal()"]
---

# Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?

## Answer

Klawisz Piano Studio sklada sie z frontendu React/Vite (App.jsx, StudioView.jsx, CourseView.jsx, LibraryView.jsx, YouTubeView.jsx, FallingNotesStage.jsx, MidiModal.jsx, MasteryModal.jsx, RewardsModal.jsx, QuestsBar.jsx), 8 silnikow retencyjnych w frontend/src/retention/ (fsrsEngine.js, habitEngine.js, rhythmScoring.js, rewardEngine.js, glicko2Engine.js, practiceDdaEngine.js, questEngine.js, recommenderBandit.js), sterownika USB MIDI Casio LK-280 (casioMidi.js), syntezatora Web Audio (pianoSynth.js) oraz lokalnego backendu FastAPI (server.py, transcriber.py, arranger.py, midi_writer.py). Pamiec rozmow jest zapisywana automatycznie przez hooki Antigravity w .agents/hooks.json do graphify-out/memory/ i synchronizowana z graphify-out/graph.json przez graphify update oraz graphify reflect.

## Outcome

- Signal: useful

## Source Nodes

- App()
- CasioMidiController
- AcousticPianoSynth
- FSRS Spaced Repetition (DSR Model)
- MasteryModal()