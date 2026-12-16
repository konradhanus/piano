# React App Shell & Retention Wiring

> 42 nodes · cohesion 0.12

## Key Concepts

- **App.jsx** (62 connections) — `frontend/src/App.jsx`
- **storage.js** (49 connections) — `frontend/src/utils/storage.js`
- **App()** (35 connections) — `frontend/src/App.jsx`
- **getTodayKey()** (14 connections) — `frontend/src/utils/storage.js`
- **recordPracticeResult()** (12 connections) — `frontend/src/utils/storage.js`
- **recordFsrsReview()** (7 connections) — `frontend/src/utils/storage.js`
- **createFsrsCard()** (6 connections) — `frontend/src/retention/fsrsEngine.js`
- **createDefaultQuestsState()** (6 connections) — `frontend/src/retention/questEngine.js`
- **createDefaultBanditState()** (6 connections) — `frontend/src/retention/recommenderBandit.js`
- **loadQuestsState()** (6 connections) — `frontend/src/utils/storage.js`
- **RewardsModal()** (5 connections) — `frontend/src/components/RewardsModal.jsx`
- **applyQuestProgress()** (5 connections) — `frontend/src/retention/questEngine.js`
- **normalizeQuestsForDate()** (5 connections) — `frontend/src/retention/questEngine.js`
- **recordBanditFeedback()** (5 connections) — `frontend/src/retention/recommenderBandit.js`
- **loadFsrsCards()** (5 connections) — `frontend/src/utils/storage.js`
- **loadRewards()** (5 connections) — `frontend/src/utils/storage.js`
- **MidiModal()** (4 connections) — `frontend/src/components/MidiModal.jsx`
- **gradeFromPractice()** (4 connections) — `frontend/src/retention/fsrsEngine.js`
- **loadBanditState()** (4 connections) — `frontend/src/utils/storage.js`
- **loadGlickoState()** (4 connections) — `frontend/src/utils/storage.js`
- **loadMasteryData()** (4 connections) — `frontend/src/utils/storage.js`
- **loadProgress()** (4 connections) — `frontend/src/utils/storage.js`
- **saveMasteryData()** (4 connections) — `frontend/src/utils/storage.js`
- **loadCustomCategories()** (3 connections) — `frontend/src/utils/storage.js`
- **loadFavorites()** (3 connections) — `frontend/src/utils/storage.js`
- *... and 17 more nodes in this community*

## Relationships

- [ScoreV2, Fever, PRD & DDA Retention](ScoreV2,_Fever,_PRD_&_DDA_Retention.md) (33 shared connections)
- [FSRS, Glicko-2 & Bandit Algorithms](FSRS,_Glicko-2_&_Bandit_Algorithms.md) (32 shared connections)
- [Habit Engine, Streak & 365d Heatmap](Habit_Engine,_Streak_&_365d_Heatmap.md) (16 shared connections)
- [Frontend Package & Vite Config](Frontend_Package_&_Vite_Config.md) (7 shared connections)
- [Daily Quests, Zeigarnik & XP Curve](Daily_Quests,_Zeigarnik_&_XP_Curve.md) (6 shared connections)
- [Curated Songs, Carols & Course Data](Curated_Songs,_Carols_&_Course_Data.md) (4 shared connections)
- [Casio LK-280 Web MIDI Controller](Casio_LK-280_Web_MIDI_Controller.md) (2 shared connections)

## Source Files

- `frontend/src/App.jsx`
- `frontend/src/components/MidiModal.jsx`
- `frontend/src/components/RewardsModal.jsx`
- `frontend/src/retention/fsrsEngine.js`
- `frontend/src/retention/questEngine.js`
- `frontend/src/retention/recommenderBandit.js`
- `frontend/src/utils/storage.js`

## Audit Trail

- EXTRACTED: 192 (94%)
- INFERRED: 12 (6%)
- AMBIGUOUS: 0 (0%)

---

*Part of the graphify knowledge wiki. See [index](index.md) to navigate.*