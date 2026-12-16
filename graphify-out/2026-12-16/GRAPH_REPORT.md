# Graph Report - Piano  (2026-12-16)

## Corpus Check
- 94 files · ~135,423 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 4, .bat 1)

## Summary
- 839 nodes · 1754 edges · 54 communities (53 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 23 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3a0dedfc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- server.py
- Q: Odkrywaj Reels feed showing peeking previous and next cards above and below
- Turn 12: i dodaj mi otwor różowa pantera i inne bardzo znane utowry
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
- Q: Casio keyboard audio routing in Demo mode and browser Back history navigation
- Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?
- Conversation Memory (2026-12-16 · 9483b86c)
- songs.js
- Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?
- reelsFeedEngine.js
- Q: Brand Rename: Klawisz -> Piano Studio across entire repository
- Klawisz Atelier — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification
- Q: Klawisz Atelier v2 Anti-AI-Slop Design System, Ritual-First IA & All 10 FigCraft Screens
- Q: Polish repertoire expansion 1966-2026 and grouped Repertuar view
- Turn 2: zmien nazwe na inna z Piano
- Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo
- Q: Full-width edge-to-edge Studio piano stage
- Turn 3: wdróż mi wszsytkie zmiany które zaprojektowałeś w nowym dsignie zakoduj mi to ale pamietaj
- Q: Fix Studio piano keys clipped on HiDPI and laptop viewports
- Turn 6: dodaj mi takie utwory marka grechuty jak dni ktorych nie znamy, jeden osiem l jak zapomien
- Turn 10: ale zrób tak ze jak jest odsłuch to naciska te kalwisze na klawiaturze zeby dzwiek lecial
- Q: Restart same song from completion summary by pressing any piano note
- Turn 7: a zrób tak zeby to pianino było na cała szerokosc ekranu jak sie gra a nie ze jest takie w
- Q: Five Studio hand modes including single-hand with automatic opposite-hand accompaniment
- Q: Add Pink Panther and 29 world film/piano hits (202 songs total)
- Q: Odkrywaj Instagram/TikTok infinite-scroll Reels feed with real-time recommendation algorithm
- Turn 11: i dodaj mi otwor różowa pantera i inne bardzo znane utowry
- CourseView.jsx
- StudioView.jsx
- retention.test.mjs
- Q: Bar-drill repetition countdown HUD and Przejdź dalej bar stepping in Studio
- Turn 13: zrob mi taka zakladke jak jest na instagramie ze infinitive scrollingiem gdzie pojawiaja s
- fsrsEngine.js
- Turn 15: ale zrób tak zeby były widoczne i góry i nadole poprzednie i nastepny post /utwor na tej s
- Turn 16: daj mi taka opcje ze jak gram to mogde dac prawa lewa reka obie rece albo prawa z tym ze l
- Turn 18: jak pokazuje sie okineko ze juz sie zagrało to chce zeby jak sie nacisnie jakakolwiek nute
- Turn 4: wyslij ja n serwer
- FSRS Spaced Repetition (DSR Model)
- Turn 17: jak trenuje jakies takty to chce widziec ile jeszcze bede dany takt trenował niech bedzie
- FSRS-4.5/5 DSR + HLR Algorithm
- Turn 5: wyslij ja n serwer

## God Nodes (most connected - your core abstractions)
1. `App()` - 36 edges
2. `CasioMidiController` - 30 edges
3. `MasteryTracker` - 27 edges
4. `react` - 24 edges
5. `StudioView()` - 20 edges
6. `Conversation Memory (2026-12-16 · 9483b86c)` - 19 edges
7. `getMemoryStatus()` - 18 edges
8. `AcousticPianoSynth` - 15 edges
9. `reviewCard()` - 15 edges
10. `CourseView()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `Outcome & Project Changes` --references--> `computeKeyboardMetrics()`  [INFERRED]
  graphify-out/memory/conv_20261216_9483b86c.md → frontend/src/studio/FallingNotesStage.jsx
- `Klawisz: Nauka gry na pianinie z Casio LK-280` --same_product_as--> `Klawisz (Casio LK-280 Piano Learning Studio)`  [INFERRED]
  frontend/index.html → README.md
- `Ethical Habit Engineering vs Dark Patterns` --guides_design_of--> `Klawisz (Casio LK-280 Piano Learning Studio)`  [EXTRACTED]
  docs/ARTYKUL_MECHANIZMY_UZALEZNIAJACE_W_APLIKACJACH.md → README.md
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

## Communities (54 total, 1 thin omitted)

### Community 0 - "server.py"
Cohesion: 0.05
Nodes (33): api_delete_library_song(), api_download_midi(), api_get_library_song(), api_health(), api_job_status(), api_list_library(), api_transcribe_upload(), api_transcribe_youtube() (+25 more)

### Community 1 - "Q: Odkrywaj Reels feed showing peeking previous and next cards above and below"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Odkrywaj Reels feed showing peeking previous and next cards above and below, Source Nodes

### Community 2 - "Turn 12: i dodaj mi otwor różowa pantera i inne bardzo znane utowry"
Cohesion: 0.40
Nodes (5): Nowy pakiet 30 światowych hitów i tematów filmowych ([worldHits.js](file:///F:/Github/Piano/frontend/src/data/worldHits.js) + [songs.js](file:///F:/Github/Piano/frontend/src/data/songs.js)), Outcome & Project Changes, Turn 12: i dodaj mi otwor różowa pantera i inne bardzo znane utowry, User Request, Weryfikacja

### Community 3 - "masteryTracker.js"
Cohesion: 0.08
Nodes (36): Lally et al. (2010) - Habit Formation in the Real World (66-day curve), Streak, Streak Freeze, EMA Habit Strength & 365d Heatmap, Habit Strength Exponential Smoothing (EMA), 365-Day Activity Heatmap (5 Intensity Levels), MasteryModal(), formatQuestValue(), QuestsBar(), addDays() (+28 more)

### Community 4 - "App.jsx"
Cohesion: 0.06
Nodes (63): Daily Quests (Zeigarnik Effect, Endowed Progress & XP), pianoSynth.js (6 Web Audio Synthesizer Voices), Pseudo-Random Distribution (PRD) & Habitica Variable Drops, Habitica Drop Bonus & Daily Cap (3/day), Pseudo-Random Distribution (PRD) Soft Pity, Deterministic 3-Tier Daily Quest Generator, storage.js (klawisz_quests_v1), XP & Level Progression Curve (+55 more)

### Community 5 - "GitHub Pages CI/CD Deployment"
Cohesion: 0.06
Nodes (35): defaults, runs-on, steps, concurrency, cancel-in-progress, group, run, environment (+27 more)

### Community 6 - "Casio LK-280 Web MIDI Controller"
Cohesion: 0.13
Nodes (7): casioMidi, CasioMidiController, DEFAULT_MIDI_SETTINGS, isCasioName(), isSoftwareSynthName(), loadMidiSettings(), saveMidiSettings()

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
Cohesion: 0.13
Nodes (24): Csikszentmihalyi (1990) - Flow Theory, Chord Storm / No-Error Streak & Glicko-2 Rating, Glicko-2 Rating Update (Illinois Iteration), Lichess Difficulty Buckets (950-2050), storage.js (klawisz_glicko_v1), ALL_LESSONS, COURSE_MODULES, countDueCards() (+16 more)

### Community 12 - "Casio SMF MIDI File Writer"
Cohesion: 0.33
Nodes (5): _build_track(), _chunk(), _encode_vlq(), _meta_text(), notes_to_casio_midi()

### Community 13 - "Q: Implemented Piano Studio Atelier v2 1:1 across all 10 screens + 1440x900 Pixel-Perfect Live QA"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Implemented Piano Studio Atelier v2 1:1 across all 10 screens + 1440x900 Pixel-Perfect Live QA, Source Nodes

### Community 14 - "organisms/index.jsx"
Cohesion: 0.14
Nodes (34): Buttons(), FormControls(), PianoKeyStates(), StatusAndMemoryMeters(), Button(), Input(), MemoryMeter(), PianoKey() (+26 more)

### Community 15 - "Head of Design Audit & Design System Blueprint — Klawisz Piano Studio"
Cohesion: 0.22
Nodes (8): 1. Complete Screen Inventory of the Current Application, 2. Head of Design UX/UI Critique (Current App Flaws), 3. Design System Benchmark & Selection, 4. Atomic Design System Architecture, Critical Issues (P0 — Directly Harm Practice Flow & Retention), Head of Design Audit & Design System Blueprint — Klawisz Piano Studio, High-Impact Polish Issues (P1 — Craft & System Consistency), Why **Klawisz Resonance** (Radix Themes + Radix Colors 12-Step APCA + Spotify Encore Ergonomics) Wins

### Community 16 - "Foundations.stories.jsx"
Cohesion: 0.36
Nodes (5): ATELIER_NEUTRALS, ATELIER_SIGNALS, RADII, SPACING, TYPOGRAPHY

### Community 17 - "Q: Casio keyboard audio routing in Demo mode and browser Back history navigation"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Casio keyboard audio routing in Demo mode and browser Back history navigation, Source Nodes

### Community 18 - "Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Jaki design system wybrano i jaka jest architektura Atomic Design dla Klawisz Piano Studio?, Source Nodes

### Community 19 - "Conversation Memory (2026-12-16 · 9483b86c)"
Cohesion: 0.17
Nodes (11): Conversation Memory (2026-12-16 · 9483b86c), Outcome & Project Changes, Outcome & Project Changes, Outcome & Project Changes, Referenced Project Files, Turn 14: wyslij na serwer, Turn 8: wyslij te wszystkie zmainy na serwer, Turn 9: ale teraz klaiwysz nie widać zrób tak zeby było też je widać i to popraw (+3 more)

### Community 20 - "songs.js"
Cohesion: 0.15
Nodes (18): POLISH_CAROLS, POLISH_HITS_CLASSIC, POLISH_HITS_MODERN, buildLeftAccomp(), buildSong(), compileTrack(), decadeFromYear(), LH_CHORDS (+10 more)

### Community 21 - "Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Jak dziala architektura i pamiec konwersacji projektu Klawisz Piano Studio?, Source Nodes

### Community 22 - "reelsFeedEngine.js"
Cohesion: 0.26
Nodes (18): estimateFlowDifficulty(), addWeight(), applyProfileDecay(), buildEffectiveTaste(), clamp(), createDefaultReelsProfile(), generateReelsBatch(), getTempoBucket() (+10 more)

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

### Community 27 - "Turn 2: zmien nazwe na inna z Piano"
Cohesion: 0.25
Nodes (8): 1. Design FigCraft (otwarty na ekranie), 2. Storybook & Atomic Design System, 3. Aplikacja React, Backend, konfiguracja i dokumentacja, 4. Weryfikacja, Outcome & Project Changes, Referenced Project Files, Turn 2: zmien nazwe na inna z Piano, User Request

### Community 28 - "Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo"
Cohesion: 0.29
Nodes (7): 1. Najwyżej oceniane skille anti-AI-slop z GitHuba, które zastosowałem, 2. Co konkretnie wyrzuciłem z v1 (eliminacja AI slopu), 3. Nowa Archite, Outcome & Project Changes, Referenced Project Files, Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo, User Request

### Community 29 - "Q: Full-width edge-to-edge Studio piano stage"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Full-width edge-to-edge Studio piano stage, Source Nodes

### Community 30 - "Turn 3: wdróż mi wszsytkie zmiany które zaprojektowałeś w nowym dsignie zakoduj mi to ale pamietaj"
Cohesion: 0.40
Nodes (5): 1. Wdrożone pliki (1:1 względem 10 ekranów z FigCraft), Outcome & Project Changes, Referenced Project Files, Turn 3: wdróż mi wszsytkie zmiany które zaprojektowałeś w nowym dsignie zakoduj mi to ale pamietaj, User Request

### Community 31 - "Q: Fix Studio piano keys clipped on HiDPI and laptop viewports"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Fix Studio piano keys clipped on HiDPI and laptop viewports, Source Nodes

### Community 32 - "Turn 6: dodaj mi takie utwory marka grechuty jak dni ktorych nie znamy, jeden osiem l jak zapomien"
Cohesion: 0.40
Nodes (5): Co zostało dodane, Outcome & Project Changes, Referenced Project Files, Turn 6: dodaj mi takie utwory marka grechuty jak dni ktorych nie znamy, jeden osiem l jak zapomien, User Request

### Community 33 - "Turn 10: ale zrób tak ze jak jest odsłuch to naciska te kalwisze na klawiaturze zeby dzwiek lecial"
Cohesion: 0.40
Nodes (5): Co zostało poprawione, Outcome & Project Changes, Referenced Project Files, Turn 10: ale zrób tak ze jak jest odsłuch to naciska te kalwisze na klawiaturze zeby dzwiek lecial, User Request

### Community 34 - "Q: Restart same song from completion summary by pressing any piano note"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Restart same song from completion summary by pressing any piano note, Source Nodes

### Community 35 - "Turn 7: a zrób tak zeby to pianino było na cała szerokosc ekranu jak sie gra a nie ze jest takie w"
Cohesion: 0.50
Nodes (4): Outcome & Project Changes, Referenced Project Files, Turn 7: a zrób tak zeby to pianino było na cała szerokosc ekranu jak sie gra a nie ze jest takie w, User Request

### Community 36 - "Q: Five Studio hand modes including single-hand with automatic opposite-hand accompaniment"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Five Studio hand modes including single-hand with automatic opposite-hand accompaniment, Source Nodes

### Community 37 - "Q: Add Pink Panther and 29 world film/piano hits (202 songs total)"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Add Pink Panther and 29 world film/piano hits (202 songs total), Source Nodes

### Community 38 - "Q: Odkrywaj Instagram/TikTok infinite-scroll Reels feed with real-time recommendation algorithm"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Odkrywaj Instagram/TikTok infinite-scroll Reels feed with real-time recommendation algorithm, Source Nodes

### Community 39 - "Turn 11: i dodaj mi otwor różowa pantera i inne bardzo znane utowry"
Cohesion: 0.50
Nodes (4): Outcome & Project Changes, Referenced Project Files, Turn 11: i dodaj mi otwor różowa pantera i inne bardzo znane utowry, User Request

### Community 40 - "CourseView.jsx"
Cohesion: 0.08
Nodes (45): casioMidi.js (playVictoryLedWave), Clark et al. (2009) - Near-Misses Enhance Motivation (Neuron), ScoreV2 (osu!lazer), Timing Windows, Fever/Overdrive, Ghost PB & LED Wave, Daily Streak & Auto Streak Freeze, Fever & Overdrive Multipliers (x2/x3/x4), Live Ghost PB Delta & Grades (SS-C), osu!lazer ScoreV2 (Accuracy^5), StepMania Timing Windows (+37 more)

### Community 41 - "StudioView.jsx"
Cohesion: 0.17
Nodes (18): Weak-Spot Auto-Loop & Auto-Tempo Flow (DDA), casioMidi.js (playVictoryLedWave), Auto-Tempo Ramp DDA State Machine (evaluateLoopDdaStep), Weak-Spot Bar Clustering (detectWeakSpotRange), computeSongBarBlocks(), DRILL_BAR_SIZES, DRILL_REP_TARGETS, findBarBlockIndex() (+10 more)

### Community 42 - "retention.test.mjs"
Cohesion: 0.22
Nodes (16): X-Algorithm Song Ranker & Sleeping, Recovering Bandit, Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit, storage.js (klawisz_bandit_v1), getRustingSongs(), getZeigarnikHook(), BANDIT_ARMS, computeRecoveringArmScore(), createDefaultBanditState() (+8 more)

### Community 43 - "Q: Bar-drill repetition countdown HUD and Przejdź dalej bar stepping in Studio"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Bar-drill repetition countdown HUD and Przejdź dalej bar stepping in Studio, Source Nodes

### Community 44 - "Turn 13: zrob mi taka zakladke jak jest na instagramie ze infinitive scrollingiem gdzie pojawiaja s"
Cohesion: 0.33
Nodes (6): 1. Zakładka „Odkrywaj” — Instagram / TikTok Infinite Scroll ([ReelsFeedView.jsx](file:///F:/Github/Piano/frontend/src/views/ReelsFeedView.jsx) + [ReelPreviewCanvas.jsx](file:///F:/Github/Piano/frontend/src/components/ReelPreviewCanvas.jsx)), 2. Algorytm rekomendacji oparty o TikTok Monolith i Instagram Reels ([reelsFeedEngine.js](file:///F:/Github/Piano/frontend/src/retention/reelsFeedEngine.js)), Outcome & Project Changes, Referenced Project Files, Turn 13: zrob mi taka zakladke jak jest na instagramie ze infinitive scrollingiem gdzie pojawiaja s, User Request

### Community 45 - "fsrsEngine.js"
Cohesion: 0.21
Nodes (18): storage.js (klawisz_fsrs_v1), clamp(), createFsrsCard(), DEFAULT_FSRS_WEIGHTS, DEFAULT_REQUEST_RETENTION, FSRS_DECAY, FSRS_FACTOR, getHalfLifeDays() (+10 more)

### Community 46 - "Turn 15: ale zrób tak zeby były widoczne i góry i nadole poprzednie i nastepny post /utwor na tej s"
Cohesion: 0.40
Nodes (5): Co zostało zmienione, Outcome & Project Changes, Referenced Project Files, Turn 15: ale zrób tak zeby były widoczne i góry i nadole poprzednie i nastepny post /utwor na tej s, User Request

### Community 47 - "Turn 16: daj mi taka opcje ze jak gram to mogde dac prawa lewa reka obie rece albo prawa z tym ze l"
Cohesion: 0.33
Nodes (6): Co zostało dodane ([StudioView.jsx](file:///F:/Github/Piano/frontend/src/views/StudioView.jsx) + [FallingNotesStage.jsx](file:///F:/Github/Piano/frontend/src/studio/FallingNotesStage.jsx) + [app.css](file:///F:/Github/Piano/frontend/src/styles/app.css)), Jak działa automat w praktyce, Outcome & Project Changes, Referenced Project Files, Turn 16: daj mi taka opcje ze jak gram to mogde dac prawa lewa reka obie rece albo prawa z tym ze l, User Request

### Community 48 - "Turn 18: jak pokazuje sie okineko ze juz sie zagrało to chce zeby jak sie nacisnie jakakolwiek nute"
Cohesion: 0.40
Nodes (5): Co zostało poprawione ([StudioView.jsx](file:///F:/Github/Piano/frontend/src/views/StudioView.jsx), [app.css](file:///F:/Github/Piano/frontend/src/styles/app.css)), Outcome & Project Changes, Referenced Project Files, Turn 18: jak pokazuje sie okineko ze juz sie zagrało to chce zeby jak sie nacisnie jakakolwiek nute, User Request

### Community 49 - "Turn 4: wyslij ja n serwer"
Cohesion: 0.50
Nodes (4): Outcome & Project Changes, Referenced Project Files, Turn 4: wyslij ja n serwer, User Request

### Community 50 - "FSRS Spaced Repetition (DSR Model)"
Cohesion: 0.67
Nodes (3): FSRS Spaced Repetition (DSR Model), Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion, Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS)

### Community 51 - "Turn 17: jak trenuje jakies takty to chce widziec ile jeszcze bede dany takt trenował niech bedzie"
Cohesion: 0.40
Nodes (5): Jak to działa ([barDrillEngine.js](file:///F:/Github/Piano/frontend/src/retention/barDrillEngine.js), [StudioView.jsx](file:///F:/Github/Piano/frontend/src/views/StudioView.jsx), [FallingNotesStage.jsx](file:///F:/Github/Piano/frontend/src/studio/FallingNotesStage.jsx), [app.css](file:///F:/Github/Piano/frontend/src/styles/app.css)), Outcome & Project Changes, Referenced Project Files, Turn 17: jak trenuje jakies takty to chce widziec ile jeszcze bede dany takt trenował niech bedzie, User Request

### Community 52 - "FSRS-4.5/5 DSR + HLR Algorithm"
Cohesion: 0.67
Nodes (3): FSRS-4.5/5 DSR + HLR Algorithm, Power-Law Retrievability Curve R(t, S), Multi-Signal Song Ranker with Diversity Penalty

### Community 53 - "Turn 5: wyslij ja n serwer"
Cohesion: 0.67
Nodes (3): Outcome & Project Changes, Turn 5: wyslij ja n serwer, User Request

## Knowledge Gaps
- **37 isolated node(s):** `Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion`, `Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS)`, `Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit`, `Clark et al. (2009) - Near-Misses Enhance Motivation (Neuron)`, `Csikszentmihalyi (1990) - Flow Theory` (+32 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 315 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Work-memory lessons

**Preferred sources** — corroborated by past sessions; start here.
- `CasioMidiController` (3× useful, score=2.987715066)
- `CURATED_SONGS` (2× useful, score=1.990315752)
- `App.jsx` (2× useful, score=1.988446564)
- `App()` (2× useful, score=1.98527643)
- `MasteryModal()` (2× useful, score=1.98527643)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Conversation Memory (2026-12-16 · 9483b86c)` connect `Conversation Memory (2026-12-16 · 9483b86c)` to `Turn 6: dodaj mi takie utwory marka grechuty jak dni ktorych nie znamy, jeden osiem l jak zapomien`, `Turn 10: ale zrób tak ze jak jest odsłuch to naciska te kalwisze na klawiaturze zeby dzwiek lecial`, `Turn 12: i dodaj mi otwor różowa pantera i inne bardzo znane utowry`, `Turn 7: a zrób tak zeby to pianino było na cała szerokosc ekranu jak sie gra a nie ze jest takie w`, `Turn 11: i dodaj mi otwor różowa pantera i inne bardzo znane utowry`, `Turn 13: zrob mi taka zakladke jak jest na instagramie ze infinitive scrollingiem gdzie pojawiaja s`, `Turn 15: ale zrób tak zeby były widoczne i góry i nadole poprzednie i nastepny post /utwor na tej s`, `Turn 16: daj mi taka opcje ze jak gram to mogde dac prawa lewa reka obie rece albo prawa z tym ze l`, `Turn 18: jak pokazuje sie okineko ze juz sie zagrało to chce zeby jak sie nacisnie jakakolwiek nute`, `Turn 4: wyslij ja n serwer`, `Turn 17: jak trenuje jakies takty to chce widziec ile jeszcze bede dany takt trenował niech bedzie`, `Turn 5: wyslij ja n serwer`, `Turn 2: zmien nazwe na inna z Piano`, `Turn 1: zainstaluj grapiphy do tego projeku zaby zapamietywac w grafie wszstykei rozmowy i funkcjo`, `Turn 3: wdróż mi wszsytkie zmiany które zaprojektowałeś w nowym dsignie zakoduj mi to ale pamietaj`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `App()` (e.g. with `parseRouteFromHash()` and `loadBanditState()`) actually correct?**
  _`App()` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Kahneman & Tversky (1979) - Prospect Theory & Loss Aversion`, `Ye, Su & Cao (KDD 2022) - Stochastic Shortest Path (FSRS)`, `Yancey & Settles (KDD 2020) - Sleeping, Recovering Bandit` to the rest of the system?**
  _37 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `server.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05359831376091539 - nodes in this community are weakly interconnected._
- **Why does `react` connect `organisms/index.jsx` to `masteryTracker.js`, `App.jsx`, `Frontend Package & Vite Config`, `CourseView.jsx`, `StudioView.jsx`, `CourseView.jsx`, `retention.test.mjs`, `Foundations.stories.jsx`, `reelsFeedEngine.js`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `masteryTracker.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07704918032786885 - nodes in this community are weakly interconnected._
- **Why does `computeKeyboardMetrics()` connect `CourseView.jsx` to `Conversation Memory (2026-12-16 · 9483b86c)`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._