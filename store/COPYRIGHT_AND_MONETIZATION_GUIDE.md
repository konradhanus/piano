# Przewodnik Strategiczny: Prawa Autorskie, Licencjonowanie, Monetyzacja i Publikacja w Sklepach (2026)

> Dokument operacyjny dla właściciela projektu **Klawisz — Nauka Pianina** (Konrad Hanus).  
> Zawiera konkretne zasady prawne dla App Store i Google Play, mapę drogową licencjonowania hitów w przyszłości, rekomendacje cenowe (AdMob + IAP) oraz instrukcję przejścia wymogu 12 testerów w Google Play.

---

## 1. Dlaczego NIE można wrzucić do App Store i Google Play współczesnych hitów pop/rock/filmowych bez licencji?

Wersja webowa projektu zawiera rozbudowany katalog współczesnych utworów (Metallica, Queen, Hans Zimmer, Henry Mancini, Marek Grechuta, Perfect, Lady Pank, sanah, Dawid Podsiadło itd.). Choć w przeglądarce prywatnego projektu hobbystycznego często nie spotyka się natychmiastowej blokady, **publikacja komercyjna w Apple App Store i Google Play (z reklamami lub zakupami w aplikacji) podlega rygorystycznej kontroli prawnej**:

1. **Autorskie prawa majątkowe trwają 70 lat od śmierci ostatniego współtwórcy** (kompozytora i autora tekstu — zarówno w Polsce/UE, jak i w USA dla nowszych dzieł). Dopóki ten okres nie upłynął, nikt nie może legalnie dystrybuować utworu bez zgody wydawcy (publisher).
2. **Własna aranżacja MIDI to wciąż „opracowanie” utworu chronionego** (art. 2 Prawa autorskiego): nawet jeśli każda nuta została ręcznie przepisana i uproszczona na 61 klawiszy, rozporządzanie i korzystanie z opracowania (zwłaszcza w aplikacji z AdMob/IAP) wymaga zgody właściciela praw do utworu oryginalnego (tzw. *print / interactive sheet music / lyric & display rights*).
3. **Pobieranie z YouTube (yt-dlp) jest bezwzględnie zakazane przez Apple i Google**:
   - **Apple Guideline 5.2.3** (*Audio/Video Downloading*) i **2.1** — automatyczne odrzucenie aplikacji za dostęp do strumieni YouTube lub martwe połączenie do lokalnego backendu `127.0.0.1`.
   - **Google Play** — naruszenie YouTube Terms of Service i polityki IP skutkuje usunięciem aplikacji, a przy powtórzeniu **dożywotnim banem konta Google Play Developer** (powiązanym z dowodem osobistym/firmą i kartą płatniczą).
4. **Znaki towarowe (Trademarks)**: używanie nazw marek takich jak „Tetris” czy „Casio LK-280” w tytule aplikacji grozi odrzuceniem z powodu naruszenia znaku towarowego (*Impersonation / Apple 5.2.1*). Dlatego w wersji Store:
   - nazwa aplikacji to niezależna marka **„Klawisz — Nauka Pianina”** / **„Klawisz — Piano Trainer”**,
   - zgodność z klawiaturami (np. Casio LK-280) opisujemy wyłącznie rzeczowo i informacyjnie z jawnym zastrzeżeniem braku powiązań.

---

## 2. Co JEST w 100% legalne i bezpieczne już DZIŚ (Store Edition v1.0)?

Dzięki flagowaniu kompilacji `VITE_STORE_BUILD=true` oraz modułom `storeEdition.js` i `storeStubEmpty.js`, binarny pakiet mobilny (`.ipa` / `.aab`) **nie zawiera ani jednego bajtu** chronionych utworów osób trzecich, a jednocześnie oferuje bogaty, wartościowy produkt:

| Zasób w Store Edition v1.0 | Liczba | Status prawny |
|---|---|---|
| **Utwory w domenie publicznej (istniejące po audycie)** | **34** | **100% legalne na całym świecie** (wszyscy kompozytorzy zmarli przed 1955 r.; usunięto etykietę „Canticle” ze *Scarborough Fair*; wyłączono *He's a Pirate*, *Korobeiniki/Tetris* i *House of the Rising Sun* dla zerowego ryzyka) |
| **Nowe arcydzieła domeny publicznej (`publicDomainExpanded.js`)** | **10** | **100% legalne na całym świecie** (Chopin Nokturn op. 9 nr 2, Debussy Clair de Lune, Mozart Eine kleine Nachtmusik, Vivaldi Wiosna, Grieg W grocie Króla Gór, Joplin Maple Leaf Rag, Schubert Ave Maria, Bach Inwencja nr 1, Beethoven Sonata Patetyczna Adagio, Krakowiaczek) |
| **Autorskie etiudy `Klawisz Originals`** | **2** | **100% własność dewelopera** (Etiuda Rockowa e-moll Power Riff + Spacer Jazzowy Walking Bass — dają fanom rocka i jazzu świetny materiał bez żadnego ryzyka IP!) |
| **Łącznie kuratorowanych utworów Store Edition** | **46** | **230 pełnych, ręcznie opracowanych aranżacji** (każdy utwór na 5 poziomach trudności T1–T5!) |
| **Akademia Pianina (Kurs od zera do jazzu)** | **80 lekcji** | **100% legalne** (autorskie ćwiczenia i fragmenty domeny publicznej) |
| **Lokalny import plików MIDI (`.mid`/`.midi`) i audio użytkownika** | **Bez limitu** | **100% legalne** — użytkownik ładuje własne pliki z pamięci telefonu lokalnie, a aplikacja pełni rolę prywatnego odtwarzacza/trenera (tak jak Synthesia czy Pianoteq) |

> **Ważna wskazówka rozwojowa na v1.1–v1.5 (bez kosztów licencji):**  
> Zanim wydasz choćby złotówkę na licencje pop/rock, możesz spokojnie rozbudować katalog do **100+ utworów w 100% legalnie**, dodając kolejne dzieła z domeny publicznej (Chopin Etiudy/Preludia/Polonezy, Rachmaninow zmarły 1943, Liszt, Czajkowski, Paderewski zm. 1941, Moniuszko, Szymanowski zm. 1937, polskie pieśni patriotyczne i ludowe, standardy ragtime/blues przed 1928 r.) oraz serie **Klawisz Originals** (np. *Etiuda Filmowa*, *Ballada Pop C-dur*, *Lo-Fi Hip-Hop Study*).

---

## 3. Jak legalnie dodać współczesne hity (Pop / Rock / Filmowe / Polskie) w przyszłości?

Gdy aplikacja osiągnie realną skalę (np. **5 000 – 10 000+ aktywnych użytkowników miesięcznie** i stały przychód), możesz rozpocząć oficjalne licencjonowanie współczesnego repertuaru. Oto realne ścieżki branżowe stosowane przez Simply Piano, Flowkey, Yousician i Skoove:

### Ścieżka A: Agregatory i wydawcy nut interaktywnych (najszybsza droga dla aplikacji mobilnych)
Zamiast negocjować z 50 artystami osobno, podpisuje się umowę z globalnym agregatorem praw nutowych/interaktywnych:
- **Hal Leonard Corporation** (*ArrangeMe / Sheet Music Direct / Hal Leonard Digital Licensing*) — największy na świecie katalog nut edukacyjnych (Disney, Hans Zimmer, The Beatles, Queen, Coldplay, pop, rock, film). Kontakt: dział *Digital Licensing & Educational Apps*.
- **Musicnotes** oraz **Alfred Music** / **Faber Music** — silne katalogi edukacyjne i filmowe (Warner Chappell, Harry Potter, muzyka filmowa).
- **Wielka Trójka Wydawców (Major Publishers)** — bezpośrednie umowy dla aplikacji z subskrypcją:
  - **Universal Music Publishing Group (UMPG)**
  - **Sony Music Publishing**
  - **Warner Chappell Music**

### Ścieżka B: Polskie hity (Grechuta, Perfect, Lady Pank, Kult, Dżem, sanah, Podsiadło)
- **ZAiKS** (Stowarzyszenie Autorów ZAiKS — *Wydział Licencji i Inkaso / Prawa Online i Druk*) — zarządza prawami większości polskich autorów i kompozytorów.
- **Uwaga kluczowa o „prawach do opracowania / aranżacji”**: samo ZAiKS może udzielić licencji na zwielokrotnianie i publiczne udostępnianie w internecie/aplikacji, **ale na modyfikację utworu (uproszczona aranżacja T1–T3) i wyświetlanie interaktywnego zapisu graficznego („interactive sheet music / piano roll”) często wymagana jest zgoda samego wydawcy muzycznego (sub-publishera w Polsce, np. Kayax, Mystic, Sony/UMPG/Warner Polska lub spadkobierców twórcy)**.

### Realistyczny model finansowy przy licencjonowaniu hitów:
- **Opłaty licencyjne**: zazwyczaj **15%–30% przychodu netto (revenue share)** ze sprzedaży/subskrypcji + często **Minimum Guarantee (MG)** od ok. **5 000–25 000 USD/rok** na katalog (dlatego licencjonowanie współczesnych hitów ma sens biznesowy dopiero przy modelu **subskrypcji Pro, np. 29–49 zł/mies.**, a NIE przy samej aplikacji z reklamami AdMob!).

---

## 4. Strategia Monetyzacji: AdMob eCPM & Cennik „Usuń reklamy na zawsze”

### A. Realistyczne widełki eCPM w Google AdMob (kategoria Music / Education, 2026)

| Rynek | Banner (dół ekranu) | Interstitial (między sesjami) | Rewarded Video (opcjonalne) |
|---|---|---|---|
| **Polska (PL)** | `0,30 – 0,90 USD` | `2,50 – 6,00 USD` | `5,00 – 11,00 USD` |
| **UE Zachodnia (DE / FR / UK)** | `0,70 – 1,80 USD` | `5,00 – 11,00 USD` | `10,00 – 18,00 USD` |
| **USA / Kanada / Australia** | `1,20 – 3,00 USD` | `9,00 – 18,00 USD` | `16,00 – 30,00 USD` |

*Praktyczny wniosek:* W Polsce 1 000 aktywnych użytkowników dziennie (DAU) generujących średnio 2 interstitiale + kilka wyświetleń banera dziennie daje orientacyjnie ok. **200–450 USD/mies.** z samego AdMob. Na rynkach EN/US ta sama liczba użytkowników potrafi wygenerować **3–4× więcej** — dlatego dwujęzyczna obecność (PL + EN) w App Store i Google Play jest absolutnie kluczowa!

### B. Rekomendowane ceny jednorazowego IAP (`com.hanuscommercialarts.klawisz.remove_ads`)

Jednorazowy zakup **„Usuń reklamy na zawsze”** (bez subskrypcji) ma w Polsce znacznie wyższą konwersję (zwykle **2%–5%** aktywnych użytkowników) niż subskrypcja, bo użytkownicy są zmęczeni abonamentami i bardzo cenią uczciwą, jednorazową płatność:

| Region | Rekomendowana cena standardowa | Cena premierowa (pierwsze 30 dni — opcjonalnie) | Przychód netto po prowizji 15%* |
|---|---|---|---|
| **Polska (PL)** | **24,99 zł** *(lub 19,99 zł)* | **14,99 zł** | ok. `17,25 zł` *(przy 24,99 zł z VAT 23% i prowizją 15%)* |
| **Strefa Euro (EU)** | **4,99 € – 5,99 €** | **3,99 €** | ok. `3,50 € – 4,20 €` |
| **USA / Global** | **4.99 $ – 5.99 $** | **3.99 $** | ok. `4.24 $ – 5.09 $` |

*\*Zarówno **Apple App Store Small Business Program**, jak i **Google Play 15% Service Fee Tier** obniżają prowizję z 30% do **15%** dla deweloperów poniżej 1 mln USD rocznego przychodu — koniecznie zapisz się do obu programów PRZED premierą!*

### C. Złote zasady UX reklam (wysokie oceny 4.8★ + zero naruszeń polityki AdMob)
1. **NIGDY nie wyświetlaj reklam podczas aktywnej gry ani nad klawiaturą** (ryzyko przypadkowych kliknięć = blokada konta AdMob *Invalid Traffic* + 1-gwiazdkowe recenzje).
2. **Baner adaptacyjny**: wyłącznie w widokach przeglądania (*Repertuar*, *Kurs*, *Postęp*), z wyraźnym odstępem (`>= 8–12 px`) od przycisków nawigacji.
3. **Interstitial (reklama pełnoekranowa)**: maksymalnie **raz na 3 ukończone sesje/utwory** i z twardym limitem czasu (**cooldown minimum 180 sekund**), wyłącznie na naturalnym przejściu (np. po zamknięciu podsumowania wyniku — NIGDY w połowie utworu i NIGDY przy otwieraniu aplikacji na zimno).
4. **Spokojny ekran „Usuń reklamy”**: pokaż jednoznacznie: *„Jednorazowa opłata — bez subskrypcji”* + przycisk *„Przywróć zakupy”* + linki do Polityki Prywatności i Regulaminu.

---

## 5. Google Play: Zasada 12 Testerów przez 14 Dni (dla Kont Osobistych)

Jeśli Twoje konto **Google Play Console** zostało utworzone po 13 listopada 2023 r. jako **konto osobiste (Personal)** (a nie firmowe / Organization z numerem D-U-N-S), Google wymaga przejścia **zamkniętych testów (Closed Testing)** przed odblokowaniem przycisku „Apply for production”:

### Twarde wymagania Google Play:
- Minimum **12 testerów** zapisanych (opted-in) w ścieżce **Closed Testing** przez **14 kolejnych dni bez przerwy**.
- Testerzy muszą realnie pobrać aplikację z linku testowego Google Play i korzystać z niej (samo dodanie maila do listy bez instalacji często kończy się odrzuceniem wniosku o dostęp do produkcji!).

### Sprawdzona checklista, jak zdać za 1. razem:
1. **Zrekrutuj 18–20 testerów (zapas!)**, aby nawet jeśli 3–4 osoby odinstalują aplikację lub opuszczą test przed końcem, licznik NIGDY nie spadł poniżej 12 przez pełne 14 dni.
   - Gdzie znaleźć testerów w 1 dzień: rodzina/znajomi z Androidem, społeczności polskich deweloperów (np. grupy FB/Discord Android Dev Polska) lub wzajemne testy (np. `r/AndroidClosedTesting` — pamiętaj, by testerzy naprawdę uruchamiali aplikację co kilka dni).
2. **Skonfiguruj Google Group** (łatwiejsze niż ręczne wpisywanie maili w Play Console) → podłącz grupę do ścieżki *Closed testing (Track 1)* → wgraj podpisany `.aab` (`versionCode 1`).
3. **Wyślij przynajmniej 1–2 aktualizacje w trakcie 14 dni** (np. w dniu 5. i 10. — drobne poprawki UX zgłoszone przez testerów). Algorytm i recenzent Google Play oceniają, czy test rzeczywiście posłużył poprawie jakości!
4. **Zbieraj konkretny feedback** (zrzuty ekranu, uwagi o wielkości klawiszy na różnych ekranach, działaniu USB MIDI, głośności dźwięku) — przyda się w formularzu **Production Access**, w którym Google pyta:
   - *How did you recruit testers?*
   - *What feedback did you receive from testers?*
   - *What changes did you make based on testing?*
5. **Alternatywa bez testu 12 testerów**: jeśli prowadzisz działalność gospodarczą / spółkę z bezpłatnym numerem **D-U-N-S** (Dun & Bradstreet), konto typu **Organization** w Google Play Console jest zwolnione z obowiązku 14-dniowego testu 12 testerów.

---

## 6. Szybka Checklista Przed Wysłaniem Pierwszego Buildu

- [ ] Zapisz się do **Apple Small Business Program (15%)** i **Google Play 15% Service Fee Tier**.
- [ ] Podmień testowe ID reklam AdMob (`ca-app-pub-3940256099942544/...`) na swoje produkcyjne Ad Unit IDs przed buildem release (i dodaj `app-ads.txt` do strony domowej po uruchomieniu AdMob).
- [ ] Upewnij się, że produkcyjny build mobilny powstaje ZAWSZE z flagą **`VITE_STORE_BUILD=true`** i zweryfikuj, że w paczce jest dokładnie **46 utworów** (0 utworów chronionych).
- [ ] Sprawdź działanie stron prawnych na GitHub Pages:
  - `https://konradhanus.github.io/piano/privacy.html`
  - `https://konradhanus.github.io/piano/support.html`
  - `https://konradhanus.github.io/piano/terms.html`
- [ ] Przetestuj zakup `com.hanuscommercialarts.klawisz.remove_ads` oraz **Przywróć zakupy** na sandboxie Apple (StoreKit Testing / TestFlight) oraz Google Play License Testers.
- [ ] Przygotuj po 4–6 estetycznych zrzutów ekranu (iPhone 6.9", iPad 13", Android Phone + 10" Tablet) prezentujących: Studio z Trybem Czekania, Akademię (80 lekcji), Repertuar (5 poziomów trudności), Panel USB/BLE MIDI i Analizę Postępów.
