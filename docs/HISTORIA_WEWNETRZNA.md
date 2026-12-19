# Archiwum wewnętrznych notatek zmian

Przeniesiono z witryny 2026-10-19 (ADR 0018). Historyczne notatki opisują stan
w chwili zapisu; nie zastępują aktualnych decyzji i zasad.

- 2026-12-01 — korekta właściciela: nazwa jednostki to wyłącznie Dragon Escort, nie „Okręt eskorty Mrocznego Smoka”. Tytuł, slug dragon-escort, podpis ilustracji, manifest i wszystkie aktywne relacje/odsyłacze poprawione. Poprzedni polski slug usunięty bez przekierowania. Bez zmian źródłowego profilu, parametrów, ilustracji, dostawy i archiwum; historyczne notatki poniżej opisują poprzedni stan. Regresja wymaga dokładnego tytułu Dragon Escort i braku starego slugu. ADR 0045 doprecyzowany. Walidacja: 664/664 testów, build 596 stron / 9406 powiązań / 7 skryptów; audyt 355/355 serie i 563/563 par jednostka–pilot; git diff --check czysty.
- 2026-12-01 — ilustracje OE 5-8 oraz jawna korekta właściciela: dokładnie cztery jednostki bojowe i okręt-baza jako piąta strona. Dark Knight Steru jest formą podstawową, Rune Knight Steru formą przy 120 morale; bez dodatkowego Dark Dragon. Żołnierz Smoka (miecz) i Żołnierz Smoka Gun (karabin) są osobnymi jednostkami, bez dodatkowej strony /Lot. Poprzednie slugi dark-knight-steru-dark-dragon-form i zolnierz-mrocznego-smoka-lot zastąpione dark-knight-steru i zolnierz-smoka-gun we wszystkich aktywnych stronach i testach; nie dodano nowych jednostek. Pełne oryginalne nazwy profili, wszystkie tabele uzbrojenia (także oba wiersze broni u obu żołnierzy), umiejętności i archiwum zachowane. Nazwy modeli i przypisania ilustracji pochodzą z wyjaśnienia właściciela; dokumentacja ADR 0045 i 0037 doprecyzowana, historyczna notatka poniżej opisuje wcześniejszą interpretację. Odczyt R2 nr 42: Actions 50522394123, check-run 155890429491, komplet 6/6 części, 430/430 unikatowych kluczy. Dziesięć nowych plików w sześciu galeriach OE: Dark Knight Steru ×2, Rune Knight Steru ×2, Dragon Escort, Żołnierz Smoka ×2, Żołnierz Smoka Gun ×2 oraz portret Galdena. Manifest: 427 obrazów / 325 encji (195 portretów, 232 pliki jednostek), wszystkie obecne na liście, poza manifestem tylko trzy dawne portrety Macross Delty. Wszystkie wcześniejsze przypisania ilustracji zachowane. Galerie przed parametrami; cztery nowe regresje chronią dokładnie pięć stron jednostek, rozdział obrazów, próg zmiany klasy, pełne nazwy źródłowe i SHA256 sześciu skorygowanych stron po odjęciu galerii. Osobny test misji nadal porównuje wszystkie tabele i treść zdolności z oryginałem. Nie oglądano zawartości obrazów ani nie sprawdzono publicznych URL, weryfikacjaZdalna=false. Bez nowych zdarzeń, statystyk i wpisu o mediach w publicznym dzienniku (L36). Walidacja: 664/664 testów, build 596 stron / 9406 powiązań / 7 skryptów; audyt 355/355 serie i 563/563 par jednostka–pilot; git diff --check czysty, podgląd HTTP 200.
- 2026-12-01 — OE 5-8 „Niedobitki Klanu Mrocznego Smoka” (`DL105_70`): plik Drive `1yVeONcvJh3djpZuXN5w3H6CU9I0dKsG2`, 20491 B, MD5 `449fac427866acccde6a29dbac9fe59b`, SHA256 `f8b7ced1b2f5d61353d6376ff2da76fb32bf26440f1ea88ab5c5095eb453863f`. Oryginał CRLF zachowany bajtowo; pełny dialog dopisany do archiwum epizodu 5 bez zmiany poprzednich siedmiu misji (SHA256 początku `7e0f1474cf0c091307b1b044131a10668cace6bccbc79d208210ab61202a6bcc`). Redakcyjna etykieta sytuacyjnej zmiany klasy pominięta tylko w archiwum/scenie, kwestie zachowane. Pięć etapów i analiz, w tym dwie kolejno rozwiązywane kotwice okrętu flagowego; sześć wątków w scenie i epizodzie. Trzynaście nowych stron: scena, seria Ryu Knight, Galden, Żołnierz Mrocznego Smoka, pięć jednostek/form (Dark Knight Steru/Dark Dragon Form, Rune Knight Steru, okręt eskorty, żołnierz pieszy i /Lot), cztery hasła (Earthtia, Klan, Kraina, rycerze Ryu). Żołnierz jako zbiorczy mówca reprezentuje obie strony konfliktu, bez serii zgodnie z sekcją pilotów; skrót Żołnierz Smoka ograniczony do OE. Jednostki mają serię Ryu Knight. Okręt ma załogę żołnierza, obie formy Steru — Galdena. Bojowe ciała żołnierzy bez dodatkowego pilota, z pełną tabelą rekordu bojowego; mówca ma osobną tabelę oraz relację do okrętu. Audyt rozpoznaje tylko potwierdzoną parę /Lot → Żołnierz Mrocznego Smoka, bez ogólnego obcinania sufiksów; zastosowanie ADR 0037 udokumentowane. Tytuł pieszej jednostki Żołnierz Smoka z pierwszej części nagłówka zapobiega niejednoznaczności wobec mówcy, pełny nagłówek w w_gre. Wszystkie pięć profili jednostek i oba profile pilotów wierne tabelom; bez wymyślonych HP/EN/pancerza/mobilności. Pusty komentarz ekstraktora o braku zdolności pieszej jednostki pominięty tylko w opracowaniu. Otworzono Wikipedię Ryu Knight (części 0–1), Akurasu (część 0), opisy odcinków 51 i 52 AstroNerdBoy oraz /m/-mecha Wikia (części 0 i 2: Helldragon Soldiers vs Dooms). Odcinek 52 stanowi powojenne tło, 51 odniesienie zmiany klasy; nowa wyprawa do Doki Doki Space nie jest ponownym debiutem Rune Knighta ani serialową walką z cesarzem. Nie dopisano nowych uczestników wyłącznie wspomnianych we wstępie: Adeu/cesarza/Paladin Lord Zephyra. Nie utożsamiono okrętu flagowego Galdena z wrogim okrętem eskorty. Kapitulacja nie oznacza nawrócenia; położenie kryjówki i przyjęcie władzy pozostają niepotwierdzone. Nie utożsamiono pięciu rekordów Entry ID z liczbą wrogów czy jeńców, bez dopisania spotkania z Connect, Domonem lub Lamunessem. Osiem nowych regresji, aktualizacja liczników 35 scen OE i tagu Ryu. Manifest ilustracji oraz galerie pozostały bez zmian. Walidacja: 660/660 testów, build 596 stron / 9406 powiązań / 7 skryptów; audyt 355/355 serie i 563/563 par jednostka–pilot; git diff --check opracowania czysty, podgląd HTTP 200. Surowa dostawa zachowuje CRLF/oryginalne końcowe spacje i jest wyłączona z porządkowania formatowania.
- 2026-12-01 — ilustracje OE 5-7: dziewięć plików przy pięciu istniejących stronach — Domon (OE) oraz po dwa ujęcia God Gundama, God Gundama/Hyper Mode, Death Army i Gundam Head. Osiem nazw ze zrzutów właściciela; pełna lista R2 potwierdziła dodatkowy Gundam Head.png z tego samego uploadu co Gundam Head 2.png (ADR 0017). Odczyt nr 41: Actions 49904384114, check-run 153800013607, komplet 6/6 części, 420/420 unikatowych kluczy. Manifest: 417 obrazów / 319 encji (194 portrety i 223 obrazy jednostek); wszystkie klucze obecne, poza manifestem tylko trzy dawniej wycofane portrety Macross Delty. Domon i God/Burning Gundam zachowują osobne galerie OE/Y; bez duplikowania bazowej jednostki. Hyper Mode nadal odrębną formą. Zachowano wszystkie wcześniejsze przypisania i teksty pięciu stron — regresja SHA256 porównuje pliki po usunięciu nowych galerii; bez zmian statystyk, załóg i fabuły. Galerie przed parametrami obu gier. Trzy nowe regresje, starsze strażniki misji OE/Y dopuszczają kolejną galerię OE i nadal chronią dokładne ilustracje Y. Zawartości obrazów ani publicznych URL nie oglądano, weryfikacjaZdalna=false. Bez wpisu w publicznym dzienniku dla samych mediów (L36). Walidacja: 652/652 testów; build 583 strony / 9293 powiązania / 7 skryptów; audyt 348/348 serie i 559/559 par jednostka–pilot; git diff --check czysty.
- 2026-12-01 — OE 5-7 „Groza komórek DG” (`DL105_50`): oryginał z Drive `1ZaSA27QZ-OyDglNO7Vgw5vEk9GxJ2ZVD`, 21903 B, MD5 `9494f946ca655129094e4b95122fda2e`, SHA256 `eaf08f4b35e4f36bf4520b95aa0233d28c66d9355f6e0e4fa0e12b4559562ab8`. Bajty CRLF zachowane; archiwum epizodu rozszerzone bez zmiany sześciu wcześniejszych misji (SHA256 początku `959c1b4bfae750598219e121ce53ecb4b77f953c8b47f35c47eeefbba6bba30f`). Pełna scena z siedmioma etapami/analizami i kotwicami, sześcioma motywami oraz warunkiem ustalonego składu. Nagłówek warunkowych kwestii pominięty tylko w archiwum/scenie, kolejność wypowiedzi zachowana. Dziewięć nowych stron: scena, Bouleuse Gotho, Pilot AT, DG Cells, God Gundam/Hyper Mode, LCT-05-AT Space Landing Craft, Scopedog, Death Army i Gundam Head. DG Cells jest zbiorczą obsadą komórek, jak wcześniejsze Mucus/Invader, nie człowiekiem w kokpicie; zachowuje SP i Rój z dostawy oraz obie relacje maszyn. Gotho ma skrót Przewoźnik ograniczony do OE, pełne imię z dodatku, VOTOMS i barkę, bez wymyślonych parametrów. Pilot AT pozostaje bez przypisanej serii zgodnie z listą. God Gundam dopisany do istniejącej strony Burning Gundama z profilem OE, nie jako duplikat. Domon zachowuje jedną stronę dla OE/Y. Wszystkie poprzednie bloki Y obu stron porównane i zachowane bez zmian; galerie pozostają Y. Hyper Mode ma odrębną stronę formy z pełnym profilem menu i Domonem, bez niepotwierdzonego osobnego wystawienia w scenie/epizodzie. Standardowy Scopedog ma rzeczywisty profil z 5-7 i nie zastępuje czterech typów bohaterów na Odonie; bez przywracania odrzuconych dwóch dubli TC-RS. Sześć profili maszyn i trzy profile pilotów zachowują każdą komórkę tabel; pominięte diagnostyczne komentarze o braku umiejętności, bez dopisywania HP/EN/pancerza/mobilności. Apostrof Chokyu Hao Den'eidan zapisany jako JSON \u0027, aby prosty parser frontmattera nie wyświetlał podwojenia. Agregat epizodu, serie G Gundam/VOTOMS, Doki Doki Space, Connect, incydent Devil Gundam, Król Kier i AT rozszerzone. Otworzono poprawny opis odcinka 49 w Gundam Wiki, listę odcinków G Gundam (nazwy God/Burning i Devil/Dark), artykuł G Gundam (części 0–1) oraz VOTOMS (część 1: znaczenie VOTOMS/bottoms). Dawne zwycięstwo jest jedynie tłem nowej wyprawy; bez szczegółów finału, spotkania z Lamunessem, nowych tropów lub globalnego wytępienia komórek. Nieudane próby otwarcia stron DG Cell(s)/Gotho nie są źródłami; nie użyto późniejszych historii z wyszukiwarki. Osiem nowych regresji; starsze liczniki scen i strażniki czterech typów zawężone do Odonu, a test udziału akceptuje rzeczywisty profil menu dopiero po znalezieniu jego dokładnego nagłówka w pliku dostawy danej gry (bez dopisywania formy do fabuły). Lokalnie 649/649 testów, następnie 8/8 regresji po usunięciu końcowych spacji; build 583 strony / 9293 powiązania / 7 skryptów, audyt 348/348 serie i 559/559 par jednostka–pilot; bez zmian manifestu ilustracji i kodu silnika.
- 2026-12-01 — na polecenie właściciela kliknięcie powiększonej ilustracji zamyka podgląd, przez tę samą funkcję co przycisk Zamknij. Zachowano kliknięcie tła/marginesu, natywne Escape, nawigację galerii, wyjście z pełnego ekranu oraz czyszczenie obrazu, odblokowanie przewijania i powrót fokusu. Kursor zoom-out sygnalizuje nową akcję. Doprecyzowano ADR 0019; regresje zdarzeń dla obrazu, tła, marginesu i przycisku oraz ochrony pozostałych elementów przed zamknięciem. Bez zmian treści i wpisu w publicznym dzienniku (L36). Walidacja: 641/641 testów, build 574 strony / 9148 powiązań / 7 skryptów, git diff --check czysty; podgląd odświeżony.
- 2026-12-01 — ilustracje OE 5-6: sześć plików dla pięciu istniejących stron (Lancelot ×2, Cecile Croomy, Karl Lichten Schubaltz, Lloyd Asplund, Suzaku Kururugi). Odczyt R2 nr 40: Actions 49841949608, check-run 153577667355, komplet 5/5 części i 411/411 kluczy. Dokładny klucz portretu Schubaltza „characters/Karl Lichen Schubaltz.png” zachowuje pisownię pliku; tytuł i slug strony bez zmian. Manifest: 408 obrazów przy 316 encjach (193 portrety, 215 obrazów jednostek). Galeria Suzaku z OE oddzielona od niezmienionego portretu Zero z Y, Lancelot bez nowej strony dla drugiego ujęcia. Nie zmieniono tekstu pięciu stron poza dodaniem galerii (jednorazowe porównanie SHA256 po usunięciu nowych bloków); wszystkie wcześniejsze przypisania zachowane. Poza manifestem pozostają tylko trzy dawne wycofane portrety Macross Delty. Dwie regresje pilnują kluczy, renderowania URL, zakresów i zachowania Y; starsze testy Y/4-4 dopuszczają dodatkową galerię OE przy zachowaniu dokładnego obrazu Zero w pojedynczej galerii Y. Bez nowych encji, fabuły, parametrów lub wpisu w publicznym dzienniku (L36). Zdalnych obrazów ani publicznych URL nie oglądano, weryfikacjaZdalna=false. Walidacja: 638/638 testów; build 574 strony / 9148 powiązań / 7 skryptów; audyt 338/338 serie i 553/553 par jednostka–pilot; git diff --check czysty, podgląd HTTP 200.
- 2026-12-01 — OE 5-6 „Biały rycerz” (DL105_90): `OE_5_6.md` pobrany z Drive `1hRGWB_K9BO_-JZsLhQ1wsRphyT1VO29t`, zachowany bajtowo (23927 B, MD5 `f7be5d924093c32114862faaa9304c08`, SHA256 `93f759b5d2760b20606f257323e4ea47a110bdd444d38c8ce4edf89e0a1fba55`). Pełny dialog dopisano do epizodu 5 bez zmiany wcześniejszych pięciu misji (SHA256 początku `83873271ed92a1dc451e46ea48d5b54bea4321091ea761d4b25ae64f8e014307`); etykiety dialogów sytuacyjnych znikają tylko z archiwum i sceny. Nowa scena: siedem etapów i kotwic analizy, sześć motywów, nawiązanie do odcinka 2 Code Geass „The White Knight Awakens” z odróżnieniem przebudzenia/ochrony cywilów od dosłownej kolejności wydarzeń. Otworzono opis odcinka (części 0 i 1), Karl L. Schubaltz oraz Iron Kong w Zoids Wiki; honor oficera potwierdzony jako tło, bez przypisywania spotkania z Suzaku do odcinka Zoids. Dziesięć nowych stron: scena, Cecile Croomy, Lloyd Asplund, Karl Lichten Schubaltz, Żołnierz Guylos, Lancelot, Iron Kong SS, Imperium Guylos, Republika Helic i Warp wymiarowy. Rozszerzono serię Code Geass/Zoids i istniejące strony świata oraz bandytów. Suzaku zachowuje jeden slug i maskę Zero tylko dla Y, z mapą seria_w_grze OE → Code Geass oraz osobnymi parametrami OE/Y. Dotychczasowe filmowe tło źródłowe Suzaku ograniczono do Y, aby nie przedstawiać go jako wspólnej historii wersji OE. Na stronach Suzaku i Schubaltza zachowano komplet tabel sojuszniczych i przeciwnika, oddzielonych nagłówkami wewnątrz boksu parametrów; nie nadpisano profilu gracza późniejszym w tym samym pliku rekordem wroga. Duchy i umiejętności pilnuje dotychczasowy strażnik z rozpoznaniem strony walki i zakresu OE, nowe regresje porównują wszystkie komórki obu profili. Profile Lancelota/Iron Konga SS zapisane dosłownie w w_gre; identyczne uzbrojenie Molgi i Redlera zachowuje wcześniejszą proweniencję. Narzędzie uczestników rozpoznaje jednoznaczne nazwisko (bez zbędnego pseudonimu Schubaltz), a dokładne adnotacje ekstraktora usuwa z nazwy serii przed grupowaniem — nie z oryginału dostawy. Osiem nowych regresji; starsze dopuszczają kolejne dostawy i zachowują kontrolę historycznych fragmentów. Kontakty obcych z Guylos nie dostają tożsamości, próba kontaktu Connect z Helic nie staje się sojuszem; nie dopisano spotkania Suzaku z Connect ani użycia jego bramy warp. Zachowane dwa Redlery i cztery Scopedogi, manifest oraz galerie bez zmian. Walidacja 636/636 testów, build 574 strony / 9148 powiązań / 7 skryptów, audyt 338/338 serie i 553/553 par jednostka–pilot, git diff --check czysty; podgląd 0.0.0.0:3000 aktywny i HTTP 200.
- 2026-12-01 — ilustracje OE 5-4 i 5-5: 40 nowych plików (16 portretów, 24 ujęcia 12 jednostek/form) przypisano do 28 encji; manifest 312 encji / 402 obrazy (189 portretów i 213 obrazów jednostek). Odczyt R2 nr 39: Actions 49414729671, check-run 152099182876, komplet 5/5 części i 405/405 kluczy; poza manifestem tylko trzy dawniej wycofane portrety Macross Delty. Dokładne klucze z API, nie transkrypcja zrzutów. Samurion i Yari Panther mają odrębne strony form King Squashera i Queen Ciderona, zgodnie z konwencją transformacji; źródła producenta potwierdzają tożsamość. Assam i Seirohm otrzymali strony postaci oraz jednostek: każda para przedstawia jedną świadomą istotę, nie pilota w kabinie; piloci mechów pozostają pustą listą. Kontekst opisów z SRW Wiki w blokach źródłowych, załoga form w bloku wiedzy; bez nowych statystyk i bez dopisywania któregokolwiek z sześciu nowych wpisów do sceny/epizodu. Cztery Scopedogi zachowują skorygowaną strukturę i dotychczasowe profile, w tym TC-RS/M Gregore’a mimo klucza pliku TC-RS. Mapowania Lamune Baba → Hero Lamuness, Lesca Arara → Cafe au Lait Arara oraz Medessa/Neppoon → istniejące Monskary; Seirohm nie jest zdublowany przez powtórzenia zrzutów. Galerie menu OE przed parametrami. Nie oglądano obrazów ani nie sprawdzano publicznych URL, weryfikacjaZdalna=false. Bez publicznego komunikatu o samych mediach (L36). Zaktualizowano strażnik dostaw mechów: brak profilu wymaga rzeczywistych kluczy manifestu i odpowiadającej im galerii menu (ADR 0017), bez fikcyjnego wpisu „dostawa: menu”. Walidacja: 628/628 testów, build 564 strony / 8978 powiązań / 7 skryptów; audyt 333/333 serie i 547/547 par jednostka–pilot; git diff --check czysty.
- 2026-12-01 — OE 5-5 „Bohater Lamuness znów wyrusza” (DL105_40): Drive `1MtuisA-4W5Ck0h1ExPQz9Qld5r0KCww3`, oryginalny `OE_5_5.md` 24296 B / SHA256 `7dec08c8ee53f293d916c29b64f5dc3cc72fdc1738bdd7c3daaaee6775fca4de`, zachowany bajtowo z CRLF. Dopisano pełną misję do archiwum bez zmiany wcześniejszych czterech (SHA256 początku `58eda63cbfaa9175a94ceeb709757039f06a3f1389041a8dd8252ddb53babc27`). Scena ma 11 etapów analizy i siedem wątków, a epizod rozszerzono o streszczenie, komentarz i nawiązania. Powstały 22 strony: dziewięć postaci, cztery jednostki z pełnymi profilami, siedem haseł, jedna seria i scena. Załogi King Squashera i Queen Ciderona obejmują Tamę-Q i Hebi Metako; podpiloci mają własne pule SP 70 i Komendy Ducha, bez dopisywania statystyk bojowych. Cafe au Lait Arara ma pseudonim Lesca, potwierdzony otwartym źródłem; imiona z tytułów pozostałych postaci nie są pseudonimami. Monskar zachowuje brak przypisanej serii i kieruje dwiema postaciami bojowymi. Hulk Gunship jest hasłem pojazdu z dialogu, nie dodatkowym mechem z wymyślonym profilem czy załogą. Seirohm i Assam pozostają przywołaniami w uzbrojeniu King Squashera, nie nowymi uczestnikami. Otworzono Wikipedię i opis pierwszego odcinka: analogia do początkowego wezwania odróżnia powrót z Da Ciderem od pierwszej wyprawy z Milk, bez utożsamiania misji z późniejszym EX/DX. Pułapka, odrodzenie Goburikiego, świadomy udział Natsumi oraz zmiana strony Da Cidera pozostają niepotwierdzone; nie nadano nazwy gadżetowi ani przemienionej postaci Natsumi. Zaktualizowano Sgt. Frog. Audyt serii odkodowuje `&amp;` i pomija wyłącznie dokładny dopisek o dziedziczeniu profilu bazowego — surowa dostawa bez zmian. Osiem nowych regresji; pełne testy 625/625, audyt 333/333 serie i 547/547 par jednostka–pilot. Zachowana jawna korekta czterech typów Scopedogów. Bez dostawy ilustracji i zmian manifestu mediów.
- 2026-12-01 — korekta właściciela po OE 5-4: są cztery typy Scopedogów, nie sześć. TC-RS scalono z zachowaną stroną Chirico, TC-RS/M ze stroną Gregore’a; Murza i Byman pozostają osobnymi typami. Dwa profile żołnierzy przeniesiono w całości do `w_gre_dodatkowe` i nazwanych sekcji parametrów. Załogi, odsyłacze, obsada sceny/epizodu i seria zostały zaktualizowane. Surowa dostawa, archiwum i mechanika bohaterów bez zmian. Doprecyzowanie ADR 0045 i regresja chronią jawną tożsamość mimo różnic tabel. Walidacja lokalna: 617/617 testów, build 536 stron / 8668 powiązań / 7 skryptów, serie 324/324 i załogi 541/541. Notatka poniżej opisuje historyczny stan sprzed sprostowania.
- 2026-12-01 — OE 5-4 „Źródła ambicji” (DL105_30): Drive `OE_5_4.md`, 31449 B, SHA256 `8a5fbdf3550acf7a5bb1d5d459efa94d9ef4f280b6807de5c55b9d99cc18ec47`, surowy CRLF bez zmiany bajtów. Dopisano czwartą misję do archiwum 5, stronę sceny z 11 etapami analizy i agregację epizodu. Osiem nowych postaci (czterej piloci, Pailsen, Riemann, żołnierz zbiorowy i oficer), sześć odrębnych Scopedogów według wyposażenia, siedem haseł i dwie serie. Istniejące Balarant i `zwiazek-gilgamesh` zachowują dzieje z 4-1; nie ma dubletu `gilgamesh`. Chirico ma serię VOTOMS, pozostali imienni uczestnicy i Scopedogi — Red Shoulder Document, zgodnie z dostawą. Istniejąca wieżyczka zachowuje galerię i brak załogi, a proweniencja profilu wskazuje najnowszą dostawę; SI nie staje się fizycznym pilotem obiektu. Grupa GR czterech maszyn jest warunkowa, nie macierzysta. Warunkowy awans umiejętności Chirico po fladze 0x461 zachowano jako mechanikę, nie dokonany zwrot fabuły. Alternatywnych Entry ID nie zsumowano w liczebność fal. Sunsa i rozdział 2 pozostają zapowiedziami. Otwarto ANN i Wikipedię do identyfikacji jednoodcinkowej OVA; bez importowania późniejszych losów postaci. Siedem nowych testów i aktualizacja starszych strażników chroniących teraz początki archiwów oraz chronologię scen zamiast zakazu rozwoju całych haseł. Lokalnie 616/616 testów, build 538 stron / 8702 powiązania / 7 skryptów, audyt 324/324 serie i 541/541 załogi. Bez ilustracji i zmian manifestu mediów.
- 2026-12-01 — ilustracje OE 5-3: sześć portretów (Fiona Elisi Linette, Irvine, Moonbay, Van Flyheight, Viola, Zeke) i osiem obrazów sześciu jednostek. Command Wolf i Shield Liger po dwa ujęcia; Gustav MS i Molga po jednym. `Redler.png` tylko na `redler`, `Redler (Viola).png` tylko na `redler-viola` — zgodnie z rozdziałem malowań. Odczyt R2 nr 38: Actions 48831747692, check-run 150147707803, 5/5 części formatu 2, 365/365 kluczy. Potwierdzono także niewidoczny na zrzucie `Shield Liger.png`. Manifest 284 encje / 362 obrazy (173 portrety, 189 plików jednostek); poza nim jedynie trzy wycofane portrety Macross Delty. Galerie menu srw-oe przed parametrami; Zeke pozostaje postacią bez statystyk. Bez nowych encji i zmian załóg/profili/skryptów, bez publicznego wpisu o mediach (L36). Identyfikacja od właściciela, klucze z API; obrazów i publicznych URL nie sprawdzano, weryfikacjaZdalna=false.
- 2026-12-01 — sprostowanie właściciela po OE 5-3: Redler i Redler (Viola) mają różne malowanie, więc rozdzielono je zgodnie z ADR 0045 pkt 6 (jak kolorystyczne odmiany Zaku II). Dotychczasowy slug `redler` zachowuje profil standardowy i Pilota Zoida; nowy `redler-viola` ma pełny profil `Redler (Redler (Viola))` i Violę. Usunięto błędne scalenie przez `w_gre_dodatkowe`, przeniesiono załogę, dodano oba mechy do obsady sceny/epizodu i opisów serii/pojęć. Nie zgadywano konkretnych barw ani kluczy ilustracji. Test dostawy i ogólny strażnik modeli chronią teraz rozdział. Oryginał i archiwum bez zmian.
- 2026-12-01 — ilustracje OE 5-2 i sprostowanie tożsamości: portret `characters/Vasage.png` na nowej stronie postaci `vasage-postac`, dwa ujęcia Nekton Hausera na istniejącym mechu. Poprzednia interpretacja wykluczająca postać Vasage zostaje uchylona przez jawną identyfikację właściciela. Niezmienny slug `vasage` zachowuje jednostkę, oba starsze obrazy i profil uzbrojenia; SP 80 oraz Wiatr/Więź przeniesiono do postaci. Obie strony opisują tę samą żywą istotę, nie dwóch bohaterów ani fikcyjnego człowieka w kabinie; `piloci` jednostki pozostają puste. Postać powiązana ze sceną 5-2, epizodem, Himari i serią. Strażniki nadal kontrolują wszystkie rekordy Duchów i rozpoznają tylko ten jawny wyjątek od technicznych rekordów bez osobowej strony.
- 2026-12-01 — odczyt R2 nr 37: Actions 47512864179, check-run 145651871238, 5/5 części formatu 2 i 351/351 kluczy. Manifest 272 encje / 348 obrazów (167 portretów, 181 plików jednostek); poza nim wyłącznie trzy już wycofane portrety Macross Delty. Klucze przepisane z API, identyfikacja od właściciela; obrazy i publiczne URL nie były oglądane/sprawdzane, `weryfikacjaZdalna=false`. Bez nowego wpisu publicznego o mediach (L36); w dotychczasowym wpisie dodano odsyłacz do rozpoznanej postaci.
- 2026-12-01 — Mucus S: właściciel potwierdza wcześniejszą obecność i brak nowej ilustracji. Istniejące od epizodu 2 strony `mucus-gate-s-in` i `mucus-gate-s-mc` zachowują własne galerie (`Mucus Gate S IN.png`, `Mucus Gate S MC.png`); dodano nawigację do rekordu bez sufiksu z 5-2. Odrębny profil `Mucus Gate (Mucus Gate S)` jest nazwany wprost w OE_5_2.txt; nie zakładamy kolejnej encji przy tej dostawie ilustracji i nie utożsamiamy go arbitralnie z IN ani MC. Nie ma klucza `Mucus Gate S.png`, więc nie kopiujemy ilustracji wariantu pod niepotwierdzony rekord; nie oczekujemy nowego obrazu od właściciela.
- 2026-11-27 — dostawa ilustracji OE 5-1: Enkidu ×2, Vasage ×2 i portret Virala. Galerie menu srw-oe przed parametrami, manifest 270 encji / 345 obrazów (166 portretów i 179 plików jednostek). Odczyt R2 nr 36: Actions 46308642824, check-run 141489712075; wszystkie 6/6 części i 348/348 kluczy, poza manifestem tylko trzy wcześniej wycofane portrety Macross Delty. Identyfikacja z listy właściciela, bez oglądania zdalnych obrazów; weryfikacjaZdalna=false. Bez wpisu w publicznym dzienniku (L36).
- 2026-11-27 19:30 — poprawka dostawy 4-4: właściciel wskazał brakujący portret „Zero (Lelouch Lamperouge).png”. To był 343. obiekt bucketa — pierwszy odczyt R2 zwrócił 10 z 12 adnotacji (GitHub trzyma najwyżej 10 na krok), więc klucze od „characters/Mi…” wzwyż były niewidoczne. Workflow `r2-inventory.yml` wypisuje odtąd zwarte części (same klucze + szczegóły plików z 14 dni); drugi odczyt (Actions 46049710140, check-run 140677704970) objął 343/343 obiekty. Portret dołączono jako 2. ilustrację Leloucha; manifest 267 encji / 340 plików. Na stronie Leloucha blok pierwowzoru podaje teraz wprost nazwisko „Lelouch Lamperouge” z cytowaniem Geass Wiki (L38).
- 2026-11-27 19:20 — dostawa ilustracji misji 4-4 SRW OE: dziewięć plików jednostek (Bat-Shu ×2, Gawain ×2, L-Gaim ×2, Novel D-Sserd ×2, Turner) i siedem portretów (C.C. — klucz „C. C..png”, Daba Myroad, Fannaria Amm, Gaw Ha Leccee, Lelouch vi Britannia — klucz „Lelouch Lamperouge.png”, Lilis Faw, Mirawoo Kyao). Galerie w blokach menu srw-oe przed parametrami; manifest 267 encji / 339 plików. Odczyt R2: Actions 46048452541, check-run 140673488206 — 16/16 kluczy, bucket 343 obiekty (jeden poza odczytanymi częściami 1–10 z 12, niezidentyfikowany). Bez wpisu w dzienniku (L36).
- 2026-11-20 00:15 — rozdzielenie mechów z Macross Frontier na osobne strony dla każdej formy (zgodnie ze wzorcem Cybuster/Cybird oraz Wing Gundam Zero / Wing Zero NB): Macross Quarter w trybie fortecy (`macross-quarter`) i w trybie ataku (`macross-quarter-attack-mode`), a także pary Fighter i Battroid dla RVF-25 Messiah (`rvf-25-messiah` i `rvf-25-messiah-battroid`), VF-25F Messiah (`vf-25f-messiah` i `vf-25f-messiah-battroid`) oraz VF-25G Messiah (`vf-25g-messiah` i `vf-25g-messiah-battroid`). Każda z 8 form ma własną stronę, parametry uzbrojenia i macierzyste zdolności z dostawy 3-5, wzajemne powiązania transformacji oraz przypisane ilustracje z R2 w `media/ilustracje.json` (łącznie 240 encji, 303 obrazy). Piloci otrzymali powiązania do obu form, zaktualizowano powiązania w serii Macross Frontier. Testy 537/537 pass, build 424 stron / 6554 powiązania.
- 2026-11-19 22:50 — dostawa ilustracji misji 3-5 SRW OE: 20 plików jednostek w korzeniu (Braver, Daljan, Enhanced Layzner, Macross Quarter w trybach Atack i Fortress oraz po cztery pliki w trybach Battroid i Fighter dla RVF-25 Messiah, VF-25F Messiah i VF-25G Messiah) oraz 10 portretów w characters/ (Albatro Null Eiji Asuka, Alto Saotome, Bobby Margot, Catherine Glass, Gosterro, Jeffrey Wilder, Luca Angeloni, Michael Blanc oraz Monica Lang i Rei — nowe strony postaci z ADR 0017); klucze potwierdza odczyt listy R2 z 2026-11-20 (Actions 44808040752, check-run 136537087021). Klucz „Cathering Glass.png” zachowuje pisownię właściciela, tytuł strony to Catherine Glass. Wszystkie 15 istniejących stron zyskało sekcję ## Ilustracje przed ## Parametry. W src/srw/markdown.js i test/dostawa-pl.test.js dodano obsługę zbalansowanych nawiasów w linkach Markdown (![]() i []()). Nowe strony monica-lang i rei powiązane w seriach (L16). Testy 536/536, build 420 stron / 6520 powiązań.
- 2026-11-18 14:34 — na wyraźne, wyjątkowe polecenie właściciela usunięto jedną kwestię z dostawy 3-4, archiwum epizodu i sceny oraz wynikające z niej opisy i powiązania. Dostawa po korekcie: 33560 B, SHA-256 `562a3f09c7287acd3f04eb560ebe5da0c353c3a054bf7753df6608b3c8776cd5`; kontrola wierności i testy uwzględniają ten stan. Pozostała treść dostawy nie została zmieniona. Sprostowanie wcześniejszego błędnego przypisania mówcy uchylono; podział drużyn z 2-8 pozostaje bez zmian.
- 2026-11-18 14:20 — uzupełniono opisy decyzji o podziale drużyn po scenie 2-8 w hasłach postaci, maszyn i organizacji; dopisano test ciągłości tej decyzji (L26).
- 2026-11-18 14:15 — audyt parametrów: 18 maszyn i cztery postacie OE pokazują dane w `{{menu}}` po galerii; uzbrojenie Exii oraz dwóch form Wing Zero uzupełniono z dostaw 3-1 i 3-2. Wing Zero otrzymuje odrębny profil trybu MS, wcześniej skopiowany z NB. Uzupełniono nazwy skrócone Asuki i Garmy, sprostowano opisy scen 1-3, 1-5 i 3-1 oraz dodano testy widoczności parametrów i odrębności obu form. Dodatkowe źródło w haśle Hiromiego Tachibany.
- 2026-11-18 11:22 — dostawa ilustracji 3-4 (`Geloog Standard.png`, `Geloog Standard 2.png`, 2 167 858 B i 2 442 838 B, zmodyfikowane 11:17 UTC): klucze wzięte z odczytu listy R2 (Actions 44293747719, check-run 134765303083; 274 obiekty, poza manifestem tylko trzy wycofane portrety z Macross Delty), nie ze zrzutu właściciela — pisownia „Geloog” zachowana, tytuł strony to *Gelgoog* z dostawy tekstowej. Galeria na `content/mechy/gelgoog.md` w bloku `{{menu gra=srw-oe}}` przed „Parametrami”, wpis `gelgoog` w manifeście, `dostarczono` = 2026-11-18, liczby 271 obrazów / 217 encji (136 portretów, 135 plików jednostek). Nowy test dostawy w `test/dostawa-pl.test.js` (klucze, galeria, zakres gry, rozdzielność od dowódczego Gelgooga Chara). Testy 507/507, build 386 stron.
- 2026-11-18 09:16 — proza widoczna w witrynie przepisana na świat (ADR 0018 pkt 3, adnotacja 2026-11-18): w 24 plikach `content/sceny/`, pięciu archiwach epizodów, `content/postacie/mikhail-kaminsky.md` i `content/pojecia/krzyz-zeonu.md` zniknęły zdania, których podmiotem była gra („gra przenosi”, „gra zachowuje”, „w grze pluton czeka”, „scenariusz gry pomija”, „dialogi warunkowe”, „do gry należy”), a zostały porównania z pierwowzorem i treść o postaciach, maszynach i wydarzeniach. W dzienniku publicznym przepisano osiem pozycji z tym samym podmiotem (`2026-11-17 20:32`, `2026-11-09 13:58`, `2026-11-07 21:55`, `2026-11-02 13:14`, `2026-10-24 22:50`, `2026-10-24 21:48`, `2026-10-17 23:55`), bez zmiany ich treści merytorycznej. Strażnicy: lista `technikalia` w `test/dziennik-zmian.test.js` rozszerzona o „analizę”, „komentarz”, „streszczenie”, „scenariusz”, „własnymi słowami”, „język warsztatu”, redakcję i podmiot „gra …”; nowy test `proza scen i epizodów mówi o świecie, nie o grze jako autorze` w `test/sceny.test.js`. Lekcja L25. Testy 506/506, build 386 stron.
- 2026-11-18 09:10 — z dziennika publicznego usunięte dwa wpisy z 2026-11-17 21:39, które opisywały pracę nad analizami („trzynaście części analizy opisuje teraz wydarzenia sceny własnymi słowami”, „język warsztatu zniknął z analiz scen”), a nie świat — naruszenie ADR 0018 pkt 3 i adnotacji z 2026-11-09. Treść merytoryczna obu wpisów: analiza sceny 3-3 opowiada o pierwszym zetknięciu Shigego i Sakakiego z kolonią, odprawie Seishira na White Base, samotności Keroro w obcym mieście, zabezpieczaniu bezzałogowych Laborów, rezonansie, który je budzi, przybyciu Amura i Kaia, powściągliwości walki w zabudowie i śledztwie kończącym się nowym programem ochronnym. Przy okazji z prozy scen i epizodów zniknęły zwroty o autorze („gra pokazuje”, „gra przenosi”, „scenariusz gry”, „dialogi warunkowe”, „scena nie mówi”): opisują przebieg wydarzeń albo różnicę wobec pierwowzoru, nie warsztat. Testy 505/505, build 386 stron.
- 2026-11-18 08:30 — dostawa 3-4 „Szturm na kryjówkę piratów” (`dostawy/srw-oe/dostawa_3_4.txt`, 33608 B, sha256 f1ca4f3c…): archiwum epizodu 3 domknięte skryptem misji, nowa scena `srw-oe-ep3-kryjowka-piratow` (6 bloków skryptu, 6 par analizy), strony `gelgoog` (dane menu z 8 linii), `pilot-ms` (SP 10, Atak 105, Obr 66, Cel 126, Unik 61, umiejętność „Szeregowy”) i `stacja-mars`; `pilot-ms` dopisany do `piloci` czterech maszyn (Gelgoog, Rick Dom, Zaku II/Bazooka, Zaku II/Karabin maszynowy), `pilot-ms` i bohaterowie misji dopełniają obsadę epizodu. Trzy wiersze wątków epizodu (cztery w scenie), akapit streszczenia; pusta stopka `## Wariant tekstu DLC — Szturm na kryjówkę piratów` (bez żadnych zmienionych kwestii) zostaje poza archiwum i poza prozą witryny (ADR 0018). Testy 505/505 (nowy `test/epizod-3-misja-4.test.js`), build 386 stron, `tools/uczestnicy-dostaw.mjs`: 238/238 par nazw i 414/414 par jednostka–pilot.
- 2026-11-15 16:20 — powłoka z indeksem i leniwe ciała stron (ADR 0041, na wzór `wwm` ADR 0017): `npm run build` daje `dist/index.html` (268 kB: styl, kod, indeks gzip+base64) i `dist/data/` (346 ciał, 1769 kB; teksty do wyszukiwarki 657 kB, dziennik 161 kB — osobne pliki). `npm run build:single` zachowuje dawny artefakt jednoplikowy dla `file://`. Uchylony punkt 4 ADR 0001; nowy `src/srw/ladowanie.js`, asynchroniczny router z tokenem renderu, komunikat błędu przy braku pliku, `obraz` w indeksie dla miniatur list. Testy: `build`, `ladowanie`, `powloka` (dymny start prawdziwego skryptu w vm). 474/474.
- 2026-11-15 15:05 — dostawa rozmów niebojowych z A. Adventu (SRW Y, plik `dostawy/srw-y/Y_dostawa_1_1C_Advent_chats.txt`, trzy rozmowy: pamięć STG, załoga asysty, DLC). Nowe hasło `zaloga-asysty` (pochodzenie: skrypt); uzupełnione `pamiec-stg` (MXP, trzy ścieżki, wybór Echiki), `nira-kana-i` (serce okrętu), `a-advent` (załoga asysty), `wren` i `echika-y-franburnett`. Rozmowa o DLC pominięta — to informacja o dodatku, nie o świecie. Testy 461/461, build 346 stron.
- 2026-11-14 21:45 — etykieta galerii odczepiona od kolejności pola `gry`: test dostawy sprawdza, że etykieta należy do listy gier strony (a nie że jest pierwsza), test kart listy sprawdza obecność postaci na liście każdego zadeklarowanego tytułu; adnotacja w ADR 0020 uchyla „kolejność gier z pola `gry`”. Usunięte meta-komentarze o bazie i stronach z treści (wing-gundam-zero, wing-gundam-zero-nb, serie Gundam 00 i Gundam Wing, mobile-armor, uc-0079); zakaz rozciągnięty testem na boksy `{{zrodlo}}` i `{{wiedza}}`.
- 2026-11-14 21:20 — dostawa dziewięciu ilustracji misji 3-1: pięć plików jednostek (dwa ujęcia Gundam Exia, trzy Wing Zero z wariantem „NB”) i cztery portrety (Garma Zabi, Heero Yuy, Setsuna F. Seisei, Uragan); galerie na siedmiu stronach, manifest wyrównany do 195 encji i 246 plików, odczyt listy R2: Actions 43641769280 (249 obiektów). Klucz „Setsuna F. Seisei.png” zachowuje pisownię właściciela. Wing Zero i Wing Zero NB to w bazie dwie maszyny (jak Cybuster i Cybird): „Wing Zero NB.png” dostała nowa strona wing-gundam-zero-nb, a rekord „Wing Zero/NB” z dostawy obsługuje obie strony; mapowanie nazwy w tools/uczestnicy-dostaw.mjs wskazuje stronę bazową. Galeria Heero ma etykietę OE, bo stamtąd pochodzą ilustracje; kolejność pola gry jest przypadkowa i nie wyznacza etykiet.
- 2026-11-10 23:15 — dostawa 34 ilustracji misji 2-8: po dwa pliki pięciu jednostek (Bolt Robo/Anti-Air, Brocken/Cannon, Daiteioh, Ganbaruger, Gandoppler) i 24 portrety (Eldran, uczniowie klasy Obrony Ziemi i z Go-Saurera, piloci Ganbarugera i Daiteioha); galerie na 29 stronach, manifest wyrównany do 191 encji i 240 plików, odczyt listy R2: Actions 42909697708. Klucze Bolt Robo mają w buckecie dwie spacje po „Robo”. Boks „Powiązania” zwinięty do 50 pozycji z przyciskiem „Rozwiń” (ADR 0039).
- 2026-11-09 12:05–13:40 — układ boksów stron encji bez tytułów opisowych (ADR 0035), kryterium udziału w grze i hasła dla osób wspominanych (ADR 0013), mówcy prologu SRW Y w Postaciach, ciaśniejsze odstępy między boksami.
- 2026-11-09 18:20–18:55 — jeden boks opisowy na grę na stronach encji: usunięte agentowe parafrazy dublujące opisy z dostawy (20 stron), pary kanonicznych opisów scalone w jeden boks (zamza-zah, invader, mechabestia, mucus); reguła dopisana do ADR 0035.
- 2026-11-09 19:10–19:40 — audyt boksów źródeł/wiedzy: 10 stron ze źródłami podzielonymi na kilka boksów scalonych w jeden blok `{{zrodlo}}` z sekcjami (m.in. kuro, shiro, cybuster, devil-gundam-incident), 17 boksów-dodatków („Pozostałe jednostki…”, „Dane z misji”, „Umiejętność pilota”) wchodzi jako sekcje boksów opisowych; dubli treści nie znaleziono.

