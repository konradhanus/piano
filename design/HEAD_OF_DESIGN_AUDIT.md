# Head of Design Audit & Design System Blueprint — Klawisz Piano Studio

> **Role:** Head of Design & Design Systems Architect  
> **Project:** Klawisz — Studio nauki gry na pianinie dla Casio LK-280 (USB MIDI + 8 Retention Engines + YouTube AI Basic Pitch)  
> **Artifacts:**  
> - `design/01-current-app-screens.figcraft` — Current App Screen Inventory & UX Audit Pins  
> - `design/02-klawisz-atomic-design-system.figcraft` — Klawisz Resonance Atomic Design System (Variables, Styles, Components)  
> - `design/03-klawisz-redesign-screens.figcraft` — Redesigned App Screens & Modals  
> - `design/Klawisz_Piano_Studio_Master.figcraft` — Unified Master File (All Pages)  
> - `frontend/src/design-system/` — React Atomic Design System + Storybook 11  

---

## 1. Complete Screen Inventory of the Current Application

Analysis of the entire codebase (`App.jsx`, `StudioView.jsx`, `FallingNotesStage.jsx`, `CourseView.jsx`, `LibraryView.jsx`, `YouTubeView.jsx`, `MidiModal.jsx`, `MasteryModal.jsx`, `RewardsModal.jsx`, `QuestsBar.jsx`) reveals **8 core screens & modal surfaces**:

| # | Screen / Surface | Source Component | Core Jobs-to-be-Done |
| :-: | :--- | :--- | :--- |
| 1 | **Studio gry — Active Practice** | `StudioView.jsx` + `FallingNotesStage.jsx` | 61/88-key Synthesia falling notes, Wait Mode, Rhythm Mode, Casio LK-280 LED sync (Ch 3/4), A–B Loop, Auto-Tempo DDA, ScoreV2/Fever telemetry |
| 2 | **Studio gry — Completion Overlay** | `StudioView.jsx` (`completion`) | Grade emblem (SS/S/A/B/C), PB/Full Combo badges, FSRS next-review interval, PRD Mystery Drop reveal, Daily Quests Zeigarnik hook, 1-click Weak-Spot Auto-Loop |
| 3 | **Kurs od podstaw + Trener** | `CourseView.jsx` | 7 modules / 21 lessons with FSRS decay tags + sticky right sidebar: 4-mode interactive trainer (Notes, Chords, Piano Storm 2m, No-Error Streak) with Glicko-2 ELO & clickable mini-keyboard |
| 4 | **Biblioteka utworów** | `LibraryView.jsx` | X-Algorithm 3-card recommender shelf, FSRS rusting shelf, drag-and-drop `.mid` dropzone, search & difficulty filter, thematic + custom categories, 9-column song catalog table |
| 5 | **YouTube i audio na pianino** | `YouTubeView.jsx` | FastAPI backend health banner, YouTube URL converter + audio upload, difficulty arrangement presets (Easy/Medium/Full), trim start/end, 61-key fit, live job progress, built-in YouTube search, saved converted library |
| 6 | **Nawyk, Seria i Licznik 10 000h** | `MasteryModal.jsx` + `QuestsBar.jsx` | Daily Quests + XP Level, 4 Habit KPIs (Streak, EMA Habit Strength, Freezes, Daily Goal), micro-goal presets (5/10/15/30m), 26w/52w activity heatmap, micro-milestones, 10,000h countdown clock, Mastery Ranks, Web Notifications |
| 7 | **Kolekcja, Brzmienia i Złote Dropy** | `RewardsModal.jsx` | PRD soft-pity meter & daily cap, 6 Web Audio synth voices with live chord preview, 5 Canvas stage themes with color swatches, collectible achievement badges |
| 8 | **Konfiguracja Casio LK-280 (USB MIDI)** | `MidiModal.jsx` | Web MIDI connection status, Connect/Test LEDs/Lights Off actions, Input/Output port selectors, Casio channel preset (Ch 3/4), 4 hardware toggles (Silent LEDs CC7=0), lookahead ms slider, 3-step hardware guide |

---

## 2. Head of Design UX/UI Critique (Current App Flaws)

### Critical Issues (P0 — Directly Harm Practice Flow & Retention)

1. **Studio Vertical Viewport Crunch (-44% Stage Height)**  
   In `StudioView.jsx`, stacking **Topbar (60px) + Bandit Banner (48px) + Song Header (52px) + Wait Banner (42px) + Timeline Bar (88px) + Transport Deck (64px) + Secondary Preferences Strip (48px)** consumes **~402–442px** of vertical chrome. On a standard 1440×900 laptop viewport, the hero **61-key Falling Notes Stage** is squeezed into less than half the screen, reducing sight-reading lookahead time and cramping finger numbers.
