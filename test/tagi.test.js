/**
 * Tagi jako jedyny opis rodzaju treści (ADR 0033).
 *
 * Testy pilnują trzech rzeczy: pole `kategoria` zniknęło, warstwy tagów
 * (rodzaj treści, rola, rodzaj jednostki, seria, rodzaj serii) zgadzają się
 * z polami strony, a listy pokazują tagi zamiast tekstowego typu.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zbudujDane } from '../tools/build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
globalThis.SRW_DATA = await zbudujDane({ root: ROOT });

const { renderListe, renderTagi } = await import('../src/srw/render-lists.js');

const strony = Object.values(globalThis.SRW_DATA.strony);
const oTypie = (typ) => strony.filter((s) => s.typ === typ);
const tagi = (s) => s.tagi ?? [];

/** Rodzaje treści, które były kiedyś wartościami pola `kategoria`. */
const RODZAJE_TRESCI = new Set([
  'technologia', 'organizacja', 'miejsce', 'jednostka-wojskowa', 'panstwo', 'najazd',
  'wydarzenie', 'era', 'czas-akcji', 'taktyka', 'traktat-wojenny', 'zjawisko',
  'odznaczenie', 'postac-z-innej-serii', 'postac-wspominana', 'rasa',
  'tajemnica', // np. nierozpoznany jeszcze trop pamięci Zoid Eve, bez zgadywania jego natury
]);

const RODZAJE_JEDNOSTEK = ['mobile-suit', 'mobile-armor', 'labor', 'okret', 'mysliwiec', 'super-robot', 'pojazd-wsparcia', 'pocisk', 'bezzalogowy'];

const TAG_SERII = {
  'mobile-suit-gundam-1979': 'gundam-1979',
  'mobile-suit-gundam-0080': 'gundam-0080',
  'mobile-suit-gundam-08th-ms-team': '08th-ms-team',
  'mobile-police-patlabor': 'patlabor',
  'patlabor-the-movie': 'patlabor',
  'matchless-raijin-oh': 'eldran',
  'nekketsu-saikyo-go-saurer': 'eldran',
  'genki-bakuhatsu-ganbaruger': 'eldran',
  'kanzen-shouri-daiteioh': 'eldran',
  'getter-robo-armageddon': 'getter-robo',
  'super-beast-machine-god-dancouga': 'dancouga',
  'mazinger-edition-z-the-impact': 'mazinger',
  'tengen-toppa-gurren-lagann': 'tengen-toppa',
  'sgt-frog': 'sgt-frog',
  'super-robot-wars-original': 'super-robot-wars',
  'mobile-suit-gundam-wing-endless-waltz': 'gundam-wing',
  'mobile-suit-gundam-wing': 'gundam-wing',
  'mobile-fighter-g-gundam': 'g-gundam',
  'mobile-suit-gundam-00': 'gundam-00',
  'mobile-suit-z-gundam': 'gundam-z',
  'mobile-suit-gundam-seed-destiny': 'gundam-seed',
  'getter-robo-arc': 'getter-robo',
  'ssss-dynazenon': 'dynazenon',
  'reideen-the-brave': 'reideen',
  'mazinkaiser-vs-the-great-general-of-darkness': 'mazinkaiser',
  'code-geass-lelouch-of-the-re-surrection': 'code-geass',
  'code-geass-lelouch-of-the-rebellion-iii-glorification': 'code-geass',
  'blue-comet-spt-layzner': 'layzner',
  'macross-frontier': 'macross',
  'goshogun': 'goshogun',
  'code-geass': 'code-geass',
  'heavy-metal-l-gaim': 'l-gaim',
  'zoids-chaotic-century': 'zoids',
  'ng-knight-lamune-40': 'lamune-40',
  'ryu-knight': 'ryu',
  'votoms': 'votoms',
  'votoms-red-shoulder-document': 'votoms',
};

test('pole kategoria zniknęło z całej bazy', () => {
  for (const s of strony) {
    assert.equal(Object.hasOwn(s, 'kategoria'), false, `${s.slug}: rodzaj treści niesie tag, nie osobne pole`);
  }
});

test('każde hasło ma tag rodzaju treści', () => {
  for (const s of oTypie('pojecie')) {
    const rodzaje = tagi(s).filter((t) => RODZAJE_TRESCI.has(t));
    assert.ok(rodzaje.length > 0, `${s.slug}: brak tagu rodzaju treści (tagi: ${tagi(s).join(', ') || 'brak'})`);
  }
});

test('rola postaci i rodzaj serii mają odpowiednik w tagach', () => {
  for (const s of oTypie('postac')) {
    if (!s.rola) continue;
    assert.ok(tagi(s).includes(s.rola), `${s.slug}: rola ${s.rola} ma być tagiem`);
  }
  const rodzaje = { tv: 'serial-tv', ova: 'ova', film: 'film', manga: 'manga' };
  for (const s of oTypie('seria')) {
    if (!s.rodzaj) continue;
    assert.ok(tagi(s).includes(rodzaje[s.rodzaj]), `${s.slug}: rodzaj ${s.rodzaj} ma być tagiem`);
  }
});

test('strona z serią nosi tag swojego świata', () => {
  for (const s of strony) {
    if (!s.seria) continue;
    const oczekiwany = TAG_SERII[s.seria];
    assert.ok(oczekiwany, `${s.slug}: seria ${s.seria} bez tagu w tabeli (ADR 0033)`);
    // Strona nie taguje samej siebie (ADR 0033 pkt 5) — a ta zasada nie może
    // odbierać stronie serii: Eldran należy do Matchless Raijin-Oh, choć tag
    // świata tej serii brzmi tak samo jak jego slug (ADR 0037).
    if (oczekiwany === s.slug) continue;
    assert.ok(tagi(s).includes(oczekiwany), `${s.slug}: brak tagu serii ${oczekiwany}`);
  }
});