# Co nowego

Dziennik zmian widoczny w witrynie pod `#/co-nowego`. Prowadzi go agent przy każdym PR:
dopisuje nowy wpis na górze, z datą i godziną publikacji (czas Europa/Warszawa, moment commita).

## 2026-11-15 22:05

- Dostawa ilustracji do wpisów z epizodu 3-2 (ADR 0017): portrety `characters/Gihren Zabi.png` i `characters/Kycilia Zabi.png`, ujęcia maszyn `Invader - latający.png` oraz `Metal Beast.png` + `Metal Beast 2.png`. Trafiły do bloków `{{menu gra=srw-oe}}` → „Ilustracje” w `gihren-zabi`, `kycilia-zabi`, `invader-air` i `metal-beast-muszla`; `metal-beast-muszla` ma dwa ujęcia z licznikiem „1 z 2”/„2 z 2”. Wpis w dzienniku zmian dopisany, testy ADR 0018 zielone.

## 2026-11-15 21:40

- Dostawa `dostawa_3_2.txt` (epizod 3-2, `DL103_12`) wprowadzona do bazy: archiwum `episodes/srw-oe/ep003.md` (dopisany skrypt 3-2), scena `srw-oe-ep3-skradajacy-sie-cien` (11 bloków `:::skrypt`, mapa `sekcje_analizy` 11 par), epizod `srw-oe-ep3` (druga misja w streszczeniu, pięć nowych wierszy proweniencji, trzy akapity komentarza).
- Nowe encje: mechy `invader-air`, `metal-beast-muszla` (parametry z dostawy w `w_gre`), postacie `gihren-zabi`, `kycilia-zabi` (parametry z menu), hasła `cyber-newtype`, `sily-kolonii`. Dopisane wystąpienia: `invader`, `suol`, `sayla-mass`, `michel-ninorich`, `asuka-tsukishiro`, `isao-ota`, `kanuka-clancy`, `mikiyasu-shinshi`.
- Surowa dostawa w `dostawy/srw-oe/dostawa_3_2.txt` (bajt w bajt); katalog roboczy `google_drive/` usunięty, bo testy pilnują jego braku.
- `node tools/uczestnicy-dostaw.mjs` bez rozbieżności (218/218 przypisań, 393/393 par jednostka–pilot); `npm test` 474/474.

