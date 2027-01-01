/** OE 5-5: ratunek Natsumi, komedia pobudek, niepotwierdzona pułapka. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { sprawdzWiernoscSceny, normalizujTekst } from '../src/srw/registry.js';
import { slugSerii, stronyUczestnika } from '../tools/uczestnicy-dostaw.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
import { plikiDostaw, ostatnieBlokiDuchow, ostatnieBlokiUmiejetnosci, ostatniePuleSP } from './helpers/komendy.js';

const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const bytes = fs.readFileSync('dostawy/srw-oe/OE_5_5.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const delivered = raw.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi bojowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep005.md', 'utf8');
const scene = bySlug.get('srw-oe-ep5-bohater-lamuness-znow-wyrusza');
const episode = bySlug.get('srw-oe-ep5');
const characters = ['hero-lamuness', 'da-cider', 'tama-q', 'hebi-metako', 'monskar', 'cafe-au-lait-arara', 'cocoa-arara', 'milk-arara', 'natsumi-hinata'];
const machines = ['king-squasher', 'queen-cideron', 'monskar-medessa', 'monskar-neppoon'];
const stages = ['Bohater Lamuness znów wyrusza', 'Pokój Lamune Baby', 'Powrót do Świata Hara-Hara', 'Dziewczyna w tarapatach',
  'Powrót Monskarów', 'Ratunek dla Natsumi', 'Przemiana Natsumi', 'Przybycie sióstr Arara', 'Czy to była pułapka?',
  'Początek nowej podróży', 'W następnym odcinku — Rozdział 2'];
const series = 'ng-knight-lamune-40';
const profiles = raw.split('#### Domyślne mechy i jednostki')[1].split('#### Piloci i postacie')[0];

test('OE 5-5 zachowuje oryginalne bajty i cały wcześniejszy początek archiwum', () => {
  assert.equal(bytes.length, 24296);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), '7dec08c8ee53f293d916c29b64f5dc3cc72fdc1738bdd7c3daaaee6775fca4de');
  const marker = '\n## Bohater Lamuness znów wyrusza\n';
  const prefix = archive.slice(0, archive.indexOf(marker));
  assert.equal(createHash('sha256').update(prefix).digest('hex'), '58eda63cbfaa9175a94ceeb709757039f06a3f1389041a8dd8252ddb53babc27');
  assert.ok(archive.slice(prefix.length).startsWith(`\n${delivered}\n\n---\n`));
  assert.equal(scene.numer_sceny, '5-5');
  assert.equal(scene.epizod, episode.slug);
  assert.equal(fs.existsSync('google_drive'), false);
});

test('pełne jedenaście etapów i analiz, w tym dialogi sytuacyjne bez redakcyjnej etykiety', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, 11);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(delivered));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
  assert.doesNotMatch(blocks.join('\n'), /Dialogi bojowe/);
  assert.ok(blocks[4].includes('**Hebi Metako:** Kochanie, ślinisz się, wiesz! Jednak zdradzasz, wiesz!'));
  assert.ok(blocks.at(-1).endsWith('Zaczyna się przygoda bohaterów!'));
  const map = scene.sekcje_analizy.map(line => line.split(' → '));
  assert.deepEqual(map.map(([, target]) => target), stages);
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.deepEqual([...analysis.matchAll(/^### (.+)$/gm)].map(m => m[1]), map.map(([heading]) => heading));
});

test('załogi 5-5 obejmują oboje podpilotów, Natsumi i siostry nie dostają zmyślonej załogi', () => {
  assert.deepEqual(scene.postacie, characters);
  assert.deepEqual(scene.mechy, machines);
  const crews = [['hero-lamuness', 'tama-q'], ['da-cider', 'hebi-metako'], ['monskar'], ['monskar']];
  for (const [i, slug] of machines.entries()) {
    assert.deepEqual(bySlug.get(slug).piloci, crews[i]);
    for (const pilot of crews[i]) assert.ok(bySlug.get(pilot).mechy.includes(slug));
    assert.ok(episode.mechy.includes(slug));
  }
  for (const slug of characters) assert.ok(episode.postacie.includes(slug));
  for (const slug of ['cafe-au-lait-arara', 'cocoa-arara', 'milk-arara', 'natsumi-hinata']) {
    assert.deepEqual(bySlug.get(slug).mechy, []);
    assert.doesNotMatch(bySlug.get(slug).body, /## Parametry/);
  }
  assert.equal(bySlug.has('hulk-gunship') && bySlug.get('hulk-gunship').typ, 'pojecie', 'pojazd z dialogu bez wymyślonego profilu');
});

test('cztery pełne profile maszyn, bez dopisywania statystyk niewymienionych w dostawie', () => {
  for (const slug of machines) {
    const p = bySlug.get(slug);
    const profile = JSON.parse(p.w_gre['srw-oe']);
    assert.equal(profile.dostawa, 'dostawy/srw-oe/OE_5_5.md');
    assert.equal(p.seria, series);
    const source = profiles.split(`\n## ${profile.profil}\n`)[1].split('\n---\n')[0];
    for (const row of source.split('\n').filter(line => line.startsWith('|'))) assert.ok(p.body.includes(row), `${slug}: ${row}`);
    assert.doesNotMatch(p.body, /Brak niezerowego przypisania/);
    const { html } = renderMarkdown(p.body);
    assert.equal((html.match(/<table>/g) ?? []).length, 1);
  }
  assert.match(bySlug.get('king-squasher').body, /Przywołanie: Seirohm/);
  assert.match(bySlug.get('king-squasher').body, /Przywołanie: Assam/);
  assert.match(bySlug.get('queen-cideron').body, /Queen Cideron Tornado/);
  assert.match(bySlug.get('monskar-medessa').body, /Porażenie prądem/);
  assert.match(bySlug.get('monskar-neppoon').body, /Miotacz ognia/);
});

test('wszystkie tabele pilotów i SP podpilotów, Monskar bez dopisanej serii', () => {
  for (const name of ['Hero Lamuness', 'Da Cider', 'Tama-Q', 'Hebi Metako', 'Monskar']) {
    const source = raw.split(`\n#### ${name}\n`)[1].split(/\n---\n|\n\*Postacie wypowiadające/)[0];
    const page = pages.find(p => p.typ === 'postac' && p.tytul === name);
    for (const row of source.split('\n').filter(line => line.startsWith('|'))) assert.ok(page.body.includes(row), `${name}: ${row}`);
  }
  for (const slug of ['tama-q', 'hebi-metako']) {
    assert.match(bySlug.get(slug).body, /\*\*Pula SP:\*\* \*\*70\*\*/);
    assert.doesNotMatch(bySlug.get(slug).body, /\| \*\*Atak\*\*/);
  }
  assert.equal(bySlug.get('monskar').seria, undefined);
  assert.ok(plikiDostaw().indexOf('OE_5_5.md') > plikiDostaw().indexOf('OE_5_4.md'));
  assert.equal(ostatnieBlokiDuchow().get('Hero Lamuness').plik, 'OE_5_5.md');
  assert.equal(ostatnieBlokiUmiejetnosci().get('Da Cider').plik, 'OE_5_5.md');
  assert.equal(ostatniePuleSP().get('Hebi Metako').sp, 70);
});

