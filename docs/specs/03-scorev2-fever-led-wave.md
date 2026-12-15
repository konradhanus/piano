# Specyfikacja 03: Pętla Dopaminowa Gry Rytmicznej (ScoreV2, Okna Czasowe, Fever, Ghost PB, Konfetti i Fala LED Casio)

## 1. Cel i mechanizm psychologiczny
- **Natychmiastowy feedback sensoryczny („Game Feel / Juice”):** Każde naciśnięcie klawisza daje wyraźną ocenę precyzji (`IDEALNIE`, `ŚWIETNIE`, `WCZEŚNIE/PÓŹNO`), bogatą eksplozję cząsteczek w trybie **Fever**, a przy pobiciu rekordu — konfetti, akord fanfary i **fizyczną falę świetlną LED na klawiaturze Casio LK-280**.
- **Nieliniowa nagroda za mistrzostwo ($\text{Accuracy}^5$):** Wzór z `osu!lazer` (`OsuScoreProcessor.cs`) sprawia, że poprawa celności z 94% na 99% powoduje ogromny skok punktacji i awans do rangi **S / SS**.
- **Efekt „O włos” (Near-Miss Effect, Reid 1986; Clark et al., 2009):** Pokazanie na żywo wyścigu z własnym duchem (*Ghost PB Delta*) oraz komunikatu „Brakowało tylko 2 nut do rangi S!” silnie wyzwala chęć natychmiastowego powtórzenia utworu.

## 2. Algorytmy matematyczne
Bazują na [`ppy/osu`](https://github.com/ppy/osu) (`OsuScoreProcessor.cs`), [`stepmania/stepmania`](https://github.com/stepmania/stepmania) oraz [`catdad/canvas-confetti`](https://github.com/catdad/canvas-confetti).

### A. Okna czasowe (StepMania Timing Windows)
Dla trybu *W rytmie* ($\Delta t = t_{\text{gracza}} - t_{\text{nuty}}$):
- $|\Delta t| \le 55\text{ ms}$: `IDEALNIE` (waga `1.00`)
- $|\Delta t| \le 115\text{ ms}$: `ŚWIETNIE` (waga `0.90`)
- $|\Delta t| \le 210\text{ ms}$: `DOBRZE` (`WCZEŚNIE` / `PÓŹNO`, waga `0.65`)
- $|\Delta t| \le 290\text{ ms}$: `SŁABO` (waga `0.35`)

### B. Punktacja osu!lazer ScoreV2
$$\text{Score} = \text{round}\left(\left(500\,000 \cdot \text{comboProgress} + 500\,000 \cdot \text{Accuracy}^5 \cdot \text{accuracyProgress} + \text{feverBonus}\right) \cdot \text{tempoMod}\right)$$
gdzie $\text{comboProgress} = \frac{\sum \text{combo}_i}{\frac{N(N+1)}{2}}$, a $\text{tempoMod} = \text{clamp}(0.65 + 0.35 \cdot \text{tempoScale}, 0.75, 1.15)$.

### C. Mnożnik Fever / Overdrive
- Seria `12–24`: **SERIA ×2** (delikatna poświata)
- Seria `25–49`: **FEVER ×3** (złoty blask sceny, potrójne iskry)
- Seria `50+`: **OVERDRIVE ×4** (pulsowanie krawędzi, maksymalny bonus punktowy)

### D. Rangi i Duch Rekordu (Live PB Ghost Delta)
- Rangi: **SS** (`≥99%`, `0` błędów), **S** (`≥95%`, `≤1` pudło), **A** (`≥88%`), **B** (`≥76%`), **C** (`<76%`).
- Live Ghost PB: porównanie `currentScore` z oczekiwanym wynikiem rekordu `bestScore * (processed / totalTarget)`.

## 3. Podział na zadania
1. Utworzenie [rhythmScoring.js](../../frontend/src/retention/rhythmScoring.js): `judgeTimingOffset`, `computeScoreV2`, `getFeverState`, `evaluateGrade`, `computePbDelta`, `getNearMissMessage`, `launchConfetti`.
2. Rozbudowa [casioMidi.js](../../frontend/src/midi/casioMidi.js) o `playVictoryLedWave()` (cicha fala świetlna po 61 klawiszach Casio LK-280).
3. Rozbudowa [pianoSynth.js](../../frontend/src/audio/pianoSynth.js) o subtelny dźwięk celebracji `playRewardChime()`.
4. Rozbudowa [FallingNotesStage.jsx](../../frontend/src/studio/FallingNotesStage.jsx): śledzenie ScoreV2, pływające etykiety timingowe, efekt Fever/Overdrive, wielocząsteczkowe iskry, HUD combo na Canvasie.
5. Rozbudowa [StudioView.jsx](../../frontend/src/views/StudioView.jsx), [storage.js](../../frontend/src/utils/storage.js) i [LibraryView.jsx](../../frontend/src/views/LibraryView.jsx): zapis `bestScore`, `bestGrade`, `fullCombos`, pasek Ghost PB Delta, ekran końcowy z rangą SS–C, Near-Miss, konfetti i falą LED.
6. Testy jednostkowe (`retention.test.mjs`) weryfikujące okna czasowe, nieliniowość $\text{Accuracy}^5$, progi Fever i rangi SS–C.
