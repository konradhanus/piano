# Specyfikacja 04: Zmienne Nagrody (PRD + Habitica Drop Bonus) i Kolekcja Odblokowywanych Brzmień/Motywów

## 1. Cel i mechanizm psychologiczny
- **Zmienny harmonogram wzmocnień (Variable Ratio Schedule, Skinner, 1953; Eyal *Hooked*, 2014):** Nieprzewidywalna nagroda po ukończeniu ćwiczenia aktywuje układ dopaminowy wielokrotnie silniej niż nagroda stała (przewidywalna).
- **Brak frustrujących „suchych serii” (PRD & Soft Pity):** Zwykły `Math.random()` potrafi przez 10 prób nie dać żadnej nagrody, co zniechęca gracza. **Pseudo-Random Distribution (PRD)** z *Warcraft III / Dota 2* gwarantuje rosnącą szansę po każdej pustej próbie aż do 100%, zachowując ekscytację losowości.
- **Bonus za trudniejsze / zaniedbane zadania (Habitica `randomDrop.js`):** Odświeżenie rdzewiejącego utworu FSRS albo wysoka ranga S/SS zwiększa szansę na drop, a **dzienny limit (Daily Cap = 3)** chroni przed przesytem i zachęca do powrotu jutro.

## 2. Algorytm matematyczny
Bazuje na [`lxsmnsyc/PRD`](https://github.com/lxsmnsyc/PRD), [`Kangaroux/go-prd`](https://github.com/Kangaroux/go-prd), [`HabitRPG/habitica`](https://github.com/HabitRPG/habitica) (`randomDrop.js`) oraz [`slayedkaito/token-tower-gacha-simulator`](https://github.com/slayedkaito/token-tower-gacha-simulator).

### A. Pseudo-Random Distribution (PRD)
Dla zadanej docelowej częstotliwości $p \in (0, 1)$ wyznaczamy stałą $C$ (metodą bisekcji) tak, aby wartość oczekiwana liczby prób wynosiła $E[N] = 1/p$:
$$P(N) = \min\big(1,\; C \cdot N + \text{bonus}_{\text{Habitica}}\big)$$
gdzie $N = \text{dryStreak} + 1$. Po trafieniu `dryStreak` resetuje się do `0`.

### B. Modyfikator Habitica + Daily Cap
- Bazowe $p_{\text{base}} = 0{,}30$ ($C \approx 0{,}1189$).
- Premie: utwór rdzewiejący FSRS (`+0.12`), ranga `S`/`SS` (`+0.10`), nowy rekord PB (`+0.08`), trudność ≥ 3 (`+0.05`).
- Limit dzienny: max `3` dropy dziennie (`dropsToday < 3`).

## 3. Kolekcja odblokowywanych nagród (100% po stronie frontendu)
- **6 brzmień syntezatora Web Audio** w [pianoSynth.js](../../frontend/src/audio/pianoSynth.js): *Fortepian Akustyczny* (start), *Koncertowy Steinway*, *Fender Rhodes*, *Barokowy Klawesyn*, *Syntezator Warm Pad*, *Retro 8-bit Chiptune*.
- **5 motywów sceny Canvas** w [FallingNotesStage.jsx](../../frontend/src/studio/FallingNotesStage.jsx): *Ribbon Studio* (start), *Sala Koncertowa Gold*, *Neon Synthwave*, *Zimowe Kolędy*, *Minimalistyczny Atrament*.
- **Odznaki kolekcjonerskie** oraz dodatkowe tokeny **Zamrożenia Serii (❄️)**.

## 4. Podział na zadania
1. Utworzenie [rewardEngine.js](../../frontend/src/retention/rewardEngine.js): wyliczanie stałej $C$ (`computePrdConstant`), `rollMysteryDrop`, katalogi `SYNTH_VOICES`, `STAGE_THEMES`, `REWARD_BADGES`.
2. Rozbudowa [pianoSynth.js](../../frontend/src/audio/pianoSynth.js) o wielobrzmieniowy silnik (`setVoice(voiceId)` — 6 unikalnych architektur syntezy).
3. Rozbudowa [FallingNotesStage.jsx](../../frontend/src/studio/FallingNotesStage.jsx) o wybór aktywnej palety `stageTheme` (5 motywów).
4. Utworzenie modalu [RewardsModal.jsx](../../frontend/src/components/RewardsModal.jsx) (ekwipunek brzmień, motywów, odznak, widoczny licznik PRD Pity i historia dropów) oraz przycisku w nagłówku [App.jsx](../../frontend/src/App.jsx).
5. Integracja rzutu PRD na ekranie ukończenia w [StudioView.jsx](../../frontend/src/views/StudioView.jsx) z kartą odkrycia „Złoty Drop!” + przełącznikami brzmienia i motywu w pasku opcji Studia.
6. Testy jednostkowe (`retention.test.mjs`) weryfikujące zbieżność PRD, reset `dryStreak`, premię za rdzewiejący utwór i Daily Cap.
