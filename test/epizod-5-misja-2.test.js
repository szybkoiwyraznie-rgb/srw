/** OE 5-2: odparcie Virala i przygotowanie wyprawy do Frontier. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { sprawdzWiernoscSceny, normalizujTekst } from '../src/srw/registry.js';

const pages = wczytajStrony();
const bySlug = new Map(pages.map((p) => [p.slug, p]));
const bytes = fs.readFileSync('dostawy/srw-oe/OE_5_2.txt');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const delivered = raw.split('---\nSKRYPT\n---\n')[1].split('\n---\nDEPLOYMENT\n---')[0]
  .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep005.md', 'utf8');
const scene = bySlug.get('srw-oe-ep5-viral-zwierzoczlowiek');
const episode = bySlug.get('srw-oe-ep5');
const ETAPY = [
  'Ep. 5 Viral, zwierzoczłowiek', 'Pełnoskalowe natarcie wroga', 'Przybycie Gundama Exia',
  'Sekret Virala', "Moc Vasage'a", 'Odwrót Virala', 'Stacja Connect / Korytarz',
  'Skok nadprzestrzenny odłożony', 'Stacja Connect i Ark Ship — wymarsz', 'Wejście w Bramę Nadprzestrzenną',
];
const opisOE = (slug) => /\{\{skrypt gra=srw-oe\n([\s\S]*?)\n\}\}/.exec(bySlug.get(slug).body)?.[1] ?? '';

test('oryginał OE_5_2 pozostaje bajt w bajt, a archiwum zachowuje obie misje', () => {
  assert.equal(bytes.length, 64547);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),
    'ab2238a71d496e621257904d56cede51be66d6fd47ab9e0a5dabaf7c054f7c94');
  const first = fs.readFileSync('dostawy/srw-oe/dostawa_5_1.txt', 'utf8').replace(/\r\n/g, '\n')
    .split('---\nSKRYPT\n---\n')[1].split('\n---\nUCZESTNICY\n---')[0]
    .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
  assert.ok(archive.startsWith(`# Super Robot Wars OE — Epizod 5\n\n---\n\n${first}\n\n---\n\n${delivered}\n\n---\n`), 'obie misje pozostają niezmienionym początkiem archiwum');
  assert.equal(episode.skrypt, 'episodes/srw-oe/ep005.md');
  assert.equal(scene.numer_sceny, '5-2');
  assert.equal(scene.epizod, episode.slug);
});

test('scena 5-2 cytuje całą misję, łącznie z dialogami warunkowymi i końcowym podejściem', () => {
  const bloki = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map((m) => m[1]);
  assert.equal(bloki.length, ETAPY.length);
  assert.equal(normalizujTekst(bloki.join('\n\n')), normalizujTekst(delivered));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
  assert.ok(bloki[2].includes('**Setsuna:** By wykorzenić wojnę... Dlatego tu jestem.'));
  assert.ok(bloki.at(-1).endsWith('**Himari:** Ooooo, naprawdę lecimy przez warp!'));
  assert.ok(!bloki.join('\n').includes('Dialogi warunkowe'));
});

test('wszystkie etapy 5-2 mają odrębną analizę i mapę do właściwych dialogów', () => {
  const mapa = scene.sekcje_analizy.map((s) => s.split(' → '));
  assert.deepEqual(mapa.map(([, cel]) => cel), ETAPY);
  const analiza = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.deepEqual([...analiza.matchAll(/^### (.+)$/gm)].map((m) => m[1]), mapa.map(([tytul]) => tytul));
  assert.ok(analiza.includes('nie pokazuje jeszcze dotarcia do układu Frontier'));
});

test('obsada 5-2 zawiera jednostki i pełne załogi z odrębną stroną rozpoznanej postaci Vasage', () => {
  const zalogi = {
    exart: ['seishiro', 'himari-yaegaki'],
    'final-dancouga': ['shinobu-fujiwara', 'sara-yuki', 'ryo-shiba', 'masato-shikibu', 'alan-igor'],
    'goshogun-robo': ['shingo-hojo', 'killy-gagley', 'remy-shimada'],
    'gundam-exia': ['setsuna-f-seiei'],
    'gurren-lagann': ['kamina', 'simon', 'yoko', 'boota'],
    'macross-quarter': ['jeffrey-wilder', 'bobby-margot', 'catherine-glass'],
    'vf-25f-messiah': ['alto-saotome'],
    enkidu: ['viral'],
    'nekton-assault': ['mucus'], 'nekton-creek': ['mucus'], 'nekton-hauser': ['mucus'],
    'mucus-gate-s': [], vasage: [],
  };
  for (const [slug, pilots] of Object.entries(zalogi)) {
    for (const p of [scene, episode]) assert.ok(p.mechy.includes(slug), `${p.slug}: ${slug}`);
    const mech = bySlug.get(slug);
    for (const pilot of pilots) {
      assert.ok(mech.piloci.includes(pilot), `${slug}: ${pilot} w załodze`);
      assert.ok(bySlug.get(pilot).mechy.includes(slug), `${pilot}: ${slug} w mechy`);
      assert.ok(scene.postacie.includes(pilot), `${pilot}: obsada 5-2`);
    }
    if (!pilots.length) assert.deepEqual(mech.piloci, [], `${slug}: bez fikcyjnego pilota`);
  }
  assert.equal(bySlug.get('vasage').typ, 'mech');
  assert.ok(!scene.postacie.includes('vasage'));
  assert.ok(scene.postacie.includes('vasage-postac'));
  assert.ok(episode.postacie.includes('vasage-postac'));
  for (const slug of ['lordgenome', 'shinoda']) {
    assert.equal(bySlug.get(slug).typ, 'pojecie', `${slug}: osoba tylko wspominana`);
    assert.ok(scene.pojecia.includes(slug));
    assert.ok(episode.pojecia.includes(slug));
  }
});

test('nowe jednostki 5-2 mają pełne tabele dostawy i odrębne tożsamości', () => {
  for (const [slug, name] of [['nekton-hauser', 'Nekton Hauser'], ['mucus-gate-s', 'Mucus Gate (Mucus Gate S)']]) {
    const page = bySlug.get(slug);
    const source = raw.split(`\n## ${name}\n`)[1].split('\n---')[0];
    const table = source.slice(source.indexOf('| Miejsce')).trim();
    const profile = JSON.parse(page.w_gre['srw-oe']);
    assert.equal(profile.dostawa, 'dostawy/srw-oe/OE_5_2.txt');
    assert.equal(profile.profil, name);
    assert.equal(profile.dane.slice(profile.dane.indexOf('| Miejsce')).trim(), table);
    assert.ok(page.body.includes(table), `${slug}: pełna tabela także na stronie`);
    assert.equal(page.seria, 'super-robot-wars-original');
  }
  assert.notEqual(bySlug.get('mucus-gate-s').slug, bySlug.get('mucus-gate-s-in').slug);
  assert.notEqual(bySlug.get('mucus-gate-s').slug, bySlug.get('mucus-gate-s-mc').slug);
  assert.deepEqual(bySlug.get('nekton-hauser').piloci, ['mucus']);
});

test('kluczowe ujawnienia 5-2 trafiają na strony encji z właściwymi relacjami', () => {
  const relacje = {
    vasage: ['himari-yaegaki', 'suol', 'viral'],
    'himari-yaegaki': ['vasage', 'seishiro'],
    viral: ['lordgenome', 'enkidu', 'vasage'],
    enkidu: ['lordgenome', 'mucus', 'vasage'],
    'setsuna-f-seiei': ['gundam-exia', 'connect-force'],
    'gundam-exia': ['setsuna-f-seiei', 'connect-force'],
    yoko: ['shinoda', 'klasa-obrony-ziemi'],
    'klasa-obrony-ziemi': ['shinoda', 'yoko'],
    'ark-ship': ['white-base', 'macross-quarter', 'catherine-glass'],
    'brama-warp': ['vasage', 'suol', 'ark-ship'],
  };
  for (const [slug, cele] of Object.entries(relacje)) {
    const opis = opisOE(slug);
    assert.ok(opis.includes(`[[${scene.slug}|`), `${slug}: wydarzenia 5-2 na poziomie skryptu`);
    for (const cel of cele) assert.ok(opis.includes(`[[${cel}|`), `${slug} → ${cel}`);
  }
  assert.match(opisOE('setsuna-f-seiei'), /nie dołącza bezpośrednio do Connect Force/);
  assert.match(opisOE('vasage-postac'), /nikt w Connect dotąd nie zamienił ze sprzymierzeńcem ani słowa/);
});

test('wątki 5-2 zachowują kolejność ujawnień i udokumentowane odniesienia do anime', () => {
  const motywy = (body, heading) => body.split(heading)[1].split('\n}}')[0].split('\n')
    .filter((l) => l.startsWith('| ')).slice(1).map((l) => l.split('|')[1].trim());
  const nowe = motywy(scene.body, '## Wątki w scenie');
  assert.equal(nowe.length, 8);
  assert.deepEqual(motywy(episode.body, '## Wątki fabularne').slice(7, 7 + nowe.length), nowe);
  for (const [episodeNumber, title] of [[15, 'I Will Head Towards Tomorrow'], [21, 'You Are Someone Who Ought to Survive']]) {
    const url = `https://gurrenlagann.fandom.com/wiki/Episode_${episodeNumber}`;
    assert.ok(scene.zrodla.includes(url));
    assert.ok(episode.zrodla.includes(url));
    assert.ok(scene.body.includes(title));
  }
  const motywyŹródłowe = ['**Setsuna:** Tu Exia...', '**Viral:** Właśnie tak. Pan Lordgenome',
    '**Vasage:** ...!', '**Viral:** Ludzie... Tym razem przyznaję się do porażki.',
    '**Yoko:** Kiedy jesteśmy w kosmosie, to ja jestem wychowawczynią',
    '**Monica:** Ark Ship przemieszcza się do bramy warp.'];
  let poprzedni = -1;
  for (const kwestia of motywyŹródłowe) {
    const i = delivered.indexOf(kwestia);
    assert.ok(i > poprzedni, kwestia);
    poprzedni = i;
  }
});