2. **Single-Hue Semantic Collision ("Everything Is Amber")**  
   In `tokens.css`, warm amber (`oklch(82% 0.095 68)`) simultaneously encodes: Primary CTA buttons, Right-Hand notes (Ch 4), Streak fire, Favorite stars, FSRS rusting alerts, PRD Golden Drops, Daily Quest icons, and Active focus rings. During high-speed sight reading, users cannot instantaneously separate *musical note guidance* from *retention urgency* or *UI chrome*.
3. **Topbar Chrome Overload (8 Competing Targets)**  
   Brand + 4 tabs + Streak/Freeze pill + Gift icon button + 10,000h Mastery Countdown clock + Casio USB MIDI pill overcrowd the 60px top bar. Secondary utility triggers compete equally with primary workspace navigation.
4. **Library Below-the-Fold Catalog Burial**  
   Stacking "Polecane dla Ciebie" (3 cards) + "Do odświeżenia dziś FSRS" (4 cards) + Inline `.mid` Dropzone + Search Toolbar + Thematic Categories + Custom Categories pushes the actual 37-song catalog table almost completely off the initial viewport.
5. **Mastery Modal Mega-Density (Cognitive Overload)**  
   `MasteryModal.jsx` packs **7 distinct sections** (Status Banner, Daily Quests, 4 KPIs, Goal Preset Bar, 365-day Heatmap, Micro-Milestones, 10,000h Countdown, Mastery Ranks) into one long scrolling `<dialog>`, diluting the emotional payoff of both the daily habit ritual and the 10,000-hour journey.

### High-Impact Polish Issues (P1 — Craft & System Consistency)

6. **Bottom Preferences Dropdown Soup**  
   Five native `<select>` elements side-by-side (`Etykiety`, `Notacja`, `Brzmienie`, `Motyw`, `61/88 klawiszy`) look like an admin form rather than an expressive musical instrument.
7. **Ad-hoc CSS Component Sprawl**  
   Over 10 non-standardized chip/pill/button classes (`btn`, `seg-btn`, `section-chip`, `cat-chip`, `mem-pill`, `grade-chip`, `rarity-tag`, `bandit-tag`, `pb-badge`, `fc-badge`) lack a single unified Atomic Design specification, size scale, or documented state matrix.
8. **CourseView Narrow Trainer Sidebar & YouTubeView Unbalanced 50/50 Split**  
   In `CourseView`, high-intensity Glicko-2 Piano Storm gameplay is cramped inside a narrow sticky sidebar; in `YouTubeView`, an empty saved-songs column takes 50% of screen width even before a user converts their first track.

---

## 3. Design System Benchmark & Selection

We evaluated five leading industry design systems for a **dark-mode-first, real-time MIDI musical instrument + scientific habit retention studio**:

| Design System | Dark-Mode Contrast Precision | Media / DAW Ergonomics | React 19 + Storybook Fit | Consumer Emotional Appeal | Verdict |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Radix UI Themes + Radix Colors (12-step APCA) + Spotify Encore patterns** | ★★★★★ (12-step APCA dark scales) | ★★★★★ (Encore bottom dock + dense dark surfaces) | ★★★★★ (Headless primitives + CSS tokens) | ★★★★★ (Warm dark studio + crisp semantic glow) | **SELECTED** |
| **Adobe Spectrum** | ★★★★☆ | ★★★★☆ (Dense panels) | ★★★☆☆ (Heavy framework footprint) | ★★☆☆☆ (Too corporate/utilitarian) | Rejected |
| **IBM Carbon** | ★★★★☆ | ★★☆☆☆ (Enterprise tables) | ★★★☆☆ | ★★☆☆☆ (Cold enterprise feel) | Rejected |
| **Material Design 3** | ★★★☆☆ (Tonal surfaces muddy on piano canvas) | ★★★☆☆ | ★★★☆☆ | ★★★☆☆ (Too playful/generic mobile) | Rejected |
| **Linear-only Kit** | ★★★★☆ | ★★★☆☆ | ★★★★☆ | ★★★★☆ (Too monochrome for 2-hand MIDI) | Adopted borders/glass accents |

### Why **Klawisz Resonance** (Radix Themes + Radix Colors 12-Step APCA + Spotify Encore Ergonomics) Wins

1. **12-Step APCA Perceptual Dark Color Architecture (`@radix-ui/colors`)**  
   Every scale strictly enforces semantic steps:
   - `1–2`: App canvas & subtle surfaces (`#111315`, `#191c1f`) — zero pure-black halation during late-night practice.
   - `3–5`: Interactive component surfaces (resting `#21262c`, hover `#272d35`, active `#2e353f`).
   - `6–8`: Hairline dividers (`#373f4b`), control borders (`#444c59`), focus rings (`#5b6573`).
   - `9–10`: Solid chromatic fills & hover states.
   - `11–12`: APCA-verified secondary (`#adb5bd`) and high-contrast primary text (`#eceef1`).
