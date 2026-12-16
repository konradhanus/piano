# Piano Studio — Anti-AI-Slop Audit, Information Architecture & All-Screens Specification

> **Design Lead:** Head of Design & Design Systems Architect  
> **Master FigCraft Document:** `design/Piano_Studio_Atelier_All_Screens.figcraft` (10 pełnych ekranów + IA + Atomic Design System)  
> **Design System Code & Storybook:** `frontend/src/design-system/`  

---

## 1. Highest-Starred GitHub Anti-AI-Slop Skills Applied

Przeanalizowano i połączono zasady czterech najwyżej ocenianych repozytoriów / skilli anti-AI-slop na GitHubie oraz praktyki industrial/instrument design (Dieter Rams, Teenage Engineering, Linear, Calm Music UI):

| Skill / Repozytorium GitHub | Popularność | Kluczowe reguły wdrożone w Piano Studio v2 |
| :--- | :---: | :--- |
| **`anthropics/skills@frontend-design`** | ~208k+ (ekosystem) | Odrzucenie generycznych szablonów dark SaaS, fioletowych akcentów AI, powtarzalnych siatek 3 kart z ikonkami i sztucznego marketingowego copy. |
| **`pbakaus/impeccable`** | 125k+ gwiazdek | Zakaz `Inter` jako domyślnego fontu display, zakaz fioletu/indygo, zakaz zagnieżdżonych kart w kartach, zakaz szarego tekstu na kolorowych tłach, zakaz dekoracyjnych kropek statusu i „zupy z pigułek”. |
| **`Nutlope/hallmark` (v2.0 lokalny)** | Top anti-slop | 16 twardych bramek Floor + Surface Ladder (biała przestrzeń → hairline 1px → wklęsła wnęka bez ramki → karta), zakaz tracked ALL-CAPS eyebrowów (Gate 54/67), zakaz łańcuchów `·` i strzałek `→` w przyciskach (Gate 63), zakaz mono na etykietach (Gate 64), max 1 wypełniony przycisk główny na ekran (F4), akcent <5% viewportu (Gate 23). |
| **`Vanszs/AntiSlopUI` & Calm Instrument IA** | Rosnące standardy | Architektura wokół rytuału ćwiczenia, progresywne ujawnianie kontroli (Progressive Disclosure), ciepły ciemny tryb bez halacji, brak nachalnych banerów w trakcie gry. |

---

## 2. Bezlitosny audyt v1 (co było AI slopem i jak zostało usunięte)

| Naruszenie w naszym v1 | Złamana reguła | Naprawa w **Piano Studio v2** |
| :--- | :--- | :--- |
| `Inter` używany wszędzie (nagłówki, karty, przyciski) | Impeccable + Hallmark Gate 1 | Para instrumentu koncertowego: **`Playfair Display`** (tytuły utworów, nagłówki ekranów, akordy, ocena) + **`Nunito Sans`** (interfejs, tabele, kontrolki) + **`Liberation Mono` / `JetBrains Mono`** wyłącznie dla liczb pomiarowych (`112 BPM`, `0:42`, `9 994:18:42`). |
| Fiolet (`violet9`) przypisany do „YouTube AI” i dropów | Hallmark Gate 2a + Impeccable | **Zero fioletu.** Cała aplikacja żyje w spójnym świecie ciepłego hebanu Steinwaya (`#12110f`) i mosiądzu młoteczkowego (`#d99b38`). |
| Tęczowe obramowania 1px wokół kart (amber, cyan, jade, ruby, violet) | Hallmark Gate 3, 23 + Dieter Rams | **Zero kolorowych ramek wokół kart.** Hierarchię buduje światło powierzchni i ciche linie 1px (`#2e2a25`). Kolor służy wyłącznie jako precyzyjny sygnał muzyczny (Prawa Ch 4 = mosiądz, Lewa Ch 3 = stalowy błękit, błąd/LED = cynober, połączenie MIDI = szałwia). |
| Karty zagnieżdżone w kartach (np. `Completion`, `MasteryModal`, `Library`) | Hallmark Gate 4 + Impeccable | **Jedna warstwa konteneryzacji.** Statystyki rozdzielane pionowymi liniami 1px bez pudełek; tabele pełnej szerokości na poziomych liniach bez zewnętrznej ramki karty. |
| Tracked ALL-CAPS eyebrowy (`SCOREV2`, `ARENA ADAPTACYJNA`, `RESONANCE`) | Hallmark Gate 54, 66, 67 | **Zero eyebrowów i zero wersalików w etykietach.** Nagłówki tabel, nawigacja i etykiety w naturalnym sentence case (`Nunito Sans`), bez rozstrzelenia liter. |
| „Zupa z pigułek” (15–25 obramowanych pigułek na ekran) + łańcuchy `A · B · C` + strzałki `→` | Hallmark Gate 63 + Calm UI | Redukcja pigułek o >75%. Kolumny i łamania linii zamiast kropek `·`; czyste czasowniki na przyciskach (`Zagraj`, `Ćwicz fragment`, `Przygotuj utwór`). |
| Przeładowany `MasteryModal` (7 sekcji w jednym oknie dialogowym) | Hallmark `flow.md` (Modal = ostateczność) | Awans `Postępu` do pełnoprawnej spokojnej zakładki nawigacji (3 podwidoki: *Rytuał i misje*, *Licznik 10 000 godzin*, *Brzmienia i motywy*). |