## 2026-10-19 19:20

- Szablon epizodu nie przypomina o brakującej dacie rozegrania. Podana data nadal jest wyświetlana; brak daty nie tworzy sekcji „Do uzupełnienia” ani pustego podtytułu.

## 2026-10-19 19:18

- Usunięto informację wyprzedzającą fabułę z wpisu Himari oraz jej powtórzenia w danych i wpisie Exarta, komentarzu epizodu i dawnych notatkach dziennika. Pozostawiono wyłącznie rolę operatorki ujawnioną w szkoleniu podstawowym.
- Oznaczenie informacji jako pochodzącej z menu nie uchyla zakazu wyprzedzania fabuły. Archiwalna dostawa pozostaje niezmieniona, ale nie wszystkie jej dane mogą zostać opublikowane w bazie.

## 2026-10-19 19:10

- Ilustracja właściciela jest pełnoprawną dostawą encji (ADR 0017): brak tekstu nie blokuje utworzenia wpisu, opis uzupełnia agent na podstawie kwerendy lub jawnie oznaczonej pamięci modelu.
- Nowe postacie: Kuro i Shiro, z ilustracjami R2, opisami na podstawie Akurasu i Super Robot Wars Wiki oraz powiązaniami z Masakim i Cybusterem. Bez dopisywania ich do sceny 0-1 lub domyślnej załogi z dostawy parametrów.
- Wszystkie 15 ilustracji z przekazanej listy przypisane do 10 encji. Kwerenda opisu nie oznacza niezależnego sprawdzenia zawartości obrazów w R2.

