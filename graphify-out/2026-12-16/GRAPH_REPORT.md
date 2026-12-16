# Graph Report - Piano  (2026-12-16)

## Corpus Check
- 73 files · ~86,706 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .bat 1)

## Summary
- 654 nodes · 1439 edges · 24 communities (22 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b98d0da`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- server.py
- StudioView.jsx
- preview.jsx
- masteryTracker.js
- React App Shell & Retention Wiring
- GitHub Pages CI/CD Deployment
- Casio LK-280 Web MIDI Controller
- Frontend Package & Vite Config
- Klawisz (Casio LK-280 Piano Learning Studio)
- Casio 61-Key Smart Arranger
- CourseView.jsx
- Web Audio Acoustic Piano Synth
- Casio SMF MIDI File Writer
- Q: Implemented Piano Studio Atelier v2 1:1 across all 10 screens + 1440x900 Pixel-Perfect Live QA
- organisms/index.jsx
- Head of Design Audit & Design System Blueprint — Klawisz Piano Studio
- Foundations.stories.jsx
- Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?
- Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo
- Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?
- Q: Brand Rename: Klawisz -> Piano Studio across entire repository
- Klawisz Atelier — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification
- Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens
- songs.js

## God Nodes (most connected - your core abstractions)
1. `App()` - 32 edges
2. `MasteryTracker` - 25 edges
3. `CasioMidiController` - 25 edges
4. `react` - 22 edges
5. `StudioView()` - 17 edges
6. `AcousticPianoSynth` - 15 edges
7. `reviewCard()` - 15 edges
8. `CourseView()` - 14 edges
9. `getMemoryStatus()` - 14 edges
10. `getTodayKey()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Klawisz: Nauka gry na pianinie z Casio LK-280` --same_product_as--> `Klawisz (Casio LK-280 Piano Learning Studio)`  [INFERRED]
  frontend/index.html → README.md
- `Ethical Habit Engineering vs Dark Patterns` --guides_design_of--> `Klawisz (Casio LK-280 Piano Learning Studio)`  [EXTRACTED]
  docs/ARTYKUL_MECHANIZMY_UZALEZNIAJACE_W_APLIKACJACH.md → README.md
- `Klawisz (Casio LK-280 Piano Learning Studio)` --documented_by--> `Anatomia nawyku w kodzie: 8 algorytmow retencyjnych`  [EXTRACTED]
  README.md → docs/ARTYKUL_MECHANIZMY_UZALEZNIAJACE_W_APLIKACJACH.md
- `App()` --calls--> `MidiModal()`  [EXTRACTED]
  frontend/src/App.jsx → frontend/src/components/MidiModal.jsx
- `App()` --calls--> `selectRecoveringBanditTrigger()`  [EXTRACTED]
  frontend/src/App.jsx → frontend/src/retention/recommenderBandit.js

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Eight Client-Side Retention Engines in Klawisz** — frontend_src_retention_fsrsengine, frontend_src_retention_habitengine, frontend_src_retention_rhythmscoring, frontend_src_retention_rewardengine, frontend_src_retention_glicko2engine, frontend_src_retention_practiceddaengine, frontend_src_retention_questengine, frontend_src_retention_recommenderbandit [EXTRACTED 1.00]
- **Core Functional Modules of Klawisz** — readme_klawisz, readme_studio_synthesia, readme_course_mode, readme_song_library, readme_mastery_counter, readme_retention_mechanisms, readme_youtube_ai_converter [EXTRACTED 1.00]
- **Scientific & Behavioral Foundations of Klawisz Retention** — docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_hooked_rpe, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_schultz_1997_rpe, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_kahneman_tversky_1979, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_ye_2022_fsrs, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_lally_2010_habits, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_clark_2009_near_miss, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_csikszentmihalyi_1990_flow, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_yancey_settles_2020_bandit [INFERRED 0.95]
- **Core Retention & Daily Engagement Loop** — frontend_src_retention_fsrsengine, frontend_src_retention_habitengine, frontend_src_retention_rewardengine, frontend_src_retention_questengine, frontend_src_retention_recommenderbandit [INFERRED 0.95]
- **Studio Rhythm Gameplay & Weak-Spot Flow Loop** — frontend_src_retention_rhythmscoring, frontend_src_studio_fallingnotesstage, frontend_src_views_studioview, docs_specs_03_scorev2_fever_led_wave_casio_led_wave, frontend_src_retention_practiceddaengine [INFERRED 0.95]
- **Adaptive Trainer & Challenge Modes** — frontend_src_views_courseview, frontend_src_retention_fsrsengine, frontend_src_retention_glicko2engine, docs_specs_05_piano_storm_glicko2_lichess_buckets, docs_specs_05_piano_storm_glicko2_storm_streak_modes [INFERRED 0.95]

## Communities (24 total, 2 thin omitted)

### Community 0 - "server.py"
Cohesion: 0.05
Nodes (33): api_delete_library_song(), api_download_midi(), api_get_library_song(), api_health(), api_job_status(), api_list_library(), api_transcribe_upload(), api_transcribe_youtube() (+25 more)

### Community 1 - "StudioView.jsx"
Cohesion: 0.05
Nodes (70): casioMidi.js (playVictoryLedWave), Clark et al. (2009) - Near-Misses Enhance Motivation (Neuron), pianoSynth.js (6 Web Audio Synthesizer Voices), Pseudo-Random Distribution (PRD) & Habitica Variable Drops, ScoreV2 (osu!lazer), Timing Windows, Fever/Overdrive, Ghost PB & LED Wave, Weak-Spot Auto-Loop & Auto-Tempo Flow (DDA), casioMidi.js (playVictoryLedWave), Fever & Overdrive Multipliers (x2/x3/x4) (+62 more)

### Community 3 - "masteryTracker.js"
Cohesion: 0.10
Nodes (27): Lally et al. (2010) - Habit Formation in the Real World (66-day curve), Streak, Streak Freeze, EMA Habit Strength & 365d Heatmap, Habit Strength Exponential Smoothing (EMA), 365-Day Activity Heatmap (5 Intensity Levels), MasteryModal(), addDays(), applyAutomaticStreakFreeze(), buildHeatmapGrid() (+19 more)

### Community 4 - "React App Shell & Retention Wiring"
Cohesion: 0.08
Nodes (50): Daily Quests (Zeigarnik Effect, Endowed Progress & XP), Pseudo-Random Distribution (PRD) Soft Pity, Deterministic 3-Tier Daily Quest Generator, storage.js (klawisz_quests_v1), XP & Level Progression Curve, App(), NAV_ITEMS, parseRouteFromHash() (+42 more)

### Community 5 - "GitHub Pages CI/CD Deployment"
Cohesion: 0.06
Nodes (35): defaults, runs-on, steps, concurrency, cancel-in-progress, group, run, environment (+27 more)

### Community 6 - "Casio LK-280 Web MIDI Controller"
Cohesion: 0.16
Nodes (6): CasioMidiController, DEFAULT_MIDI_SETTINGS, isCasioName(), isSoftwareSynthName(), loadMidiSettings(), saveMidiSettings()

### Community 7 - "Frontend Package & Vite Config"
Cohesion: 0.08
Nodes (30): dependencies, lucide-react@^1.47.0, react@^19.2.5, react-dom@^19.2.5, devDependencies, storybook@^11.0.6, @storybook/addon-a11y@^11.0.6, @storybook/addon-docs@^11.0.6 (+22 more)

### Community 8 - "Klawisz (Casio LK-280 Piano Learning Studio)"
Cohesion: 0.05
Nodes (31): Anatomia nawyku w kodzie: 8 algorytmow retencyjnych, Hooked Loop & Reward Prediction Error (RPE), Schultz, Dayan & Montague (1997) - Neural Substrate of Prediction and Reward, Spec 01: FSRS Spaced Repetition, Spec 02: Daily Streak, Streak Freeze, EMA & 365-Day Heatmap, Daily Streak & Auto Streak Freeze, Spec 03: Rhythm Game Dopamine Loop (ScoreV2, Fever, LED Wave), Spec 04: Variable Rewards (PRD + Habitica Drop) & Unlockables (+23 more)

### Community 9 - "Casio 61-Key Smart Arranger"
Cohesion: 0.19
Nodes (9): arrange_for_casio_lk280(), _assign_fingerings(), _clean_raw_notes(), estimate_bpm(), fit_to_casio_61(), _group_chords(), _limit_polyphony(), _quantize_notes() (+1 more)

### Community 10 - "CourseView.jsx"
Cohesion: 0.06
Nodes (65): Csikszentmihalyi (1990) - Flow Theory, FSRS Spaced Repetition (DSR Model), Chord Storm / No-Error Streak & Glicko-2 Rating, Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion, X-Algorithm Song Ranker & Sleeping, Recovering Bandit, Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit, Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS), FSRS-4.5/5 DSR + HLR Algorithm (+57 more)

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

### Community 18 - "Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?, Source Nodes

### Community 19 - "Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo"
Cohesion: 0.12
Nodes (16): 1. Design FigCraft (otwarty na ekranie), 1. Najwyżej oceniane skille anti-AI-slop z GitHuba, które zastosowałem, 2. Co konkretnie wyrzuciłem z v1 (eliminacja AI slopu), 2. Storybook & Atomic Design System, 3. Aplikacja React, Backend, konfiguracja i dokumentacja, 3. Nowa Archite, 4. Weryfikacja, Conversation Memory (2026-12-16 · 9483b86c) (+8 more)

### Community 21 - "Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?, Source Nodes

### Community 23 - "Q: Brand Rename: Klawisz -> Piano Studio across entire repository"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Brand Rename: Klawisz -> Piano Studio across entire repository, Source Nodes

### Community 24 - "Klawisz Atelier — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification"
Cohesion: 0.33
Nodes (5): 1. Highest-Starred GitHub Anti-AI-Slop Skills Applied, 2. Bezlitosny audyt v1 (co było AI slopem i jak zostało usunięte), 3. Nowa Architektura Informacji (Ritual-First Instrument IA), 4. Spis wszystkich 10 ekranów w nowym dokumencie FigCraft, Piano Studio — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification

### Community 25 - "Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens, Source Nodes

### Community 26 - "songs.js"
Cohesion: 0.39
Nodes (6): POLISH_CAROLS, buildSong(), compileTrack(), CURATED_SONGS, SONG_CATEGORIES, noteToMidi()

## Knowledge Gaps
- **37 isolated node(s):** `Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion`, `Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS)`, `Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit`, `Clark et al. (2009) - Near-Misses Enhance Motivation (Neuron)`, `Csikszentmihalyi (1990) - Flow Theory` (+32 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 216 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Work-memory lessons

**Preferred sources** — corroborated by past sessions; start here.
- `App()` (2× useful, score=1.997092415) _(code changed — re-verify)_
- `MasteryModal()` (2× useful, score=1.997092415)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `organisms/index.jsx` to `StudioView.jsx`, `masteryTracker.js`, `React App Shell & Retention Wiring`, `Frontend Package & Vite Config`, `CourseView.jsx`, `Foundations.stories.jsx`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `App()` (e.g. with `parseRouteFromHash()` and `loadBanditState()`) actually correct?**
  _`App()` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion`, `Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS)`, `Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit` to the rest of the system?**
  _37 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `server.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05359831376091539 - nodes in this community are weakly interconnected._
- **Why does `Sleeping, Recovering Bandit (Duolingo KDD 2020)` connect `Klawisz (Casio LK-280 Piano Learning Studio)` to `CourseView.jsx`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `StudioView.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.051189400782896716 - nodes in this community are weakly interconnected._
- **Should `masteryTracker.js` be split into smaller, more focused modules?**
  _Cohesion score 0.0975177304964539 - nodes in this community are weakly interconnected._