---

## 3. Nowa Architektura Informacji (Ritual-First Instrument IA)

Zamiast 4 silosów narzędziowych + 3 ciężkich modali w topbarze + banera Bandit w trakcie gry, aplikacja ma **4 spokojne kierunki główne** i **1 panel sprzętowy**:

```text
Piano Studio (56px Calm Topbar — bez ramek, bez pigułek w nawigacji)
├── 1. Ćwicz (domyślny stół instrumentu)
│   ├── 01 Studio — Aktywne ćwiczenie (640px scena 61 kl. + cichy pasek transportu + szuflada Narzędzia)
│   └── 02 Studio — Spokojne podsumowanie (ocena Playfair Display, statystyki na liniach, 1 CTA na trudny fragment)
├── 2. Repertuar (wszystkie źródła utworów w jednym miejscu)
│   ├── 03 Katalog + „Dzisiaj do zagrania” (3 propozycje na liniach + 8-wierszowa tabela nad zgięciem)
│   └── 04 Dodaj z YouTube lub pliku audio / MIDI (konwerter Basic Pitch ONNX + własne aranżacje)
├── 3. Kurs i Trener (nauka + trening adaptacyjny)
│   ├── 05 Ścieżka 21 lekcji + cichy Trener FSRS (układ asymetryczny, 0 zagnieżdżonych kart)
│   └── 06 Burza Akordów 2:00 i Seria Glicko-2 (skupiony ekran treningowy bez rozpraszaczy)
├── 4. Postęp (pełnoekranowa przestrzeń refleksji — zastępuje przeładowane modale)
│   ├── 07 Rytuał i misje (4 metryki na liniach, 3 codzienne misje, pełna roczna mapa 52 tygodnie)
│   ├── 08 Licznik 10 000 godzin (monumentalny zegar, kamienie milowe i rangi)
│   └── 09 Brzmienia i motywy (kolekcja 6 brzmień Web Audio, 5 palet sceny i odznaki PRD)
└── [Prawy róg topbaru] Casio LK-280 (jedyny live wskaźnik sprzętowy)
    └── 10 Arkusz konfiguracji USB MIDI i diod LED (kanały 3/4, ciche diody CC7=0, test LED)
```

---

## 4. Spis wszystkich 10 ekranów w nowym dokumencie FigCraft

Plik **`design/Piano_Studio_Atelier_All_Screens.figcraft`** zawiera 5 stron:
1. `01 Architektura Informacji` — mapa IA, lista wyeliminowanego AI slopu, drabina powierzchni (Surface Ladder).
2. `02 System — Fundamenty` — 100% ciepło-tonowana paleta Steinway Ebony & Brass (zmienne FigCraft), typografia (`Playfair Display` / `Nunito Sans` / `Liberation Mono`), siatka odstępów 4/8px i budżet akcentu <5%.
3. `03 System — Komponenty Atomic` — reużywalne komponenty FigCraft (Atoms, Molecules, Organisms) bez pigułkozy i kolorowych ramek.
4. `04 Ekrany 01–05 (Rdzeń)` — `01_Studio_Cwiczenie`, `02_Studio_Podsumowanie`, `03_Repertuar_Katalog`, `04_Repertuar_YouTube_MIDI`, `05_Kurs_i_Trener`.
5. `05 Ekrany 06–10 (Tryby, Postęp i Sprzęt)` — `06_Trener_Burza_Glicko2`, `07_Postep_Rytual_i_Mapa`, `08_Postep_Licznik_10000h`, `09_Postep_Brzmienia_i_Motywy`, `10_Casio_LK280_MIDI_Sheet`.

## 5. Permanent Product Invariant — Stały duży licznik 10 000 godzin (NIGDY NIE USUWAĆ)

- W **prawym górnym rogu paska głównego** (`<header className="topbar">` w `frontend/src/App.jsx`, `data-testid="mastery-countdown-topbar"`) musi być **na stałe widoczny duży licznik odliczający od 10 000h do zostania pianistą** na każdym ekranie i nad nakładkami.
- Czas odlicza się **wyłącznie podczas aktywnej gry na klawiszach** (`shouldMasteryCountNow` w `frontend/src/utils/masteryTracker.js`); po pauzie, zakończeniu utworu, w Odsłuchu i w bezczynności zegar natychmiast się zatrzymuje (`PAUZA`).
- Reguła utrwalona w `.agents/rules/mastery-countdown-invariant.md` oraz chroniona testami `frontend/tests/masteryCountdown.test.mjs` w CI.