## 2026-10-19 19:00

- Dodane 13 ilustracji z R2 do ośmiu wpisów: Exart (3), Cybuster (2), Cybird (1), Brocken (2), Real PG Gundam (2), Seishiro (1), Himari (1) i Masaki (1). Podglądy z odnośnikami do oryginałów, bez kopiowania dużych plików do repozytorium.
- Przypisania zgodne z listą plików przekazaną przez właściciela; manifest przechowuje jawny status braku niezależnej weryfikacji zdalnej. Kuro i Shiro pozostają nieprzypisani do czasu dostawy danych o tych encjach.

## 2026-10-19 18:59

- Polski skrypt epizodu 0 zastąpił poprzednią dostawę; scena i streszczenie odtworzone z nowego materiału, bez zmiany adresów wpisów.
- Nowa polska dostawa: Exart, Cybuster, Cybird, Brocken i Real PG Gundam. Parametry przypisane do Super Robot Wars OE; dawna angielska dostawa usunięta z aktualnego drzewa.
- Nowe encje: Masaki Andoh, Control AI, cztery mechy, trzy serie z dostawy oraz Invaderzy. Nazwy haseł z prologu zgodne z polską wersją.
- Rozdzielone dane menu od fabuły: dostawa menu nie jest podstawą dopisywania wydarzeń do sceny 0-1. Usunięte wcześniejsze ujawnienie przyszłości z hasła Connect Force.

