/** Dostawa 5-1: obrona bramy warp, Viral z Mucus i ujawnienie Vasage. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { sprawdzWiernoscSceny, normalizujTekst } from '../src/srw/registry.js';

const pages = wczytajStrony();
const bySlug = new Map(pages.map((p) => [p.slug, p]));
const bytes = fs.readFileSync('dostawy/srw-oe/dostawa_5_1.txt');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const delivered = raw.split('---\nSKRYPT\n---\n')[1].split('\n---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep005.md', 'utf8');
const episode = bySlug.get('srw-oe-ep5');
const scene = bySlug.get('srw-oe-ep5-brama-warp');
const ETAPY = [
  'Stacja Connect / Salon', 'White Base / Mostek', 'Zbliżający się głos',
  'Stacja Connect / Sterownia', 'Obrona Bramy Nadprzestrzennej',
  'Viral i Mucus', 'Atak na Ark Ship',
];

test('dostawa 5-1 pozostaje bajt w bajt, a pełny skrypt otwiera epizod 5', () => {
  assert.equal(bytes.length, 38434);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    '459308ca1b6f89f71b5faeea238bf32b8180b273e2a78636052247e5d80de69b');
  assert.equal(fs.existsSync('google_drive'), false, 'katalog roboczy z Drive usunięty');
  assert.match(raw, /^### Odcinek 5 — Brama warp \(`DL105_11`\)$/m);
  assert.ok(archive.startsWith(`# Super Robot Wars OE — Epizod 5\n\n---\n\n${delivered}\n\n---\n`),
    'misja 5-1 pozostaje niezmienionym początkiem archiwum po dopisaniu 5-2');
  assert.doesNotMatch(archive, /UCZESTNICY|Entry ID|DL105|Dialogi warunkowe/);
  assert.equal(episode.numer, 5);
  assert.equal(episode.skrypt, 'episodes/srw-oe/ep005.md');
});

test('scena 5-1 cytuje całą dostawę i mapuje siedem etapów analizy', () => {
  assert.equal(scene.numer_sceny, '5-1');
  assert.equal(scene.epizod, episode.slug);
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
  const bloki = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map((m) => m[1]);
  assert.equal(bloki.length, 8, 'wprowadzenie i siedem etapów');
  assert.equal(normalizujTekst(bloki.join('\n\n')), normalizujTekst(delivered));
  assert.deepEqual(scene.sekcje_analizy, ETAPY.map((e) => `${e} → ${e}`));
  const analiza = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.deepEqual([...analiza.matchAll(/^### (.+)$/gm)].map((m) => m[1]), ETAPY);
  assert.match(analiza, /Pierwszy głos tej sceny towarzyszy więc pojawieniu się sojusznika/);
  assert.match(analiza, /ani wynik bitwy, ani uruchomienie bramy nie są jeszcze rozstrzygnięte/);
});

test('obsada 5-1 obejmuje mówców i pełne załogi, a jednostka Vasage nie otrzymuje fikcyjnego pilota', () => {
  const zalogi = {
    exart: ['seishiro', 'himari-yaegaki'],
    'gurren-lagann': ['simon', 'kamina', 'yoko', 'boota'],
    'white-base': ['bright-noa', 'mirai-yashima'],
    enkidu: ['viral'],
    'nekton-assault': ['mucus'],
    'nekton-creek': ['mucus'],
    vasage: [],
  };
  for (const [mech, pilots] of Object.entries(zalogi)) {
    assert.ok(scene.mechy.includes(mech), `mech sceny: ${mech}`);
    assert.ok(episode.mechy.includes(mech), `mech epizodu: ${mech}`);
    assert.deepEqual(bySlug.get(mech).piloci, pilots, `${mech}: załoga z dostawy`);
    for (const pilot of pilots) {
      assert.ok(bySlug.get(pilot).mechy.includes(mech), `${pilot}: odwrotna relacja mechy`);
      assert.ok(scene.postacie.includes(pilot), `postać sceny: ${pilot}`);
      assert.ok(episode.postacie.includes(pilot), `postać epizodu: ${pilot}`);
    }
  }
  for (const slug of ['alan-igor', 'bobby-margot', 'catherine-glass', 'fraw-bow', 'jeffrey-wilder',
    'kei', 'kiichi-goto', 'koji-kabuto', 'maria-shiratori', 'mina-roshan', 'monica-lang',
    'noa-izumi', 'oscar-dublin', 'suol', 'hiroshi-takamori', 'ram-hoa']) {
    assert.ok(scene.postacie.includes(slug), `mówca w scenie: ${slug}`);
    assert.ok(episode.postacie.includes(slug), `mówca w epizodzie: ${slug}`);
  }
  assert.equal(bySlug.get('vasage').typ, 'mech');
  assert.ok(!scene.postacie.includes('vasage'));
  assert.equal(bySlug.get('viral').seria, 'tengen-toppa-gurren-lagann');
  assert.equal(bySlug.get('enkidu').seria, 'tengen-toppa-gurren-lagann');
  assert.equal(bySlug.get('vasage').seria, 'super-robot-wars-original');
});

test('nowe jednostki 5-1 mają dokładny arsenał z dostawy bez diagnostycznych wstawek', () => {
  for (const [slug, name, next] of [['enkidu', 'Enkidu', 'Exart'], ['vasage', 'Vasage', 'White Base']]) {
    const page = bySlug.get(slug);
    const profile = JSON.parse(page.w_gre['srw-oe']);
    assert.equal(profile.dostawa, 'dostawy/srw-oe/dostawa_5_1.txt');
    assert.equal(profile.profil, name);
    const section = raw.split(`\n## ${name}\n`)[1].split(`\n## ${next}\n`)[0];
    const table = section.slice(section.indexOf('| Miejsce')).replace(/\n+---\s*$/, '').trim();
    const publicTable = page.body.slice(page.body.indexOf('| Miejsce')).split('\n\n')[0].split('\n}}')[0].trim();
    assert.equal(publicTable, table, `${name}: wszystkie komórki arsenału zgodne z dostawą`);
    assert.ok(profile.dane.includes(table), `${name}: tabela również w profilu w_gre`);
    assert.doesNotMatch(profile.dane, /Brak niezerowego|skryptów/);
  }
});

test('ilustracje OE 5-1: dwa ujęcia Enkidu i Vasage oraz portret Virala przed parametrami', () => {
  const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
  assert.ok(manifest.dostarczono >= '2026-11-27');
  assert.equal(manifest.weryfikacjaZdalna, false, 'lista kluczy nie potwierdza obejrzenia obrazów');
  assert.match(manifest.podstawa, /SRW OE 5-1/);
  assert.match(manifest.uwaga, /46308642824/);
  const oczekiwane = {
    enkidu: ['Enkidu.png', 'Enkidu 2.png'],
    vasage: ['Vasage.png', 'Vasage 2.png'],
    viral: ['characters/Viral.png'],
  };
  for (const [slug, files] of Object.entries(oczekiwane)) {
    assert.deepEqual(manifest.encje[slug], files);
    const body = bySlug.get(slug).body;
    assert.match(body, /\{\{menu gra=srw-oe\n\n## Ilustracje/);
    assert.ok(body.indexOf('## Ilustracje') < body.indexOf('## Parametry'));
    const gallery = body.slice(body.indexOf('## Ilustracje')).split('\n}}')[0];
    assert.equal([...gallery.matchAll(/!\[/g)].length, files.length);
    for (const [i, file] of files.entries()) {
      const key = file.split('/').map(encodeURIComponent).join('/');
      assert.ok(gallery.includes(`${manifest.baseUrl}/${key}`));
      assert.ok(gallery.includes(`ilustracja ${i + 1} z ${files.length}`));
    }
  }
});

test('wątki 5-1 zachowują kolejność ujawnień z dialogów, od Vasage do pościgu', () => {
  const motywy = [
    ['Kamina nazywa zespół Dai-Gurren Team', '**Kamina:** A nie, sorry.'],
    ['Vasage — żywa istota i sekret Connect', '**Seishiro:** To jest Vasage.'],
    ['Himari wyczuwa Mucus szybciej niż czujniki', '**Himari:** Ngh...?! Mucus nadlatują!'],
    ['Podział obrony bramy, statku i stacji', '**Jeffrey:** Macross Quarter będzie osłaniał'],
    ['Powrót Virala i rywalizacja z Kaminą i Simonem', '**Viral:** Heh... Kto by pomyślał'],
    ['Enkidu jako maszyna Virala', '**Yoko:** Viral!'],
    ['Pościg za Viralem w stronę Ark Shipu', '**Seishiro:** Kapitanie Bright, Exart rusza za Viralem!'],
  ];
  // Nazwę Enkidu rozstrzyga lista uczestników, nie dokładamy jej do dialogu Yoko.
  assert.match(raw, /\*\*Enkidu\*\* — pilot główny: Viral/);
  let poprzedni = -1;
  for (const [, kwestia] of motywy) {
    const pozycja = delivered.indexOf(kwestia);
    assert.ok(pozycja > poprzedni, `kolejność w materiale: ${kwestia}`);
    poprzedni = pozycja;
  }
  for (const page of [episode, scene]) {
    const naglowek = page.typ === 'epizod' ? '## Wątki fabularne' : '## Wątki w scenie';
    const tabela = page.body.split(naglowek)[1].split('\n}}')[0];
    const nazwy = tabela.split('\n').filter((l) => /^\| /.test(l)).slice(1)
      .map((l) => l.split('|')[1].trim());
    assert.deepEqual(page.typ === 'epizod' ? nazwy.slice(0, motywy.length) : nazwy,
      motywy.map(([motyw]) => motyw), page.slug);
  }
});

test('Stacja Connect w misji 5-1 oznacza bazę marsjańską, nie bazę przy Ziemi', () => {
  assert.match(delivered, /bramy warp między Marsem a układem Frontier/);
  assert.match(bySlug.get('stacja-mars').body, /nazywanej tu także Stacją Connect/);
  for (const page of [episode, scene]) {
    assert.ok(page.pojecia.includes('stacja-mars'), page.slug);
    assert.ok(!page.pojecia.includes('stacja-connect'), `${page.slug}: bez relacji do bazy przy Ziemi`);
  }
  assert.ok(episode.body.includes('[[stacja-mars|Stacji Connect w sektorze Marsa]]'));
});

test('ujawnienie Vasage łączy bramę, Ark Ship, Stację Mars i Suola w opisach OE', () => {
  // Źródłem uzupełnień są słowa Suola oraz rozkazy Jeffreya/Brighta w 5-1.
  for (const kwestia of [
    '**Szef Suol:** Dzięki jego pomocy obliczanie współrzędnych, kontrola energii',
    '**Szef Suol:** Zgadza się. I jeden z nas.',
    '**Szef Suol:** Vasage poleciał do Ark Ship. Być może chce przyspieszyć warp.',
    '**Jeffrey:** Macross Quarter będzie osłaniał bramę warp i Ark Ship.',
    '**Bright:** Zgoda! Tutaj poradzimy sobie sami!',
  ]) assert.ok(delivered.includes(kwestia), `ustalenie obecne w dostawie: ${kwestia}`);

  const powiazania = {
    'brama-warp': ['vasage', 'suol', 'ark-ship', 'stacja-mars', 'macross-quarter', 'white-base'],
    'ark-ship': ['vasage', 'suol', 'viral', 'macross-quarter', 'exart', 'gurren-lagann'],
    'stacja-mars': ['vasage', 'suol', 'brama-warp', 'ark-ship', 'bright-noa'],
    suol: ['vasage', 'himari-yaegaki', 'brama-warp', 'ark-ship', 'stacja-mars'],
  };
  for (const [slug, cele] of Object.entries(powiazania)) {
    const page = bySlug.get(slug);
    const blok = /\{\{skrypt gra=srw-oe\n([\s\S]*?)\n\}\}/.exec(page.body)?.[1];
    assert.ok(blok, `${slug}: opis OE na poziomie skryptu`);
    assert.ok(blok.includes(`[[${scene.slug}|`), `${slug}: przejście do wydarzeń 5-1`);
    for (const cel of cele) {
      assert.ok(blok.includes(`[[${cel}|`) || blok.includes(`[[${cel}]]`), `${slug} → ${cel}`);
    }
    assert.equal([...page.body.matchAll(/\{\{skrypt gra=srw-oe\n/g)].length, 1,
      `${slug}: uzupełnienie w dotychczasowym boksie, bez dublowania opisu gry`);
  }
});

test('drużyna Gurren ma na swoich stronach relacje z powrotu Virala w 5-1', () => {
  for (const kwestia of [
    '**Seishiro:** Właściwie to nie Gurren Team, tylko Connect Force...',
    '**Kamina:** A nie, sorry. Od teraz powinienem mówić "Dai-Gurren Team".',
    '**Yoko:** Simon, dasz radę!',
    '**Yoko:** A kto będzie tu bronił?!',
    '**Bright:** Nie szkodzi. Wy też lećcie! Priorytetem jest pokonanie Virala!',
  ]) assert.ok(delivered.includes(kwestia), kwestia);
  const cele = {
    'gurren-team': ['connect-force', 'seishiro', 'viral', 'mucus', 'exart'],
    kamina: ['connect-force', 'viral', 'simon', 'exart'],
    simon: ['himari-yaegaki', 'viral', 'kamina', 'yoko'],
    yoko: ['simon', 'kamina', 'seishiro', 'viral'],
  };
  for (const [slug, linki] of Object.entries(cele)) {
    const blok = /\{\{skrypt gra=srw-oe\n([\s\S]*?)\n\}\}/.exec(bySlug.get(slug).body)?.[1];
    assert.ok(blok?.includes(`[[${scene.slug}|`), `${slug}: wydarzenia 5-1 w opisie OE`);
    for (const cel of [...linki, 'ark-ship', 'bright-noa', 'gurren-lagann']) {
      assert.ok(blok.includes(`[[${cel}|`) || blok.includes(`[[${cel}]]`), `${slug} → ${cel}`);
    }
  }
});

test('Seishiro i Connect opisują ujawnienie sojusznika i spotkanie z Viralem', () => {
  for (const kwestia of [
    '**Seishiro:** Nie, nic nie słyszałem...',
    '**Seishiro:** To jest Vasage. Sprzymierzeniec Connect.',
    '**Seishiro:** Jeśli dowiodę swojej siły, porozmawiasz ze mną?!',
    '**Viral:** Przynajmniej cię wysłucham...',
    '**Seishiro:** Kapitanie Bright, Exart rusza za Viralem!',
  ]) assert.ok(delivered.includes(kwestia), kwestia);
  for (const slug of ['seishiro', 'connect-force']) {
    const blok = /\{\{skrypt gra=srw-oe\n([\s\S]*?)\n\}\}/.exec(bySlug.get(slug).body)?.[1];
    assert.ok(blok?.includes(`[[${scene.slug}|`), `${slug}: powiązanie z 5-1 na poziomie skryptu`);
    for (const cel of ['vasage', 'himari-yaegaki', 'viral', 'mucus', 'ark-ship', 'exart', 'bright-noa']) {
      assert.ok(blok.includes(`[[${cel}|`) || blok.includes(`[[${cel}]]`), `${slug} → ${cel}`);
    }
  }
});
