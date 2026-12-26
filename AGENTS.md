# Instrukcja dla agentów — SRW Database

> **To jest jedyny plik startowy sesji.** Po odczytaniu go w całości wykonaj kolejno:
> **(0) natychmiastowe uruchomienie stałego live preview → (1) otwarcie PR ze wstępnym planem →
> (2) lektura obowiązkowa → (3) audyt poprzedniego scalonego PR: (3a) merytoryczny z kwerendą,
> (3b) kodu, (3c) pozostałych zmian → (4) domyślna pętla jakości bazy.** Szczegóły: §3,
> ADR 0014 i ADR 0028. Nie czekaj na osobne zlecenie rozszerzania bazy w tych granicach;
> konkretne zlecenie właściciela wyznacza priorytet pracy.

## 1. Czym jest ten projekt

Prywatny **dziennik rozgrywki** w gry z serii *Super Robot Wars* prowadzony równolegle z graniem.
Baza rośnie w tempie grania: jeden rozegrany epizod = jeden skrypt = kilkanaście nowych wpisów.

Czym to **nie jest**:

- nie jest serwisem fanowskim ani encyklopedią całej serii — opisujemy **tylko to, co zostało rozegrane**,
- nie jest projektem tłumaczeniowym — repozytorium `mtgcrawler/srw-oe-translation` jest osobną sprawą
  i nie dostarcza tu żadnego materiału,
- nie jest produktem dla publiczności — witryna ma `noindex`, a jej odbiorcą jest właściciel.

Trzy zdania, które wyznaczają wszystkie decyzje: **właściciel tylko gra i tylko wrzuca skrypt.
Agent buduje z niego bazę. Witryna istnieje po to, żeby oglądać zależności i czytać analizy.**

## 2. Pętla epizodu (po dostawie nowego skryptu)

Materiał wejściowy: plik `episodes/<gra>/epNNN.md` (surowy skrypt, często plus lista nowych
postaci/mechów podana w wiadomości). Wynik pracy:

1. **Wpis epizodu** `content/epizody/<gra>-epNNN.md` — streszczenie, sceny, wątki fabularne, komentarz,
   obsada. To najważniejszy wpis: z niego wynikają wszystkie odsyłacze.
2. **Encje** — dla każdej postaci i mecha ze skryptu wpis w odpowiednim dziale. Bronie opisujesz
   w treści mecha (nie jako osobny wpis). Nowe encje tylko wprost z dostawy (ADR 0012 i 0017),
   **także ilustracyjnej**: obraz postaci lub mecha od właściciela jest podstawą utworzenia
   wpisu. Przy braku tekstu uzupełniasz opis kwerendą lub pamięcią modelu, z właściwym
   poziomem pochodzenia. Nie zakładasz encji wynikającej wyłącznie z opisu innej encji. Encja już istniejąca **nie jest duplikowana**: dopisujesz jej
   nowe wystąpienie (pole `gry`, `mechy`) i uzupełniasz treść, jeśli skrypt wniósł coś nowego.
   **Seria i nazwa strony pochodzą z listy uczestników dostawy** (ADR 0037): seria wpisana tam
   na twardo jest serią strony, a przezwisko, pod którym postać mówi w skrypcie, to pole
   `pseudonim` strony pod imieniem i nazwiskiem — nie osobna strona. Z tej samej listy pochodzi
   załoga: pilot główny i piloci wspierający stoją w polu `piloci` mecha, a mech w polu `mechy`
   każdego z nich.
3. **Relacje** — pola frontmattera (`postacie`, `mechy`, `serie`, `gra`) plus wikilinki
   w treści. Bez nich wpis jest wyspą: nie pojawi się w „Powiązaniach" na stronie encji.
4. **Analiza i komentarz** — gdzie wątek pochodzi z anime (seria + odcinek, jeśli wiadomo),
   co dodano, co zmieniono, czego zabrakło. Tabela `## Wątki fabularne` w treści epizodu.