## 2026-10-18 00:58

- Himari: usunięta informacja wyprzedzająca rozegraną fabułę. Zewnętrzne źródło nie uprawnia do ujawniania przyszłych wydarzeń (ADR 0012).

Konwencja: `## 2026-10-18 00:35

- Uzbrojenie Exart: usunięta kolumna Gate (w dostawie wszędzie „None in this field”).
- Seishiro: pełne imię i nazwisko z dostawy (Seishiro Kusanagi).
- Teksty w blokach i strony encji korzystają z całej szerokości (bez ograniczenia 74 znaków).

## 2026-10-18 00:31

- Strony postaci, mechów, haseł, epizodów i scen: bez prawej kolumny. Informacje (pola, tagi, nawigacja) są w pasku na górze, a treść zajmuje całą szerokość.

## 2026-10-18 00:28

- Nowa dostawa: Exart (uzbrojenie, zdolności natywne, pilot domyślny) i umiejętności Seishiro. Dostawa zapisana 1:1 w `dostawy/srw-oe/`, a na stronach w blokach poziomu 1 (`menu`). Uzbrojenie Exart opisuje mech (ADR 0012).

## 2026-10-18 00:25

- Deweloperem Super Robot Wars OE jest Banpresto (z LaunchBox). Wpis GameFAQs o sazanami usunięty z bazy.
- Strona główna: usunięta sekcja „Rozgrywka” z kartą gry.

## 2026-10-18 00:22

- Dr. Hell przeniesiony z sekcji „Postacie” do haseł: to postać z innej serii (*Mazinger Z*), a nie postać gry. Zasada zapisana w ADR 0013.

## 2026-10-18 00:13

- Źródła są przy konkretnych informacjach (link w tym samym punkcie), a nie w osobnej sekcji „Źródła”. Dotyczy wszystkich stron, w tym Jaku Empire.
- Walidacja: każde źródło z pola `zrodla` musi być podane w treści przy informacji, której dotyczy.

## RRRR-MM-DD GG:MM` otwiera wpis. Najnowsze wpisy na górze. Inne nagłówki są ignorowane.

