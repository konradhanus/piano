# Anatomia nawyku w kodzie: 8 algorytmów retencyjnych, które sprawiają, że użytkownicy nie potrafią przestać wracać do aplikacji

> *Jak psychologia behawioralna, neuronauka błędu predykcji nagrody i otwarte algorytmy z GitHuba (Duolingo, Anki/FSRS, osu!, Lichess, Monkeytype, Habitica, X) zamieniają trudną naukę gry na pianinie w codzienny, wciągający rytuał.*

---

## Wprowadzenie: Dlaczego jedna aplikacja zbiera kurz, a do drugiej wracasz o 23:45?

Większość aplikacji edukacyjnych upada nie dlatego, że ma słabą treść, lecz dlatego, że przegrywa z ludzką biologią. Nasz mózg wyewoluował do oszczędzania energii i wybierania natychmiastowej gratyfikacji — a nauka gry na pianinie, języków obcych czy programowania daje efekty dopiero po tygodniach.

Tymczasem produkty takie jak **Duolingo**, **osu!**, **Lichess**, **Monkeytype**, **Anki**, **Habitica** czy **X/Twitter** rozwiązały ten problem za pomocą precyzyjnej **inżynierii pętli behawioralnych**. Co najciekawsze: większość algorytmów stojących za ich retencją nie jest żadną tajemnicą — ich matematyczne fundamenty zostały opublikowane w recenzowanych pracach naukowych (ACL, KDD, *Science*, *Neuron*, *Econometrica*) oraz udostępnione jako kod open-source na GitHubie.

