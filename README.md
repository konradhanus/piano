# Klawisz — Studio nauki gry na pianinie dla Casio LK-280

Kompletna aplikacja webowa do nauki gry na pianinie od podstaw, stworzona pod klawiaturę **Casio LK-280** (z podświetlanymi klawiszami USB MIDI) oraz dowolny inny keyboard USB MIDI.

## Wersja online (GitHub Pages)

Otwórz aplikację bezpośrednio w przeglądarce:
**https://konradhanus.github.io/piano/**

1. Otwórz stronę w **Google Chrome**, **Microsoft Edge** lub **Operze** (przeglądarki z obsługą **Web MIDI API** — połączenie HTTPS na GitHub Pages jest w pełni wspierane).
2. Podłącz keyboard (np. **Casio LK-280**) kablem USB do komputera i włącz zasilanie klawiatury.
3. Kliknij **Podłącz Casio LK-280** w prawym górnym rogu, zezwól przeglądarce na dostęp do MIDI i graj!
4. Na GitHub Pages w 100% działają: **Studio gry (Synthesia 61/88 klawiszy)**, **podłączenie keyboardu USB MIDI i diody LED**, **Licznik Mistrzowski 10 000 godzin**, **Kurs od podstaw (21 lekcji + trener akordów)**, **Biblioteka 37 utworów (w tym 11 polskich kolęd)**, **ulubione (★) i własne kategorie** oraz **import własnych plików `.mid` / `.midi`**.

## Jak działa podświetlanie klawiszy na Casio LK-280

- Aplikacja wysyła komunikaty MIDI na domyślne kanały nawigacji **Casio LK-280**:
  - **Kanał 3** — lewa ręka (podświetlenie LED)
  - **Kanał 4** — prawa ręka (podświetlenie LED)
- W oknie **Konfiguracja Casio LK-280** możesz wybrać port wejścia/wyjścia, włączyć **Ciche diody (CC7=0)**, przełączyć kanały lub uruchomić **Test diod LED**.
- Jeśli chcesz grać na wbudowanym syntezatorze fortepianowym przeglądarki bez podwójnego dźwięku, ścisz pokrętło Volume na Casio lub wyłącz `Local Control` w menu `FUNCTION` klawiatury.

## Uruchomienie lokalne (z konwerterem YouTube / MP3 AI)

Jeśli chcesz dodatkowo korzystać z zakładki **YouTube na pianino** (pobieranie audio przez `yt-dlp` + `ffmpeg` i lokalna transkrypcja AI **Spotify Basic Pitch ONNX**):

1. Zbuduj frontend (jednorazowo): `cd frontend && npm install && npm run build`
2. Kliknij dwukrotnie **`start.bat`** (lub uruchom w terminalu `python backend/server.py`).
3. Otwórz w Chrome lub Edge adres: `http://localhost:8765`.

## Funkcje aplikacji

- **Studio gry (Synthesia 61 klawiszy)** — spadające nutki z numeracją palców 1–5, tryb **Czekaj na mnie** (zatrzymuje utwór i podświetla klawisz na keyboardzie, dopóki go nie zagrasz), tryb rytmiczny, odsłuch demo, pętla A–B, regulacja tempa 35%–140%, wybór ręki z automatycznym akompaniamentem drugiej ręki oraz metronom.
- **Kurs od podstaw** — 7 modułów i 21 lekcji od pierwszego kontaktu z 61 klawiszami po grę obiema rękami + interaktywny **Trener klawiatury i akordów** z podpowiedziami LED na Casio LK-280.
- **Biblioteka utworów** — 37 najpopularniejszych melodii, klasyków i **11 polskich kolęd** (m.in. *Lulajże, Jezuniu*, *Wśród nocnej ciszy*, *Przybieżeli do Betlejem*, *Bóg się rodzi*, *Dzisiaj w Betlejem*, *Cicha Noc*, *He's a Pirate*) dopasowanych do 61 klawiszy (C2–C7), z systemem **ulubionych (★ przypiętych na górze)**, **własnymi kategoriami** oraz importem `.mid` / `.midi`.
- **Licznik Mistrzowski (10 000 godzin) i Silnik Nawyków** — odlicza na żywo dokładnie podczas gry, z dziennym mikro-celem (5–30 min), **serią dni (Streak) + Zamrożeniem Serii (❄️)**, wskaźnikiem **Siły Nawyku (EMA z Loop Habit Tracker)**, **heatmapą aktywności 365 dni** oraz szybkimi kamieniami milowymi.
- **8 naukowych mechanizmów retencji i Flow (100% lokalnie na GitHub Pages)**:
  1. **Powtórki interwałowe FSRS** (*„Rdzewiejące utwory i akordy”* — model DSR)
  2. **Seria dni + Zamrożenie Serii + Siła nawyku EMA + Heatmapa 365 dni**
  3. **Punktacja ScoreV2 (`osu!lazer`), okna czasowe, tryb FEVER/OVERDRIVE, Live Ghost PB, konfetti i fizyczna fala LED na Casio LK-280**
  4. **Zmienne nagrody PRD (*Warcraft III / Habitica*)** odblokowujące **6 brzmień Web Audio** (*Steinway, Rhodes, Klawesyn, Warm Pad, 8-bit*), **5 motywów sceny Canvas** i odznaki
  5. **Burza Akordów (2 min) i Seria bez błędu** z dokładnym **rankingiem Glicko-2** (wzorowane na *Lichess Puzzle Storm/Streak*)
  6. **Smart Weak-Spot Auto-Loop (1 klik)** ze znacznikami błędów na osi czasu + **Auto-Tempo Flow (DDA)** w pętli A–B
  7. **3 Codzienne Misje (Efekt Zeigarnika + Endowed Progress)** z systemem poziomów XP
  8. **Lokalny Ranker „Co zagrać teraz?” (X-Algorithm + Diversity)** oraz **Sleeping, Recovering Bandit (Duolingo)** dla inteligentnych podpowiedzi i opcjonalnych powiadomień
- **Dokumentacja i artykuł naukowy:**
  - Pełny artykuł do publikacji (z badaniami naukowymi i źródłami GitHub): [`docs/ARTYKUL_MECHANIZMY_UZALEZNIAJACE_W_APLIKACJACH.md`](docs/ARTYKUL_MECHANIZMY_UZALEZNIAJACE_W_APLIKACJACH.md)
  - Specyfikacje techniczne wszystkich 8 modułów: [`docs/specs/`](docs/specs/)
- **YouTube i audio na pianino (tryb lokalny)** — wbudowana wyszukiwarka YouTube, pobieranie audio (`yt-dlp` + `ffmpeg`), lokalna transkrypcja polifoniczna AI (**Spotify Basic Pitch ONNX**) oraz inteligentny aranżer dzielący muzykę na lewą i prawą rękę w 3 poziomach trudności (Łatwy / Średni / Pełny) z eksportem do `.mid` (Kanały 3 i 4 Casio).