## 2026-10-18 00:03

- Hasła (`pojecie`) mają teraz dane ze sprawdzonych źródeł (Wikipedia, Eldran Wiki, TV Tropes, JP Wikipedia) i wiedzę modelu oznaczoną jako niesprawdzona. Każde hasło ma źródła.
- Dziennik zmian: najnowsze wpisy na górze, każdy z godziną publikacji.
- Stopka każdej strony: data i godzina utworzenia oraz ostatniej modyfikacji. Strony list i strona główna pokazują zakres całej bazy.
- Epizod: Muge Empire i Universal Century mają źródła, a nie tylko wiedzę modelu. Pozostałe frakcje z prologu mają źródła w hasłach.

## 2026-10-17 23:55

- Rozwinięcie SRW OE: postać Dr. Hell i hasło Devil Gundam Incident (oba wymienione w prologu), z danymi ze sprawdzonych źródeł i odsyłaczami w epizodzie. Nawiązania, rozbieżności i wiedza modelu są w epizodzie.

## 2026-10-17 23:53

- Menu główne: Sceny, Epizody, Postacie, Mechy. Gry, Serie, Hasła, Tagi, Co nowego i O bazie w stopce.
- Treść sceny pokazana z formatowaniem (bez znaczników md). Co nowego: poprawiony układ punktów.
- Connect i Connect Force to jedna organizacja, więc jest jedno hasło.

