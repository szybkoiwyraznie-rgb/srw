# 0045 — Ten sam model, dwaj piloci: jedna strona z dwoma zestawami parametrów

Data: 2026-11-20
Status: obowiązujący; uchyla punkt 1 ADR 0023 w zakresie maszyn różniących się
wyłącznie pilotem i parametrami; uzupełnia ADR 0026.

## Kontekst

Właściciel zwrócił uwagę, że baza trzyma osobne wpisy dla maszyn, które są wizualnie
tym samym modelem i różnią się tylko pilotem oraz wynikającymi z tego parametrami.
Przykłady:

- **Gurren Lagann** ma dwa zestawy danych — pod [[simon|Simonem]] i pod [[kaminą|Kaminą]].
  W bazie istniał tylko profil Simona, choć dostawa zna oba.
- **Dom** miał dwa wpisy: `dom` (Black Tri-Stars) i `dom-zolnierz-zeonu` (seryjna maszyna).
  To ten sam MS-09; różni się wyłącznie załogą i zestawem uzbrojenia w grze.

Jednocześnie właściciel wskazał maszyny, które mają zostać osobnymi stronami: **Gelgoog**
i **Gelgoog Chara** oraz **Zaku II Chara** (inny kolor), a także **Bolt Robo**, **Zaku II**
i **Kämpfer** (różne uzbrojenie). ADR 0023 mówił dotąd, że każdy odrębny rekord dostawy
dostaje własną stronę — bez rozróżnienia, czy różnica jest widoczna, czy tylko mechaniczna.

## Decyzja

1. **Jeden model, jeden wpis.** Jeśli dwie pozycje przedstawiają ten sam model maszyny
   i różnią się wyłącznie pilotem (załogą) oraz parametrami, powstaje jedna strona.
   Tytuł to nazwa modelu bez dopisku pilota; pole `piloci` zbiera załogi obu wariantów.
2. **Parametry dzielą się na sekcje.** Ciało strony ma osobne bloki
   `{{menu gra=…}}` z nagłówkami `## Parametry — <pilot albo oddział>`, w kolejności
   od profilu podstawowego do dodatkowego. Każda sekcja powtarza pełną tabelę uzbrojenia
   i zdolności własnego wariantu; nie ujednolicamy wartości.
3. **Profil podstawowy zostaje w `w_gre`, dodatkowe w `w_gre_dodatkowe`.** `w_gre` zachowuje
   dotychczasowy kształt (mapa gra → JSON z polami `dostawa`, `profil`, `dane`), żeby nie
   zmieniać istniejących odczytów. `w_gre_dodatkowe` to **płaska lista** takich samych
   rekordów JSON, każdy z dodatkowym polem `gra`. Płaska lista wynika z parsera frontmattera
   (ADR 0002), który obsługuje tylko jeden poziom zagnieżdżenia.
4. **Opis mówi językiem świata, a tabela mówi liczbami.** Sekcja parametrów przenosi
   wartości z dostawy, ale proza przy niej (i wpis w `content/co-nowego.md`) opisuje
   różnicę tak, jak zobaczyłby ją obserwator maszyny: inny cios, dłuższy zasięg, mocniejsza
   broń. Nazwy ataków zostają, bo to nazwy własne uzbrojenia. Zdania w rodzaju „cios za 2800”
   albo „bazooka o mocy 1900” są błędem redakcyjnym: liczby należą do tabeli, nie do prozy.
5. **Galeria i manifest scalają się pod slugiem modelu.** Pliki obu wariantów trafiają do
   jednej sekcji `## Ilustracje`, a `media/ilustracje.json` ma jeden klucz i wszystkie pliki.
6. **Różnica widoczna albo w uzbrojeniu = osobne strony.** Inny kolor (Gelgoog/Gelgoog Char,
   Zaku II/Zaku II Char) albo inny zestaw broni (Bolt Robo, Zaku II, Kämpfer) zostają
   osobnymi wpisami, bo użytkownik widzi je jako różne maszyny, a nie dwie konfiguracje
   tej samej. Osobne strony zachowują także formy transformacji (Cybuster/Cybird,
   VF-25F/Fighter i /Battroid).