2. **Strict Semantic Color Channel Separation (Solves the "All-Amber" Bug)**
   - **Amber (`amberDark`, `#ffb224`)** — Right Hand (Casio Ch 4), Primary Actions, Mastery Gold & Streak Fire.
   - **Cyan (`cyanDark`, `#00a2c7` / `#33c7ed`)** — Left Hand (Casio Ch 3), Streak Freeze (`❄️`), Piano Storm Speed Arcade.
   - **Jade (`jadeDark`, `#29a37c` / `#3ecf9d`)** — Perfect Note Hit, Casio MIDI Connected, Fresh FSRS Memory, Daily Goal Met.
   - **Ruby (`rubyDark`, `#e53faf` / `#f863b2` & Crimson LED `#ff4d4d`)** — Missed Note, Critical FSRS Decay, Fever Overdrive Peak, Physical Casio Red LEDs.
   - **Violet (`violetDark`, `#8e4ec6` / `#c299ff`)** — AI Basic Pitch YouTube Transcription & Epic PRD Mystery Drops.
   - **Slate (`slateDark`)** — Machined instrument chassis & neutral surfaces.
3. **Radix Themes 9-Step Spacing & Typography + 6-Step Radii**
   - Spacing: `4, 8, 12, 16, 24, 32, 40, 48, 64` px.
   - Radii: `4, 6, 8, 12, 16, 9999` px.
   - Type Scale: `12/16, 14/20, 16/24, 18/26, 20/28, 24/30, 28/36, 35/40, 60/60` px using **Inter** (UI & Display) + **JetBrains Mono / Liberation Mono** (`tabular-nums` for BPM, ScoreV2, ELO, 10,000h clock).
4. **Spotify Encore Media Ergonomics**
   - **Unified Docked Bottom Studio Transport Bar** replaces 3 stacked rows (Timeline + Transport + Options Strip) with a single sculpted DAW/Encore footer + a **Studio Settings Popover**, reclaiming **+180px of vertical height** for the 61-key Falling Notes Stage!
   - **Streamlined 56px Global Top Bar** consolidates Streak + Mastery into a single compact **Habit Pulse Pill**, leaving clear breathing room for Navigation + MIDI Hardware Status.
   - **Tabbed Habit & Mastery Hub** separates `Dzisiaj & Misje`, `Mapa 365 dni`, and `10 000h Mistrzostwo` into crisp scannable views.
   - **Unified Smart Discovery Strip** in Library merges Recommended + FSRS Rusting into switchable horizontal focus tabs above the fold, bringing the Song Table immediately into view!

---

## 4. Atomic Design System Architecture

Organized identically in **FigCraft (`design/02-klawisz-atomic-design-system.figcraft`)** and **React + Storybook (`frontend/src/design-system/`)**:

1. **Foundations (Tokens):** 6 × 12-step Radix Dark color palettes, semantic aliases, 9-step spacing, 6-step radii, 9-step typography, elevation shadows, motion curves.
2. **Atoms (11 Components):** `Button` (Primary/Secondary/Ghost/Danger × sm/md/lg), `IconButton`, `Badge` (FSRS, Grade SS–C, Rarity, Neutral, Status), `Input`, `Slider` (Tempo & Lookahead), `Toggle`, `ProgressBar`, `GoalRing` (SVG circular progress), `PianoKey` (White/Black × Idle/RightHand/LeftHand/Hit/Error/CasioLED), `DifficultyMeter` (4-bar indicator), `StatusDot` (Live MIDI / Counting pulse).
3. **Molecules (9 Components):** `SegmentedControl`, `TelemetryStat` (ScoreV2 + Ghost PB delta), `SongRecommendationCard`, `FsrsDecayCard`, `QuestRow` (Zeigarnik progress card), `TimelineScrubber` (with A–B loop highlight & mistake ticks), `HabitKpiCard`, `UnlockableCard` (Voice/Theme with preview & rarity), `BanditBanner` (Sleeping Recovering Bandit toast/pill).
4. **Organisms (7 Components):** `TopNavigationBar` (streamlined 56px Encore shell), `StudioTransportDock` (unified bottom DAW player + tempo + hand/mode + settings trigger), `MiniPianoKeyboard` (interactive 12-white / 8-black octave strip with LED hints), `ActivityHeatmap` (26w/52w GitHub-style intensity grid), `QuestsPanel` (3-tier Daily Quests + XP Level bar), `GradeSummaryCard` (Completion SS/S/A celebration + PRD drop + Weak-Spot CTA), `MasteryCountdownHero` (10,000h digital clock + progress + ranks).
5. **Templates (4 Layouts):** `AppShellTemplate`, `StudioWorkbenchTemplate`, `CourseSplitTemplate`, `LibraryCatalogTemplate`.