5. **Dziennik zmian** — nowy wpis na górze `content/co-nowego.md`, nagłówek `## RRRR-MM-DD GG:MM` (czas zapisu wpisu, `Europe/Warsaw`, ADR 0048). Datę odczytaj z zegara (`TZ=Europe/Warsaw date`), a nie z poprzedniego nagłówka; po commicie uzgodnij ją z pierwszym zapisem w Git. Nie jest to czas wdrożenia witryny.
6. **Zielono** — `npm test` i `npm run build` muszą przejść. Build nie wypuści artefaktu
   z martwym wikilinkiem, brakującym odsyłaczem albo niepoprawnym oznaczeniem pochodzenia.

Szczegółowa lista kroków: `docs/guides/PRZEPLYW_EPIZODU.md`.

## 3. Tryb sesji (ADR 0007, 0014 i 0028)

### Kolejność domyślna

0. **Natychmiast uruchom live preview i pozostaw go aktywnym.** Po odczytaniu tego pliku
   sprawdź gałąź i stan repozytorium; po resecie najpierw odzyskaj zdalną gałąź sesji.
   Pobierz pełną historię, jeśli klon jest płytki, uruchom świeży `npm run build`, a następnie
   wystartuj `npm run serve` narzędziem `start_process` i sprawdź nasłuch na `0.0.0.0:3000`.
   Podgląd ma działać od tego momentu przez całą sesję: nie zatrzymuj go między krokami,
   po kolejnych buildach pozostaw ten sam serwer, a po awarii lub resecie uruchom go ponownie
   przed dalszą pracą. Przed zakończeniem tury sprawdź, że proces nadal żyje (ADR 0028).
1. **Otwórz PR ze wstępnym planem sesji.** Pracuj wyłącznie na gałęzi przypisanej do sesji.
   Jeśli PR sesji już istnieje, kontynuuj go — nie twórz drugiego. W nowej sesji: pusty commit
   porządkowy (`git commit --allow-empty`), push gałęzi sesji, `gh pr create`. Plan obejmuje
   lekturę, audyt w trzech częściach i pętlę jakości; **audyt oznacz jako do wykonania**, nie
   jako gotowy. PR powstaje przed lekturą pozostałych dokumentów i przed zmianami
   merytorycznymi.
2. **Wykonaj lekturę obowiązkową.** Przeczytaj wszystkie ADR-y w `docs/decisions/` po kolei,
   potem `docs/LESSONS.md`, `docs/guides/ENVIRONMENT.md` i `docs/guides/SCHEMAT_DANYCH.md`.
   Każdy plik w całości — jeśli narzędzie utnie wynik, dobierz resztę. Potwierdź, że krok 0
   zapewnił pełną historię gita. Przy nowej dostawie przeczytaj również
   `docs/guides/PRZEPLYW_EPIZODU.md` i cały materiał wejściowy.
3. **Przeprowadź audyt poprzedniego scalonego PR.** Ustal go przez
   `gh pr list --state merged --limit 3`, przeczytaj opis, listę plików i diff
   (`gh pr view <nr>`, `gh pr diff <nr>`). Audytuj faktyczne zmiany, nie tylko opis PR.
   Wyniki poniższych części zapisz oddzielnie w opisie PR sesji:
   - **(3a) Merytoryczny audyt zmian w stronach bazy, oparty na kwerendzie.** Porównaj zmienione
     twierdzenia z nietykalnymi skryptami i dostawami. Dla danych spoza dostawy przeprowadź
     kwerendę i odczytaj źródła potwierdzające konkretne fakty. Sprawdź poprawność, związek
     źródła z twierdzeniem, poziomy wiarygodności, relacje i granicę rozegranej fabuły.
     Sam działający URL, opis poprzedniego agenta ani zielone testy nie są potwierdzeniem
     merytorycznym. Zapisz, co sprawdzono, w jakim źródle i kiedy; oddziel ustalenia od luk.
     Nieudana kwerenda lub brak dostępu oznacza brak weryfikacji, nie potwierdzenie.
   - **(3b) Audyt zmian w kodzie.** Przeczytaj zmieniony kod i odpowiednie testy. Sprawdź
     zgodność z ADR-ami, regresje, walidację danych, bezpieczeństwo i wpływ na renderowanie.
     Uruchom `npm test` i `npm run build`; zielony wynik nie zastępuje przeglądu kodu.
   - **(3c) Audyt pozostałych zmian**, np. dokumentacji, konfiguracji i procesu. Sprawdź
     spójność instrukcji, ADR-ów i implementacji. Gdy danej kategorii zmian nie było,
     zaznacz „nie dotyczy”. W każdej części podaj zakres i nieweryfikowane kwestie.