7. **Stary slug znika, a nie przekierowuje.** Baza nie ma mechanizmu przekierowań, więc
   scena, epizod, postać i dziennik zmieniają odsyłacze na slug modelu. Wpisów dziennika
   nie przepisujemy historycznie — poprawiamy w nich tylko to, co po scaleniu byłoby
   nieprawdą (np. zdanie o „odrębnej jednostce”).
8. **Dostawa wskazuje każdy profil osobno.** `tools/uczestnicy-dostaw.mjs` czyta profile
   z `w_gre` i `w_gre_dodatkowe`, więc rekord „Dom” i „Dom (Black Tri-Stars)” prowadzą
   do tej samej strony.

## Przegląd par w bazie (2026-11-20)

Przejrzano wszystkie 99 stron mechów pod kątem par „ten sam model, inny pilot”:

| Para | Werdykt |
|---|---|
| `dom` + `dom-zolnierz-zeonu` | **scalone** — ten sam MS-09, inna załoga i parametry |
| `gurren-lagann` (Simon) + profil Kaminy | **scalone** — jedna strona, dwa zestawy parametrów |
| `ingram-nr-1` + `ingram-nr-2` | osobne — nr 2 ma działo rewolwerowe i strzelbę zamiast linki |
| `gelgoog` + `gelgoog-char`, `zaku-ii-char` | osobne — inny kolor |
| `zaku-ii-bazooka` / `-karabin-maszynowy` / `-kai` | osobne — inne uzbrojenie |
| `bolt-robo-*` (4), `kampfer-*` (2), `brocken-*` (3) | osobne — inne uzbrojenie |
| `hal-x10` + `hal-x10-green` | osobne — inny kolor |
| `gundam-ground-type` + `…-glowa-gm` | osobne — inna głowa i uzbrojenie |
| `wing-gundam-zero` + `wing-gundam-zero-nb` | osobne — forma transformacji |
| `vf-25f/rvf-25/vf-25g` + wersje `-battroid` | osobne — formy transformacji |
| `macross-quarter` + `-attack-mode` | osobne — forma transformacji |
| `shin-getter-1/2/3`, `getter-arc/khan/kirik` | osobne — różne maszyny zespołowe |
| `mucus-gate-s-in` + `mucus-gate-s-mc` | osobne — dwie różne bramy różnych frakcji, nie jedna maszyna |

Poza Domem i Gurren Laganniem baza nie ma już par różniących się wyłącznie pilotem.

## Odrzucone alternatywy

- **Osobne strony dla każdego pilota** — dublują opis modelu, dzielą galerię i pokazują
  użytkownikowi dwie maszyny tam, gdzie jest jedna.
- **Proza z liczbami z tabeli** — „cios za 2800” nie mówi czytelnikowi nic o samej maszynie
  i brzmi jak instrukcja do gry; wartości zostają w tabeli, a opis tłumaczy ich sens.
- **Strona zbiorcza z jedną tabelą i przypisami** — gubi różnice w uzbrojeniu; parametry
  muszą być czytelne w całości dla każdego wariantu.
- **Zagnieżdżona mapa `w_gre_dodatkowe: srw-oe: [...]`** — parser frontmattera przyjmuje
  tylko jeden poziom; głębsze wcięcie to błąd parsowania, nie cicha zgoda.
- **Przekierowanie starego slugu** — router i build nie mają przekierowań; martwy link
  byłby gorszy niż świadoma aktualizacja odsyłaczy.

## Konsekwencje

Liczba stron spada o scalone duplikaty (Dom), a strony zyskują dodatkowe sekcje parametrów.
Test `test/scalenie-modeli.test.js` pilnuje obu stron reguły: scalone modele mają komplet
profili i sekcji, a modele różniące się kolorem lub uzbrojeniem pozostają osobnymi wpisami.


