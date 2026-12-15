# Specyfikacja 01: Powtórki interwałowe FSRS („Rdzewiejące utwory i akordy”)

## 1. Cel i mechanizm psychologiczny
- **Awersja do straty (Loss Aversion, Kahneman & Tversky, 1979):** Użytkownik znacznie silniej reaguje na wizję *utraty wyćwiczonej umiejętności* (rdzewiejący utwór spadający z 96% na 68% pamięci mięśniowej) niż na abstrakcyjną obietnicę postępu.
- **Efekt rozłożenia w czasie (Spacing Effect, Ebbinghaus / Cepeda et al., 2006):** Powtórka dokładnie w momencie, gdy prawdopodobieństwo przypomnienia spada w okolice ~85–90%, maksymalizuje przyrost stabilności pamięci przy minimalnym nakładzie czasu.

## 2. Algorytm matematyczny (FSRS-4.5/5 DSR + HLR)
Bazuje na otwartym standardzie [`open-spaced-repetition/ts-fsrs`](https://github.com/open-spaced-repetition/ts-fsrs) oraz [`duolingo/halflife-regression`](https://github.com/duolingo/halflife-regression).

Każdy element (utwór `song:<id>`, lekcja `lesson:<id>`, klawisz `note:<midi>`, akord `chord:<symbol>`) posiada stan pamięci:
- $S$ (**Stability**) — czas (w dniach), po którym prawdopodobieństwo przypomnienia spada ze 100% do 90%.
- $D \in [1, 10]$ (**Difficulty**) — trudność bazowa elementu dla konkretnego ucznia.
- $R(t, S)$ (**Retrievability**) — krzywa zapominania (power-law):
  $$R(t, S) = \left(1 + \frac{19}{81} \cdot \frac{t}{S}\right)^{-0.5}$$
  gdzie $t$ to liczba dni od ostatniej powtórki. Dla $t = S$ zachodzi dokładnie $R(S, S) = 0{,}90$.
- **Okres półtrwania pamięci (HLR half-life):** $h = \frac{3 \cdot 81}{19} S \approx 12{,}79 S$ dni (moment, w którym $R = 0{,}5$).

### Mapowanie wyników gry na oceny FSRS (`1..4`)
- **Utwór / Lekcja w Studiu:**
  - trafność `< 65%` → `Rating.Again (1)` (lapse — skrócenie stabilności, wzrost trudności)
  - trafność `65–82%` → `Rating.Hard (2)`
  - trafność `83–94%` → `Rating.Good (3)`
  - trafność `>= 95%` (i tempo ≥ 0.90) → `Rating.Easy (4)`
- **Trener klawiszy / akordów:**
  - błąd lub użyta podpowiedź LED → `Again (1)` / `Hard (2)`
  - poprawnie `> 4.0 s` → `Hard (2)`
  - poprawnie `1.5–4.0 s` → `Good (3)`
  - błyskawicznie `< 1.5 s` bez podpowiedzi → `Easy (4)`

## 3. Podział na zadania
1. Utworzenie czystego modułu [fsrsEngine.js](../../frontend/src/retention/fsrsEngine.js) (DSR update, krzywa $R(t,S)$, kolejka powtórek, klasyfikacja `fresh / rusting / critical / new`).
2. Persystencja w [storage.js](../../frontend/src/utils/storage.js) pod kluczem `klawisz_fsrs_v1` + automatyczna aktualizacja przy zapisie wyniku gry.
3. Integracja z [LibraryView.jsx](../../frontend/src/views/LibraryView.jsx):
   - Baner/karty **„Do odświeżenia dziś (FSRS)”** dla utworów z $R < 0.88$.
   - Kolumna/wskaźnik **Pamięć** przy każdym zagranym utworze.
4. Integracja z [CourseView.jsx](../../frontend/src/views/CourseView.jsx):
   - Zastąpienie `randomItem()` inteligentną kolejką FSRS (`selectNextTrainerItem`).
   - Etykieta powodu wyboru wyzwania (np. *Powtórka FSRS*, *Nowy klawisz*) i licznik kart do powtórki.
   - Oznaczenie rdzewiejących ukończonych lekcji kursu.
5. Testy jednostkowe matematyki FSRS (`retention.test.mjs`) i weryfikacja `npm run build`.

## 4. Kryteria akceptacji
- $R(0, S) = 1$, $R(S, S) \approx 0.90$, $R$ maleje monotonicznie ze wzrostem $t$.
- Ocena `Again` obniża stabilność $S$ i podnosi trudność $D$; `Good`/`Easy` zwiększają stabilność $S$ i wydłużają interwał `due`.
- Kolejka trenera zawsze priorytetyzuje karty z najniższym $R$ (poniżej progu), mieszając nowe elementy i nigdy nie powtarzając dwukrotnie tego samego elementu pod rząd.
