# 0048 — Daty dziennika oznaczają zapis wpisu, nie publikację witryny

Data: czas pierwszego commita tego dokumentu (historia Git)
Status: obowiązujący; doprecyzowuje ADR 0005 i instrukcje dziennika.
Podstawa: polecenie właściciela odtworzenia prawdziwych dat w „Co nowego”.

## Problem

Nagłówki dziennika były nazywane „godziną publikacji”, choć zmiany powstają
na gałęzi PR, a witryna jest wdrażana dopiero po scaleniu. Agent kopiował datę
poprzedniego wpisu i zwiększał jego minutę. Szczególnie widoczna była seria
siedemnastu wpisów z 1 grudnia: część ich commitów pochodzi z kolejnych tygodni.

Nie wolno zastąpić tego drugą fikcją: datą squasha zamiast oryginalnego zapisu,
jedną datą dla całego archiwum ani wymyśloną godziną ominiętą przy sortowaniu.

## Decyzja

1. Nagłówek `## RRRR-MM-DD GG:MM` oznacza **pierwszy udokumentowany zapis wpisu
   w Git**, z dokładnością do minuty, w strefie **`Europe/Warsaw`**. Podstawą jest
   czas committera tego zapisu, nie pole autora, ręcznie zadeklarowana data,
   data wydarzeń w grze ani data wdrożenia GitHub Pages.
2. Przed commitem nowego wpisu należy odczytać zegar, np.
   `TZ=Europe/Warsaw date '+%Y-%m-%d %H:%M'`, zamiast korzystać z daty w kontekście
   rozmowy lub poprzedniego nagłówka. Po pierwszym commicie należy uzgodnić datę
   wpisu z czasem tego commita; ewentualna korekta to następny zwykły commit,
   bez przepisywania historii. Nie przesuwa ona daty pierwszego zapisu.
3. Przy naprawie historii należy sprawdzić także oryginalne commity PR sprzed
   squasha. Sam `git blame` na historii głównej może wskazać zbiorczy squash,
   a nie commit dodający wpis. Oryginały można odczytać przez
   `refs/pull/<numer>/head`, bez tworzenia lub przełączania gałęzi roboczej.
4. Późniejsza redakcja istniejącego wpisu nie zmienia jego daty dodania.
   Jeśli zmieniono sam nagłówek, identyczna treść pod wcześniejszym nagłówkiem
   może potwierdzić wcześniejszy zapis. Przy niejednoznacznej tożsamości wpisu
   nie należy zgadywać — trzeba udokumentować lukę i zrezygnować z niepopartej
   dokładności. Najwcześniejszy zachowany zapis nie dowodzi czasu rozpoczęcia
   pracy ani dokładnej publikacji.
5. Wpisy sortujemy od najnowszego zapisu. Dwa wpisy z tej samej minuty mogą
   mieć taki sam nagłówek: **nie wymyślamy kolejnych minut**, żeby je rozróżnić.
   Brak godziny w starym materiale nie oznacza potwierdzonej północy.
6. Pełny dziennik wyjaśnia znaczenie dat, a wspólny komponent listy ma etykietę
   daty zapisu i czasu Warszawy także na stronie głównej. Nie zmieniamy przy tym
   dat rozegrania, archiwów dialogów, dat sprawdzenia źródeł ani dawnych ADR-ów.

## Wykonana korekta

Audyt `docs/audits/daty-co-nowego.json` obejmuje wszystkie 219 wpisów ze stanu
`348c91ca7f90473aadfe3f830017f085787f5fc7`. Odczytano 398 commitów zmieniających
plik, w tym oryginalne historie 48 scalonych PR. Zmieniono 202 znaczniki czasu;
17 już odpowiadało minucie zapisu i pozostało bez zmian. W czterech przypadkach
odnaleziono identyczną treść zapisaną wcześniej pod innym nagłówkiem.

Każdy rekord podaje poprzedni i poprawiony nagłówek, źródłowy commit i PR,
czas UTC, sposób identyfikacji oraz SHA256 obecnej treści. Plik jest śladem
jednorazowego audytu, nie źródłem nowych faktów fabularnych ani deklaracją
weryfikacji czasu wdrożenia. Cała treść 219 wpisów pozostaje bez zmian.

Sześć dat granicznych w czasie Warszawy:

- rozmowy Y 2-1a: **2026-12-26 12:58** (`348c91c`),
- misja Y 2-1: **2026-12-25 13:59** (`25418ea`),
- OE 6-2: **2026-12-22 23:33** (`fc79c62`),
- Rycerze Strażnicy: **2026-12-15 00:07** (`983965b`, zmiana dnia względem UTC),
- starszy wpis z PR #54: **2026-11-29 21:47** (`001007c`, nie squash z 1 grudnia),
- dwa najstarsze zachowane wpisy: **2026-10-18 00:03** (`14c999e`, wspólny zapis).

Sprawdzenie nie odtwarza godzin wdrożeń Pages ani dat rozegrania. Ich
utożsamienie z powyższymi znacznikami czasu byłoby nieuprawnione.