4. **Uruchom domyślną pętlę jakości bazy.** Nie czekaj na osobne zlecenie po audycie:
   pogłębiaj wpisy, uzupełniaj powiązania i twórz brakujące encje dopuszczone przez ADR-y.
   Nowe fakty mogą pochodzić z kwerendy albo pamięci modelu, z jawnym rozdzieleniem poziomów.
   Dla każdego małego kroku:
   - wybierz konkretną lukę lub błąd, zaczynając od ustaleń audytu, i dopisz cel do planu PR;
   - sprawdź materiał i granicę fabuły; kwerenda nie uprawnia do spoilerów;
   - w scenach zapisz nawiązania do konkretnych odcinków lub rozdziałów oryginału w osobnym bloku
     `## Nawiązania do oryginalnych odcinków` — tylko tam, gdzie takie nawiązania występują
     (`docs/guides/PRZEPLYW_EPIZODU.md` §1a);
   - uzupełnij wpisy i relacje: sprawdzone źródła w `{{zrodlo ... }}`, pamięć modelu
     w `{{wiedza ... }}` bez linków; dostawa pozostaje nadrzędna i niezmieniona;
   - nowe encje zakładaj **tylko wtedy, gdy występują wprost w istniejącej dostawie**
     (ADR 0012, 0013 i 0017), także ilustracyjnej lub wcześniej pominiętej.
     Ilustracja bez opisu tekstowego nie czeka na dodatkową dostawę: tworzysz wpis
     i uzupełniasz opis kwerendą lub oznaczoną pamięcią modelu. Kwerenda lub pamięć modelu nie są samodzielną podstawą utworzenia encji;
   - dodaj wpis do `content/co-nowego.md`, uruchom `npm test` i `npm run build`,
     zacommituj, wypchnij i zaktualizuj opis PR; potem przejdź do następnej luki.
   Nie dodawaj treści dla samej objętości. Gdy nie ma kolejnego uzasadnionego uzupełnienia
   zgodnego z zasadami, odnotuj wynik i zakończ turę. Blokadę lub potrzebę decyzji właściciela
   opisz w PR; pytaj tylko wtedy, gdy jest to konieczne do dalszej pracy.

### Reguły wspólne

- **Agent NIGDY sam nie scala PR-a i nigdy go nie zamyka.** Scalenie (squash) to wyłączna
  decyzja właściciela, wykonana jego kliknięciem. „Akceptuję”, „wygląda dobrze”, „czy to już
  na stronie?” nie są poleceniem scalenia. Scalenie lub zamknięcie PR-a kończy pracę sesji
  (`docs/guides/ENVIRONMENT.md` §2).
- **1 sesja = 1 gałąź = 1 PR.** Opis PR jest żywym dokumentem: plan, wyniki audytu,
  wykonane kroki i pozostałe luki aktualizuj kumulatywnie po każdym wypchniętym kroku.
- **Commituj często, pushuj natychmiast.** Każdy zielony krok to osobny commit i push,
  nie jeden wielki commit na koniec. Przed commitem sprawdź
  `git rev-parse --abbrev-ref HEAD` i `git status --short`; komunikat przez `git commit -F`
  z pliku poza repozytorium. Po resecie odtwórz stan z gałęzi sesji (`ENVIRONMENT.md` §3).
- **Tylko przyrostowo, nigdy force push, nigdy push do `main`.** Odrzucony push wymaga
  pobrania stanu zdalnego, nie użycia `--force`.
- **Domyślna zgoda dotyczy jakości bazy**, nie dowolnych funkcji silnika, zmian workflowów
  czy niezwiązanych porządków dokumentacji. Takie pomysły zgłaszaj jako propozycje.
  Audyt kodu i dokumentacji nie jest automatyczną zgodą na ich przebudowę.

## 4. Twarde zasady danych

- **Cała baza i nowe dostawy po polsku (ADR 0016).** Nazwy własne, tytuły serii, nazwy broni
  i skróty zachowuj w postaci podanej przez właściciela. Nie zmieniaj slugów przy tłumaczeniu.

