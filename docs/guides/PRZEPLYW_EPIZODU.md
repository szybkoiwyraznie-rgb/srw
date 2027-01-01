# Przepływ: nowy epizod → baza

Lista kroków dla agenta, który dostał skrypt rozegranego epizodu. Kolejność jest istotna,
bo każdy krok korzysta z poprzedniego.

## 0. Rozpoznanie materiału

- Przeczytaj skrypt w całości (plik z `episodes/`). Ustal: gra, numer epizodu, trasa
  (jeśli gra ma rozgałęzienia), mówcy, maszyny, broń, sceny, punkty zwrotne.
- Jeśli skryptu nie ma jeszcze w archiwum, dopisz go na końcu pliku epizodu
  (`episodes/<gra>/<epizod>.md`) w postaci z dostawy — sceny są wierne temu plikowi,
  więc archiwum musi mieć pełną treść przed analizą.
- Sprawdź, czy gra i epizod już istnieją w bazie (`content/gry/`, `content/epizody/`).
  **Nie twórz duplikatów** — istniejący wpis się dopisuje.
- Jeśli w materiale jest coś nieczytelnego albo sprzecznego, zapisz to jako lukę
  (np. „w skrypcie nazwa maszyny nieczytelna"), a nie jako domysł.

## 1. Wpis gry (jeśli to nowy tytuł)

`content/gry/<slug>.md` — platforma, rok, status `w-toku`, krótki opis. Jeśli to pierwszy
epizod nowej gry, dopisz też zdanie o tym, że baza rusza z tym tytułem.

## 1a. Sceny (ADR 0008)

Najpierw sceny, bo są nośnikiem treści: `content/sceny/<slug-epizodu>-<tytul-sceny>.md` — po jednym
pliku na scenę skryptu. Treść sceny to dosłowny fragment skryptu w bloku `:::skrypt`, a `## Analiza`
opisuje wątki i nawiązania. Numer sceny przepisz tak, jak podaje skrypt (numeracja zależy od gry).

W logach i na stronach scen **SRW OE** pomijaj redakcyjne nagłówki grupujące dialogi (np. „Dialogi warunkowe — Shiro i Misha”, „Warunkowe dialogi bitewne” i podrzędne etykiety rozmówców). Zachowaj kwestie, kolejność, lokalizacje i etapy fabuły. Surowy plik w `dostawy/` pozostaje bez zmian.

### Nawiązania do oryginalnych odcinków

Częścią sceny jest osobny blok `## Nawiązania do oryginalnych odcinków`, umieszczony po `## Analiza`
i przed `## Wątki w scenie` (blok `{{zrodlo gra=wspolne ... }}`). Ma on powiedzieć wprost, do jakiego
odcinka serialu albo rozdziału mangi prowadzi scena:

- zacznij od zdania wiążącego konkretne wydarzenia ze sceny z odcinkiem: „Wydarzenia z tej sceny —
  … — nawiązują do **piątego odcinka** serialu …";
- podaj numer i tytuł odcinka oraz tytuł utworu; przy pracy zbiorczej — numer rozdziału;
- dopisz, co gra zachowuje, a co zmienia względem oryginału.

Blok powstaje **tylko wtedy, gdy nawiązanie rzeczywiście występuje** — scena bez odniesień do
konkretnych odcinków go nie dostaje. Każdy podany adres trafia do `zrodla` we frontmatterze tylko po
otwarciu strony (ADR 0009), a opisana sytuacja z oryginału nie może wyprzedzać materiału rozegranego
w grze (ADR 0012).

### Kotwice analizy (układ strony sceny)

Strona sceny ma dwie kolumny: w lewej analiza, treść sceny, wątki i nawiązania (w tej kolejności),
w prawej spis tych sekcji, obsada oraz przejścia do scen sąsiednich. Spis (ADR 0042) powstaje sam
z sekcji strony — nie dopisuje się go w treści, a jego pozycje celują w gotowe kotwice. Aby podsekcja analizy prowadziła
do swojego miejsca w treści, dopisz w frontmatterze mapę:

```yaml
sekcje_analizy:
  - Odprawa na stacji Connect → Stacja Connect / Okolice Ziemi
```

Po lewej stronie strzałki stoi tytuł `###` z `## Analiza`, po prawej tytuł `##`–`####`
z `## Treść sceny`. Powtórzony tytuł po dowolnej stronie zużywa kolejne wystąpienie w kolejności.
Każda podsekcja `###` analizy wymaga dokładnie jednej pary; brak, nadmiar albo literówka zatrzymują
build — mapa nie zgaduje. Scena bez podsekcji w analizie mapy nie potrzebuje.

Każda scena ma w analizie tyle podsekcji, ile jest etapów w jej treści — także scena z prologu,
której treść stoi w całości w bloku `:::skrypt`. Dzięki temu czytelnik przechodzi z analizy wprost
do opisywanego miejsca skryptu. Dodatkowe sekcje `##` są dozwolone zgodnie z ADR 0006: renderer
zachowuje wszystkie wystąpienia i pokazuje je w kolumnie głównej, pod czterema stałymi sekcjami.

### Wątki w scenie

„Wątki w scenie” mają w każdej scenie ten sam kształt: tabelę o czterech kolumnach — `Motyw w scenie`,
`Źródło`, `Odcinek w źródle`, `Różnice`. Kolumna `Odcinek w źródle` przyjmuje `odc. N „Tytuł”`,
`cała seria` albo `n/d`; przy `n/d` źródłem jest sama gra. Układ jest zgodny z tabelą „Wątki
fabularne” epizodu (ADR 0031), a pilnuje go `test/watki-scen.test.js`.

### Boksy strony epizodu

Strona epizodu dzieli się na osobne boksy: streszczenie, wątki fabularne i komentarz mają własne tło,
podobnie jak „Postacie i maszyny” (wraz z podsekcją „Nawiązania”) i „Inne źródła i rozbieżności”.
Nowy nagłówek `##` w treści epizodu otwiera nowy boks, a zmiana bloku poziomu bez nagłówka zamyka
poprzedni. Lista scen stoi na górze strony na pełną szerokość, nad obiema kolumnami, a u szczytu
prawej kolumny pojawia się spis boksów (ADR 0042).

## 2. Wpis epizodu (agregacja scen)

`content/epizody/<gra>-ep<NNN>.md` — frontmatter: `gra`, `numer`, `rozegrano` (data rozegrania,
nie data commita), `skrypt`, listy `postacie` / `mechy` / `serie`, `pochodzenie: skrypt`,
tagi. Treść:

- `## Streszczenie` — co się stało, bez streszczania każdej kwestii,
- sekcji „Sceny” nie piszesz ręcznie — lista powstaje z wpisów `scena` (ADR 0008),
- `## Wątki fabularne` — tabela proweniencji (motyw, źródło, odcinek w źródle, różnice), w kolejności
  scen epizodu; szczegóły kolumn w `docs/guides/SCHEMAT_DANYCH.md` i ADR 0031,
- `## Komentarz` — kontekst: co epizod robi z materiałem źródłowym, co pomija, co zmienia.

## 3. Encje

Dla każdej postaci i mecha obecnej w skrypcie (ADR 0012):

- **nowa encja** → nowy wpis w `content/postacie/` | `content/mechy/`, tylko jeśli występuje wprost
  w skrypcie lub dostawie, z odsyłaczem do serii i do pozycji powiązanych,
- **encja istniejąca** → dopisujesz wystąpienie (pole `gry`, `mechy`) i pogłębiasz
  opis tylko tym, co wnosi nowy materiał.
- **sprzeczne dane tej samej pary (mech, gra) albo umiejętności pilota rozstrzyga ostatnia
  dostawa** (ADR 0044): nowsza wartość zastępuje starszą, a starsza zostaje w archiwum jako
  stan historyczny. Tożsamość encji ustalaj z przebiegu sceny, nie z samego powtórzenia nazwy
  (ADR 0044 pkt 2).
- **bronie** → w treści wpisu mecha, w sekcji o uzbrojeniu. Osobnych wpisów broni nie tworzymy.

**Najpierw lista uczestników, potem strony (ADR 0037).** Dostawa podaje postacie dwa razy:
jako mówców skryptu i na liście uczestników — tam każda nazwa ma na twardo wpisaną serię.

- Tytuł strony to nazwa z listy uczestników (imię i nazwisko), a pole `seria` to seria z tej
  listy. Gdy dostawa pisze „Brak wpisu w słowniku postaci”, strona nie ma pola `seria`.
- Mówca, którego etykieta nie pasuje do żadnego tytułu, mówi pod przezwiskiem. Znajdź go
  na liście uczestników tej samej dostawy (dodatek postaci niebojowych wymienia dokładnie
  mówiących w scenie) i wpisz etykietę w pole `pseudonim` — nie zakładaj strony „Potato”.
  Gdy sama dostawa nie rozstrzyga, kto jest kim, parę potwierdza źródło w bloku `{{zrodlo}}`.
- Załogę przepisz z wiersza jednostki w całości: `pilot główny` **i** `piloci wspierający`
  trafiają do pola `piloci` mecha (także jego formy połączonej), a mech do pola `mechy`
  każdego z nich — również pilota zbiorowego w rodzaju „Żołnierz Zeonu”.
- **Wiersz „pilot główny” z nazwą samej jednostki nie jest osobą.** Gdy dostawa powtarza
  nazwę maszyny w miejscu pilota („Insector — pilot główny: Insector”) albo dokleja do niej
  podtytuł typu („Shalbandes — pilot główny: Hard Fall Kaiju Shalbandes”, gdzie „Hard Fall
  Kaiju” to podtytuł kaiju), to techniczny rekord silnika do obliczeń walki. Mech zostaje
  z pustym `piloci`, a strony postaci pod nazwą rekordu nie zakładamy — dane pilota
  (parametry, umiejętności, Komendy Ducha) idą na stronę jednostki. Nie nazywaj takiej
  maszyny „jednostką grywalną” ani „bronią bez załogi”, jeśli materiał tego nie przesądza
  (L24).
- Po założeniu stron uruchom `node tools/uczestnicy-dostaw.mjs`: wypisuje każdą nazwę z dostaw
  bez strony, każdą stronę z inną serią niż w dostawie i każdą parę „jednostka — pilot”,
  której brakuje w polu `piloci` albo `mechy`. Ma nie wypisać żadnej rozbieżności.

Uwaga na poziom szczegółu: **statystyki i uzbrojenie opisują parę (mech, gra)**, nie mecha.
Wiedza o późniejszych epizodach i losach postaci do wpisu nie trafia (ADR 0012).
Jeśli menu gry podało parametry, zapisz je w `w_gre`, nie w opisie ogólnym.

### Dostawy ilustracyjne (ADR 0017)

Ilustracja właściciela jest samodzielną dostawą postaci lub mecha, także bez opisu tekstowego.
Sprawdź istniejące slugi, utwórz brakujący wpis, przypisz obraz i uzupełnij opis kwerendą
lub pamięcią modelu, z właściwymi blokami wiarygodności. Nie dopisuj udziału w scenie,
daty debiutu ani domyślnej załogi bez potwierdzenia w odpowiednim materiale.

## 4. Serie anime

Encja `seria` to nie streszczenie anime — to węzeł grafu: rok, rodzaj, liczba odcinków
i powód, dla którego ta seria jest w bazie (kto i co z niej pochodzi). Analiza konkretnych
odcinków i różnic wobec gry żyje w wpisie epizodu, w tabeli wątków.

Lista „Z tej serii” na stronie serii układa się sama z pola `seria` postaci i mechów (ADR 0036).
Zdanie w opisie („W … serię reprezentują…”) pisze się ręcznie: każda nowa strona z polem
`seria` to powód, by otworzyć stronę tej serii i dopisać pozycję do opisu (LESSONS L16).

## 5. Linkowanie

- Pola frontmattera dla relacji strukturalnych (obsada, sprzęt, seria, gra).
- Wikilinki w treści dla wszystkiego, co naturalnie pojawia się w zdaniu — odsyłacz z jednej
  strony wystarcza, by obie pokazały się nawzajem w „Powiązaniach" (ADR 0038): na stronie postaci
  widać wtedy, w których scenach i epizodach się przewinęła.
- Nie linkuj na zapas: `[[slug]]` do wpisu, który nie istnieje, **wywala build**.
- Link ma sens tylko wtedy, gdy coś wnosi: boks „Powiązania” zbiera wyłącznie sceny i hasła,
  a postacie, mechy i serie widnieją na własnych listach metryki (ADR 0040). Wikilink do postaci
  w zdaniu zostaje, bo jest odsyłaczem w treści — nie dlatego, że dopisze pozycję do boksu.

## 6. Dziennik zmian

Wpis na górze `content/co-nowego.md` z nagłówkiem `## RRRR-MM-DD GG:MM` (czas zapisu wpisu, `Europe/Warsaw`, ADR 0048): co doszło do bazy w tej sesji
(epizod, nowe encje, pogłębione wpisy). Krótko, rzeczowo, po polsku. Datę odczytaj z zegara (`TZ=Europe/Warsaw date`),
nie kopiuj jej ani nie zwiększaj minuty poprzedniego wpisu. Po pierwszym commicie
uzgodnij nagłówek z czasem tego zapisu w Git. Nie nazywaj go czasem publikacji:
wdrożenie następuje osobno po scaleniu. Przy odtwarzaniu historii sięgaj także
do oryginalnych commitów PR sprzed squasha; nie wymyślaj czasu, którego nie znasz.

## 7. Kontrola i commit

```bash
npm test && npm run build
```

Build sprawdza: istnienie wszystkich odsyłaczy, zgodność typów, źródła przy `pochodzenie: zrodlo`
i brak adresów przy `pochodzenie: wiedza` (ADR 0009), wierność scen względem skryptu,
parzystość skryptów i wpisów, brak duplikatów slugów. Zielony wynik = commit.

## 8. Czego nie robić w tej pętli

- Nie poprawiać istniejących fragmentów skryptu w `episodes/` (archiwum rozgrywki). Nową misję
  dopisuje się na końcu pliku epizodu z dostawy — to zwykły krok pętli, nie wyjątek od reguły.
- Nie tworzyć encji „na przyszłość" — wpis bez materiału źródłowego zwykle okazuje się błędny.
- Nie wyrównywać stylu starych wpisów do nowych. Różnorodność jest zaletą, dopóki trzymają się
  zasady pochodzenia i graf.

### Techniczne identyfikatory a kronika (korekta właściciela, L40)

Numery flag z katalogów nie są warunkami fabularnymi i nie trafiają do opisów,
publikowanych tabel ani `w_gre`. Oryginał dostawy zachowuje je bez zmian.
Przykład: od operacji OE 6-4 Quarter dysponuje Śpiewem; identyfikator 1129
nie jest ograniczeniem tej zdolności. Nie pomijaj jej ani nie nazywaj
„warunkową” na podstawie samego numeru. Znane, rzeczywiste warunki rozgrywki
(np. koszt EN, próg morale) nadal należą do parametrów.
