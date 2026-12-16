/** Groza komórek DG: niezmienny dialog, odrębne gry i pełne profile menu. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { normalizujTekst, sprawdzWiernoscSceny } from '../src/srw/registry.js';
import { stronyUczestnika, porownajZBaza, porownajZalogi } from '../tools/uczestnicy-dostaw.mjs';
const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const bytes = fs.readFileSync('dostawy/srw-oe/OE_5_7.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const delivered = raw.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep005.md', 'utf8');
const scene = bySlug.get('srw-oe-ep5-groza-komorek-dg');
const episode = bySlug.get('srw-oe-ep5');
const rowKeys = text => text.split('\n').filter(l => l.startsWith('|')).map(l => l.split('|').map(c => c.trim()).join('|'));
const menu = (page, game) => [...page.body.matchAll(/\{\{menu gra=([^\n]+)\n([\s\S]*?)\n\}\}/g)]
  .find(m => m[1] === game && m[2].includes('## Parametry'))?.[2];
const profiles = raw.split('#### Domyślne mechy i jednostki')[1].split('#### Piloci i postacie')[0];
const sourceProfile = name => profiles.split(`\n## ${name}\n`)[1].split('\n---\n')[0].trim();
const stages = ['Groza komórek DG', 'Wnętrze okrętu transportowego', 'Planetoida', 'Armia Śmierci', 'God Gundam', 'Asteroida oczyszczona', 'Transportowiec / Hangar'];
const characters = ['domon-kasshu', 'bouleuse-gotho', 'pilot-at', 'dg-cells'];
const machines = ['burning-gundam', 'lct-05-at-space-landing-craft', 'scopedog-standard', 'death-army', 'gundam-head'];

test('OE 5-7: surowe bajty i wcześniejsze sześć misji pozostają bez zmian', () => {
  assert.equal(bytes.length, 21903);
  assert.equal(createHash('md5').update(bytes).digest('hex'), '9494f946ca655129094e4b95122fda2e');
  assert.equal(createHash('sha256').update(bytes).digest('hex'), 'eaf08f4b35e4f36bf4520b95aa0233d28c66d9355f6e0e4fa0e12b4559562ab8');
  const prefix = archive.slice(0, archive.indexOf('\n## Groza komórek DG\n'));
  assert.equal(createHash('sha256').update(prefix).digest('hex'), '959c1b4bfae750598219e121ce53ecb4b77f953c8b47f35c47eeefbba6bba30f');
  assert.ok(archive.slice(prefix.length).startsWith(`\n${delivered}\n\n---\n`));
  assert.equal(scene.numer_sceny, '5-7');
  assert.equal(scene.epizod, episode.slug);
  assert.equal(fs.existsSync('google_drive'), false);
});
test('OE 5-7: siedem pełnych etapów i przypisanych analiz, bez etykiet dialogów warunkowych', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, stages.length);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(delivered));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
  const mapping = scene.sekcje_analizy.map(line => line.split(' → '));
  assert.deepEqual(mapping.map(([, target]) => target), stages);
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.deepEqual([...analysis.matchAll(/^### (.+)$/gm)].map(m => m[1]), mapping.map(([title]) => title));
  assert.doesNotMatch(blocks.join('\n'), /Dialogi warunkowe/);
  assert.ok(blocks[4].includes('**Domon:** Gundam Head! Nie sądziłem, że aż tak się rozmnożyły...!'));
  assert.match(scene.body, /W tej misji skład jednostek jest z góry ustalony/);
});
test('OE 5-7: pełna obsada, zbiorcze komórki zamiast fikcyjnego człowieka i niebojowy profil Gotho', () => {
  assert.deepEqual(scene.postacie, characters);
  assert.deepEqual(scene.mechy, machines);
  for (const slug of characters) assert.ok(episode.postacie.includes(slug));
  for (const slug of machines) assert.ok(episode.mechy.includes(slug));
  const crews = [['domon-kasshu'], ['bouleuse-gotho'], ['pilot-at'], ['dg-cells'], ['dg-cells']];
  for (const [i, slug] of machines.entries()) {
    assert.deepEqual(bySlug.get(slug).piloci, crews[i]);
    for (const pilot of crews[i]) assert.ok(bySlug.get(pilot).mechy.includes(slug));
  }
  assert.equal(bySlug.get('bouleuse-gotho').pseudonim_w_grze['srw-oe'], 'Przewoźnik');
  assert.deepEqual(stronyUczestnika('Przewoźnik', 'srw-oe', pages).map(p => p.slug), ['bouleuse-gotho']);
  assert.doesNotMatch(bySlug.get('bouleuse-gotho').body, /## Parametry/);
  assert.equal(bySlug.get('bouleuse-gotho').seria, 'votoms');
  for (const slug of ['dg-cells', 'pilot-at', 'lct-05-at-space-landing-craft']) assert.equal(bySlug.get(slug).seria, undefined);
  assert.match(bySlug.get('dg-cells').body, /Komórki DG/);
  assert.doesNotMatch(bySlug.get('dg-cells').body, /człowiek w kokpicie|pilot siedzący/);
  const series = porownajZBaza(), crewsReport = porownajZalogi();
  assert.equal(series.zgodnych, series.przypisan);
  assert.equal(crewsReport.zgodnych, crewsReport.par);
});
test('God/Burning i Domon: po jednej stronie dla OE oraz Y, bez przemianowania i przenoszenia galerii', () => {
  const domon = bySlug.get('domon-kasshu'), base = bySlug.get('burning-gundam');
  assert.equal(pages.filter(p => p.tytul === 'Domon Kasshu').length, 1);
  assert.equal(bySlug.has('god-gundam'), false);
  for (const p of [domon, base]) {
    assert.ok(p.gry.includes('srw-oe') && p.gry.includes('srw-y'));
    assert.match(p.body, /\{\{menu gra=srw-y\n\n## Ilustracje/);
    const galleryY = /\{\{menu gra=srw-y\n\n## Ilustracje\n[\s\S]*?\n\}\}/.exec(p.body)[0];
    assert.match(galleryY, p.slug === 'domon-kasshu' ? /characters\/Domon%20Kasshu.png/ : /\/Burning%20Gundam.png/);
    assert.doesNotMatch(galleryY, /Domon%20\(OE\)|\/God%20Gundam/);
    assert.ok(menu(p, 'srw-oe') && menu(p, 'srw-y'));
  }
  assert.equal(base.tytul, 'Burning Gundam');
  assert.equal(JSON.parse(base.w_gre['srw-y']).profil, 'Burning Gundam');
  assert.equal(JSON.parse(base.w_gre['srw-oe']).profil, 'God Gundam');
  assert.match(menu(domon, 'srw-oe'), /Meikyo Shisui/);
  assert.match(menu(domon, 'srw-y'), /Potencjał L7/);
  const oe = /\{\{skrypt gra=srw-oe\n([\s\S]*?)\n\}\}/.exec(domon.body)[1];
  assert.doesNotMatch(oe, /Haze|Cross|Rain|A\. Advent/);
});
test('sześć pełnych profili maszyn, apostrof techniki Hyper Mode bez podwojenia', () => {
  for (const [slug, name] of [
    ['burning-gundam', 'God Gundam'], ['god-gundam-hyper-mode', 'G Gundam/Hyper (God Gundam/Hyper Mode)'],
    ['death-army', 'Death Army'], ['gundam-head', 'Gundam Head'], ['scopedog-standard', 'Scopedog'],
    ['lct-05-at-space-landing-craft', 'Landing Craft (LCT-05-AT Space Landing Craft)'],
  ]) {
    const p = bySlug.get(slug), data = JSON.parse(p.w_gre['srw-oe']);
    assert.equal(data.dostawa, 'dostawy/srw-oe/OE_5_7.md');
    assert.equal(data.profil, name);
    assert.deepEqual(rowKeys(data.dane), rowKeys(sourceProfile(name)), slug);
    assert.deepEqual(rowKeys(menu(p, 'srw-oe')), rowKeys(sourceProfile(name)), slug);
    assert.doesNotMatch(menu(p, 'srw-oe'), /^\|\s*(?:HP|EN|Mobilność|Pancerz)\s*\|/m);
  }
  const hyper = bySlug.get('god-gundam-hyper-mode');
  assert.match(JSON.parse(hyper.w_gre['srw-oe']).dane, /Chokyu Hao Den'eidan/);
  assert.match(hyper.body, /Chokyu Hao Den'eidan/);
  assert.ok(hyper.body.includes('[[burning-gundam|') && bySlug.get('burning-gundam').body.includes('[[god-gundam-hyper-mode|'));
  assert.deepEqual(hyper.piloci, ['domon-kasshu']);
  assert.ok(bySlug.get('domon-kasshu').mechy.includes(hyper.slug));
  assert.ok(!scene.mechy.includes(hyper.slug) && !episode.mechy.includes(hyper.slug), 'profil menu nie dowodzi osobnego wystawienia formy');
});
test('Domon, DG Cells i Pilot AT zachowują każdą komórkę swoich tabel', () => {
  const part = raw.split('#### Piloci i postacie w misji')[1].split('##### Postacie niebojowe')[0];
  for (const [slug, title] of [['domon-kasshu', 'Domon Kasshu'], ['dg-cells', 'DG Cells'], ['pilot-at', 'Pilot AT']]) {
    const source = part.split(`\n#### ${title}\n`)[1].split('\n---\n')[0];
    assert.deepEqual(rowKeys(menu(bySlug.get(slug), 'srw-oe')), rowKeys(source));
  }
});
test('standardowa eskorta nie zastępuje czterech typów Scopedogów z Odonu', () => {
  const heroes = ['scopedog-rsc-chirico', 'scopedog-rsc-gregore', 'scopedog-rsc-murza', 'scopedog-rsc-byman'];
  assert.deepEqual(pages.filter(p => p.slug.startsWith('scopedog-rsc-')).map(p => p.slug).sort(), [...heroes].sort());
  assert.match(bySlug.get('scopedog-rsc-gregore').body, /TC-RS\/M/);
  assert.deepEqual(bySlug.get('scopedog-standard').piloci, ['pilot-at']);
  for (const slug of heroes) assert.ok(!bySlug.get(slug).piloci.includes('pilot-at'));
  assert.deepEqual(bySlug.get('pilot-at').mechy, ['scopedog-standard']);
  assert.ok(!scene.postacie.includes('chirico-cuvie'));
});
test('motywy i finał odcinka 49 nie stają się nowym spotkaniem z Lamunessem ani globalnym zwycięstwem', () => {
  const url = 'https://gundam.fandom.com/wiki/God_Gundam%27s_Great_Triumph:_A_Hopeful_Future;_Ready,_Go!';
  for (const p of [scene, episode]) {
    assert.ok(p.zrodla.includes(url));
    assert.match(p.body, /odcinka 49/);
    assert.match(p.body, /Nie jest to ponowne rozegranie finału/);
  }
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.match(analysis, /nie został jeszcze znaleziony/);
  assert.match(analysis, /Nie należy rozciągać oczyszczenia asteroidy/);
  assert.ok(!scene.postacie.includes('hero-lamuness') && !scene.postacie.includes('rain-mikamura'));
  const motifs = (p, title) => p.body.split(title)[1].split('\n}}')[0].split('\n')
    .filter(l => l.startsWith('| ')).slice(1).map(l => l.split('|')[1].trim());
  const expected = motifs(scene, '## Wątki w scenie');
  assert.equal(expected.length, 6);
  const all = motifs(episode, '## Wątki fabularne'), start = all.indexOf(expected[0]);
  assert.deepEqual(all.slice(start, start + expected.length), expected);
});
