# Specyfikacja 02: Seria Dni (Streak) + Zamrożenie Serii + Siła Nawyku (EMA) + Heatmapa 365 dni

## 1. Cel i mechanizm psychologiczny
- **Awersja do straty (Loss Aversion) i efekt „nie przerywaj łańcucha”:** Codzienna seria (streak) oraz kalendarzowa mapa aktywności (jak GitHub Contributions / Anki Review Heatmap) tworzą silny nawyk powrotu.
- **Przeciwdziałanie „What-the-Hell Effect” (Cochran & Tesser, 1996):** Sztywny reset streaka po jednym opuszczonym dniu wywołuje porzucenie aplikacji. Zastosowanie **Zamrożenia Serii (Streak Freeze)** oraz **Wygładzania Wykładniczego (Exponential Moving Average — Loop Habit Tracker)** zachowuje dyscyplinę przy jednoczesnym ochronieniu motywacji po jednorazowej przerwie.
- **Goal-Gradient Effect (Hull, 1932; Kivetz et al., 2006) + Endowed Progress (Nunes & Drèze, 2006):** Licznik 10 000 godzin jest zbyt odległy dla codziennej dopaminy. Uzupełniamy go o **Dzienny Mikro-Cel** (domyślnie 5 min, konfigurowalny 5–30 min) oraz **mini-kamienie milowe** (5 min, 15 min, 30 min, 1h, 3h, 10h...).

## 2. Algorytmy matematyczne
Bazują na [`iSoron/uhabits`](https://github.com/iSoron/uhabits) (`Score.kt`), [`TiltTek/progression`](https://github.com/TiltTek/progression), [`NirajDN/Duolingo-Clone`](https://github.com/NirajDN/Duolingo-Clone) oraz [`glutanimate/review-heatmap`](https://github.com/glutanimate/review-heatmap).

### A. Siła Nawyku — Exponential Smoothing (`Score.kt`)
Dla nawyku dziennego ($f = 1$):
$$m = 0{,}5^{\sqrt{1}/13} \approx 0{,}94808$$
Dla każdego dnia $t$ od pierwszego dnia aktywności do dziś:
- jeśli dzień oznaczony jako zamrożony (Streak Freeze): $s_t = s_{t-1}$ (brak kary);
- w przeciwnym razie: $s_t = s_{t-1} \cdot m + v_t \cdot (1 - m)$, gdzie $v_t = \min(1, \text{seconds}_t / \text{dailyGoalSec})$.
Właściwości: 30 dni perfekcyjnej gry ≈ **80%**, 60 dni ≈ **96%**, 90 dni ≈ **99%**.

### B. Seria Dni i Automatyczne Zamrożenie Serii
- Klucze dni w lokalnej strefie czasowej `YYYY-MM-DD` (ochrona przed błędami północy UTC).
- Użytkownik startuje z `1` darmowym tokenem **Zamrożenia Serii (❄️)** (max `3` w ekwipunku) i zdobywa `+1` za każde 5 kolejnych dni z zaliczonym celem dziennym (lub z dropów PRD).
- Gdy wykryta zostanie luka $g \ge 1$ opuszczonych dni, a `streakFreezes >= g`, algorytm automatycznie zużywa $g$ tokenów, zapisuje daty w `frozenDays` i ratuje serię.

### C. Heatmapa 365 dni (52 tygodnie, kolumny Pon–Ndz)
- 5 poziomów intensywności (`0..4`) względem celu dziennego: `0` brak gry, `1` < 50% celu, `2` 50–99%, `3` 100–199%, `4` ≥ 200% celu, plus oznaczenie dni zamrożonych `❄️`.

## 3. Podział na zadania
1. Czysty silnik [habitEngine.js](../../frontend/src/retention/habitEngine.js): arytmetyka dat `YYYY-MM-DD`, `computeHabitStrengthEMA()`, `evaluateStreakWithFreeze()`, `buildHeatmapGrid()`, mini-kamienie milowe.
2. Rozszerzenie [storage.js](../../frontend/src/utils/storage.js) i [masteryTracker.js](../../frontend/src/utils/masteryTracker.js) o `dailyHistory`, `dailyGoalSec`, `streakFreezes`, `frozenDays`, liczniki nut/utworów dziennie i metodę `grantStreakFreeze()`.
3. Pigułka **🔥 Streak + Pierścień Celu Dziennego** w nagłówku [App.jsx](../../frontend/src/App.jsx).
4. Przebudowa [MasteryModal.jsx](../../frontend/src/components/MasteryModal.jsx) o sekcję: Dzienny cel (wybór 5/10/15/20/30 min), Siła nawyku EMA %, Ekwipunek Zamrożeń Serii, **interaktywna Heatmapa 365 dni** z tooltipami oraz Mini-kamienie milowe.
5. Testy jednostkowe (`retention.test.mjs`) weryfikujące EMA (30d ≈ 80%, 60d ≈ 96%), odporność na 1 przerwę, logikę Streak Freeze dla luk 1- i 2-dniowych oraz budowanie heatmapy.
