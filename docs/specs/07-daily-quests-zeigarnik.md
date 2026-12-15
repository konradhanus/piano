# Specyfikacja 07: Codzienne Misje (Daily Quests), Efekt Zeigarnika, Endowed Progress oraz System XP/Poziomów

## 1. Cel i mechanizm psychologiczny
- **Efekt Zeigarnika (Zeigarnik, 1927):** Ludzki umysł utrzymuje aktywne napięcie poznawcze wobec zadań rozpoczętych, lecz niedokończonych. Widok paska *„68 / 80 trafionych nut — zostało tylko 12!”* bezpośrednio na ekranie zakończenia utworu jest jednym z najsilniejszych wyzwalaczy kolejnej sesji.
- **Endowed Progress Effect (Nunes & Drèze, 2006):** Pierwsza z 3 misji ma bardzo niski próg wejścia (kończy się w 1–2 minuty), co natychmiast daje poczucie pędu (`1/3 ukończone`) i dramatycznie zwiększa odsetek użytkowników kończących komplet `3/3`.
- **Krzywa XP i Poziomów (`TiltTek/progression`, Habitica):** Przelicza każdą aktywność (utwory, lekcje, misje, trener) na widoczny postęp poziomu i gwarantowany **Złoty Drop PRD** za komplet 3/3 misji dnia.

## 2. Algorytm
Bazuje na [`gami-fied/gami.fied`](https://github.com/gami-fied/gami.fied), [`ActiDoo/gamification-engine`](https://github.com/ActiDoo/gamification-engine) oraz [`TiltTek/progression`](https://github.com/TiltTek/progression).

### A. Deterministyczny generator 3 misji dnia (`generateDailyQuests(dateKey)`)
Na podstawie hasha daty `YYYY-MM-DD` generujemy 3 zróżnicowane misje:
1. **Tier 1 (Rozgrzewka, `+40 XP`):** np. zagraj `80` poprawnych nut lub ćwicz `3` minuty.
2. **Tier 2 (Precyzja, `+75 XP`):** np. seria `18×` combo, trafność `≥88%`, lub `≥650 000` ScoreV2.
3. **Tier 3 (Nawyk/Rozwój, `+100 XP`):** np. ukończ `2` utwory/lekcje, rozwiąż `8` wyzwań Trenera FSRS/Burzy lub zrealizuj `100%` celu dziennego.
- **Bonus za komplet `3/3`:** `+100 XP` + gwarantowany **Złoty Drop PRD**!

### B. Krzywa poziomów XP
$$\text{XP}_{\text{req}}(L) = 120 + 60(L - 1) + 12(L - 1)^2$$

## 3. Podział na zadania
1. Utworzenie [questEngine.js](../../frontend/src/retention/questEngine.js): generator deterministyczny, aktualizacja postępu `applyQuestProgress()`, krzywa poziomów `getLevelInfo()`, detektor Zeigarnika `getZeigarnikHook()`.
2. Persystencja w [storage.js](../../frontend/src/utils/storage.js) (`klawisz_quests_v1`).
3. Komponent [QuestsBar.jsx](../../frontend/src/components/QuestsBar.jsx) (widoczny na ekranie ukończenia w `StudioView`, w `MasteryModal` oraz w `LibraryView`) + kompaktowa pigułka `🎯 x/3 · Lv.N` w nagłówku [App.jsx](../../frontend/src/App.jsx).
4. Integracja zdarzeń ze `StudioView.jsx` (utwory, combo, trafność, ScoreV2) i `CourseView.jsx` (rozwiązane wyzwania Trenera FSRS/Burzy) oraz przyznawanie gwarantowanego dropu PRD przy `3/3`.
5. Testy jednostkowe (`retention.test.mjs`) weryfikujące deterministyczność generatora, naliczanie XP, awans poziomu i wykrywanie najbliższej niedomkniętej misji (Zeigarnik).
