# 09 — Wielopoziomowe aranżacje utworów (1–5), Fragment vs Całość i Analityka Postępu

> **Rola:** Product Owner & Lead UX/UI Designer  
> **Zgodność:** `design/NO_SLOP_IA_DESIGN_SPEC.md` (Steinway Ebony & Hammer Brass, zero fioletu, zero zagnieżdżonych kart, zero tracked ALL-CAPS eyebrowów, zero pigułkozy) oraz `.agents/rules/mastery-countdown-invariant.md` (stały duży licznik 10 000h w prawym górnym rogu).

---

## 1. Problem i cel produktowy

Dotychczas każdy utwór w bibliotece (`202` pozycje) istniał jako **jeden krótki fragment** (mediana czasu trwania `19,4 s`, rozkład trudności: `49` na poziomie 1, `137` na poziomie 2, `12` na poziomie 3, `4` na poziomie 4, `0` na poziomie 5). Przykładowo *Dla Elizy* miała wyłącznie 25-sekundowy fragment A–B–A, bez części F-dur, burzliwego epizodu C i finału, a początkujący nie mógł zejść na łatwiejszą wersję, zaś zaawansowany pianista nie mógł zagrać pełnej wersji koncertowej.

### Cele biznesowe i dydaktyczne
1. **Jeden utwór = jedna encja w katalogu** — brak duplikowania wierszy w Repertuarze, Ulubionych, własnych kategoriach i strumieniu Odkrywaj.
2. **Jednolita, gradowana 5-stopniowa drabinka trudności** dla każdego z `202` utworów (`1 010` grywalnych aranżacji łącznie):
   - **I · Początkujący** (`fragment`) — główny motyw melodyczny (pojedyncza linia prawej ręki), spokojny bas (1 dźwięk na takt), łagodniejsze tempo.
   - **II · Podstawowy** (`fragment`) — klasyczny 2-sekcyjny układ (np. zwrotka + refren / temat A), wygodny dwudźwiękowy lub prosty rytmiczny akompaniament lewej ręki.
   - **III · Średni** (`rozszerzony`) — poszerzona forma (wstęp, główne sekcje, rozwinięcie/druga zwrotka, zakończenie), pełniejsze wzorce akompaniamentu, okazjonalne dwudźwięki harmoniczne w prawej ręce.
   - **IV · Zaawansowany** (`całość`) — **pełny utwór** (wszystkie główne sekcje, np. rondo A–B–A–C–A lub Wstęp–Zwrotka–Refren–Zwrotka 2–Refren–Mostek–Refren finałowy–Outro), bogatsza faktura akordowa i pełne tempo docelowe.
   - **V · Mistrzowski** (`całość · koncert`) — **pełna, wymagająca wersja koncertowa** (wszystkie sekcje w całości, pełna polifonia/oktawy/arpeggia/przebiegi szesnastkowe/wariacje i koncertowa koda), dopasowana ergonomicznie do 61 klawiszy **Casio LK-280 (`C2–C7`, MIDI `36–96`)**.
3. **Pamięć wykonań per `(utwór, poziom)` i inteligentne dopasowanie** — pianista zawsze widzi:
   - który poziom jest dla niego **polecany** teraz (na podstawie jego historii gry, tempa, lekcji kursu i rankingu Glicko-2),
   - **jak poszło ostatnio** (ocena, trafność, tempo, data, delta względem poprzedniego podejścia),
   - **czy progres rośnie, czy spada** (trend z regresji liniowej + średnia ruchoma + wykresy SVG),
   - kiedy warto **awansować poziom wyżej** (np. `≥ 92%` trafności w `≥ 95%` tempa) albo **zejść niżej / zwolnić** (np. 2× z rzędu `< 68%`).

---

## 2. Architektura Informacji (IA)

| Widok | Rola w nowej funkcji | Kluczowe elementy UI (bez AI slopu) |
| :--- | :--- | :--- |
| **Repertuar** (`#utwory`) | Wybór utworu i poziomu z lotu ptaka + inspekcja szczegółów | 1 wiersz = 1 utwór. Kolumna **Poziom**: 5-stopniowa klikalna drabinka `1–5` ze stanem opanowania (pusty / stalowy / szałwiowy / mosiężny) i subtelną kropką rekomendowanego poziomu. Kliknięcie przycisku `Szczegóły` / tytułu otwiera **płaski panel rozwijany** (wnęka `walnut-well` bez zagnieżdżonej karty) z listą 5 poziomów (zakres `fragment`/`całość`, czas, BPM, sekcje, wynik), notatką „Jak ostatnio poszło” oraz wykresami SVG trafności, wyniku/tempa i opanowania 1–5. |
| **Ćwicz / Studio** (`#studio`) | Płynne ćwiczenie i zmiana poziomu bez opuszczania sceny | W pasku tytułu utworu: spokojny przełącznik `1–5` (`seg-group--walnut`) z krótką etykietą zakresu (`fragment` / `rozszerzony` / `całość`). Przed startem: jednolinijkowa wskazówka „Ostatnio na tym poziomie…” z deltą i trendem. |
| **Podsumowanie sesji** | Natychmiastowa informacja zwrotna i decyzja o kolejnym kroku | Kicker z aktywnym poziomem i zakresem, porównanie z poprzednim podejściem (`+5% trafności`, `Lepiej niż ostatnio`), mini wykres **sparkline** ostatnich podejść oraz kontekstowy przycisk awansu (`Gotowy na poziom X`) lub utrwalenia. |
| **Postęp → Analityka i utwory** (`#postep-analityka`) | Globalna refleksja nad formą i opanowaniem repertuaru | 4. podzakładka w `Postęp`: profil poziomu pianisty (`1,0–5,0`), porównanie 7 dni / ostatnich 5 sesji (`rośnie` / `stabilnie` / `spadek`), główny wykres SVG historii trafności i ScoreV2 ze średnią ruchomą, rozkład opanowanych poziomów `1–5` oraz tabela granych utworów z trendem i mini-wykresem sparkline. |
| **Odkrywaj** (`#odkrywaj`) | Szybkie odkrywanie w stylu Reels | 1 karta = 1 utwór, automatyczny dobór polecanego poziomu, 5-kropkowy wskaźnik trudności i szybki wybór poziomu `1–5` na karcie. |

