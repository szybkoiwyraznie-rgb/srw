# Rejestr decyzji (ADR)

Każda wiążąca decyzja projektowa żyje tu jako osobny plik `NNNN-krotki-tytul.md`.
ADR jest nadrzędny wobec praktyki i wobec tego, co „tak się przyjęło" w poprzednich sesjach.

Zasady:

- **Numer rośnie, nic nie jest usuwane.** Wycofana decyzja dostaje nowy ADR, który ją zastępuje,
  a stary zostaje z adnotacją.
- **ADR pisze się wtedy, gdy decyzja wiąże na przyszłość** — schemat danych, proces, granice
  projektu. Nie dla każdej zmiany w treści.
- Przed pracą przeczytaj wszystkie ADR-y w całości. Kolejność czytania: od 0001 w górę.

| Numer | Tytuł |
|---|---|
| [0001](0001-architektura-tresci-i-artefaktu.md) | Treść jako dane w markdownie, artefakt jako produkt buildu |
| [0002](0002-silnik-bez-zaleznosci.md) | Silnik witryny bez zależności, routing po hashu |
| [0003](0003-schemat-stron-i-identyfikatory.md) | Typy stron, działy i niezmienny slug |
| [0004](0004-pochodzenie-informacji.md) | Pochodzenie informacji i obowiązek źródeł dla wiedzy modelu |
| [0005](0005-proces-petla-epizodu.md) | Proces: pętla epizodu, dziennik zmian, publikacja |
| [0006](0006-swoboda-formy.md) | Swoboda formy: brak zamkniętych list sekcji i tagów |
| [0007](0007-model-sesji-pr-zakres-commity.md) | Model sesji: PR na starcie, zakaz scalania, zakres z zatwierdzonego flow, commity przyrostowe |
| [0008](0008-sceny-jako-osobny-typ.md) | Sceny jako osobny typ strony; epizod agreguje sceny |
| [0009](0009-zrodla-tylko-sprawdzone.md) | Źródło wpisujemy tylko po sprawdzeniu; wiedza niesprawdzona nie ma linków |
| [0010](0010-poziomy-wiarygodnosci-i-asymilacja.md) | Poziomy wiarygodności, kolor zamiast plakietek, procedura asymilacji dostaw |
| [0011](0011-poziom-na-fragmencie.md) | Poziom wiarygodności zaznaczany na fragmencie, nie na stronie |
| [0012](0012-encje-z-dostawy-czas-fabuly-i-nawigacja.md) | Encje tylko z dostawy, brak wiedzy o przyszłości fabuły, sceny w nawigacji, bronie w mechach |
| [0013](0013-postac-tylko-z-dostawy-gry.md) | Postać to tylko postać z dostawy gry; postać z innej serii to hasło wiki |
| [0014](0014-start-sesji-audyt-i-petla-jakosci.md) | Start sesji: PR, lektura, audyt i domyślna pętla jakości |
| [0015](0015-ilustracje-r2-i-inwentaryzacja-actions.md) | Oryginały ilustracji w R2, lista plików przez Actions |
| [0016](0016-polska-dostawa-i-ilustracje.md) | Polska dostawa właściciela i ilustracje jednostek |
| [0017](0017-ilustracja-jako-dostawa-encji.md) | Ilustracja właściciela jest dostawą encji |
| [0018](0018-tresc-o-swiecie-nie-o-procesie.md) | Treść witryny o świecie i fabule, bez procedur i wewnętrznych informacji |
| [0019](0019-ilustracja-na-pelnym-ekranie.md) | Ilustracja otwiera się na pełnym ekranie |
| [0020](0020-zakres-gry-na-fragmencie.md) | Zakres gry na fragmencie treści i ilustracji |
| [0021](0021-kazdy-fragment-ma-zakres.md) | Każdy fragment treści ma zakres gry |
| [0022](0022-okret-jako-jednostka.md) | Okręt bojowy jest jednostką typu `mech` |
| [0023](0023-wariant-jednostki-z-dostawy.md) | Odrębna jednostka z dostawy ma własną stronę |
| [0024](0024-obsada-misji-a-domyslna-zaloga.md) | Obsada misji a domyślna załoga jednostki |
| [0025](0025-nowa-dostawa-mechy-piloci-i-obsada-misji.md) | Nowa dostawa epizodu 0: mechy, piloci i obsada misji |
| [0026](0026-epizod-1-dostawa-i-serie-wariantow.md) | Epizod 1: dostawa scenariusza, seria filmowa HAL-X10 i warianty jednostek |
| [0027](0027-bezstratne-sekcje-i-jedna-reprezentacja-html.md) | Bezstratne sekcje scen i jedna reprezentacja HTML |
| [0028](0028-staly-live-preview-od-poczatku-sesji.md) | Stały live preview od początku sesji |
| [0029](0029-mech-tylko-z-dostawy.md) | Mech tylko z dostawy: brak strony generycznej dla rodziny maszyn |
| [0030](0030-filtry-list-w-adresie.md) | Filtry działów w adresie: seria „Nieokreślona” i chmura tagów haseł |
| [0031](0031-watki-fabularne.md) | Wątki fabularne: nazwa sekcji, cztery kolumny i kolejność scen |
| [0032](0032-leniwe-ilustracje-i-pamiec.md) | Ilustracje żyją tylko w polu widzenia (leniwe ładowanie i zwalnianie pamięci) |
| [0033](0033-rodzaj-tresci-jest-tagiem.md) | Rodzaj treści jest tagiem; pole `kategoria` znika, tagi mają warstwy |
| [0034](0034-strona-epizodu-i-filtry-list-fabularnych.md) | Strona epizodu prowadzi scenami, plakietka w wierszu tytułu, filtry list scen i epizodów |
| [0035](0035-uklad-boksow-strony-encji.md) | Układ boksów strony encji: opisy gier bez tytułów, potem źródła, ilustracje i parametry |
| [0036](0036-jedna-pozycja-jedno-miejsce.md) | Jedna pozycja, jedno miejsce: kolumna boczna nie powtarza metryki ani własnych list strony |
| [0037](0037-seria-z-dostawy-i-pseudonim.md) | Seria z listy uczestników jest wiążąca; przezwisko to pole `pseudonim`, nie osobna strona |
| [0038](0038-powiazania-jeden-boks.md) | „Powiązania” to wszystkie relacje strony w jednym boksie; „Wymienione w” znika *(zmieniony przez [0040](0040-powiazania-tylko-sceny-i-hasla.md))* |
| [0039](0039-powiazania-zwiniete-do-50.md) | „Powiązania” pokazują 50 pozycji; resztę odsłania przycisk „Rozwiń” *(uzupełniony przez [0040](0040-powiazania-tylko-sceny-i-hasla.md))* |
| [0040](0040-powiazania-tylko-sceny-i-hasla.md) | „Powiązania” na stronie encji pokazują tylko sceny i hasła; bez podnagłówków w „Z tej serii” |
| [0041](0041-powloka-i-leniwe-dane.md) | Powłoka z indeksem i leniwe dociąganie ciał stron (uchyla pkt 4 ADR 0001) |
| [0042](0042-quick-menu-spis-boksow.md) | Quick menu: spis boksów u szczytu kolumny bocznej |
| [0043](0043-druga-dostawa-odswieza-pare.md) | Druga dostawa tej samej gry odświeża parę (mech, gra) w miejscu |
| [0044](0044-ostatnia-dostawa-ma-racje.md) | Ostatnia dostawa ma rację, a domysł z materiału jest dopuszczalny |
| [0045](0045-jeden-model-dwaj-piloci.md) | Ten sam model, dwaj piloci: jedna strona z dwoma zestawami parametrów |
| [0046](0046-seria-w-grze.md) | Różna seria tej samej encji w różnych grach (`seria_w_grze`) |
| [0047](0047-pseudonim-w-grze.md) | Pseudonim zależny od gry (`pseudonim_w_grze`) i Zero bez własnej strony |
| [0048](0048-daty-dziennika-z-historii-git.md) | Daty „Co nowego” z pierwszego zapisu w Git, czas Warszawy, bez utożsamiania z publikacją |
