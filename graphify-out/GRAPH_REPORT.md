# Graph Report - Piano  (2026-12-16)

## Corpus Check
- 79 files · ~113,627 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .bat 1)

## Summary
- 711 nodes · 1512 edges · 32 communities (30 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9cbe7c59`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- server.py
- FallingNotesStage.jsx
- StudioView.jsx
- masteryTracker.js
- App.jsx
- GitHub Pages CI/CD Deployment
- Casio LK-280 Web MIDI Controller
- Frontend Package & Vite Config
- Klawisz (Casio LK-280 Piano Learning Studio)
- Casio 61-Key Smart Arranger
- retention.test.mjs
- Web Audio Acoustic Piano Synth
- Casio SMF MIDI File Writer
- Q: Implemented Piano Studio Atelier v2 1:1 across all 10 screens + 1440x900 Pixel-Perfect Live QA
- organisms/index.jsx
- Head of Design Audit & Design System Blueprint — Klawisz Piano Studio
- Foundations.stories.jsx
- rewardEngine.js
- Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?
- Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo
- songs.js
- Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?
- casioMidi.js
- Q: Brand Rename: Klawisz -> Piano Studio across entire repository
- Klawisz Atelier — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification
- Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens
- Q: Polish repertoire expansion 1966-2026 and grouped Repertuar view
- musicTheory.js
- midiParser.js
- Q: Full-width edge-to-edge Studio piano stage
- preview.jsx
- Q: Fix Studio piano keys clipped on HiDPI and laptop viewports

## God Nodes (most connected - your core abstractions)
1. `App()` - 32 edges
2. `MasteryTracker` - 25 edges
3. `CasioMidiController` - 25 edges
4. `react` - 22 edges
5. `StudioView()` - 16 edges
6. `AcousticPianoSynth` - 15 edges
7. `reviewCard()` - 15 edges
8. `getMemoryStatus()` - 14 edges
9. `getTodayKey()` - 14 edges
10. `CourseView()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Outcome & Project Changes` --references--> `computeKeyboardMetrics()`  [INFERRED]
  graphify-out/memory/conv_20261216_9483b86c.md → frontend/src/studio/FallingNotesStage.jsx
- `Klawisz: Nauka gry na pianinie z Casio LK-280` --same_product_as--> `Klawisz (Casio LK-280 Piano Learning Studio)`  [INFERRED]
  frontend/index.html → README.md
- `Ethical Habit Engineering vs Dark Patterns` --guides_design_of--> `Klawisz (Casio LK-280 Piano Learning Studio)`  [EXTRACTED]
  docs/ARTYKUL_MECHANIZMY_UZALEZNIAJACE_W_APLIKACJACH.md → README.md
- `Klawisz (Casio LK-280 Piano Learning Studio)` --documented_by--> `Anatomia nawyku w kodzie: 8 algorytmow retencyjnych`  [EXTRACTED]
  README.md → docs/ARTYKUL_MECHANIZMY_UZALEZNIAJACE_W_APLIKACJACH.md
- `FallingNotesStage()` --calls--> `buildKeyboardLayout()`  [EXTRACTED]
  frontend/src/studio/FallingNotesStage.jsx → frontend/src/utils/musicTheory.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Eight Client-Side Retention Engines in Klawisz** — frontend_src_retention_fsrsengine, frontend_src_retention_habitengine, frontend_src_retention_rhythmscoring, frontend_src_retention_rewardengine, frontend_src_retention_glicko2engine, frontend_src_retention_practiceddaengine, frontend_src_retention_questengine, frontend_src_retention_recommenderbandit [EXTRACTED 1.00]
- **Core Functional Modules of Klawisz** — readme_klawisz, readme_studio_synthesia, readme_course_mode, readme_song_library, readme_mastery_counter, readme_retention_mechanisms, readme_youtube_ai_converter [EXTRACTED 1.00]
- **Scientific & Behavioral Foundations of Klawisz Retention** — docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_hooked_rpe, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_schultz_1997_rpe, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_kahneman_tversky_1979, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_ye_2022_fsrs, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_lally_2010_habits, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_clark_2009_near_miss, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_csikszentmihalyi_1990_flow, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_yancey_settles_2020_bandit [INFERRED 0.95]
- **Core Retention & Daily Engagement Loop** — frontend_src_retention_fsrsengine, frontend_src_retention_habitengine, frontend_src_retention_rewardengine, frontend_src_retention_questengine, frontend_src_retention_recommenderbandit [INFERRED 0.95]
- **Studio Rhythm Gameplay & Weak-Spot Flow Loop** — frontend_src_retention_rhythmscoring, frontend_src_studio_fallingnotesstage, frontend_src_views_studioview, docs_specs_03_scorev2_fever_led_wave_casio_led_wave, frontend_src_retention_practiceddaengine [INFERRED 0.95]
- **Adaptive Trainer & Challenge Modes** — frontend_src_views_courseview, frontend_src_retention_fsrsengine, frontend_src_retention_glicko2engine, docs_specs_05_piano_storm_glicko2_lichess_buckets, docs_specs_05_piano_storm_glicko2_storm_streak_modes [INFERRED 0.95]

## Communities (32 total, 2 thin omitted)

### Community 0 - "server.py"
Cohesion: 0.05
Nodes (33): api_delete_library_song(), api_download_midi(), api_get_library_song(), api_health(), api_job_status(), api_list_library(), api_transcribe_upload(), api_transcribe_youtube() (+25 more)

### Community 1 - "FallingNotesStage.jsx"
Cohesion: 0.17
Nodes (17): casioMidi.js (playVictoryLedWave), Clark et al. (2009) - Near-Misses Enhance Motivation (Neuron), ScoreV2 (osu!lazer), Timing Windows, Fever/Overdrive, Ghost PB & LED Wave, Fever & Overdrive Multipliers (x2/x3/x4), Live Ghost PB Delta & Grades (SS-C), osu!lazer ScoreV2 (Accuracy^5), StepMania Timing Windows, getStageThemePalette() (+9 more)

### Community 2 - "StudioView.jsx"
Cohesion: 0.20
Nodes (14): Weak-Spot Auto-Loop & Auto-Tempo Flow (DDA), casioMidi.js (playVictoryLedWave), Auto-Tempo Ramp DDA State Machine (evaluateLoopDdaStep), Weak-Spot Bar Clustering (detectWeakSpotRange), bucketMistakesForTimeline(), DDA_MAX_TEMPO, DDA_MIN_TEMPO, DDA_STEP (+6 more)

### Community 3 - "masteryTracker.js"
Cohesion: 0.09
Nodes (32): Lally et al. (2010) - Habit Formation in the Real World (66-day curve), Streak, Streak Freeze, EMA Habit Strength & 365d Heatmap, Habit Strength Exponential Smoothing (EMA), 365-Day Activity Heatmap (5 Intensity Levels), MasteryModal(), addDays(), applyAutomaticStreakFreeze(), buildHeatmapGrid() (+24 more)

### Community 4 - "App.jsx"
Cohesion: 0.08
Nodes (51): Daily Quests (Zeigarnik Effect, Endowed Progress & XP), Pseudo-Random Distribution (PRD) Soft Pity, Deterministic 3-Tier Daily Quest Generator, storage.js (klawisz_quests_v1), XP & Level Progression Curve, App(), NAV_ITEMS, parseRouteFromHash() (+43 more)

### Community 5 - "GitHub Pages CI/CD Deployment"
Cohesion: 0.06
Nodes (35): defaults, runs-on, steps, concurrency, cancel-in-progress, group, run, environment (+27 more)

### Community 6 - "Casio LK-280 Web MIDI Controller"
Cohesion: 0.19
Nodes (3): CasioMidiController, isCasioName(), isSoftwareSynthName()

### Community 7 - "Frontend Package & Vite Config"
Cohesion: 0.08
Nodes (30): dependencies, lucide-react@^1.47.0, react@^19.2.5, react-dom@^19.2.5, devDependencies, storybook@^11.0.6, @storybook/addon-a11y@^11.0.6, @storybook/addon-docs@^11.0.6 (+22 more)

### Community 8 - "Klawisz (Casio LK-280 Piano Learning Studio)"
Cohesion: 0.05
Nodes (28): Anatomia nawyku w kodzie: 8 algorytmow retencyjnych, Hooked Loop & Reward Prediction Error (RPE), Schultz, Dayan & Montague (1997) - Neural Substrate of Prediction and Reward, Spec 01: FSRS Spaced Repetition, Spec 02: Daily Streak, Streak Freeze, EMA & 365-Day Heatmap, Spec 03: Rhythm Game Dopamine Loop (ScoreV2, Fever, LED Wave), Spec 04: Variable Rewards (PRD + Habitica Drop) & Unlockables, Spec 05: Piano Storm / Streak & Adaptive Glicko-2 Rating (+20 more)

### Community 9 - "Casio 61-Key Smart Arranger"
Cohesion: 0.19
Nodes (9): arrange_for_casio_lk280(), _assign_fingerings(), _clean_raw_notes(), estimate_bpm(), fit_to_casio_61(), _group_chords(), _limit_polyphony(), _quantize_notes() (+1 more)

### Community 10 - "retention.test.mjs"
Cohesion: 0.06
Nodes (66): Csikszentmihalyi (1990) - Flow Theory, FSRS Spaced Repetition (DSR Model), Chord Storm / No-Error Streak & Glicko-2 Rating, Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion, X-Algorithm Song Ranker & Sleeping, Recovering Bandit, Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit, Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS), FSRS-4.5/5 DSR + HLR Algorithm (+58 more)

### Community 12 - "Casio SMF MIDI File Writer"
Cohesion: 0.33
Nodes (5): _build_track(), _chunk(), _encode_vlq(), _meta_text(), notes_to_casio_midi()

### Community 13 - "Q: Implemented Piano Studio Atelier v2 1:1 across all 10 screens + 1440x900 Pixel-Perfect Live QA"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Implemented Piano Studio Atelier v2 1:1 across all 10 screens + 1440x900 Pixel-Perfect Live QA, Source Nodes

### Community 14 - "organisms/index.jsx"
Cohesion: 0.17
Nodes (32): Buttons(), FormControls(), PianoKeyStates(), StatusAndMemoryMeters(), Button(), Input(), MemoryMeter(), PianoKey() (+24 more)

### Community 15 - "Head of Design Audit & Design System Blueprint — Klawisz Piano Studio"
Cohesion: 0.22
Nodes (8): 1. Complete Screen Inventory of the Current Application, 2. Head of Design UX/UI Critique (Current App Flaws), 3. Design System Benchmark & Selection, 4. Atomic Design System Architecture, Critical Issues (P0 — Directly Harm Practice Flow & Retention), Head of Design Audit & Design System Blueprint — Klawisz Piano Studio, High-Impact Polish Issues (P1 — Craft & System Consistency), Why **Klawisz Resonance** (Radix Themes + Radix Colors 12-Step APCA + Spotify Encore Ergonomics) Wins

### Community 16 - "Foundations.stories.jsx"
Cohesion: 0.36
Nodes (5): ATELIER_NEUTRALS, ATELIER_SIGNALS, RADII, SPACING, TYPOGRAPHY

### Community 17 - "rewardEngine.js"
Cohesion: 0.21
Nodes (12): pianoSynth.js (6 Web Audio Synthesizer Voices), Pseudo-Random Distribution (PRD) & Habitica Variable Drops, Habitica Drop Bonus & Daily Cap (3/day), RewardsModal(), BASE_PRD_C, BASE_PRD_TARGET_PROB, computePrdConstant(), DAILY_DROP_CAP (+4 more)

### Community 18 - "Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?, Source Nodes

### Community 19 - "Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo"
Cohesion: 0.05
Nodes (40): 1. Design FigCraft (otwarty na ekranie), 1. Najwyżej oceniane skille anti-AI-slop z GitHuba, które zastosowałem, 1. Wdrożone pliki (1:1 względem 10 ekranów z FigCraft), 2. Co konkretnie wyrzuciłem z v1 (eliminacja AI slopu), 2. Storybook & Atomic Design System, 3. Aplikacja React, Backend, konfiguracja i dokumentacja, 3. Nowa Archite, 4. Weryfikacja (+32 more)

### Community 20 - "songs.js"
Cohesion: 0.13
Nodes (18): ALL_LESSONS, COURSE_MODULES, POLISH_CAROLS, POLISH_HITS_CLASSIC, POLISH_HITS_MODERN, buildLeftAccomp(), buildSong(), compileTrack() (+10 more)

### Community 21 - "Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?, Source Nodes

### Community 22 - "casioMidi.js"
Cohesion: 0.21
Nodes (9): Daily Streak & Auto Streak Freeze, 6 Synth Voices, 5 Canvas Themes, Badges & Streak Freezes, pianoSynth, MidiModal(), casioMidi, DEFAULT_MIDI_SETTINGS, loadMidiSettings(), saveMidiSettings() (+1 more)

### Community 23 - "Q: Brand Rename: Klawisz -> Piano Studio across entire repository"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Brand Rename: Klawisz -> Piano Studio across entire repository, Source Nodes

### Community 24 - "Klawisz Atelier — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification"
Cohesion: 0.33
Nodes (5): 1. Highest-Starred GitHub Anti-AI-Slop Skills Applied, 2. Bezlitosny audyt v1 (co było AI slopem i jak zostało usunięte), 3. Nowa Architektura Informacji (Ritual-First Instrument IA), 4. Spis wszystkich 10 ekranów w nowym dokumencie FigCraft, Piano Studio — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification

### Community 25 - "Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens, Source Nodes

### Community 26 - "Q: Polish repertoire expansion 1966-2026 and grouped Repertuar view"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Polish repertoire expansion 1966-2026 and grouped Repertuar view, Source Nodes

### Community 27 - "musicTheory.js"
Cohesion: 0.18
Nodes (11): BLACK_SEMITONES, buildKeyboardLayout(), isBlackKey(), MIDI_TO_QWERTY_HINT, NAMES_INTL, NAMES_PL, NAMES_SOLFEGE, PIANO_88_MAX (+3 more)

### Community 28 - "midiParser.js"
Cohesion: 0.31
Nodes (9): fit61(), parseMidiArrayBuffer(), readUint16(), readUint32(), readVLQ(), CASIO_61_MAX, CASIO_61_MIN, formatTime() (+1 more)

### Community 29 - "Q: Full-width edge-to-edge Studio piano stage"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Full-width edge-to-edge Studio piano stage, Source Nodes

### Community 31 - "Q: Fix Studio piano keys clipped on HiDPI and laptop viewports"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Fix Studio piano keys clipped on HiDPI and laptop viewports, Source Nodes

## Knowledge Gaps
- **37 isolated node(s):** `Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion`, `Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS)`, `Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit`, `Clark et al. (2009) - Near-Misses Enhance Motivation (Neuron)`, `Csikszentmihalyi (1990) - Flow Theory` (+32 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 246 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Work-memory lessons

**Preferred sources** — corroborated by past sessions; start here.
- `App.jsx` (2× useful, score=1.998325088)
- `App()` (2× useful, score=1.995139205)
- `MasteryModal()` (2× useful, score=1.995139205)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `organisms/index.jsx` to `FallingNotesStage.jsx`, `StudioView.jsx`, `masteryTracker.js`, `App.jsx`, `Frontend Package & Vite Config`, `retention.test.mjs`, `Foundations.stories.jsx`, `rewardEngine.js`, `casioMidi.js`, `midiParser.js`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `App()` (e.g. with `parseRouteFromHash()` and `loadBanditState()`) actually correct?**
  _`App()` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion`, `Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS)`, `Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit` to the rest of the system?**
  _37 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `server.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05359831376091539 - nodes in this community are weakly interconnected._
- **Why does `Sleeping, Recovering Bandit (Duolingo KDD 2020)` connect `retention.test.mjs` to `Klawisz (Casio LK-280 Piano Learning Studio)`, `casioMidi.js`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `masteryTracker.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08944793850454227 - nodes in this community are weakly interconnected._
- **Why does `computeKeyboardMetrics()` connect `FallingNotesStage.jsx` to `Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._