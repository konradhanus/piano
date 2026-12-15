# Specyfikacja 06: Smart Weak-Spot Auto-Loop (Monkeytype) i Auto-Tempo Ramp (Dynamic Difficulty Adjustment — Flow)

## 1. Cel i mechanizm psychologiczny
- **Usunięcie tarcia po błędzie (Zero-Friction Mastery Loop — Monkeytype):** Użytkownicy porzucają ćwiczenia, gdy muszą ręcznie przewijać utwór i ustawiać pętlę na trudnym takcie. Jedno kliknięcie **„Przećwicz trudny fragment”** natychmiast izoluje najsłabsze 2–3 takty i zwalnia tempo do 70%.
- **Dynamiczne dostosowanie trudności (DDA / Kanał Flow, Csíkszentmihályi, 1990):** Automatyczne podnoszenie tempa o `+5%` po każdym czystym przejściu pętli (≥95%) i łagodne zwalnianie o `-5%` przy trudnościach (<75%) utrzymuje gracza w stanie głębokiego skupienia, prowadząc go niezauważenie aż do 100% tempa.
- **Wizualna mapa błędów na osi czasu:** Czerwone znaczniki na pasku postępu pokazują natychmiast, gdzie dokładnie nastąpiły potknięcia (analogicznie do wykresu błędów w Monkeytype).

## 2. Algorytmy matematyczne
Bazują na [`monkeytypegame/monkeytype`](https://github.com/monkeytypegame/monkeytype) (*Practice Missed Words*) oraz [`arrakh/ArrDDA`](https://github.com/arrakh/ArrDDA).

### A. Klastrowanie najtrudniejszego fragmentu (`detectWeakSpotRange`)
- Podczas gry zbieramy zdarzenia `{ time, pitch, kind: 'missed' | 'wrong', weight }`.
- Wyznaczamy długość taktu: $T_{\text{bar}} = \frac{60}{\text{BPM}} \cdot \text{timeSigTop}$.
- Przesuwamy okno 2–3 taktów po granicach taktów i maksymalizujemy ważoną gęstość błędów $\sum w_i$.
- Wynik: przedział `[a, b]` (z 1-uderzeniowym zapasem na wejście), numery taktów `barFrom..barTo` oraz zalecane tempo startowe `0.70`.

### B. Maszyna stanów Auto-Tempo Ramp (`evaluateLoopDdaStep`)
Po każdym pełnym przejściu pętli A–B:
- `passAcc >= 95%` (min. 3 trafienia): `tempo = min(1.20, tempo + 0.05)` + fanfara + oznaczenie osiągnięcia 100% Flow.
- `passAcc < 75%`: `tempo = max(0.45, tempo - 0.05)`.
- `75%..94%`: utrzymanie bieżącego tempa do pełnego utrwalenia.

## 3. Podział na zadania
1. Utworzenie czystego silnika [practiceDdaEngine.js](../../frontend/src/retention/practiceDdaEngine.js): `detectWeakSpotRange`, `evaluateLoopDdaStep`, `bucketMistakesForTimeline`.
2. Rejestracja `mistakeEvents` i statystyk przejścia pętli `loopPassStats` w [FallingNotesStage.jsx](../../frontend/src/studio/FallingNotesStage.jsx).
3. Integracja w [StudioView.jsx](../../frontend/src/views/StudioView.jsx):
   - Znaczniki błędów na osi czasu (timeline rail).
   - Przycisk 1-klik **„Przećwicz trudny fragment”** na ekranie końcowym i pasku pętli.
   - Przełącznik **„Auto-Tempo (Flow)”** obok Pętli A–B z powiadomieniem o automatycznej zmianie tempa i odblokowaniem odznaki *W Kanale Flow*.
4. Testy jednostkowe (`retention.test.mjs`) weryfikujące klastrowanie taktów z błędami i progresję/regresję Auto-Tempo DDA.
