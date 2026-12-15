# Specyfikacja 05: „Burza Akordów” (Piano Storm / Streak) i Adaptacyjny Ranking Glicko-2

## 1. Cel i mechanizm psychologiczny
- **Kanał Flow (Csíkszentmihályi, 1990):** Gdy wyzwanie jest zbyt łatwe — nudzi; gdy zbyt trudne — frustruje. System rankingowy **Glicko-2** automatycznie dopasowuje poziom trudności wyzwań do bieżących umiejętności gracza.
- **Pętla „Jeszcze jedna runda!” (Lichess Puzzle Storm & Streak):** Krótkie, 2-minutowe sprinty z bonusem czasu za serię oraz tryb „do pierwszego błędu” (rosnąca stawka z każdym krokiem) wyzwalają silną rywalizację z własnym rekordem i żywym rankingiem ELO/Glicko-2 (`1240 ▲ +18`).

## 2. Algorytm matematyczny
Bazuje na oficjalnej specyfikacji Marka Glickmana (Glicko-2) oraz implementacjach [`lichess-org/lila`](https://github.com/lichess-org/lila) (`PuzzleStreak.scala`), [`animafps/glicko2.ts`](https://github.com/animafps/glicko2.ts) i [`mmai/glicko2js`](https://github.com/mmai/glicko2js).

### A. Glicko-2 Update (z iteracją Illinoisa dla zmienności $\sigma'$)
- Stała skali: $c = 173{,}7178$, $\tau = 0{,}5$, $\varepsilon = 10^{-6}$.
- Konwersja: $\mu = (r - 1500)/c$, $\phi = \text{RD}/c$.
- Funkcja wpływu i oczekiwany wynik:
  $$g(\phi) = \frac{1}{\sqrt{1 + 3\phi^2/\pi^2}}, \qquad E(\mu, \mu_j, \phi_j) = \frac{1}{1 + e^{-g(\phi_j)(\mu - \mu_j)}}$$
- Nowa zmienność $\sigma'$ wyznaczana numerycznie metodą Illinoisa, a następnie aktualizacja $\phi'$ i $\mu'$ oraz powrót do skali $(r', \text{RD}')$.

### B. Koszyki trudności Lichess (`950 → 2050`)
6 progresywnych koszyków wyzwań (wszystkie w zasięgu Casio LK-280 i mini-klawiatury ekranowej F3–C5):
1. `950` — białe klawisze oktawy razkreślnej (C4–C5)
2. `1100` — dźwięki lewej ręki i czarne klawisze (Fis, Cis, B…)
3. `1280` — podstawowe trójdźwięki diatoniczne (C, G, Am, F, Dm, Em)
4. `1480` — trójdźwięki z czarnymi klawiszami (D, A, E, Hm, Bb)
5. `1680` — przewroty i czterodźwięki septymowe (G7, Cmaj7, Am7, Dm7, C/E)
6. `1900` — akordy jazzowe i zawieszone (Fmaj7, D7, Cdim, Caug, Gsus4)

## 3. Podział na zadania
1. Utworzenie [glicko2Engine.js](../../frontend/src/retention/glicko2Engine.js): pełny algorytm `updateGlicko2()`, bank wyzwań `PIANO_CHALLENGES`, dobór wyzwań wg koszyków Lichess (`pickChallengeForRating`, `pickStormChallenge`), rangi ELO.
2. Persystencja w [storage.js](../../frontend/src/utils/storage.js) (`klawisz_glicko_v1`).
3. Rozbudowa panelu Trenera w [CourseView.jsx](../../frontend/src/views/CourseView.jsx) o 4 zakładki trybów: **Nuty (FSRS)**, **Akordy (FSRS)**, **⚡ Burza 2 min (Storm)**, **🔥 Seria (Streak)**, z żywym rankingiem Glicko-2, deltą `▲/▼`, licznikiem czasu z bonusami i rekordami PB.
4. Testy jednostkowe (`retention.test.mjs`) weryfikujące algorytm Glicko-2 na oficjalnym przykładzie numerycznym Marka Glickmana (`1500/200 -> 1464.06 / 151.52`).
