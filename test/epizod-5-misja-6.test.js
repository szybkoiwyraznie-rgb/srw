/** Biały rycerz: osobna opowieść OE, jedna strona Suzaku i dwa profile strony walki. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { normalizujTekst, sprawdzWiernoscSceny, pseudonimWGrze } from '../src/srw/registry.js';
import { renderMarkdown } from '../src/srw/markdown.js';
import { slugSerii, stronyUczestnika, przypisaniaDostaw } from '../tools/uczestnicy-dostaw.mjs';
import { plikiDostaw, ostatnieBlokiDuchow, ostatnieBlokiUmiejetnosci } from './helpers/komendy.js';

const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const bytes = fs.readFileSync('dostawy/srw-oe/OE_5_6.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const delivered = raw.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep005.md', 'utf8');
const scene = bySlug.get('srw-oe-ep5-bialy-rycerz');
const episode = bySlug.get('srw-oe-ep5');
const characters = ['suzaku-kururugi', 'cecile-croomy', 'lloyd-asplund', 'karl-lichten-schubaltz', 'pilot-zoida', 'zolnierz-guylos'];
const machines = ['iron-kong-ss', 'lancelot', 'molga', 'redler'];
const stages = ['Biały rycerz', 'Planeta Zi / Pustkowie', 'Bandyci atakują wioskę', 'Przybycie majora Schubaltza',
  'Bandyci pokonani', 'Omówienie położenia', 'Propozycja Schubaltza'];
const rowKeys = text => text.split('\n').filter(l => l.startsWith('|')).map(l => l.split('|').map(c => c.trim()).join('|'));
const paramBlock = (p, game) => [...p.body.matchAll(/\{\{menu gra=([^\n]+)\n([\s\S]*?)\n\}\}/g)]
  .find(m => m[1] === game && m[2].includes('## Parametry'))?.[2];

test('OE 5-6: oryginalne bajty i niezmienny wcześniejszy początek archiwum', () => {
  assert.equal(bytes.length, 23927);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), '93f759b5d2760b20606f257323e4ea47a110bdd444d38c8ce4edf89e0a1fba55');
  assert.equal(createHash('md5').update(bytes).digest('hex'), 'f7be5d924093c32114862faaa9304c08');
  const prefix = archive.slice(0, archive.indexOf('\n## Biały rycerz\n'));
  assert.equal(createHash('sha256').update(prefix).digest('hex'), '83873271ed92a1dc451e46ea48d5b54bea4321091ea761d4b25ae64f8e014307');
  assert.ok(archive.slice(prefix.length).startsWith(`\n${delivered}\n\n---\n`));
  assert.equal(scene.numer_sceny, '5-6');
  assert.equal(scene.epizod, episode.slug);
  assert.equal(fs.existsSync('google_drive'), false);
});

test('siedem pełnych etapów i analiz, wszystkie kwestie bez etykiet ekstraktora', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, 7);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(delivered));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
  assert.doesNotMatch(blocks.join('\n'), /Dialogi warunkowe/);
  assert.ok(blocks[2].includes('**Schubaltz:** Obcy żołnierz obronił wioskę na terytorium Imperium. Odwdzięczę się, pomagając mu!'));
  assert.ok(blocks.at(-1).endsWith('**Suzaku:** Tak jest! Zrobię wszystko, co w mojej mocy!'));
  const map = scene.sekcje_analizy.map(line => line.split(' → '));
  assert.deepEqual(map.map(([, target]) => target), stages);
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.deepEqual([...analysis.matchAll(/^### (.+)$/gm)].map(m => m[1]), map.map(([heading]) => heading));
});

test('pełna obsada 5-6, właściwe załogi i rozdział dwóch Redlerów', () => {
  assert.deepEqual(scene.postacie, characters);
  assert.deepEqual(scene.mechy, machines);
  for (const slug of characters) assert.ok(episode.postacie.includes(slug));
  const crews = [['karl-lichten-schubaltz'], ['suzaku-kururugi'], ['pilot-zoida'], ['pilot-zoida']];
  for (const [i, slug] of machines.entries()) {
    assert.deepEqual(bySlug.get(slug).piloci, slug === 'molga' ? [...crews[i], 'zolnierz-guylos'] : crews[i]);
    for (const pilot of crews[i]) assert.ok(bySlug.get(pilot).mechy.includes(slug));
    assert.ok(episode.mechy.includes(slug));
  }
  for (const slug of ['cecile-croomy', 'lloyd-asplund']) {
    assert.deepEqual(bySlug.get(slug).mechy, []);
    assert.doesNotMatch(bySlug.get(slug).body, /## Parametry/);
  }
  assert.equal(bySlug.get('pilot-zoida').seria, undefined);
  assert.equal(bySlug.get('zolnierz-guylos').seria, undefined);
  assert.deepEqual(bySlug.get('zolnierz-guylos').mechy, ['molga']); // nowy deployment w 6-5, bez zmiany sceny 5-6
  assert.deepEqual(bySlug.get('redler-viola').piloci, ['viola']);
  assert.ok(!scene.mechy.includes('redler-viola') && !scene.postacie.includes('viola'));
  assert.ok(!scene.postacie.includes('lelouch-vi-britannia') && !scene.postacie.includes('van-flyheight'));
  for (const slug of ['cecile-croomy', 'lloyd-asplund']) assert.equal(bySlug.get(slug).seria, 'code-geass');
  assert.equal(bySlug.get('karl-lichten-schubaltz').seria, 'zoids-chaotic-century');
});

test('jedna strona Suzaku: seria i Zero zależą od gry, późniejsze tło filmowe tylko w Y', () => {
  const p = bySlug.get('suzaku-kururugi');
  assert.equal(pages.filter(p => p.tytul === 'Suzaku Kururugi').length, 1);
  assert.equal(bySlug.has('zero'), false);
  assert.ok(p.gry.includes('srw-oe') && p.gry.includes('srw-y'));
  assert.equal(p.seria, 'code-geass-lelouch-of-the-re-surrection');
  assert.equal(p.seria_w_grze['srw-oe'], 'code-geass');
  assert.equal(pseudonimWGrze(p, 'srw-y'), 'Zero');
  assert.equal(pseudonimWGrze(p, 'srw-oe'), null);
  assert.deepEqual(p.mechy, ['lancelot-albion-zero', 'lancelot']);
  const oe = /\{\{skrypt gra=srw-oe\n([\s\S]*?)\n\}\}/.exec(p.body)[1];
  assert.match(oe, /Celowo omija kokpity/);
  assert.doesNotMatch(oe, /Zero Requiem|pod maską Zero|odbiera życie cesarzowi/);
  assert.doesNotMatch(p.body, /\{\{zrodlo gra=wspolne/);
  assert.match(p.body, /\{\{zrodlo gra=srw-y/);
  assert.ok(paramBlock(p, 'srw-y').includes('153') && paramBlock(p, 'srw-y').includes('Mistrz'));
  assert.match(bySlug.get('swiete-imperium-britannii').body, /\{\{skrypt gra=srw-oe/);
});

test('profile gracza i przeciwnika nie nadpisują się nawzajem, komplet tabel dla obu pilotów', () => {
  const pilotpart = raw.split('#### Piloci i postacie w misji')[1].split('*Postacie wypowiadające')[0];
  const source = [...pilotpart.matchAll(/^#### ([^\n]+)\n([\s\S]*?)(?=^#### |$(?![\s\S]))/gm)];
  for (const [slug, allyIndex, enemyIndex] of [['karl-lichten-schubaltz', 0, 3], ['suzaku-kururugi', 1, 2]]) {
    const p = bySlug.get(slug);
    const menu = paramBlock(p, 'srw-oe');
    const [ally, enemy] = menu.split('### Profil przeciwnika');
    // Nie porównujemy metadanych ekstraktora, tylko każdą komórkę wszystkich tabel.
    assert.deepEqual(rowKeys(ally), rowKeys(source[allyIndex][2]));
    assert.deepEqual(rowKeys(enemy), rowKeys(source[enemyIndex][2]));
    assert.ok(renderMarkdown(p.body).html.includes('Profil przeciwnika'));
  }
  const suzaku = paramBlock(bySlug.get('suzaku-kururugi'), 'srw-oe').split('### Profil przeciwnika');
  assert.doesNotMatch(suzaku[0], /Samotnik/);
  assert.match(suzaku[1], /Samotnik/);
  const schubaltz = paramBlock(bySlug.get('karl-lichten-schubaltz'), 'srw-oe').split('### Profil przeciwnika');
  assert.match(schubaltz[0], /Precyzja/);
  assert.doesNotMatch(schubaltz[1], /Precyzja/);
  assert.ok(plikiDostaw().indexOf('OE_5_6.md') > plikiDostaw().indexOf('OE_5_5.md'));
  assert.equal(ostatnieBlokiDuchow().get('Schubaltz').plik, 'OE_5_6.md');
  assert.equal(ostatnieBlokiUmiejetnosci().get('Karl Lichten Schubaltz').przeciwnik, true);
  assert.equal(ostatnieBlokiUmiejetnosci().get('Suzaku Kururugi').przeciwnik, true);
});

test('kompletne cztery profile jednostek bez dopisywania bazowych HP, EN i mobilności', () => {
  const profiles = raw.split('#### Domyślne mechy i jednostki')[1].split('#### Piloci i postacie')[0];
  for (const [slug, title] of [['iron-kong-ss', 'Iron Kong SS'], ['lancelot', 'Lancelot (Lancelot/Ally)'], ['molga', 'Molga'], ['redler', 'Redler']]) {
    const source = profiles.split(`\n## ${title}\n`)[1].split('\n---\n')[0].trim();
    const p = bySlug.get(slug);
    const profile = JSON.parse(p.w_gre['srw-oe']);
    assert.equal(profile.profil, title);
    assert.deepEqual(rowKeys(profile.dane), rowKeys(source));
    assert.deepEqual(rowKeys(paramBlock(p, 'srw-oe')), rowKeys(source));
    if (['iron-kong-ss', 'lancelot'].includes(slug)) {
      assert.equal(profile.dostawa, 'dostawy/srw-oe/OE_5_6.md');
      assert.equal(profile.dane, source);
      assert.doesNotMatch(paramBlock(p, 'srw-oe'), /^\|\s*(?:HP|EN|Mobilność|Pancerz)\s*\|/m);
    }
  }
});

test('audyt rozpoznaje adnotacje serii i jednoznaczne nazwisko, nie zgaduje kolizji', () => {
  assert.equal(slugSerii('Zoids: Chaotic Century — *ustalona na podstawie oznaczonej formy; zobacz źródło*.', pages), 'zoids-chaotic-century');
  assert.equal(slugSerii('Code Geass *(odziedziczona z profilu bazowego)*', pages), 'code-geass');
  assert.equal(slugSerii('Zoids: Chaotic Century — dowolny dopisek', pages), undefined);
  const suzaku = przypisaniaDostaw().find(u => u.gra === 'srw-oe' && u.nazwa === 'Suzaku Kururugi');
  assert.equal(suzaku.serie.size, 1, 'adnotacja nie jest sprzecznością serii');
  assert.deepEqual(stronyUczestnika('Schubaltz', 'srw-oe', pages).map(p => p.slug), ['karl-lichten-schubaltz']);
  const fake = { typ: 'postac', slug: 'drugi-schubaltz', tytul: 'Drugi Schubaltz', gry: ['srw-oe'] };
  assert.deepEqual(stronyUczestnika('Schubaltz', 'srw-oe', [...pages, fake]), [], 'nie wybieramy arbitralnie jednej z dwóch osób');
  assert.deepEqual(stronyUczestnika('Schubaltz', 'srw-y', pages), []);
});

test('nawiązanie do odcinka 2, kolejność motywów i jawne granice wnioskowania', () => {
  const url = 'https://codegeass.fandom.com/wiki/The_White_Knight_Awakens_%28episode%29';
  for (const p of [scene, episode]) {
    assert.ok(p.zrodla.includes(url));
    assert.match(p.body, /odcinka 2 „The White Knight Awakens”/);
    assert.match(p.body, /nie odtworzenie kolejności całego serialowego starcia/);
    assert.match(p.body, /nie są wydarzeniami z serialu Zoids/);
  }
  const motifs = (body, heading) => body.split(heading)[1].split('\n}}')[0].split('\n')
    .filter(l => l.startsWith('| ')).slice(1).map(l => l.split('|')[1].trim());
  const expected = motifs(scene.body, '## Wątki w scenie');
  assert.equal(expected.length, 6);
  const all = motifs(episode.body, '## Wątki fabularne');
  const start = all.indexOf(expected[0]);
  assert.deepEqual(all.slice(start, start + expected.length), expected);
  const analysis = scene.body.split('## Analiza')[1];
  assert.match(analysis, /Nie poznajemy ich tożsamości ani wyniku rozmów/);
  assert.match(analysis, /odmowa nie grozi karą/);
  assert.match(analysis, /nie jest to ogłoszenie bezwarunkowego poparcia/);
  assert.match(bySlug.get('warp-wymiarowy').body, /Nie ustala też, że użyli/);
  assert.match(bySlug.get('republika-helic').body, /nie jest jeszcze zawartym sojuszem/);
});