## Doprecyzowanie właściciela po OE 5-4 (2026-12-01)

Scopedogi występują w **czterech typach**, po jednym na każdego nazwanego bohatera.
**Scopedog TC-RS to typ maszyny Chirico**, a **Scopedog TC-RS/M to typ maszyny
Gregore’a**. Murza i Byman zachowują dwa pozostałe, osobne typy. Wcześniejsze
utworzenie sześciu stron było błędną interpretacją rekordów dostawy.

Jawna identyfikacja właściciela rozstrzyga tożsamość mimo różnych tabel uzbrojenia.
Zachowane slugi `scopedog-rsc-chirico` i `scopedog-rsc-gregore` zawierają po dwa
pełne zestawy parametrów: bohatera i Żołnierza Red Shoulder. Drugie profile są
w `w_gre_dodatkowe`, z oryginalnymi nazwami i proweniencją. Obaj użytkownicy typu
mają dwukierunkowe relacje załogi. W scenie i epizodzie są tylko cztery Scopedogi;
`scopedog-tc-rs` i `scopedog-tc-rs-m` nie są dodatkowymi encjami ani przekierowaniami.
Surowa dostawa i skrypt pozostają niezmienione. Nie oznacza to, że przeciwnicy
używają tego samego fizycznego egzemplarza co bohater.

## Korekta właściciela — OE 5-8 (2026-12-01)

Dostawa ilustracji i odpowiedź właściciela rozstrzygają tożsamość jednostek niezależnie
od technicznych sufiksów katalogu. Obowiązuje **pięć osobnych stron jednostek**:

- `dark-knight-steru` — **Dark Knight Steru**, forma podstawowa;
- `rune-knight-steru` — **Rune Knight Steru**, forma przy Morale 120;
- `zolnierz-mrocznego-smoka-jednostka` — **Żołnierz Smoka**, wersja z mieczem;
- `zolnierz-smoka-gun` — **Żołnierz Smoka Gun**, osobna jednostka z karabinem;
- `dragon-escort` — **Dragon Escort**,
  okręt-baza, jako piąta strona jednostki.

Nie powstaje trzecia forma Steru ani dodatkowa szósta jednostka `/Lot`.
Poprzednie slugi `dark-knight-steru-dark-dragon-form` i
`zolnierz-mrocznego-smoka-lot` zastąpiono odpowiednio `dark-knight-steru` oraz
`zolnierz-smoka-gun` we wszystkich aktualnych relacjach i odsyłaczach, bez przekierowań.
Galden jest osobną postacią, pilotem obu form Steru; jego portret nie tworzy szóstej
strony jednostki.

Źródłowe nazwy profili `D.Steru/Dragon (Dark Knight Steru/Dark Dragon Form)` oraz
`Żołnierz Smoka (Żołnierz Mrocznego Smoka/Lot)` pozostają w `w_gre`, wraz z pełnymi
tabelami. Nazwa modelu i przypisanie ilustracji wynikają z wyjaśnienia właściciela.
Nie usuwamy broni z tabel tylko dlatego, że ilustracje rozróżniają wersję z mieczem
i Gun — oba oryginalne zestawy nadal mają oba wiersze uzbrojenia. Bez zmian surowej
dostawy, archiwum dialogu i liczby uczestników.

Właściciel doprecyzował: nazwa własna to wyłącznie **Dragon Escort**. Nie zastępujemy
jej tłumaczeniem „Okręt eskorty Mrocznego Smoka”. Tytuł, slug `dragon-escort`,
podpis ilustracji i odsyłacze zachowują nazwę. Dawne brzmienie zostaje tylko
w niezmiennym oryginale dostawy oraz pełnej nazwie profilu źródłowego, nie jako
nowa nazwa modelu. Dotychczasowy polski slug usunięto bez przekierowania.