W tym artykule rozkładam na czynniki pierwsze **8 najsilniejszych mechanizmów retencyjnych i nawykowych**, tłumaczę stojącą za nimi neuronaukę i matematykę, a następnie pokazuję, jak wszystkie osiem wdrożyłem **w 100% po stronie klienta (bez serwera, na GitHub Pages)** w otwartej aplikacji webowej do nauki gry na pianinie [**Piano Studio**](https://konradhanus.github.io/piano/) (dla klawiatury Casio LK-280 USB MIDI).

---

## Model spajający: Pętla *Hooked* i Błąd Predykcji Nagrody (RPE)

Zanim przejdziemy do konkretnych algorytmów, warto zrozumieć wspólny mianownik neuronalny. Przełomowe badania **Wolframa Schultza, Petera Dayana i Reada Montague (*Science*, 1997)** wykazały, że neurony dopaminergiczne śródmózgowia nie kodują samej przyjemności z nagrody — kodują **błąd predykcji nagrody (Reward Prediction Error, RPE)**.

* Jeśli nagroda jest **dokładnie taka, jakiej się spodziewałeś** — dopamina nie rośnie.
* Jeśli nagroda jest **nieprzewidywalnie lepsza** lub pojawia się **„o włos”** od wygranej — następuje silny wyrzut dopaminy, który utrwala ścieżkę behawioralną.

Nir Eyal (*Hooked*, 2014) przełożył tę neurobiologię na czterostopniowy cykl projektowy: **Wyzwalacz (Trigger) → Działanie (Action) → Zmienna Nagroda (Variable Reward) → Inwestycja (Investment)**. Poniższe 8 mechanizmów precyzyjnie domyka każdy element tej pętli.

---

## 1. Powtórki interwałowe FSRS i „rdzewiejące umiejętności” (Awersja do straty + Krzywa zapominania)

### Psychologia i badania
* **Awersja do straty (Kahneman & Tversky, 1979, *Econometrica*):** W ramach Teorii Perspektywy psychologiczny ból utraty jest ok. dwukrotnie silniejszy niż satysfakcja z równoważnego zysku. Użytkownik rzadko wraca do aplikacji, by „zdobyć +1 punkt”, ale niemal natychmiast reaguje, gdy widzi, że **wyćwiczony wcześniej utwór rdzewieje i spada z 96% na 68% pamięci mięśniowej**.
* **Efekt rozłożenia w czasie (Cepeda et al., 2006, *Psychological Bulletin*):** Metaanaliza setek eksperymentów pokazała, że optymalny odstęp powtórki zależy wprost od pożądanego horyzontu pamiętania.
* **Half-Life Regression (Settles & Meeder, ACL 2016 — Duolingo):** Zastąpienie prostych reguł modelem uczenia maszynowego szacującym okres półtrwania pamięci ($p = 2^{-t/h}$) podniosło dzienne zaangażowanie użytkowników Duolingo o **12%** w testach produkcyjnych.
* **FSRS / Stochastic Shortest Path (Ye, Su & Cao, KDD 2022):** Najnowsza generacja powtórek (wdrożona natywnie w Anki) modeluje pamięć w trzech zmiennych **DSR**: Trudność ($D$), Stabilność ($S$) oraz Prawdopodobieństwo Przypomnienia ($R$):

$$R(t, S) = \left(1 + \frac{19}{81} \cdot \frac{t}{S}\right)^{-0.5}$$

Dla $t = S$ prawdopodobieństwo przypomnienia wynosi dokładnie **90%**. Powtórka w tym punkcie daje największy przyrost stabilności przy najmniejszym wysiłku.

### Jak działa to w kodzie (Piano Studio)
W module [`fsrsEngine.js`](../frontend/src/retention/fsrsEngine.js) każdy utwór, lekcja kursu, pojedynczy klawisz i akord ma własną kartę FSRS. W bibliotece utworów pojawia się półka **„Do odświeżenia dziś”** pokazująca spadające paski pamięci, a w Trenerze klawiatury losowe `Math.random()` zastąpiono inteligentną kolejką podsuwającą najpierw najsłabsze i „rdzewiejące” akordy.

* **Źródła open-source:** [`open-spaced-repetition/ts-fsrs`](https://github.com/open-spaced-repetition/ts-fsrs) · [`duolingo/halflife-regression`](https://github.com/duolingo/halflife-regression)

---

## 2. Seria Dni (Streak) + Zamrożenie Serii + Siła Nawyku (EMA) + Heatmapa 365 dni

### Psychologia i badania
* **Ile trwa budowa nawyku? (Lally et al., 2010, *European Journal of Social Psychology*):** Wbrew popularnemu mitowi o „21 dniach”, badania w warunkach naturalnych wykazały, że automatyzacja nawyku przebiega po krzywej asymptotycznej i zajmuje średnio **66 dni** (zakres 18–254 dni). Co kluczowe: **pojedynczy opuszczony dzień nie niszczy budowanego nawyku**.
* **Pułapka sztywnego streaka — „What-the-Hell Effect” (Cochran & Tesser, 1996):** Gdy aplikacja brutalnie zeruje 40-dniową serię po jednym gorszym dniu, pojawia się rezygnacja typu *„skoro już zepsułem, to rzucam wszystko”*.
* **Goal-Gradient i Endowed Progress (Hull, 1932; Kivetz, Urminsky & Zheng, 2006; Nunes & Drèze, 2006):** Ludzie przyspieszają wysiłek tym bardziej, im bliżej są celu. W słynnym eksperymencie myjni samochodowej (Nunes & Drèze, 2006) karta z 10 polami i 2 pieczątkami „na start” miała **34%** ukończeń wobec zaledwie **19%** dla pustej karty na 8 pól (choć wysiłek był identyczny!).

### Matematyka rozwiązania
Zamiast opierać się wyłącznie na odległym liczniku *10 000 godzin* i kruchym streaku, łączymy trzy warstwy:
1. **Dzienny mikro-cel (5 min)** + **krótkie kamienie milowe** (5 min, 15 min, 30 min, 1h…) — pierwsza nagroda wpada już podczas pierwszej sesji.
2. **Automatyczne Zamrożenie Serii (Streak Freeze)** — startowy darmowy token chroniący serię przy 1 dniu przerwy (kolejne zdobywane co 5 dni serii).
3. **Wygładzanie wykładnicze EMA (Loop Habit Tracker `Score.kt`):**
   $$m = 0{,}5^{1/13} \approx 0{,}94808, \qquad s_t = s_{t-1} \cdot m + v_t \cdot (1 - m)$$
   Po 30 dniach regularnej gry siła nawyku sięga ~80%, po 60 dniach ~96%, a jeden opuszczony dzień jedynie delikatnie obniża wynik zamiast zerować postęp. Uzupełnia to **365-dniowa heatmapa aktywności** (znana z GitHuba i dodatku Anki *Review Heatmap*).

### Jak działa to w kodzie (Piano Studio)
Silnik [`habitEngine.js`](../frontend/src/retention/habitEngine.js) zasila pierścień celu dziennego i licznik serii w pasku górnym oraz pełny panel z roczną heatmapą w [`MasteryModal.jsx`](../frontend/src/components/MasteryModal.jsx).

* **Źródła open-source:** [`iSoron/uhabits`](https://github.com/iSoron/uhabits) (`Score.kt`) · [`TiltTek/progression`](https://github.com/TiltTek/progression) · [`glutanimate/review-heatmap`](https://github.com/glutanimate/review-heatmap)

---

## 3. Dopaminowa pętla gry rytmicznej: osu!lazer ScoreV2, Fever, Ghost PB i fizyczna fala LED

### Psychologia i badania
* **Efekt „O włos” (Near-Miss Effect — Clark et al., 2009, *Neuron*):** Badania fMRI pokazały, że wynik „niemal wygrany” (np. 94% zamiast 95% na rangę S, albo 1 błąd psujący Full Combo) mimo subiektywnej frustracji **aktywuje brzuszne prążkowie (ventral striatum) i wyspę** — te same obszary mózgu, które odpowiadają za realną wygraną — radykalnie wzmacniając motywację do natychmiastowej kolejnej próby.
* **Nieliniowa punktacja precyzji (`osu!lazer` `OsuScoreProcessor.cs`):**

$$\text{Score} = \text{round}\Big(\big(500\,000 \cdot \text{comboProgress} + 500\,000 \cdot \text{Accuracy}^5 \cdot \text{accuracyProgress} + \text{feverBonus}\big) \cdot \text{tempoMod}\Big)$$

Podniesienie dokładności do **piątej potęgi ($\text{Accuracy}^5$)** sprawia, że przeskok z 85% na 99% nie jest liniową różnicą +14%, lecz skokiem o ponad **250 000 punktów**. Gracz czuje potężną nagrodę za dopracowanie utworu do perfekcji.

### Jak działa to w kodzie (Piano Studio)
[`rhythmScoring.js`](../frontend/src/retention/rhythmScoring.js) oraz scena Canvas [`FallingNotesStage.jsx`](../frontend/src/studio/FallingNotesStage.jsx) wprowadzają:
* **Okna czasowe w milisekundach** ze *StepMania* (`IDEALNIE ≤55 ms`, `ŚWIETNIE ≤115 ms`, `WCZEŚNIE/PÓŹNO`) wyświetlane nad klawiszem.
* **Tryb FEVER (25×) i OVERDRIVE (50×)** — złota poświata, gęstsze iskry i mnożnik do `×4`.
* **Live PB Ghost Delta** — wyścig na żywo ze swoim najlepszym wynikiem (`▲ +14 200 vs PB`).
* **Rangi SS / S / A / B / C**, konfetti, akord fanfary Web Audio oraz **fizyczną falę świetlną LED po wszystkich 61 klawiszach na prawdziwym Casio LK-280** (`playVictoryLedWave()` w [`casioMidi.js`](../frontend/src/midi/casioMidi.js)).

* **Źródła open-source:** [`ppy/osu`](https://github.com/ppy/osu) · [`stepmania/stepmania`](https://github.com/stepmania/stepmania) · [`catdad/canvas-confetti`](https://github.com/catdad/canvas-confetti)

---

## 4. Zmienne nagrody bez frustracji: Pseudo-Random Distribution (PRD) i bonus Habitica

### Psychologia i badania
* **Harmonogram zmiennego stosunku (Variable Ratio Schedule — Ferster & Skinner, 1957):** W klasycznych badaniach nad warunkowaniem sprawczym nieprzewidywalne nagrody po zmiennej liczbie prób generują najwyższą i najbardziej odporną na wygaszanie aktywność.
* **Dlaczego zwykłe `Math.random()` psuje retencję?** Czysty los (rozkład geometryczny) ma długie ogony — statystycznie co kilka tygodni użytkownik trafi na 10 pustych prób z rzędu i straci wiarę w system.
* **Pseudo-Random Distribution (Warcraft III / Dota 2):** Zamiast stałego $p$, prawdopodobieństwo rośnie liniowo z każdą pustą próbą $N$:
  $$P(N) = \min\big(1,\; C \cdot N + \text{bonus}_{\text{Habitica}}\big)$$
  Stałą $C$ dobiera się numerycznie (bisekcją) tak, by długoterminowa średnia wynosiła np. 32% ($C \approx 0{,}1277$), z twardą gwarancją (*Hard Pity*) w 6. próbie.
* **Mechanizm Habitica (`randomDrop.js`):** Odświeżenie zaniedbanego utworu FSRS lub wysoka ranga S/SS podbija szansę dropu, a **dzienny limit (Daily Cap = 3)** zapobiega wypaleniu i tworzy ekscytację na kolejny dzień.

### Jak działa to w kodzie (Piano Studio)
[`rewardEngine.js`](../frontend/src/retention/rewardEngine.js) po ukończeniu utworu (≥70%) losuje przez PRD „Złote Dropy”: **6 unikalnych brzmień syntezatora Web Audio** (*Koncertowy Steinway*, *Fender Rhodes*, *Barokowy Klawesyn*, *Warm Pad*, *8-bit Chiptune* w [`pianoSynth.js`](../frontend/src/audio/pianoSynth.js)), **5 motywów wizualnych sceny Canvas**, odznaki i dodatkowe tokeny Zamrożenia Serii — z jawnym paskiem postępu PRD w [`RewardsModal.jsx`](../frontend/src/components/RewardsModal.jsx).

* **Źródła open-source:** [`lxsmnsyc/PRD`](https://github.com/lxsmnsyc/PRD) · [`Kangaroux/go-prd`](https://github.com/Kangaroux/go-prd) · [`HabitRPG/habitica`](https://github.com/HabitRPG/habitica)

---

## 5. Adaptacyjny kanał Flow: „Burza Akordów” (Lichess Storm/Streak) i ranking Glicko-2

### Psychologia i badania
* **Teoria Przepływu / Flow (Csíkszentmihályi, 1990):** Najgłębsze zaangażowanie (utrata poczucia czasu) występuje w wąskim korytarzu, gdzie poziom trudności wyzwania nieznacznie przewyższa bieżące umiejętności.
* **System Glicko-2 (Mark E. Glickman, 2001/2012):** Rozwinięcie klasycznego rankingu Elo o niepewność oceny (**Rating Deviation**, $\text{RD}$) i zmienność formy (**Volatility**, $\sigma$). Używany w Lichess nie tylko do oceny graczy, lecz także do **kalibrowania trudności zadań treningowych**.

### Jak działa to w kodzie (Piano Studio)
[`glicko2Engine.js`](../frontend/src/retention/glicko2Engine.js) implementuje pełny algorytm Marka Glickmana (z iteracją Illinoisa dla $\sigma'$, zweryfikowany testem jednostkowym na oficjalnym przykładzie numerycznym z publikacji autora). W [`CourseView.jsx`](../frontend/src/views/CourseView.jsx) zasila dwa tryby wzorowane na **Lichess Puzzle Storm & Streak**:
* **⚡ Burza 2 min:** Sprint z bonusem `+5 s` za serię 5 trafień i rosnącymi koszykami trudności (`950 → 2000 ELO`).
* **🔥 Seria bez błędu:** Wspinaczka od białych klawiszy do akordów septymowych i jazzowych — jeden błąd kończy podejście i prowokuje natychmiastowe *„Jeszcze jedna runda!”*.

* **Źródła open-source:** [`lichess-org/lila`](https://github.com/lichess-org/lila) (`PuzzleStreak.scala`) · [`animafps/glicko2.ts`](https://github.com/animafps/glicko2.ts) · [`CAHLR/pyBKT`](https://github.com/CAHLR/pyBKT)

---

## 6. Eliminacja tarcia: Weak-Spot Auto-Loop (Monkeytype) i Auto-Tempo Flow (DDA)

### Psychologia i badania
* **Projektowanie bez tarcia (Frictionless Micro-Loops):** Jedną z tajemnic fenomenalnej retencji **Monkeytype** jest funkcja *„Practice Missed Words”* — jedno kliknięcie natychmiast zamienia porażkę w precyzyjny mikro-trening.
* **Dynamic Difficulty Adjustment (DDA):** Gdy pętla ćwiczeniowa sama przyspiesza po czystym przejściu i zwalnia po potknięciu, użytkownik nie musi odrywać rąk od klawiatury, żeby sterować suwakami — pozostaje w nieprzerwanym stanie **Flow**.

### Jak działa to w kodzie (Piano Studio)
[`practiceDdaEngine.js`](../frontend/src/retention/practiceDdaEngine.js) rejestruje dokładne znaczniki czasowe błędów na osi czasu, wyszukuje metodą okna przesuwnego najgęstszy 2–3 taktowy klaster pomyłek i wystawia przycisk **1-klik „Przećwicz trudny fragment (takt X–Y · 70%)”**. Włączony tryb **Auto-Tempo Flow** automatycznie podnosi tempo o `+5%` po każdym przejściu `≥95%` (aż do 100%+) lub zwalnia o `-5%` przy `<75%`.

* **Źródła open-source:** [`monkeytypegame/monkeytype`](https://github.com/monkeytypegame/monkeytype) · [`arrakh/ArrDDA`](https://github.com/arrakh/ArrDDA)

---

## 7. Codzienne Misje (Daily Quests), Efekt Zeigarnika i metaanaliza grywalizacji

### Psychologia i badania
* **Efekt Zeigarnika (Bluma Zeigarnik, 1927, *Psychologische Forschung*):** Zadania rozpoczęte i przerwane przed ukończeniem utrzymują aktywne napięcie poznawcze w pamięci roboczej i są zapamiętywane znacznie silniej niż zadania domknięte. Widok paska *„68 / 80 trafionych nut — brakuje jeszcze 12!”* tuż po zakończeniu utworu niemal automatycznie uruchamia kolejną próbę.
* **Skuteczność grywalizacji w nauce (Sailer & Homner, 2020, *Educational Psychology Review*):** Systematyczna metaanaliza wykazała statystycznie istotny, pozytywny wpływ grywalizacji na efekty poznawcze, motywacyjne i behawioralne — najsilniejszy wtedy, gdy punkty i misje są połączone z realnym postępem umiejętności, a nie pustym „nabijaniem licznika”.

### Jak działa to w kodzie (Piano Studio)
[`questEngine.js`](../frontend/src/retention/questEngine.js) generuje deterministycznie (na podstawie daty `YYYY-MM-DD`) **3 stopniowane misje dnia** (łatwa rozgrzewka *Endowed Progress* → precyzja → nawyk), nalicza XP na płynnej krzywej kwadratowej, wyświetla komunikat Zeigarnika na ekranie ukończenia w [`StudioView.jsx`](../frontend/src/views/StudioView.jsx), a za komplet `3/3` przyznaje gwarantowany **Złoty Drop PRD**.

* **Źródła open-source:** [`gami-fied/gami.fied`](https://github.com/gami-fied/gami.fied) · [`ActiDoo/gamification-engine`](https://github.com/ActiDoo/gamification-engine)

---

## 8. Walka z paraliżem wyboru i ślepotą banerową: Ranker X-Algorithm i Sleeping, Recovering Bandit (Duolingo)

### Psychologia i badania
* **Paradoks Wyboru (Iyengar & Lepper, 2000, *JPSP*):** W słynnym „eksperymencie dżemowym” konsumenci mając 24 smaki kupowali 10-krotnie rzadziej niż przy 6 smakach. W aplikacji z 37+ utworami brak podpowiedzi *„co zagrać teraz?”* powoduje paraliż decyzyjny i porzucenie sesji.
* **Sleeping, Recovering Bandit (Yancey & Settles, KDD 2020 — Duolingo):** Zwykłe przypomnienia szybko wywołują habituację (użytkownik przestaje je zauważać lub je wyłącza). Duolingo opublikowało algorytm wielorękiego bandyty, który:
  1. wycisza („usypia”) ramiona niepasujące do kontekstu (nie przypomina o streaku, gdy dzisiejszy cel już zaliczony),
  2. nakłada wykładniczą karę za świeżo pokazany komunikat, która z czasem się **regeneruje**:
     $$\hat{U}_a = \left(\frac{\alpha_a}{\alpha_a + \beta_a} + c\sqrt{\frac{\ln(N + 2)}{\alpha_a + \beta_a}}\right) \cdot \left(1 - 0{,}85\,e^{-\Delta t_a / \tau_{\text{rec}}}\right)$$
  3. uczy się na bieżąco z kliknięć ($\alpha_a \mathrel{+}= 1$) i zamknięć ($\beta_a \mathrel{+}= 0{,}6$).

### Jak działa to w kodzie (Piano Studio)
[`recommenderBandit.js`](../frontend/src/retention/recommenderBandit.js) łączy:
* **Lokalny Ranker utworów (wzór X-Algorithm)** ważący pilność FSRS, bliskość 3★ (*Near-Miss*), dopasowanie trudności (*Flow*) i ulubione, z **karą za powtarzalność kategorii (Diversity Penalty)** — napędzający sekcję *„Polecane dla Ciebie na teraz”* oraz przycisk *„Następny idealny utwór”* po zakończeniu gry.
* **Sleeping, Recovering Bandit** sterujący inteligentnym, jednowierszowym banerem kontekstowym oraz opcjonalnymi (opt-in) powiadomieniami przeglądarki.

* **Źródła open-source:** [`jakemaz66/RecoveringSleepingBandit`](https://github.com/jakemaz66/RecoveringSleepingBandit) · [`twitter/the-algorithm`](https://github.com/twitter/the-algorithm) · [`xai-org/x-algorithm`](https://github.com/xai-org/x-algorithm) · [`davccavalcante/bayesdecide`](https://github.com/davccavalcante/bayesdecide)

---

## Etyka inżynierii nawyku: „Ciemne” vs „Białe” uzależnienie

Te same równania — RPE, Variable Ratio, Loss Aversion i Multi-Armed Bandits — można wykorzystać na dwa skrajnie różne sposoby:

| Wymiar | Ciemne wzorce (Dark Patterns / kasyna / infinite scroll) | Etyczna inżynieria nawyku (np. Piano Studio / Anki / Lichess) |
| :--- | :--- | :--- |
| **Cel sesji** | Maksymalizacja czasu ekranowego bez trwałej wartości | Krótki mikro-cel (5 min) budujący realną umiejętność |
| **Porażka / przerwa** | Płatny wykup żyć, manipulacja poczuciem winy | **EMA Siła Nawyku** + darmowe **Zamrożenie Serii** |
| **Losowość** | Nieprzejrzyste lootboxy za prawdziwe pieniądze | **Jawny licznik PRD** z dziennym limitem (3/dzień), zero monetyzacji |
| **Powiadomienia** | Agresywny spam bez zgody | **Recovering Bandit** tłumiący powtórzenia + pełny opt-in |

Gdy mechanizmy „uzależniające” pracują **po stronie użytkownika**, pomagają pokonać początkowy opór i zamienić trudny cel (naukę gry na instrumencie) w samonapędzającą się przyjemność.

---

## Bibliografia naukowa (recenzowane badania i publikacje)

1. **Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006).** *Distributed practice in verbal recall tasks: A review and quantitative synthesis.* Psychological Bulletin, 132(3), 354–380.
2. **Clark, L., Lawrence, A. J., Astley-Jones, F., & Gray, N. (2009).** *Gambling Near-Misses Enhance Motivation to Gamble and Recruit Win-Related Brain Circuitry.* Neuron, 61(3), 481–490.
3. **Cochran, W., & Tesser, A. (1996).** *The "What the Hell" Effect: Some effects of goal proximity and goal framing on performance.* W: L. L. Martin & A. Tesser (red.), *Striving and feeling: Interactions among goals, affect, and self-regulation* (s. 99–120). Lawrence Erlbaum Associates.
4. **Csíkszentmihályi, M. (1990).** *Flow: The Psychology of Optimal Experience.* Harper & Row.
5. **Eyal, N. (2014).** *Hooked: How to Build Habit-Forming Products.* Portfolio / Penguin.
6. **Ferster, C. B., & Skinner, B. F. (1957).** *Schedules of Reinforcement.* Appleton-Century-Crofts.
7. **Glickman, M. E. (2012/2022).** *Example of the Glicko-2 system.* Boston University / Harvard University ([glicko.net](http://www.glicko.net/glicko/glicko2.pdf)).
8. **Hull, C. L. (1932).** *The goal-gradient hypothesis and maze learning.* Psychological Review, 39(1), 25–43.
9. **Iyengar, S. S., & Lepper, M. R. (2000).** *When choice is demotivating: Can one desire too much of a good thing?* Journal of Personality and Social Psychology, 79(6), 995–1006.
10. **Kahneman, D., & Tversky, A. (1979).** *Prospect Theory: An Analysis of Decision under Risk.* Econometrica, 47(2), 263–291.
11. **Kivetz, R., Urminsky, O., & Zheng, Y. (2006).** *The Goal-Gradient Hypothesis Resurrected: Purchase Acceleration, Illusionary Goal Progress, and Customer Retention.* Journal of Marketing Research, 43(1), 39–58.
12. **Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010).** *How are habits formed: Modelling habit formation in the real world.* European Journal of Social Psychology, 40(6), 998–1009.
13. **Nunes, J. C., & Drèze, X. (2006).** *The Endowed Progress Effect: How Artificial Advancement Increases Effort.* Journal of Consumer Research, 32(4), 504–512.
14. **Sailer, M., & Homner, L. (2020).** *The Gamification of Learning: a Meta-analysis.* Educational Psychology Review, 32(1), 77–112.
15. **Schultz, W., Dayan, P., & Montague, P. R. (1997).** *A Neural Substrate of Prediction and Reward.* Science, 275(5306), 1593–1599.
16. **Settles, B., & Meeder, B. (2016).** *A Trainable Spaced Repetition Model for Language Learning.* Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (ACL 2016), 1848–1858.
17. **Yancey, K. P., & Settles, B. (2020).** *A Sleeping, Recovering Bandit Algorithm for Optimizing Recurring Notifications.* Proceedings of the 26th ACM SIGKDD International Conference on Knowledge Discovery & Data Mining (KDD 2020), DOI: [10.1145/3394486.3403351](https://doi.org/10.1145/3394486.3403351).
18. **Ye, J., Su, J., & Cao, Y. (2022).** *A Stochastic Shortest Path Algorithm for Optimizing Spaced Repetition Scheduling.* Proceedings of the 28th ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD 2022).
19. **Zeigarnik, B. (1927).** *Über das Behalten von erledigten und unerledigten Handlungen.* Psychologische Forschung, 9, 1–85.

---

## Źródła algorytmów Open-Source (GitHub)

* **FSRS / Spaced Repetition:** [`open-spaced-repetition/ts-fsrs`](https://github.com/open-spaced-repetition/ts-fsrs) · [`open-spaced-repetition/awesome-fsrs`](https://github.com/open-spaced-repetition/awesome-fsrs) · [`duolingo/halflife-regression`](https://github.com/duolingo/halflife-regression)
* **Nawyki, Serie i Heatmapy:** [`iSoron/uhabits`](https://github.com/iSoron/uhabits) (`Score.kt`) · [`TiltTek/progression`](https://github.com/TiltTek/progression) · [`NirajDN/Duolingo-Clone`](https://github.com/NirajDN/Duolingo-Clone) · [`glutanimate/review-heatmap`](https://github.com/glutanimate/review-heatmap) · [`grubersjoe/react-activity-calendar`](https://github.com/grubersjoe/react-activity-calendar)
* **Gry rytmiczne i Game Feel:** [`ppy/osu`](https://github.com/ppy/osu) (`OsuScoreProcessor.cs`) · [`stepmania/stepmania`](https://github.com/stepmania/stepmania) · [`catdad/canvas-confetti`](https://github.com/catdad/canvas-confetti) · [`Bewelge/MIDIano`](https://github.com/Bewelge/MIDIano) · [`sightread/sightread`](https://github.com/sightread/sightread)
* **Zmienne nagrody (PRD & RPG Drops):** [`lxsmnsyc/PRD`](https://github.com/lxsmnsyc/PRD) · [`Kangaroux/go-prd`](https://github.com/Kangaroux/go-prd) · [`HabitRPG/habitica`](https://github.com/HabitRPG/habitica) (`scoreTask.js`, `randomDrop.js`) · [`slayedkaito/token-tower-gacha-simulator`](https://github.com/slayedkaito/token-tower-gacha-simulator)
* **Adaptacyjne wyzwania i DDA:** [`lichess-org/lila`](https://github.com/lichess-org/lila) (`PuzzleStreak.scala`) · [`animafps/glicko2.ts`](https://github.com/animafps/glicko2.ts) · [`mmai/glicko2js`](https://github.com/mmai/glicko2js) · [`monkeytypegame/monkeytype`](https://github.com/monkeytypegame/monkeytype) · [`arrakh/ArrDDA`](https://github.com/arrakh/ArrDDA) · [`CAHLR/pyBKT`](https://github.com/CAHLR/pyBKT)
* **Misje, Ranking i Bandyci:** [`gami-fied/gami.fied`](https://github.com/gami-fied/gami.fied) · [`ActiDoo/gamification-engine`](https://github.com/ActiDoo/gamification-engine) · [`jakemaz66/RecoveringSleepingBandit`](https://github.com/jakemaz66/RecoveringSleepingBandit) · [`davccavalcante/bayesdecide`](https://github.com/davccavalcante/bayesdecide) · [`twitter/the-algorithm`](https://github.com/twitter/the-algorithm) · [`xai-org/x-algorithm`](https://github.com/xai-org/x-algorithm)

---

## Mapa implementacji w projekcie Piano Studio

| # | Mechanizm | Specyfikacja | Silnik (kod JS) |
| :-: | :--- | :--- | :--- |
| 1 | FSRS Spaced Repetition („Rdzewiejące utwory i akordy”) | [01-fsrs-spaced-repetition.md](./specs/01-fsrs-spaced-repetition.md) | [`fsrsEngine.js`](../frontend/src/retention/fsrsEngine.js) |
| 2 | Seria dni + Zamrożenie + Siła Nawyku EMA + Heatmapa 365d | [02-streak-ema-heatmap.md](./specs/02-streak-ema-heatmap.md) | [`habitEngine.js`](../frontend/src/retention/habitEngine.js) |
| 3 | ScoreV2, Okna czasowe, Fever, Ghost PB, Konfetti, Fala LED Casio | [03-scorev2-fever-led-wave.md](./specs/03-scorev2-fever-led-wave.md) | [`rhythmScoring.js`](../frontend/src/retention/rhythmScoring.js) |
| 4 | Zmienne nagrody PRD + 6 brzmień Web Audio + 5 motywów Canvas | [04-prd-drops-unlockables.md](./specs/04-prd-drops-unlockables.md) | [`rewardEngine.js`](../frontend/src/retention/rewardEngine.js) |
| 5 | Burza Akordów / Seria bez błędu + Ranking Glicko-2 | [05-piano-storm-glicko2.md](./specs/05-piano-storm-glicko2.md) | [`glicko2Engine.js`](../frontend/src/retention/glicko2Engine.js) |
| 6 | Weak-Spot Auto-Loop (1 klik) + Auto-Tempo Flow (DDA) | [06-weak-spot-loop-flow-dda.md](./specs/06-weak-spot-loop-flow-dda.md) | [`practiceDdaEngine.js`](../frontend/src/retention/practiceDdaEngine.js) |
| 7 | 3 Codzienne Misje (Zeigarnik + Endowed Progress) + XP | [07-daily-quests-zeigarnik.md](./specs/07-daily-quests-zeigarnik.md) | [`questEngine.js`](../frontend/src/retention/questEngine.js) |
| 8 | Ranker „Co zagrać teraz?” (X-Algorithm) + Recovering Bandit | [08-smart-recommender-bandit.md](./specs/08-smart-recommender-bandit.md) | [`recommenderBandit.js`](../frontend/src/retention/recommenderBandit.js) |