---

## 3. Model danych i zapis (`localStorage`, wstecznie kompatybilny)

1. **`klawisz_progress_v1`** (rozszerzony bez łamania istniejących pól):
   - `completedLessons`: bez zmian.
   - `songScores[songId]`: agregat ogólny dla utworu (zachowany dla 100% wstecznej kompatybilności).
   - `arrangementScores["${songId}::t${tier}"]`:
     - `songId`, `tier`, `scope`, `bestAccuracy`, `bestScore`, `bestGrade`, `bestTempoScale`, `bestEffectiveScore`, `maxStreak`, `stars`, `plays`, `fullCombos`, `lastAccuracy`, `lastScore`, `lastGrade`, `lastTempoScale`, `lastMode`, `lastPlayedAt`, `firstPlayedAt`, `masteredAt`.
   - `lastTierBySong[songId]`: ostatnio wybrany/grany poziom (`1..5`).
2. **`klawisz_attempts_v1`** (osobny klucz, aby nie spowalniać `klawisz_progress_v1`):
   - Tablica chronologiczna rekordów podejść (limit `1 500` globalnie, max `60` na parę `(songId, tier)`):
     `{ id, songId, tier, scope, ts, accuracy, score, effectiveScore, grade, stars, maxStreak, hits, missed, wrong, tempoScale, mode, handMode, durationSec, weakSpotBar, fullCombo }`.
3. **`klawisz_fsrs_v1`**:
   - Zapisuje niezależne karty pamięci `song:${songId}::t${tier}` oraz utrzymuje zsynchronizowaną kartę zbiorczą `song:${songId}`.
4. **Migracja legacy**:
   - Jeśli istnieje wyłącznie stary wpis `songScores[songId]` bez żadnego `arrangementScores[songId::t*]`, zostaje automatycznie zmapowany w pamięci na domyślny poziom utworu (`song.defaultTier`), więc historia użytkownika nie ginie.

---

## 4. Algorytm dopasowania poziomu i wykrywania trendu (`skillAnalytics.js`)

- **Efektywność z uwzględnieniem tempa:**  
  `effectiveMastery = round(accuracy * clamp(0.55 + 0.45 * tempoScale, 0.55, 1.05))`  
  (zawsze prezentujemy jawną surową trafność `%` obok tempa, np. `91% · 100% tempa`, żeby `88% w 100% tempa` nie wyglądało gorzej niż `92% w 65% tempa`).
- **Profil pianisty (`skillTier` ∈ `[1.0, 5.0]`):**  
  Ważona wykładniczo (półokres `30 dni`) średnia z podejść na poziomach `1..5` przesunięta wg jakości wykonania (`≥94%` → `+0.65`, `≥88%` → `+0.30`, `≥78%` → `0`, `≥68%` → `-0.35`, `<68%` → `-0.65`), połączona z oceną Glicko-2 (skalowaną do `1..5`) i progresem kursu (`completedLessons`).
- **Trend wykonania (`analyzeTierProgress`):**  
  Porównuje ostatnie podejście z poprzednim (`accuracyDelta`, `scoreDelta`, `tempoDelta`) oraz liczy nachylenie regresji liniowej po ostatnich maks. `10` podejściach (`slope`) i średnią kroczącą (3 i 5 prób).
  - `improving`: `slope >= 1.2` lub `effectiveDelta >= 3`
  - `declining`: `slope <= -1.2` lub `effectiveDelta <= -3`
  - `steady`: pomiędzy
  - `new`: brak podejść (lub `1` podejście — bez fałszywego trendu).
- **Rekomendacja poziomu dla utworu (`recommendTierForSong`):**
  - **Utwór grany:** jeśli najwyższy opanowany poziom (`bestAccuracy >= 90` przy `bestTempoScale >= 0.9` lub ocena `S`/`SS`) to `M < 5` → sugeruj `M + 1`. Jeśli 2 ostatnie próby na najwyżej granym poziomie miały `accuracy < 68` i `tier > 1` → sugeruj `tier - 1`. W przeciwnym razie sugeruj kontynuację aktywnego poziomu.
  - **Utwór nowy:** sugeruj poziom najbliższy `pianistProfile.skillTier` (z łagodnym zakotwiczeniem do bazowej natury utworu).