test('strona z serią nie nosi tagu świata innej serii', () => {
  // Seria przypisana przez dostawę jest wiążąca (ADR 0037): uczeń z Raijin-Oh
  // z tagiem `super-robot-wars` wyglądałby w dziale tagów jak postać oryginalna gry.
  const swiaty = new Set(Object.values(TAG_SERII));
  for (const s of strony) {
    if (!s.seria) continue;
    const obce = tagi(s).filter((t) => swiaty.has(t) && t !== TAG_SERII[s.seria]);
    assert.deepEqual(obce, [], `${s.slug}: seria ${s.seria}, a tag świata ${obce.join(', ')}`);
  }
});

test('każda strona bazy ma tag i żadna nie taguje samej siebie', () => {
  for (const s of strony) {
    assert.ok(tagi(s).length > 0, `${s.slug}: strona bez tagów`);
    assert.ok(!tagi(s).includes(s.slug), `${s.slug}: tag równy własnemu slugowi nic nie wnosi`);
    assert.equal(new Set(tagi(s)).size, tagi(s).length, `${s.slug}: powtórzony tag`);
  }
  const wszystkie = Object.keys(globalThis.SRW_DATA.tagi);
  assert.ok(wszystkie.length >= 50, `baza ma ${wszystkie.length} tagów — za mało na nawigację przekrojową`);
});

test('maszyny bez podanej klasy świadomie nie dostają tagu rodzaju jednostki', () => {
  // ADR 0018: czego materiał nie mówi, tego nie dopisujemy. Jednostki bez
  // jawnej klasy technicznej oraz stwory/mechabestie nie dostają zgadywanego tagu.
  const bezKlasy = oTypie('mech')
    .filter((s) => !tagi(s).some((t) => RODZAJE_JEDNOSTEK.includes(t)))
    .map((s) => s.slug)
    .sort();
  // Heavy Metale z L-Gaima (bat-shu, l-gaim, novel-d-sserd) i Knightmare Frame z Code Geass
  // (gawain), a także Zoidy z Zi, mają klasy własne serii, nie klasę z katalogu OE.
  assert.deepEqual(bezKlasy, [
    'bat-shu', 'bolt-robo-anti-air', 'bolt-robo-long-range', 'bolt-robo-melee', 'bolt-robo-standard',
    // SPT Layznera to maszyny własne serii, nie klasa z katalogu OE.
    'braver', 'command-wolf-black-upgraded', 'command-wolf-white', 'cybird', 'cybuster', 'daljan', 'dark-horn', 'dark-knight-steru', 'death-army', 'dlome', 'enh-layzner', 'enkidu', 'exart', 'fatty', 'fatty-ground', 'fatty-na-okrety', 'gandoppler', 'gante',
    'gawain', 'god-gundam-hyper-mode', 'goshogun-robo', 'gundam-head', 'guntank', 'insector',
    'invader-air', 'invader-ground', 'iron-kong-ss', 'keroro-jet', 'keroro-robo-mk-ii', 'l-gaim', 'lancelot', 'lct-05-at-space-landing-craft', 'metal-beast-muszla', 'molga', 'monskar-medessa', 'monskar-neppoon',
    'nekton-assault', 'nekton-creek', 'nekton-hauser', 'novel-d-sserd', 'polaczona-bestia-gandon', 'real-pg-gundam', 'redler', 'redler-viola', 'rune-knight-steru', 'rvf-25-messiah-battroid', 'saber-tiger-raven',
    // Scopedogi mają własną klasę AT; nie są Mobile Suitami ani Super Robotami.
    'scopedog-rsc-byman', 'scopedog-rsc-chirico', 'scopedog-rsc-gregore', 'scopedog-rsc-murza', 'scopedog-standard',
    'shalbandes', 'shield-liger',
    'vasage', 'vf-25f-messiah-battroid', 'vf-25f-messiah-battroid-super-pack', 'vf-25g-messiah-battroid', 'zolnierz-mrocznego-smoka-jednostka', 'zolnierz-smoka-gun', 'zordo-xx',
  ]);
});

test('profile postaci nie przejmują tagów rodzaju jednostki', () => {
  for (const s of oTypie('postac')) {
    const obce = tagi(s).filter((t) => RODZAJE_JEDNOSTEK.includes(t));
    assert.deepEqual(obce, [], `${s.slug}: rodzaj jednostki należy do mechu, nie pilota`);
  }
});

test('lista haseł pokazuje tagi zamiast tekstowego typu', () => {
  const html = renderListe('pojecie');
  assert.match(html, /chipsy-inline/, 'wiersz hasła ma chipsy tagów');
  assert.match(html, /href="#\/tag\/jednostka-wojskowa"/, 'rodzaj treści jest klikalnym tagiem');
  assert.doesNotMatch(html, /<span class="meta">jednostka wojskowa<\/span>/, 'bez martwego podpisu z typem');
  assert.doesNotMatch(html, /postać z innej serii/, 'dawne wartości kategorii zniknęły z listy');

  const chmura = renderTagi();
  for (const tag of ['pilot', 'zeon', 'federacja', 'labor', 'miejsce', 'organizacja']) {
    assert.match(chmura, new RegExp(`#/tag/${tag}"`), `chmura tagów zawiera ${tag}`);
  }
});
