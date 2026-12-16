# Graph Report - Piano  (2026-12-16)

## Corpus Check
- 73 files · ~87,189 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .bat 1)

## Summary
- 659 nodes · 1444 edges · 29 communities (27 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b98d0da`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- server.py
- FallingNotesStage.jsx
- preview.jsx
- masteryTracker.js
- App.jsx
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
- fsrsEngine.js
- Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?
- Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo
- retention.test.mjs
- Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?
- StudioView.jsx
- Q: Brand Rename: Klawisz -> Piano Studio across entire repository
- Klawisz Atelier — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification
- Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens
- rewardEngine.js
- rhythmScoring.js
- questEngine.js

## God Nodes (most connected - your core abstractions)
1. `App()` - 32 edges
2. `MasteryTracker` - 25 edges
3. `CasioMidiController` - 25 edges
4. `react` - 22 edges
5. `StudioView()` - 17 edges
6. `AcousticPianoSynth` - 15 edges
7. `reviewCard()` - 15 edges
8. `getMemoryStatus()` - 14 edges
9. `CourseView()` - 14 edges
10. `getTodayKey()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Klawisz: Nauka gry na pianinie z Casio LK-280` --same_product_as--> `Klawisz (Casio LK-280 Piano Learning Studio)`  [INFERRED]
  frontend/index.html → README.md
- `Ethical Habit Engineering vs Dark Patterns` --guides_design_of--> `Klawisz (Casio LK-280 Piano Learning Studio)`  [EXTRACTED]
  docs/ARTYKUL_MECHANIZMY_UZALEZNIAJACE_W_APLIKACJACH.md → README.md
- `App()` --indirect_call--> `loadQuestsState()`  [INFERRED]
  frontend/src/App.jsx → frontend/src/utils/storage.js
- `Klawisz (Casio LK-280 Piano Learning Studio)` --documented_by--> `Anatomia nawyku w kodzie: 8 algorytmow retencyjnych`  [EXTRACTED]
  README.md → docs/ARTYKUL_MECHANIZMY_UZALEZNIAJACE_W_APLIKACJACH.md
- `_startup_warmup()` --indirect_call--> `ensure_onnx_model()`  [INFERRED]
  backend/server.py → backend/transcriber.py

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Eight Client-Side Retention Engines in Klawisz** — frontend_src_retention_fsrsengine, frontend_src_retention_habitengine, frontend_src_retention_rhythmscoring, frontend_src_retention_rewardengine, frontend_src_retention_glicko2engine, frontend_src_retention_practiceddaengine, frontend_src_retention_questengine, frontend_src_retention_recommenderbandit [EXTRACTED 1.00]
- **Core Functional Modules of Klawisz** — readme_klawisz, readme_studio_synthesia, readme_course_mode, readme_song_library, readme_mastery_counter, readme_retention_mechanisms, readme_youtube_ai_converter [EXTRACTED 1.00]
- **Scientific & Behavioral Foundations of Klawisz Retention** — docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_hooked_rpe, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_schultz_1997_rpe, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_kahneman_tversky_1979, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_ye_2022_fsrs, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_lally_2010_habits, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_clark_2009_near_miss, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_csikszentmihalyi_1990_flow, docs_artykul_mechanizmy_uzalezniajace_w_aplikacjach_yancey_settles_2020_bandit [INFERRED 0.95]
- **Core Retention & Daily Engagement Loop** — frontend_src_retention_fsrsengine, frontend_src_retention_habitengine, frontend_src_retention_rewardengine, frontend_src_retention_questengine, frontend_src_retention_recommenderbandit [INFERRED 0.95]
- **Studio Rhythm Gameplay & Weak-Spot Flow Loop** — frontend_src_retention_rhythmscoring, frontend_src_studio_fallingnotesstage, frontend_src_views_studioview, docs_specs_03_scorev2_fever_led_wave_casio_led_wave, frontend_src_retention_practiceddaengine [INFERRED 0.95]
- **Adaptive Trainer & Challenge Modes** — frontend_src_views_courseview, frontend_src_retention_fsrsengine, frontend_src_retention_glicko2engine, docs_specs_05_piano_storm_glicko2_lichess_buckets, docs_specs_05_piano_storm_glicko2_storm_streak_modes [INFERRED 0.95]

## Communities (29 total, 2 thin omitted)

### Community 0 - "server.py"
Cohesion: 0.05
Nodes (33): api_delete_library_song(), api_download_midi(), api_get_library_song(), api_health(), api_job_status(), api_list_library(), api_transcribe_upload(), api_transcribe_youtube() (+25 more)

### Community 1 - "FallingNotesStage.jsx"
Cohesion: 0.09
Nodes (34): casioMidi.js (playVictoryLedWave), Clark et al. (2009) - Near-Misses Enhance Motivation (Neuron), ScoreV2 (osu!lazer), Timing Windows, Fever/Overdrive, Ghost PB & LED Wave, Daily Streak & Auto Streak Freeze, 6 Synth Voices, 5 Canvas Themes, Badges & Streak Freezes, pianoSynth, casioMidi, fit61() (+26 more)

### Community 3 - "masteryTracker.js"
Cohesion: 0.08
Nodes (35): Lally et al. (2010) - Habit Formation in the Real World (66-day curve), Streak, Streak Freeze, EMA Habit Strength & 365d Heatmap, Habit Strength Exponential Smoothing (EMA), 365-Day Activity Heatmap (5 Intensity Levels), MasteryModal(), formatQuestValue(), QuestsBar(), addDays() (+27 more)

### Community 4 - "App.jsx"
Cohesion: 0.17
Nodes (24): App(), NAV_ITEMS, parseRouteFromHash(), MidiModal(), DEFAULT_PREFS, DEFAULT_PROGRESS, GRADE_RANK, loadBanditState() (+16 more)

### Community 5 - "GitHub Pages CI/CD Deployment"
Cohesion: 0.06
Nodes (35): defaults, runs-on, steps, concurrency, cancel-in-progress, group, run, environment (+27 more)

### Community 6 - "Casio LK-280 Web MIDI Controller"
Cohesion: 0.15
Nodes (7): CasioMidiController, DEFAULT_MIDI_SETTINGS, isCasioName(), isSoftwareSynthName(), loadMidiSettings(), saveMidiSettings(), masteryTracker

### Community 7 - "Frontend Package & Vite Config"
Cohesion: 0.08
Nodes (30): dependencies, lucide-react@^1.47.0, react@^19.2.5, react-dom@^19.2.5, devDependencies, storybook@^11.0.6, @storybook/addon-a11y@^11.0.6, @storybook/addon-docs@^11.0.6 (+22 more)

### Community 8 - "Klawisz (Casio LK-280 Piano Learning Studio)"
Cohesion: 0.05
Nodes (30): Anatomia nawyku w kodzie: 8 algorytmow retencyjnych, Hooked Loop & Reward Prediction Error (RPE), Schultz, Dayan & Montague (1997) - Neural Substrate of Prediction and Reward, Spec 01: FSRS Spaced Repetition, Spec 02: Daily Streak, Streak Freeze, EMA & 365-Day Heatmap, Spec 03: Rhythm Game Dopamine Loop (ScoreV2, Fever, LED Wave), Spec 04: Variable Rewards (PRD + Habitica Drop) & Unlockables, Spec 05: Piano Storm / Streak & Adaptive Glicko-2 Rating (+22 more)

### Community 9 - "Casio 61-Key Smart Arranger"
Cohesion: 0.19
Nodes (9): arrange_for_casio_lk280(), _assign_fingerings(), _clean_raw_notes(), estimate_bpm(), fit_to_casio_61(), _group_chords(), _limit_polyphony(), _quantize_notes() (+1 more)

### Community 10 - "CourseView.jsx"
Cohesion: 0.10
Nodes (30): Csikszentmihalyi (1990) - Flow Theory, Chord Storm / No-Error Streak & Glicko-2 Rating, Glicko-2 Rating Update (Illinois Iteration), Lichess Difficulty Buckets (950-2050), storage.js (klawisz_glicko_v1), ALL_LESSONS, COURSE_MODULES, POLISH_CAROLS (+22 more)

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

### Community 17 - "fsrsEngine.js"
Cohesion: 0.15
Nodes (22): FSRS Spaced Repetition (DSR Model), Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion, Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS), FSRS-4.5/5 DSR + HLR Algorithm, Power-Law Retrievability Curve R(t, S), storage.js (klawisz_fsrs_v1), Multi-Signal Song Ranker with Diversity Penalty, clamp() (+14 more)

### Community 18 - "Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?, Source Nodes

### Community 19 - "Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo"
Cohesion: 0.09
Nodes (21): 1. Design FigCraft (otwarty na ekranie), 1. Najwyżej oceniane skille anti-AI-slop z GitHuba, które zastosowałem, 1. Wdrożone pliki (1:1 względem 10 ekranów z FigCraft), 2. Co konkretnie wyrzuciłem z v1 (eliminacja AI slopu), 2. Storybook & Atomic Design System, 3. Aplikacja React, Backend, konfiguracja i dokumentacja, 3. Nowa Archite, 4. Weryfikacja (+13 more)

### Community 20 - "retention.test.mjs"
Cohesion: 0.22
Nodes (15): X-Algorithm Song Ranker & Sleeping, Recovering Bandit, Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit, storage.js (klawisz_bandit_v1), getMemoryStatus(), getRustingSongs(), getZeigarnikHook(), BANDIT_ARMS, computeRecoveringArmScore() (+7 more)

### Community 21 - "Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?, Source Nodes

### Community 22 - "StudioView.jsx"
Cohesion: 0.16
Nodes (18): Weak-Spot Auto-Loop & Auto-Tempo Flow (DDA), casioMidi.js (playVictoryLedWave), Auto-Tempo Ramp DDA State Machine (evaluateLoopDdaStep), Weak-Spot Bar Clustering (detectWeakSpotRange), RewardsModal(), bucketMistakesForTimeline(), DDA_MAX_TEMPO, DDA_MIN_TEMPO (+10 more)

### Community 23 - "Q: Brand Rename: Klawisz -> Piano Studio across entire repository"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Brand Rename: Klawisz -> Piano Studio across entire repository, Source Nodes

### Community 24 - "Klawisz Atelier — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification"
Cohesion: 0.33
Nodes (5): 1. Highest-Starred GitHub Anti-AI-Slop Skills Applied, 2. Bezlitosny audyt v1 (co było AI slopem i jak zostało usunięte), 3. Nowa Architektura Informacji (Ritual-First Instrument IA), 4. Spis wszystkich 10 ekranów w nowym dokumencie FigCraft, Piano Studio — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification

### Community 25 - "Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens, Source Nodes

### Community 26 - "rewardEngine.js"
Cohesion: 0.17
Nodes (13): pianoSynth.js (6 Web Audio Synthesizer Voices), Pseudo-Random Distribution (PRD) & Habitica Variable Drops, Habitica Drop Bonus & Daily Cap (3/day), Pseudo-Random Distribution (PRD) Soft Pity, Deterministic 3-Tier Daily Quest Generator, BASE_PRD_C, BASE_PRD_TARGET_PROB, computePrdConstant() (+5 more)

### Community 27 - "rhythmScoring.js"
Cohesion: 0.15
Nodes (14): Fever & Overdrive Multipliers (x2/x3/x4), Live Ghost PB Delta & Grades (SS-C), osu!lazer ScoreV2 (Accuracy^5), StepMania Timing Windows, createFsrsCard(), gradeFromPractice(), computePbDelta(), computeScoreV2() (+6 more)

### Community 28 - "questEngine.js"
Cohesion: 0.20
Nodes (13): Daily Quests (Zeigarnik Effect, Endowed Progress & XP), storage.js (klawisz_quests_v1), XP & Level Progression Curve, applyQuestProgress(), createDefaultQuestsState(), generateDailyQuests(), hashDateKey(), LEVEL_TITLES (+5 more)

## Knowledge Gaps
- **37 isolated node(s):** `Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion`, `Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS)`, `Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit`, `Clark et al. (2009) - Near-Misses Enhance Motivation (Neuron)`, `Csikszentmihalyi (1990) - Flow Theory` (+32 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 220 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Work-memory lessons

**Preferred sources** — corroborated by past sessions; start here.
- `App.jsx` (2× useful, score=1.99969998)
- `App()` (2× useful, score=1.996511904)
- `MasteryModal()` (2× useful, score=1.996511904)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `organisms/index.jsx` to `FallingNotesStage.jsx`, `masteryTracker.js`, `App.jsx`, `Frontend Package & Vite Config`, `CourseView.jsx`, `Foundations.stories.jsx`, `retention.test.mjs`, `StudioView.jsx`, `rewardEngine.js`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `App()` (e.g. with `parseRouteFromHash()` and `loadBanditState()`) actually correct?**
  _`App()` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion`, `Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS)`, `Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit` to the rest of the system?**
  _37 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `server.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05359831376091539 - nodes in this community are weakly interconnected._
- **Why does `Sleeping, Recovering Bandit (Duolingo KDD 2020)` connect `Klawisz (Casio LK-280 Piano Learning Studio)` to `FallingNotesStage.jsx`, `retention.test.mjs`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `FallingNotesStage.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09358974358974359 - nodes in this community are weakly interconnected._
- **Should `masteryTracker.js` be split into smaller, more focused modules?**
  _Cohesion score 0.0822746521476104 - nodes in this community are weakly interconnected._