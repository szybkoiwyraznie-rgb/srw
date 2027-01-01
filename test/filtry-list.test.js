/**
 * Filtry działów: opcja „Nieokreślona” w serii mechów (2026-10-22, zgłoszenie
 * właściciela) oraz chmura tagów nad listą haseł.
 *
 * Oba filtry żyją w adresie, więc test sprawdza także, że link z chipa niesie
 * poprawny wybór, a wartości spoza bazy są odrzucane.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zbudujDane } from '../tools/build.mjs';
import { serieStrony } from '../src/srw/registry.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
globalThis.SRW_DATA = await zbudujDane({ root: ROOT });
const { renderListe } = await import('../src/srw/render-lists.js');

const strony = Object.values(globalThis.SRW_DATA.strony);
const mechy = strony.filter((p) => p.typ === 'mech');
const hasla = strony.filter((p) => p.typ === 'pojecie');
const linkiMechow = (html) => [...html.matchAll(/href="#\/mech\/([^"]+)"/g)].map((m) => m[1]).sort();
const linkiPostaci = (html) => [...html.matchAll(/href="#\/postac\/([^"]+)"/g)].map((m) => m[1]).sort();
const linkiHasel = (html) => [...html.matchAll(/href="#\/pojecie\/([^"]+)"/g)].map((m) => m[1]).sort();
const suroweQuery = (html) => html.match(/data-query='([^']*)'/)?.[1] ?? '';

test('mechy: seria ma opcję „Nieokreślona”, która wybiera maszyny bez serii', () => {
  const bezSerii = mechy.filter((p) => serieStrony(p).length === 0).map((p) => p.slug).sort();
  assert.ok(bezSerii.length > 0, 'baza ma mechy bez przypisanej serii');

  const wszystkie = renderListe('mech');
  assert.match(wszystkie, /<option value="bez-serii">Nieokreślona<\/option>/, 'opcja w selektorze serii');

  const wybrane = renderListe('mech', { seria: 'bez-serii' });
  assert.match(wybrane, /<option value="bez-serii" selected>Nieokreślona<\/option>/, 'opcja zaznaczona');
  assert.deepEqual(linkiMechow(wybrane), bezSerii, 'lista zawiera tylko maszyny bez serii');
  assert.match(wybrane, /filtru-jest/, 'nagłówek nazywa aktywny filtr');
  assert.match(wybrane, /bez serii/);
  assert.match(wybrane, /pokaż wszystkie/, 'powrót do pełnej listy');

  // Filtr łączy się z pozostałymi: gra zawęża, gdy nie ma takich maszyn w grze.
  const zGra = renderListe('mech', { seria: 'bez-serii', gra: 'srw-oe' });
  assert.deepEqual(linkiMechow(zGra), bezSerii, 'wszystkie trzy maszyny są z OE');
});

test('galerie postaci i mechów: bez filtra pozostają puste', () => {
  for (const typ of ['postac', 'mech']) {
    const html = renderListe(typ);
    assert.deepEqual(typ === 'postac' ? linkiPostaci(html) : linkiMechow(html), [], `${typ}: brak kart bez filtra`);
    assert.match(html, /Wybierz filtr, aby wyświetlić ilustracje/);
    assert.doesNotMatch(html, /class="galeria-encji"/);
  }

  const poRozmiarze = renderListe('postac', { rozmiar: '320' });
  assert.deepEqual(linkiPostaci(poRozmiarze), [], 'sam suwak nie jest filtrem treści');
  assert.doesNotMatch(poRozmiarze, /class="galeria-encji"/);
});

test('Postacie: karty nie pokazują postaci generycznych, ale filtry nadal działają', () => {
  const generyczne = [
    'agent', 'control-ai', 'invader', 'mechabestia', 'mucus', 'mobile-doll',
    'oficer-federacji', 'oficer-zeonu', 'shinohara-hos', 'zaawansowana-si',
    'zolnierz-federacji', 'zolnierz-jsdf', 'zolnierz-zeonu',
  ];
  const html = renderListe('postac', { gra: 'srw-oe' });
  for (const slug of generyczne) assert.doesNotMatch(html, new RegExp(`href="#/postac/${slug}"`), `${slug}: karta ukryta`);
  assert.match(html, /href="#\/postac\/seishiro"/, 'nazwana postać zostaje w galerii');

  const srwY = renderListe('postac', { gra: 'srw-y' });
  assert.doesNotMatch(srwY, /href="#\/postac\/agent"|href="#\/postac\/zaawansowana-si"|href="#\/postac\/mobile-doll"/);
  assert.match(srwY, /href="#\/postac\/echika-y-franburnett"/);
});

test('hasła: chmura tagów filtruje listę i przełącza wybór linkiem', () => {
  const baza = renderListe('pojecie');
  assert.match(baza, /class="chmura-tagow"/, 'chmura jest nad listą');
  assert.ok(baza.indexOf('chmura-tagow') < baza.indexOf('lista-duza'), 'chmura poprzedza hasła');
  assert.deepEqual(linkiHasel(baza), hasla.map((p) => p.slug).sort(), 'bez wyboru widać wszystkie hasła');

  const tag = 'najazd';
  const oczekiwane = hasla.filter((p) => (p.tagi ?? []).includes(tag)).map((p) => p.slug).sort();
  assert.ok(oczekiwane.length > 0 && oczekiwane.length < hasla.length, 'tag zawęża listę');
  const poJednym = renderListe('pojecie', { tagi: tag });
  assert.deepEqual(linkiHasel(poJednym), oczekiwane, 'tylko hasła z wybranym tagiem');
  assert.match(poJednym, /chip chip-aktywny/, 'wybrany tag jest wyróżniony');
  assert.match(poJednym, /tagi: najazd/, 'nagłówek pokazuje wybór');
  assert.match(poJednym, /wyczyść wybór/, 'jest powrót do wszystkich haseł');
  assert.match(poJednym, /href="#\/pojecia"/, 'czyszczenie prowadzi do pełnej listy');

  // Kliknięcie drugiego chipa dokłada tag do wyboru: lista pokazuje sumę obu zbiorów.
  const suma = hasla.filter((p) => ['najazd', 'era'].some((t) => (p.tagi ?? []).includes(t)));
  const poDwoch = renderListe('pojecie', { tagi: 'najazd,era' });
  assert.deepEqual(linkiHasel(poDwoch), suma.map((p) => p.slug).sort(), 'wybrane tagi sumują listę');
  assert.match(poDwoch, /tagi: najazd, era/, 'wybór jest opisany w nagłówku');
  // Chip nieaktywnego tagu prowadzi do wyboru z dołożonym tagiem.
  assert.match(poDwoch, new RegExp(`href="#/pojecia\\?tagi=[^"]*era[^"]*"`));

  // Wybór w adresie jest odfiltrowany z duplikatów i nazw spoza bazy.
  assert.deepEqual(linkiHasel(renderListe('pojecie', { tagi: 'najazd,najazd,nie-ma-takiego' })), oczekiwane);
  const smieci = renderListe('pojecie', { tagi: '"><script>alert(1)</script>' });
  assert.doesNotMatch(smieci, /<script>alert/);
  assert.deepEqual(linkiHasel(smieci), hasla.map((p) => p.slug).sort(), 'nieznany tag nie zmienia listy');
});

test('hasła: chmura pokazuje liczby wszystkich haseł z danym tagiem', () => {
  const html = renderListe('pojecie', { tagi: 'najazd' });
  for (const tag of ['najazd', 'one-year-war', 'connect']) {
    const liczba = hasla.filter((p) => (p.tagi ?? []).includes(tag)).length;
    assert.match(html, new RegExp(`>${tag} <span class="licznik">${liczba}</span>`), `${tag}: licznik`);
  }
  // Wybór tagu nie zmienia liczb na chipach — pokazują rozmiar zbioru, nie wynik filtra.
  const bezWyboru = renderListe('pojecie');
  const licznik = (dokument, tag) => dokument.match(new RegExp(`>${tag} <span class="licznik">(\\d+)</span>`))[1];
  assert.equal(licznik(html, 'najazd'), licznik(bezWyboru, 'najazd'));
});

test('każda lista odrzuca klucze spoza własnego zestawu, także w data-query (ADR 0034)', () => {
  const scena = renderListe('scena', {
    rozmiar: '300', tagi: 'labor', epizod: 'srw-oe-ep1', postac: 'noa-izumi',
  });
  const querySceny = suroweQuery(scena);
  assert.match(querySceny, /postac/);
  assert.doesNotMatch(querySceny, /rozmiar|tagi|epizod/, 'scena nie przenosi kontrolek galerii ani haseł');

  const mech = renderListe('mech', { tagi: 'labor', postac: 'noa-izumi', rozmiar: '300' });
  const queryMecha = suroweQuery(mech);
  assert.match(queryMecha, /rozmiar/);
  assert.doesNotMatch(queryMecha, /tagi|postac/);
  assert.deepEqual(linkiMechow(mech), [], 'bez filtra galeria czeka na wybór zamiast pokazywać wszystkie maszyny');
  assert.doesNotMatch(mech, /class="galeria-encji"/);

  // Hasła nie mają pola serii: przed poprawką ten niewidzialny filtr dawał pustą listę.
  const bezUkrytegoFiltra = renderListe('pojecie', { seria: 'mobile-police-patlabor' });
  assert.deepEqual(linkiHasel(bezUkrytegoFiltra), hasla.map((p) => p.slug).sort());
  assert.doesNotMatch(bezUkrytegoFiltra, /filtru-jest/);

  const poTagu = renderListe('pojecie', { seria: 'mobile-police-patlabor', tagi: 'labor' });
  const oczekiwane = hasla.filter((p) => (p.tagi ?? []).includes('labor')).map((p) => p.slug).sort();
  assert.deepEqual(linkiHasel(poTagu), oczekiwane, 'działa własny filtr tagów, nie obca seria');

  const seria = renderListe('seria', { gra: 'srw-oe', rozmiar: '300', tagi: 'labor' });
  const querySerii = suroweQuery(seria);
  assert.match(querySerii, /gra/);
  assert.doesNotMatch(querySerii, /rozmiar|tagi/);
});

test('epizody i sceny mają filtry Gra, Seria, Mech, Postać (ADR 0034)', () => {
  for (const typ of ['epizod', 'scena']) {
    const html = renderListe(typ);
    assert.match(html, /class="filtry-krokowe" data-typ="(epizod|scena)"/, `${typ}: pasek filtrów nad listą`);
    for (const [pole, etykieta] of [['gra', 'Gra'], ['seria', 'Seria'], ['mech', 'Mech'], ['postac', 'Postać']]) {
      assert.match(html, new RegExp(`<label class="filtr-etykieta">${etykieta}</label>`), `${typ}: selektor ${pole}`);
      assert.match(html, new RegExp(`name="${pole}"`), `${typ}: selektor ${pole}`);
    }
    // Galeryjne filtry (Odcinek, Scena, suwak) nie mają tu sensu.
    assert.doesNotMatch(html, /name="rozmiar"/, `${typ}: bez suwaka kafelków`);
    assert.doesNotMatch(html, /<label class="filtr-etykieta">Odcinek<\/label>/, `${typ}: bez filtra odcinka`);
  }
});

test('filtr listy scen zawęża po maszynie, postaci i serii obsady', () => {
  const sceny = (html) => [...html.matchAll(/href="#\/scena\/([^"]+)"/g)].map((m) => m[1]);

  assert.deepEqual(sceny(renderListe('scena', { mech: 'raijin-oh' })),
    ['srw-oe-ep1-trening-klasy-obrony', 'srw-oe-ep1-szalejacy-labor-powraca', 'srw-oe-ep2-grozba-pod-ziemia', 'srw-oe-ep2-klasa-obrony-leci-w-kosmos', 'srw-oe-ep4-przybysz-z-innego-czasu']);
  // Scena 4-2 ma w obsadzie pilotów Raijin-Oha, ale sama maszyna w niej nie występuje.
  assert.deepEqual(sceny(renderListe('scena', { postac: 'noa-izumi' })),
    ['srw-oe-ep1-szalejacy-prototyp-labora', 'srw-oe-ep1-szalejacy-labor-powraca', 'srw-oe-ep1-sledztwo-pod-przykrywka', 'srw-oe-ep2-grozba-pod-ziemia', 'srw-oe-ep2-czarny-labor', 'srw-oe-ep2-ryk-dziczy',
      'srw-oe-ep3-interwencja-gundamow', 'srw-oe-ep3-skradajacy-sie-cien', 'srw-oe-ep3-zielony-najezdzca',
      'srw-oe-ep3-kryjowka-piratow', 'srw-oe-ep3-napasc-na-baze-marsjanska', 'srw-oe-ep5-brama-warp', 'srw-oe-ep5-viral-zwierzoczlowiek', 'srw-oe-ep6-macross-frontier', 'srw-oe-ep6-rodzima-planeta-vajra', 'srw-oe-ep6-flota-isto']);
  // Scena nie ma pola `seria` — świat bierze z obsady.
  assert.deepEqual(sceny(renderListe('scena', { seria: 'matchless-raijin-oh' })),
    ['srw-oe-ep1-trening-klasy-obrony', 'srw-oe-ep1-szalejacy-labor-powraca', 'srw-oe-ep2-grozba-pod-ziemia', 'srw-oe-ep2-klasa-obrony-leci-w-kosmos',
      'srw-oe-ep3-skradajacy-sie-cien', 'srw-oe-ep3-kryjowka-piratow', 'srw-oe-ep4-szpony-invaderow', 'srw-oe-ep4-przybysz-z-innego-czasu', 'srw-oe-ep5-brama-warp', 'srw-oe-ep5-viral-zwierzoczlowiek', 'srw-oe-ep6-macross-frontier', 'srw-oe-ep6-operacja-przeciac-szlak-warp']);
  const scenyOE = Object.values(globalThis.SRW_DATA.strony).filter(s => s.typ === 'scena' && globalThis.SRW_DATA.strony[s.epizod]?.gra === 'srw-oe');
  assert.equal(sceny(renderListe('scena', { gra: 'srw-oe' })).length, scenyOE.length);
  assert.ok(sceny(renderListe('scena', { gra: 'srw-oe' })).includes('srw-oe-ep6-flota-isto'));

  const epizody = (html) => [...new Set([...html.matchAll(/href="#\/epizod\/([^"]+)"/g)].map((m) => m[1]))];
  assert.deepEqual(epizody(renderListe('epizod', { mech: 'raijin-oh' })), ['srw-oe-ep1', 'srw-oe-ep2', 'srw-oe-ep4']);
  assert.deepEqual(epizody(renderListe('epizod', { postac: 'char-aznable' })), ['srw-oe-ep0', 'srw-oe-ep2', 'srw-oe-ep3']);

  // Zestaw bez wyników zostawia filtry nad pustą listą (nie da się inaczej cofnąć wyboru).
  const pusty = renderListe('scena', { mech: 'raijin-oh', postac: 'amuro-ray' });
  assert.deepEqual(sceny(pusty), []);
  assert.match(pusty, /Nic tu jeszcze nie ma dla tego filtra/);
  assert.match(pusty, /filtry-krokowe/);
  assert.match(pusty, /<option value="amuro-ray" selected>/, 'wybór zostaje do odznaczenia');
});

test('epizody: grupują się po grze w domyślnie zwiniętych details', () => {
  const html = renderListe('epizod');
  const grupy = [...html.matchAll(/<details class="grupa-epizodow-gry">([\s\S]*?)<\/details>/g)].map((m) => m[1]);
  assert.equal(grupy.length, 2, 'dwie gry mają osobne grupy epizodów');
  assert.doesNotMatch(html, /<details class="grupa-epizodow-gry"[^>]*open/);
  assert.match(grupy[0], /Super Robot Wars OE[\s\S]*(7 epizodów)/);
  assert.match(grupy[1], /Super Robot Wars Y[\s\S]*\(2 epizody\)/);
  assert.match(grupy[0], /href="#\/epizod\/srw-oe-ep0"/);
  assert.match(grupy[1], /href="#\/epizod\/srw-y-ep1"/);
  assert.doesNotMatch(grupy[0], /href="#\/gra\/srw-oe"/, 'nazwa gry jest przyciskiem rozwijania');
  assert.doesNotMatch(grupy[1], /href="#\/gra\/srw-y"/, 'nazwa gry nie nawiguje poza listę');
});

test('sceny: grupują się najpierw po grze w domyślnie zwiniętych details', () => {
  const html = renderListe('scena');
  const grupy = [...html.matchAll(/<details class="grupa-scen-gry">([\s\S]*?)<\/details>/g)].map((m) => m[1]);
  assert.equal(grupy.length, 2, 'dwie gry mają osobne grupy');
  assert.doesNotMatch(html, /<details class="grupa-scen-gry"[^>]*open/);
  const liczbaScenOE = Object.values(globalThis.SRW_DATA.strony).filter(s => s.typ === 'scena' && globalThis.SRW_DATA.strony[s.epizod]?.gra === 'srw-oe').length;
  assert.match(grupy[0], new RegExp(`Super Robot Wars OE[\\s\\S]*\\(${liczbaScenOE} scen\\)`), 'pierwsza jest gra z pierwszymi scenami');
  const liczbaScenY = Object.values(globalThis.SRW_DATA.strony).filter(s => s.typ === 'scena' && globalThis.SRW_DATA.strony[s.epizod]?.gra === 'srw-y').length;
  assert.ok(liczbaScenY >= 6);
  assert.match(grupy[1], new RegExp(`Super Robot Wars Y[\\s\\S]*\\(${liczbaScenY} scen\\)`), 'licznik obejmuje także rozmowy pokładowe');
  assert.match(grupy[0], /href="#\/epizod\/srw-oe-ep1"/, 'rozwinięta grupa pokazuje epizod');
  assert.match(grupy[0], /href="#\/scena\/srw-oe-ep1-szalejacy-prototyp-labora"/, 'rozwinięta grupa pokazuje scenę');
  assert.match(grupy[1], /href="#\/epizod\/srw-y-ep1"/);
  assert.match(grupy[1], /href="#\/scena\/srw-y-ep1-misja-1-kwiaty-ninja-i-urodziny"/);
  assert.match(grupy[1], /Kwiaty, ninja i urodziny/);
  assert.doesNotMatch(grupy[1], /Misja 1 — Kwiaty/);
  assert.doesNotMatch(grupy[0], /href="#\/gra\/srw-oe"/, 'nazwa gry jest przyciskiem rozwijania');
  assert.doesNotMatch(grupy[1], /href="#\/gra\/srw-y"/, 'nazwa gry nie nawiguje poza listę');
});

test('sceny: filtr gry zachowuje licznik i grupowanie epizodów', () => {
  const html = renderListe('scena', { gra: 'srw-y' });
  assert.equal((html.match(/class="grupa-scen-gry"/g) ?? []).length, 1);
  const liczbaScenY = Object.values(globalThis.SRW_DATA.strony).filter(s => s.typ === 'scena' && globalThis.SRW_DATA.strony[s.epizod]?.gra === 'srw-y').length;
  assert.match(html, new RegExp(`Super Robot Wars Y[\\s\\S]*\\(${liczbaScenY} scen\\)`));
  assert.ok(html.includes('srw-y-ep2-rozmowy-pokladowe-o-rozwoju-a-adventu'));
  assert.match(html, /href="#\/scena\/srw-y-ep1-misja-1-kwiaty-ninja-i-urodziny"/);
  assert.match(html, /href="#\/scena\/srw-y-ep1-misja-2a-przebudzenie-niebianskiego-demona"/);
  assert.doesNotMatch(html, /srw-oe-ep1-szalejacy-prototyp-labora/);
});

test('selektory list fabularnych zawężają się nawzajem', () => {
  const opcje = (html, pole) => {
    const start = html.indexOf(`name="${pole}"`);
    const koniec = html.indexOf('</select>', start);
    return [...html.slice(start, koniec).matchAll(/value="([^"]*)"/g)].map((m) => m[1]).filter(Boolean);
  };

  const wszystkie = renderListe('scena');
  const poSerii = renderListe('scena', { seria: 'matchless-raijin-oh' });
  assert.ok(opcje(wszystkie, 'mech').length > opcje(poSerii, 'mech').length, 'wybór serii zawęża listę maszyn');
  assert.deepEqual(opcje(poSerii, 'mech'), [
    'bat-shu', 'bolt-robo-anti-air', 'bolt-robo-long-range', 'bolt-robo-melee', 'bolt-robo-standard',
    'braver', 'brocken', 'brocken-cannon', 'brocken-dzialko-automatyczne',
    'daiteioh', 'dark-go-saurer', 'enkidu', 'exart', 'fatty', 'fatty-na-okrety', 'final-dancouga', 'ganbaruger', 'gandoppler', 'gelgoog',
    'go-saurer', 'goshogun-robo', 'great-ganbaruger', 'gundam-exia', 'gurren-lagann',
    'ingram-nr-1', 'ingram-nr-2', 'invader-air', 'invader-ground', 'keroro-robo-mk-ii', 'king-go-saurer',
    // Misja 4-2 ma w obsadzie pilotów Raijin-Oha; 4-3 wnosi GoShoguna, Dark Go-Saurera i Keroro Robo.
    'lotniskowiec-gradosu', 'macross-quarter', 'mazinger-z',
    'metal-beast-muszla',
    'mucus-gate-s', 'mucus-gate-s-in', 'mucus-gate-s-mc', 'nekton-assault', 'nekton-creek', 'nekton-hauser',
    'pancernik-kosmiczny-klasy-lesrion', 'perfect-daiteioh', 'raijin-oh', 'rick-dom', 'shin-getter-1', 'vasage', 'vf-25f-messiah', 'white-base', 'wing-gundam-zero',
    'zaku-ii-bazooka', 'zaku-ii-karabin-maszynowy',
  ]);
  assert.ok(!opcje(poSerii, 'postac').includes('char-aznable'), 'postacie spoza tych scen znikają');

  const poMechu = renderListe('scena', { mech: 'ingram-nr-1' });
  assert.ok(opcje(poMechu, 'seria').includes('mobile-suit-gundam-1979'), 'Amuro warunkowo przemawia w misji 3-3 z Ingramem nr 1');
  assert.ok(opcje(poMechu, 'seria').includes('sgt-frog'), 'Keroro pojawia się w tej samej misji');
  assert.ok(opcje(poMechu, 'seria').includes('mobile-police-patlabor'));
});

test('lista serii ma filtr Gra i tylko jego', () => {
  const linkiSerii = (html) => [...html.matchAll(/href="#\/seria\/([^"]+)"/g)].map((m) => m[1]).sort();
  const serie = strony.filter((p) => p.typ === 'seria');

  const wszystkie = renderListe('seria');
  assert.match(wszystkie, /class="filtry-krokowe" data-typ="seria"/, 'pasek filtra nad listą serii');
  assert.match(wszystkie, /<label class="filtr-etykieta">Gra<\/label>/);
  assert.doesNotMatch(wszystkie, /name="(seria|mech|postac|epizod|scena|rozmiar)"/, 'tylko filtr gry');
  assert.deepEqual(linkiSerii(wszystkie), serie.map((s) => s.slug).sort());

  // Opcje selektora to gry, które mają choć jedną serię.
  const zSeriami = [...new Set(serie.flatMap((s) => s.gry ?? []))];
  for (const slug of zSeriami) assert.match(wszystkie, new RegExp(`<option value="${slug}"`));

  const poGrze = renderListe('seria', { gra: 'srw-oe' });
  assert.deepEqual(linkiSerii(poGrze), serie.filter((s) => (s.gry ?? []).includes('srw-oe')).map((s) => s.slug).sort());
  assert.match(poGrze, /<option value="srw-oe" selected>/, 'wybór widać w selektorze');
  assert.match(poGrze, /Serie <span class="filtru-jest">— Super Robot Wars OE/, 'nagłówek nazywa filtr');

  const obca = renderListe('seria', { gra: 'nie-ma-takiej-gry' });
  assert.deepEqual(linkiSerii(obca), []);
  assert.match(obca, /filtry-krokowe/, 'filtr zostaje nad pustą listą');
});
