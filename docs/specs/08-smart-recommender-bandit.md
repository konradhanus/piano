# Specyfikacja 08: Lokalny Ranker „Co zagrać teraz?” (X-Algorithm + Diversity) i Sleeping, Recovering Bandit (Duolingo)

## 1. Cel i mechanizm psychologiczny
- **Eliminacja paraliżu decyzyjnego (Choice Overload, Iyengar & Lepper, 2000):** W bibliotece 37+ utworów użytkownik często nie wie, od czego zacząć, i zamyka kartę. 3 spersonalizowane karty *„Polecane na teraz”* oraz *„Następny idealny utwór”* po zakończeniu gry tworzą bezszwowy przepływ (efekt *Next Up*).
- **Przeciwdziałanie ślepocie banerowej i zmęczeniu powiadomieniami (Desensitization):** Stałe komunikaty tracą skuteczność po 2–3 dniach. Algorytm **Sleeping, Recovering Bandit** opublikowany przez Duolingo (Yancey & Settles, KDD 2020) wybiera tylko *aktywne (nieśpiące)* w danym kontekście bodźce i nakłada **karę za świeże użycie**, która z czasem „regeneruje się” wykładniczo.

## 2. Algorytmy matematyczne
Bazują na [`twitter/the-algorithm`](https://github.com/twitter/the-algorithm), [`xai-org/x-algorithm`](https://github.com/xai-org/x-algorithm), [`jakemaz66/RecoveringSleepingBandit`](https://github.com/jakemaz66/RecoveringSleepingBandit) oraz [`davccavalcante/bayesdecide`](https://github.com/davccavalcante/bayesdecide).

### A. Wielosygnałowy Ranker Utworów z karą różnorodności (X-Algorithm)
$$\text{Score}(u) = 45(1 - R_u) + 34\,\text{NearMiss}_u + 24\,\text{FlowFit}_u + 14\,\text{Fav}_u + 12\,\text{Novelty}_u - \text{RecencyPenalty}_u$$
- Podczas wyboru top $K = 3$ stosujemy zachłanną **karę różnorodności kategorii** (`-18` za każdą już wybraną kategorię), aby użytkownik dostawał zróżnicowane propozycje.

### B. Sleeping, Recovering Bandit (Duolingo KDD 2020)
Każde ramię $a$ (typ bodźca: *ochrona streaka*, *rdzewiejący FSRS*, *misja Zeigarnika*, *utwór o włos od 3★*, *Burza Akordów*, *mikro-cel*) ma stan Beta $(\alpha_a, \beta_a)$ i czas ostatniego użycia $t_a$:
1. **Sleeping constraint:** odrzucamy ramiona nieadekwatne do obecnego stanu (np. nie przypominamy o streaku, gdy dzisiejszy cel już zaliczony).
2. **Recovering reward estimate:**
   $$\hat{U}_a = \left(\frac{\alpha_a}{\alpha_a + \beta_a} + c\sqrt{\frac{\ln(N + 2)}{\alpha_a + \beta_a}}\right) \cdot \left(1 - 0{,}85\,e^{-\Delta t_a / \tau_{\text{rec}}}\right)$$
   gdzie $\tau_{\text{rec}} = 12\text{h}$. Świeżo pokazany komunikat ma silnie stłumiony wynik i musi „odpocząć”.
3. **Uczenie się online:** Kliknięcie CTA zwiększa $\alpha_a \leftarrow \alpha_a + 1$; odrzucenie zwiększa $\beta_a \leftarrow \beta_a + 0{,}6$.

## 3. Podział na zadania
1. Utworzenie czystego silnika [recommenderBandit.js](../../frontend/src/retention/recommenderBandit.js): `rankRecommendedSongs()`, `selectRecoveringBanditTrigger()`, `recordBanditFeedback()`.
2. Persystencja stanu ramion bandyty w [storage.js](../../frontend/src/utils/storage.js) (`klawisz_bandit_v1`).
3. Integracja w [LibraryView.jsx](../../frontend/src/views/LibraryView.jsx) (pasek 3 kart **„Polecane dla Ciebie na teraz”** z uzasadnieniem) i [StudioView.jsx](../../frontend/src/views/StudioView.jsx) (**„Następny idealny utwór”** na ekranie końcowym).
4. Inteligentny baner kontekstowy **Sleeping, Recovering Bandit** w [App.jsx](../../frontend/src/App.jsx) oraz opcjonalny przycisk powiadomień przeglądowych (Web Notifications opt-in) w [MasteryModal.jsx](../../frontend/src/components/MasteryModal.jsx).
5. Testy jednostkowe (`retention.test.mjs`) weryfikujące Diversity Penalty w Rankerze oraz tłumienie i regenerację ramion w Recovering Bandit.