## 2026-10-17 23:46

- Nowy typ strony „Hasło” (`pojecie`, dział „Hasła”): podstrony w stylu wiki dla organizacji, er i państw. Pole `kategoria` jest swobodne.
- Pierwsze dziewięć haseł wyłącznie z prologu: Connect Force, Muge Empire, Earth Federation, Universal Century, U.C. 0079, Mechanization Empire, Jaku Empire, Evil God Drago, Daimakai.

## 2026-10-17 23:43

- Zasady (ADR 0012): nowe encje tylko wprost z dostawy (skryptu); bez wiedzy o przyszłości względem stanu fabuły; bronie nie są osobnym typem, tylko częścią opisu mechów.
- Nawigacja: gra → epizod → scena. Dodany dział „Sceny”; usunięte „Bronie”.
- Dodany mech Exart (CF-00) wprost z skryptu, z pilotem Seishiro. Uzbrojenie nieznane, zapisane jako brak.

## 2026-10-17 23:36

- Rozwinięcie dostawy SRW OE (flow absorpcji, ADR 0010): gra uzupełniona o platformę i rok ze źródeł (PSP, 2013), postacie o wiek, seiyuu i nazwisko ze źródeł, epizod o wątki, nawiązania (Dr. Hell z Mazinger Z, Devil Gundam z G Gundam), wiedzę modelu bez linków i rozbieżności. Każdy fragment ma swój poziom.

## 2026-10-17 23:32

- Skrypt SRW OE: usunięte artefakty kopiowania (`\!`, `\.`, `&gt;`). Blok sceny przebudowany z oczyszczonego skryptu.

## 2026-10-17 23:28

- Pierwsza prawdziwa dostawa: Super Robot Wars OE, Episode 0 (`episodes/srw-oe/ep000.md`, zapisany 1:1). Scena 0-1 (dosłowna treść skryptu, analiza z samego skryptu), postacie Seishiro i Himari Yaegaki, gra i epizod. Dostawa jest poziomu `skrypt`, białe tło.
- Usunięto demo w całości: gra, epizod, cztery sceny, skrypt demonstracyjny, wpisy mechów, pilotów i serii. Zniknął też baner „baza demonstracyjna”.
- Schemat: `numer` epizodu może być 0; postać i mech nie muszą mieć serii (oryginalne postacie i mechy gry).

## 2026-10-17 22:39

- Poziom `menu` to dostawa właściciela o mechach, pilotach i uzbrojeniu, nie tylko odczyt z ekranów gry (doprecyzowanie ADR 0010). Zawsze poziom 1, zapisywana w repozytorium 1:1.

## 2026-10-17 22:36

- Poziom wiarygodności na fragmencie, nie na stronie (ADR 0011): blok `{{zrodlo ... }}` (także `skrypt`, `menu`, `wiedza`). Strona może łączyć poziomy; fragment bez bloku to błąd builda. Listy i strony są neutralne.

## 2026-10-17 22:31

- Poziomy wiarygodności (ADR 0010): kolor tła zamiast plakietek — białe dostawa właściciela, pastelowy niebieski źródła sprawdzone, pastelowy zielony wiedza i analiza modelu. Zapisana procedura asymilacji dostaw.

## 2026-10-17 22:18

- Usunięto ikonki typów stron z całej witryny (nagłówki, listy, wyniki wyszukiwania, linki).

## 2026-10-17 22:06

- Źródła tylko po sprawdzeniu (ADR 0009): adresy bez weryfikacji usunięte z bazy; „wiedza modelu” oznacza teraz treść niesprawdzoną, bez linków. Numer sceny dowolny, slug z tytułu (ADR 0008).

## 2026-10-17 21:59

- Sceny jako osobny typ strony (ADR 0008): treść sceny dosłownie ze skryptu (build sprawdza wierność), analiza pod spodem; strona epizodu zbiera sceny w sekcję „Sceny”. Demo: cztery sceny z `demo-ep001`.

## 2026-10-17 21:57

- Witryna w trybie jasnym (decyzja właściciela): zmieniona paleta i kolory plakietek.
- Naprawiono listy: zawinięta pozycja nie rozpada się na osobny akapit, a pusta linia między pozycjami nie dzieli listy na dwie.

## 2026-10-17 21:42

- Model sesji agenta (ADR 0007): PR z planem i audytem na starcie, treść tylko z zatwierdzonego flow, commit i push po każdym zielonym kroku, scalanie wyłącznie po stronie właściciela.
- Przepisano opis środowiska pracy (`docs/guides/ENVIRONMENT.md`) i dopisano lekcje L6–L10 przeniesione z pozostałych repozytoriów właściciela. Treść bazy bez zmian.

## 2026-10-13 21:12

- Powstała baza: struktura katalogów, silnik witryny, build i publikacja na GitHub Pages.
- Dodano wpisy demonstracyjne (gra DEMO, przykładowy epizod 01 oraz sześć encji: trzy postacie, trzy mechy, pięć broni i trzy serie anime) — do zastąpienia realnymi danymi.
- Ustalono znaczniki pochodzenia informacji (`skrypt` / `menu` / `wiedza`) i zasadę źródeł dla wiedzy spoza rozgrywki.

## 2026-11-25 — wpisy usunięte z dziennika (ilustracje to media, nie fabuła)

Polecenie właściciela z 2026-11-25 20:27: dziennik nie ogłasza portretów, ujęć ani innych mediów
i nie relacjonuje uzupełniania opisów — baza jest o fabule (ADR 0018, adnotacja
2026-11-25). Usunięte z `content/co-nowego.md`:

- ## 2026-11-25 20:14
- - Portrety mają piloci drużyny Good Thunder — [[shingo-hojo|Shingo Hojo]], [[killy-gagley|Killy Gagley]] i [[remy-shimada|Remy Shimada]] — oraz [[mina-roshan|Mina Roshan]] i [[ram-hoa|Ram Hoa]] z mostka [[macross-quarter|Macross Quartera]]; [[goshogun-robo|GoShogun]] i jego mroczny przeciwnik [[dark-go-saurer|Dark Go-Saurer]] pokazują się w dwóch ujęciach każdy.
- ## 2026-11-17 19:52
- - **Wizerunki [[sergeant-keroro|sierżanta Keroro]] i jego maszyn** — portret [[sergeant-keroro|sierżanta Keroro]], dwa obrazy [[keroro-robo-mk-ii|Keroro Robo Mk-II]] i jeden wizerunek jego lotniczej formy [[keroro-jet|Keroro Jet]].
- - **Wizerunki obsady i maszyn z [[srw-y-ep1-misja-2a-przebudzenie-niebianskiego-demona|„Przebudzenia niebiańskiego demona”]]** — własne portrety mają [[show-kamui|Show Kamui]], [[hayato-jin|Hayato Jin]], [[shikishima|Shikishima]] i [[igari|Igari]] z [[laboratorium-saotome|Laboratorium Saotome]] oraz [[yume-minami|Yume Minami]], [[koyomi-yamanaka|Koyomi Yamanaka]], [[chise-asukagawa|Chise Asukagawa]], [[mei|Mei]] i [[matka-yomogiego|matka Yomogiego]] z [[miasto-yagami|miasta Yagami]], a sylwetki bojowe prezentują [[getter-arc|Getter Arc]], [[getter-kirik|Getter Kirik]], [[getter-khan|Getter Khan]], [[insector|Insector]] i [[zordo-xx|Zordo XX]].
- ## 2026-11-15 22:05
- - [[gihren-zabi|Gihren Zabi]] i [[kycilia-zabi|Kycilia Zabi]] mają własne portrety, a [[invader-air|Invader/Air]] i [[metal-beast-muszla|Metalowa Bestia]] — ujęcia w walce: latający [[invader|Invader]] jedno, Bestia dwa, w tym wariant ze skorupą widzianą z bliska.
- ## 2026-11-14 21:20
- - [[gundam-exia|Gundam Exia]] ma dwa własne ujęcia, [[wing-gundam-zero|Wing Gundam Zero]] dwa, a jego skrzydlata forma [[wing-gundam-zero-nb|Wing Zero NB]] jedno. - Portrety mają [[garma-zabi|Garma Zabi]], [[heero-yuy|Heero Yuy]], [[setsuna-f-seiei|Setsuna F. Seiei]] i [[uragan|Uragan]] — czterej świadkowie kurylskiej zasadzki, od atakującego obserwatorium Garmy po dowódcę odsieczy.

Przy tej samej okazji przepisano na zdania o świecie wpisy, które mówiły o samej bazie
(„nabiera wyrazu”, „ma nawiązanie”, „prowadzi do odcinka”, „ma opis z serialu”, „zyskała
tło”, „mają pełniejsze opisy”, „jest opisany osobno”, „uwzględniono reprezentację”,
„w wykazie maszyn”, „reprezentują”): 2026-11-25 20:21, 20:04, 19:59, 19:55;
2026-11-23 23:36; 2026-11-20 22:40; 2026-11-14 14:12; 2026-11-11 17:30. Treść merytoryczna bez zmian.

## 2026-11-09 — wpisy usunięte z dziennika (treść o procesie, nie o fabule)

Na wniosek właściciela z 2026-11-09 dziennik publiczny mówi wyłącznie o fabule.
Poniżej notatki o procesie, bazie i formatowaniu, usunięte z `content/co-nowego.md`
(przepisane wpisy fabularne zachowano w dzienniku w nowym brzmieniu):

- 2026-11-09 16:50 — dostawa 24 ilustracji SRW Y (osiem jednostek, szesnaście portretów): galerie na 24 stronach, manifest wyrównany do 162 encji i 206 plików; testy 410/0.
- 2026-11-09 15:40 — strona gry z kompletem danych wydawniczych; usunięta zdublowana lista obsady w menu serii.
- 2026-11-09 15:22 — strony czterech bohaterów z blokami obecności w SRW Y.
- 2026-11-09 15:05 — jedenaście nazwisk z prologu i misji dostało własne strony z podaniem odcinka/filmu i cytatem ze źródła.
- 2026-11-09 14:22 — formatowanie scen (ciasne kwestie dialogowe, puste linie między blokami) i odstęp w tytułach działów z wybranym zbiorem.
- 2026-11-09 13:58 — blok „Nawiązania do oryginalnych odcinków” w scenie 1-1C; motyw parady z źródłem w Code Geass zamiast w grze.
- 2026-11-09 13:45 — opis serii III Glorification rozdzielony na poziomy (menu gry / blok źródłowy).
- 2026-11-09 13:33 — Charakterystyka Takumy wrócona do dosłownego opisu z gry; sformułowania strony oficjalnej w źródle.
- 2026-11-09 12:56 — scena i epizod połączone z osobnymi hasłami głosów prologu.
- 2026-11-09 12:00 — pełne charakterystyki encyklopedyczne w profilach; zachowane osobne linie dialogu w widoku sceny.
- 2026-11-08 10:40 — ilustracje obsady misji „W pościgu za Zanzibarem”.
- 2026-11-08 10:30 — nowe strony Bigro, Gelgooga Chara i Tokwana; tabela komend pilotów.
- 2026-11-07 21:55 — tabela wątków epizodu 2 z numerami odcinków; hasła rozwinięte; opis obserwatorów poprawiony.
- 2026-11-07 09:51 — nowe strony i hasła; nowe hasło „mobile armor”; ilustracje; drugie wpisy w tabelach komend.
- 2026-11-05 19:05 — drugie wpisy w tabelach pilotów.
- 2026-11-02 13:47–12:10 — dopisywane pierwowzory, zapisy nazw w źródłach, oznaczenia rodzaju jednostki.
- 2026-11-02 11:47, 09:28 — portrety i ilustracje na stronach.
- 2026-11-01 19:43 — pełna analiza dialogów; nowe profile z uzbrojeniem; tabela parametrów.
- 2026-11-01 13:32 — nowe opisy; rozróżnienia wariantów; poprawki opisów.
- 2026-10-29 14:10–12:35 — rozdzielone sceny, poprawione opisy, portrety, strona Goro Ishidy, ilustracje jednostek (26 plików).
- 2026-10-28 11:40–10:45 — korekty opisów scen i haseł.
- 2026-10-27 23:32 — cztery nowe serie z opisami pierwowzorów.
- 2026-10-25 09:50–00:15 — uzupełnione dzieje haseł, nowa postać Bakuryu-Oh, portrety i galerie.
- 2026-10-24 22:50–00:19 — nowe misje, strony, portrety, galerie, opisy, tagi, poprawki idiomów, tabela komend.
- 2026-10-23 20:13–13:30 — nowe jednostki i pilocy, portrety, strony uczniów.
- 2026-10-22 19:05–07:40 — ilustracje, portrety, nowe strony i hasła, poprawki opisów, bloki porównań ze źródłami.
- 2026-10-21 21:43–00:12 — portrety, ilustracje, nowe jednostki/piloci/hasła, statystyki.
- 2026-10-20 23:50–17:08 — strony, wpisy obsady, ilustracje, parametry.
- 2026-10-19 23:15–19:10 — dane pozyskane kwerendą, opisy potwierdzone źródłami, galerie, parametry.
- 2026-10-17 23:55–23:28 — hasła i powiązania scen.

## 2026-11-16 — wpisy usunięte z dziennika (interfejs i układ tabel)

Na wniosek właściciela z 2026-11-16 publiczny dziennik mówi wyłącznie o fabule.
Poniżej notatki o interfejsie i formacie, usunięte z `content/co-nowego.md`:

- 2026-11-16 12:15 — quick menu ze spisem boksów u szczytu prawej kolumny na każdej podstronie z co najmniej dwoma boksami (ADR 0042); nowy `src/srw/skoki-w-stronie.js`, test `test/spis-boksow.test.js`.
- 2026-11-16 10:40 — wątki scen w jednym czterokolumnowym kształcie tabeli we wszystkich scenach; motyw, pochodzenie, odcinek pierwowzoru i różnice w jednym wierszu (ADR 0031); nowy `test/watki-scen.test.js`. Rozdzielenie zbiorczych wątków na Patlabor i wkład gry oraz na Zeon, 08. Pluton MS i pierwszego Gundama zostało opisane w samych scenach.