- **Slug jest niezmienny.** Raz nadany identyfikator żyje na zawsze — zmiana zrywa cały graf.
  Nowy slug buduj z tytułu (`[[slugify]]`: małe litery, myślniki), a przy kolizji dopisz
  wyróżnik (rok, wariant, gra).
- **Ścieżki i odsyłacze muszą istnieć.** Pole `seria`/`mechy`/`piloci`/`gry`/`pojecia`/`gra`/`epizod`
  wskazuje na wpis o właściwym typie; build to sprawdza i przerywa pracę przy błędzie.
- **Skryptu epizodu nie poprawiasz, ale nowy skrypt dopisujesz.** `episodes/**` to archiwum
  rozgrywki: istniejące fragmenty czytasz i zostawiasz bez zmian, natomiast nową misję z dostawy
  dopisujesz na końcu pliku epizodu — to zwykły krok pętli, tak powstały wszystkie wcześniejsze
  skrypty, nie wyjątek. Przepisanie albo wymiana istniejącego skryptu jest możliwa tylko na wyraźne
  polecenie właściciela; polska dostawa z ADR 0016 zastąpiła poprzednią i jest nowym nietykalnym
  wzorem.
- **Ilustracja od właściciela jest dostawą encji (ADR 0017).** Rozpoznana postać lub mech
  otrzymuje wpis także bez tekstu. Obraz ma poziom `menu`, uzupełnienia — `zrodlo` lub `wiedza`.
  Nie wymaga to dopisania encji do konkretnej sceny ani zmiany załogi z menu.
- **Nie wyprzedzaj fabuły (ADR 0012).** Nie dodawaj wydarzeń ani ról postaci ujawnianych
  dopiero po aktualnie rozegranym materiale, nawet jeśli podaje je menu/dostawa właściciela
  lub potwierdza je zewnętrzne źródło. Pochodzenie informacji nie jest zgodą na spoiler.
  Nie przenoś takich informacji do osobnej sekcji ani pod oznaczenie spoilera.
- **Nie wymyślaj faktów.** Czego nie ma w skrypcie i czego nie potwierdza źródło, tego nie wpisujesz
  jako ustalenia. Nieznany szczegół pomijasz w treści witryny; lukę wymagającą dalszej pracy
  zapisujesz wewnętrznie, zamiast zgadywać (ADR 0018).
- **Rozdzielaj poziomy pewności.** Pole `pochodzenie`: `skrypt` (wprost z gry), `menu` (dostawa
  właściciela o mechach, pilotach i broniach), `zrodlo` (treść potwierdzona w sprawdzonym źródle — pole `zrodla`; sekcja `## Źródła` opcjonalna), `wiedza` (kontekst agenta, **niesprawdzony** — bez linków; ADR 0009).
- **Każdy fragment i ilustracja mają zakres gry (ADR 0020, 0021).** Nie ma bloku bez etykiety:
  `{{menu gra=<slug>` oznacza wersję z konkretnego tytułu, `{{zrodlo gra=wspolne` — fakt
  niezależny od wersji (rodowód, pierwowzór z anime). Brak zakresu, gra spoza strony albo
  nieznana gra zatrzymują build. Nie stosujemy zakresu domyślnego „z kontekstu” — wybór
  między tytułem a `wspolne` jest decyzją autora fragmentu. Galerie ilustracji są osobne dla każdej gry i dziedziczą zakres bloku;
  etykieta gry jest widoczna przy fragmencie i w podglądzie pełnoekranowym.

- **Statystyki i arsenał należą do pary (mech, gra), nie do mecha.** Jeśli skrypt lub dostawa `menu` podaje
  parametry w konkretnym tytule, zapisz je w polu `w_gre` (klucz = slug gry), a nie w opisie ogólnym.

## 5. Swoboda formy jest zaletą

**Treść o świecie, nie o procedurach (ADR 0018).** Widoczna witryna opisuje fabułę,
świat, lore, postacie, mechy i mechaniki gry. Nie pisz o „dostawie”, „skrypcie”,
„właścicielu”, danych od niego ani o działaniu bazy i pracy agenta. Dotyczy to opisów,
komentarzy, legend, szablonów, strony głównej i publicznego dziennika zmian.
Zamiast relacjonować pozyskanie informacji, opisz bezpośrednio przedmiot wpisu.
Nie komentuj braków redakcyjnych; pomiń nieznany szczegół, nie wymyślaj go.
Źródła przy faktach i poziomy wiarygodności zachowaj. Procedury, zadania i notatki
techniczne należą do dokumentacji wewnętrznej oraz PR. Techniczne nazwy pól i bloków
mogą pozostać bez zmian; nietykalnych archiwów nie przerabiaj.