test('seria z encją HTML i dopiskiem dziedziczenia to jedna seria, nie nowy tytuł', () => {
  assert.equal(slugSerii('NG Knight Lamune &amp; 40', pages), series);
  assert.equal(slugSerii('NG Knight Lamune &amp; 40 *(odziedziczona z profilu bazowego)*', pages), series);
  assert.equal(slugSerii('NG Knight Lamune & 40', pages), series);
  assert.equal(slugSerii('Nieznana seria', pages), undefined, 'nie ukrywamy nieznanych nazw');
  for (const slug of characters.filter(s => !['monskar', 'natsumi-hinata'].includes(s))) assert.equal(bySlug.get(slug).seria, series);
  assert.equal(bySlug.get('natsumi-hinata').seria, 'sgt-frog');
  assert.equal(bySlug.get('cafe-au-lait-arara').pseudonim, 'Lesca');
  assert.ok(bySlug.get('cafe-au-lait-arara').body.includes('Leska (Café au Lait)'));
  assert.equal(bySlug.has('lesca'), false);
  assert.equal(stronyUczestnika('Queen Cideron', 'srw-oe', pages, { typ: 'mech' })[0].slug, 'queen-cideron');
});

test('nawiązanie do pierwszego odcinka odróżnia pierwszą podróż od powrotu i crossoveru', () => {
  for (const p of [scene, episode]) {
    assert.ok(p.zrodla.includes('https://akahoriverse.fandom.com/wiki/NG_Lamune_Episode_01'));
    assert.match(p.body, /odcinka 1 „Shupaan! King Sccasher Returns”/);
    assert.match(p.body, /Nie jest to ponowne rozegranie pierwszego odcinka/);
  }
  assert.ok(episode.serie.includes(series));
  assert.ok(episode.serie.includes('sgt-frog'));
  assert.match(bySlug.get('sgt-frog').body, /\[\[natsumi-hinata\|/);
  const motifs = (body, heading) => body.split(heading)[1].split('\n}}')[0].split('\n')
    .filter(l => l.startsWith('| ')).slice(1).map(l => l.split('|')[1].trim());
  const newMotifs = motifs(scene.body, '## Wątki w scenie');
  assert.equal(newMotifs.length, 7);
  const all = motifs(episode.body, '## Wątki fabularne');
  const start = all.indexOf(newMotifs[0]);
  assert.ok(start >= 0);
  assert.deepEqual(all.slice(start, start + newMotifs.length), newMotifs);
});

test('granica wiedzy: pułapka, powrót Goburikiego i zmiana strony Da Cidera nie są potwierdzone', () => {
  const analysis = scene.body.split('## Analiza')[1];
  assert.match(analysis, /nie ujawnienie sprawcy/);
  assert.match(analysis, /Nie dowodzi także, że Natsumi świadomie/);
  assert.match(analysis, /nie rozstrzyga, czy Da Cider znów stanie się wrogiem/);
  assert.match(analysis, /Nie pada nazwa urządzenia/);
  assert.match(bySlug.get('natsumi-hinata').body, /nie dowodzi jej świadomego udziału w pułapce/);
  assert.match(bySlug.get('goburiki').body, /nie zostaje ujawniony jako pewny sprawca/);
  // Przywołania są działaniami King Squashera, nie osobną zmyśloną obsadą misji.
  for (const slug of ['seirohm', 'assam']) assert.equal(scene.mechy.includes(slug), false);
  // Jawna korekta właściciela z 5-4 pozostaje w mocy.
  assert.equal(pages.filter(p => p.typ === 'mech' && p.slug.startsWith('scopedog-rsc-')).length, 4);
  assert.deepEqual(bySlug.get('zolnierz-red-shoulder').mechy, ['scopedog-rsc-chirico', 'scopedog-rsc-gregore']);
});