Różne modele, różne style i różne epoki tego projektu mają prawo pisać inaczej. Dlatego:

- **nie ma zamkniętej listy sekcji** — obowiązkowe są tylko `Opis` (encje) i `Streszczenie` (epizod);
  resztę sekcji dobierasz do materiału,
- **nie ma obowiązkowego słownika tagów** — tagi są swobodne, byle slugami,
- **nie ma jednego słusznego stylu narracji** — pisz dobrze i konkretnie, a nie jednolicie,
- **stare wpisy można zmieniać** — poprawianie i pogłębianie istniejących stron jest normalną pracą,
  o ile nie łamie §4.

Jedyne, czego naprawdę pilnujemy: **graf się nie rozjeżdża, a czytelnik wie, skąd pochodzi informacja.**

## 6. Czego nie robić

- Nie pisać treści w HTML-u ani nie dotykać `dist/` (to produkt buildu, nadpisywany).
- Nie zmieniać slugów istniejących wpisów.
- Nie wrzucać dużych obrazów do repozytorium — do repo trafiają miniatury i manifest w `media/`,
  oryginały leżą poza gitem. Wpis bez ilustracji ma się renderować poprawnie.
- Listę ilustracji z R2 pobieraj przez ręczny workflow `r2-inventory.yml` (ADR 0015);
  procedura: `docs/guides/ILUSTRACJE_R2.md`. Nie proś o klucze w czacie.
- Nie wypełniać pól na siłę. Pusta lista znaczy „jeszcze nie wiem" i jest w porządku.
- Nie dodawać zależności npm do silnika witryny (`src/srw/`). Zależności build-time wymagają ADR-a.
- Nie scalać i nie zamykać PR-ów, nie pushować do `main`, nie robić force push (ADR 0007).
- Nie wychodzić poza pętlę epizodu, domyślną pętlę jakości i bezpośrednie zlecenia właściciela (ADR 0014).
- Nie czekać z commitem na koniec zadania — po każdym zielonym kroku commit i push.

## 7. Komendy

```bash
npm test          # testy integralności (node --test)
npm run build     # dist/index.html (powłoka) + dist/data/ (ciała stron, ADR 0041)
npm run build:single  # wszystko w jednym pliku — archiwum offline, file://
npm run serve     # podgląd na http://0.0.0.0:3000
```

`npm run serve` uruchamiaj jako długotrwały proces przez `start_process`, nigdy przez krótkotrwały
proces powłoki. Serwer odczytuje bieżący `dist/` przy każdym żądaniu (powłoka i `data/`, ADR 0041),
dlatego po każdej zmianie przeznaczonej do oceny w podglądzie wykonaj ponownie `npm run build`
bez restartowania serwera. Kopia witryny to zawsze `index.html` **i** `data/`. Reguły odzyskiwania i checklista: `docs/guides/ENVIRONMENT.md`, ADR 0028.

Publikacja dzieje się sama: push do `main` → workflow `pages.yml` → nowa wersja witryny.

## 8. Gdzie zapisać regułę, żeby nie przepadła

| Rodzaj treści | Miejsce |
|---|---|
| Wiążąca decyzja (schemat, proces, granice projektu) | `docs/decisions/NNNN-*.md` |
| Powtarzalna pułapka, lekcja z sesji | `docs/LESSONS.md` |
| Stałe ograniczenia środowiska | `docs/guides/ENVIRONMENT.md` |
| Schemat pól i przykład frontmattera | `docs/guides/SCHEMAT_DANYCH.md` |
| Lista kroków przy nowym epizodzie | `docs/guides/PRZEPLYW_EPIZODU.md` |
| Plan, audyt i stan jednej sesji (jednorazowe) | opis PR sesji — nie czat, nie pliki w `/tmp` |
| Pomysł spoza zatwierdzonego flow | propozycja w opisie PR; realizacja dopiero po zgodzie właściciela |
