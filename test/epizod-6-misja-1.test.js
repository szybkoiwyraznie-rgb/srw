/** OE 6-1: pełny początek epizodu 6, bez domyślania końca walk na powierzchni. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { normalizujTekst, sprawdzWiernoscSceny } from '../src/srw/registry.js';
import { porownajZBaza, porownajZalogi, stronyUczestnika } from '../tools/uczestnicy-dostaw.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const bytes = fs.readFileSync('dostawy/srw-oe/OE_6_1.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const script = raw.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep006.md', 'utf8');
const scene = bySlug.get('srw-oe-ep6-macross-frontier');
const episode = bySlug.get('srw-oe-ep6');
const hash = text => createHash('sha256').update(text).digest('hex');
const stages = ['Ep. 6 Macross Frontier', 'Macross Quarter / Mostek', 'Stacja Connect / Układ Frontier', 'Wezwanie ze stolicy', 'Ranka i Sheryl', 'Grados w układzie Frontier', 'Bitwa na orbicie', 'Okręt Gradosu próbuje się wycofać', "Przybycie Gablae'a", "Po odwrocie Gablae'a", 'Ratowanie ocalałych'];
const chars = ['adeu-waltham', 'alan-igor', 'albatro-null-eiji-asuka', 'asuma-shinohara', 'bright-noa', 'himari-yaegaki', 'isao-ota', 'kanuka-clancy', 'kiichi-goto', 'koji-kabuto', 'luca-angeloni', 'maria-shiratori', 'masaki-andoh', 'michael-blanc', 'mikiyasu-shinshi', 'mina-roshan', 'monica-lang', 'noa-izumi', 'ozma-lee', 'ram-hoa', 'ranka-lee', 'rei', 'sara-yuki', 'seishiro', 'sheryl-nome', 'shigeo-shiba', 'shinobu-fujiwara', 'alto-saotome', 'jeffrey-wilder', 'catherine-glass', 'bobby-margot', 'zolnierz-gradosu', 'oficer-gradosu', 'zolnierz-balarantu', 'gavlet-gablae', 'eledore-massis', 'kai-shiden'];
const machines = ['macross-quarter', 'vf-25f-messiah', 'bat-shu', 'braver', 'fatty', 'fatty-na-okrety', 'lotniskowiec-gradosu', 'white-base'];
const profilePart = raw.split('#### Domyślne mechy i jednostki')[1].split('#### Piloci i postacie')[0];
const pilotPart = raw.split('#### Piloci i postacie w misji')[1].split('*Postacie wypowiadające')[0];
const sourceProfile = name => profilePart.split(`\n## ${name}\n`)[1].split('\n---\n')[0].trim();
const sourcePilot = name => pilotPart.split(`\n#### ${name}\n`)[1].split('\n---\n')[0].trim();
// Starsze, identyczne tabele zachowują pierwotną proweniencję i formatowanie.
const plain = text => text.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1').replace(/[\\*']/g, '').replace(/\s+/g, ' ').trim();
const rows = text => text.split('\n').filter(l => l.startsWith('|') && !/^\|[\s|:-]+\|$/.test(l)).map(l => l.split('|').map(plain).join('|'));
const profileRecords = slug => [...Object.values(bySlug.get(slug).w_gre ?? {}), ...(bySlug.get(slug).w_gre_dodatkowe ?? [])].map(JSON.parse);
const menu = slug => [...bySlug.get(slug).body.matchAll(/\{\{menu gra=srw-oe\n([\s\S]*?)\n\}\}/g)].filter(m => /## Parametry/.test(m[1])).map(m => m[1]);

test('OE 6-1: dostawa po zatwierdzonej korekcie Bobby’ego i nietykalne wcześniejsze archiwa', () => {
  assert.equal(bytes.length, 36362);
  assert.equal(createHash('md5').update(bytes).digest('hex'), 'fa694696986796c5611d44dbe918fa0c');
  assert.equal(hash(bytes), '9aa04e065b2920a7e51fea9ea6930026b4ca50d6b192624340eec00807a0e692');
  // Jedyna zmiana w dostawie i archiwach na wyraźne polecenie właściciela.
  const bobby = '**Bobby:** Gdybym aż tak to sknocił, statek byłby już w kawałkach.';
  for (const text of [raw, archive, scene.body]) {
    assert.equal(text.split(bobby).length - 1, 1);
    assert.ok(!text.includes('Gdybym aż tak to sknociła'));
  }
  assert.match(raw, /DL206_11/);
  assert.equal(scene.numer_sceny, '6-1');
  assert.equal(scene.epizod, episode.slug);
  assert.equal(episode.numer, 6);
  assert.equal(episode.skrypt, 'episodes/srw-oe/ep006.md');
  assert.ok(archive.startsWith(`# Super Robot Wars OE — Epizod 6\n\n---\n\n${script}\n\n---\n`));
  const previous = {
    'srw-oe/ep000': 'eb0e7664ce239b89bad5b868dade916b70b63c4bab129d68a987c5529735472c',
    'srw-oe/ep001': '6aa635eb54faed7d1fa07269d887a9a890ecdc1089f1f40898e0992926befb2a',
    'srw-oe/ep002': '64e7e7130b0c26c535e8f6cb36c4d6f243362848106e79529c1a83d4f28cc0bc',
    'srw-oe/ep003': '40930bec01e3e7f2ca2cda1fb94c36bbbf782b2354a34396bdc30da172f6f8c8',
    'srw-oe/ep004': '53a602a04c95fe273351a1c24fcccb94722a79eb45306dfd8e8f7c4280cb96cc',
    'srw-oe/ep005': '88a247051723084073feffd8c997da0e18d61bc7e63a5a7944a18e34e5c46ffe',
    'srw-y/ep001': '87010e1d93af6c696b728d056cb73e29cb5032d10bdf2bf9d42b240658047d2b',
  };
  for (const [file, sha] of Object.entries(previous)) assert.equal(hash(fs.readFileSync(`episodes/${file}.md`)), sha, file);
});
test('OE 6-1: jedenaście pełnych etapów, każda kwestia i osobna kotwica analizy', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, stages.length);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(script));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
  const speech = text => [...text.matchAll(/^\*\*[^*]+?:\*\*.*$/gm)].map(m => m[0]);
  assert.deepEqual(speech(blocks.join('\n')), speech(raw.split('---\nUCZESTNICY')[0]));
  assert.match(raw, /#### Dialogi warunkowe/);
  assert.doesNotMatch(scene.body, /#### Dialogi warunkowe/);
  assert.doesNotMatch(archive, /#### Dialogi warunkowe/);
  const map = scene.sekcje_analizy.map(line => line.split(' → '));
  assert.deepEqual(map.map(([, target]) => target), stages);
  assert.deepEqual([...scene.body.split('## Analiza')[1].split('\n}}')[0].matchAll(/^### (.+)$/gm)].map(m => m[1]), map.map(([title]) => title));
  assert.equal((blocks.join('\n').match(/Wiedziałem, że żołnierza się nie przekona/g) ?? []).length, 2, 'powtórzone wymiany Eijiego nie są deduplikowane');
});
test('OE 6-1: komplet obsady, Michael zamiast Michela Ninoricha, nowe postacie bez zgadywanych maszyn', () => {
  assert.deepEqual(scene.postacie, chars);
  assert.ok(chars.every(slug => episode.postacie.includes(slug)));
  assert.deepEqual(scene.mechy, machines);
  assert.ok(machines.every(slug => episode.mechy.includes(slug)));
  assert.ok(!scene.postacie.includes('michel-ninorich'));
  assert.ok(scene.postacie.includes('eledore-massis') && scene.postacie.includes('kai-shiden'), 'mówcy spoza dodatku też są obecni');
  for (const name of [...raw.matchAll(/^- (.+) — seria: (.+)$/gm)]) {
    const hits = stronyUczestnika(name[1], 'srw-oe', pages, { typ: 'postac' });
    assert.equal(hits.length, 1, name[1]);
    assert.ok(scene.postacie.includes(hits[0].slug));
    const series = pages.find(p => p.typ === 'seria' && p.tytul === name[2]);
    assert.equal(hits[0].seria, series.slug, name[1]);
  }
  assert.equal(bySlug.get('gavlet-gablae').seria, 'heavy-metal-l-gaim');
  assert.equal(bySlug.get('zolnierz-balarantu').seria, undefined);
  for (const slug of ['ozma-lee', 'ranka-lee', 'sheryl-nome', 'adeu-waltham']) assert.deepEqual(bySlug.get(slug).mechy, []);
  assert.ok(!bySlug.get('srw-oe-ep5').postacie.includes('adeu-waltham'), 'lista 6-1 nie zmienia historycznej obsady');
});
test('OE 6-1: siedem pełnych profili jednostek w metadanych i renderowanych tabelach', () => {
  for (const [slug, name] of [
    ['bat-shu', 'Bat-Shu (Bat-Shu/Strong)'], ['braver', 'Braver'], ['fatty', 'Fatty'],
    ['fatty-na-okrety', 'Fatty (Fatty/Na okręty)'], ['lotniskowiec-gradosu', 'Lotniskowiec (Nowy gigantyczny lotniskowiec Grados)'],
    ['macross-quarter', 'M.Quarter/Fort (Macross Quarter (forteca))'], ['vf-25f-messiah', 'VF-25F (F) (VF-25F Messiah/Fighter)'],
  ]) {
    const expected = sourceProfile(name);
    // OE 6-4 dopisuje wyłącznie czwarty wiersz Śpiewu; starsze trzy bronie nadal identyczne.
    const historicalRows = actual => slug === 'macross-quarter' ? rows(actual).slice(0, rows(expected).length) : rows(actual);
    const data = profileRecords(slug).find(p => historicalRows(p.dane).join('\n') === rows(expected).join('\n'));
    assert.ok(data, `${slug}: żadna komórka nie może zniknąć ani zmienić wartości`);
    assert.ok(menu(slug).some(section => historicalRows(section).join('\n') === rows(expected).join('\n')), `${slug}: pełna tabela na stronie`);
    const { html } = renderMarkdown(bySlug.get(slug).body);
    const weapons = [...expected.matchAll(/^\|\s*\d+\s*\|\s*([^|]+?)\s*\|/gm)].map(m => m[1].trim());
    for (const weapon of weapons) assert.ok(html.includes(`<td>${weapon}</td>`), `${slug}: ${weapon}`);
    assert.doesNotMatch(data.dane, /Brak niezerowego przypisania/);
  }
});
test('OE 6-1: Bat-Shu ma dwa komplety pod różnymi pilotami, Fatty dwa osobne uzbrojenia', () => {
  const bat = bySlug.get('bat-shu');
  assert.equal(bat.tytul, 'Bat-Shu');
  assert.deepEqual(bat.piloci, ['zolnierz-posaydala', 'gavlet-gablae']);
  assert.ok(bySlug.get('gavlet-gablae').mechy.includes(bat.slug));
  assert.equal(profileRecords('bat-shu').length, 2);
  assert.match(menu('bat-shu')[0], /Energy Bomber\s*\|\s*1500/);
  assert.doesNotMatch(menu('bat-shu')[0], /Buster Launcher\/M/);
  assert.match(menu('bat-shu')[1], /Buster Launcher\/M\s*\|\s*3100/);
  assert.match(menu('bat-shu')[1], /Garda/);
  assert.equal(profileRecords('bat-shu')[1].dostawa, 'dostawy/srw-oe/OE_6_1.md');
  assert.equal(bySlug.has('bat-shu-strong'), false, 'Strong nie jest nową formą modelu');
  assert.match(menu('fatty')[0], /Catapult Launcher/);
  assert.doesNotMatch(menu('fatty')[0], /Hard Bread Gun/);
  assert.match(menu('fatty-na-okrety')[0], /Hard Bread Gun\/Na okręty/);
  assert.doesNotMatch(menu('fatty-na-okrety')[0], /Catapult Launcher/);
  assert.equal(bySlug.get('fatty-na-okrety').tytul, 'Fatty/Na okręty');
  assert.ok(['fatty', 'fatty-na-okrety'].every(slug => bySlug.get('zolnierz-balarantu').mechy.includes(slug)));
  assert.equal(pages.filter(p => p.typ === 'mech' && ['fatty', 'fatty-na-okrety'].includes(p.slug)).length, 2, 'powtórzone Entry ID nie tworzą kolejnych mechów');
  for (const slug of ['fatty', 'fatty-na-okrety']) assert.deepEqual(bySlug.get(slug).piloci, ['zolnierz-balarantu']);
  for (const report of [porownajZBaza({ strony: pages }), porownajZalogi({ strony: pages })]) {
    for (const value of Object.values(report)) if (Array.isArray(value)) assert.deepEqual(value, []);
  }
});
test('OE 6-1: osiem kart pilotów zachowuje wartości, komendy i umiejętności', () => {
  for (const [slug, name] of [['alto-saotome', 'Alto Saotome'], ['jeffrey-wilder', 'Jeffrey Wilder'],
    ['catherine-glass', 'Catherine Glass'], ['bobby-margot', 'Bobby Margot'], ['zolnierz-gradosu', 'Żołnierz Gradosu'],
    ['oficer-gradosu', 'Oficer Gradosu'], ['zolnierz-balarantu', 'Żołnierz Balarantu'], ['gavlet-gablae', 'Gavlet Gablae']]) {
    assert.deepEqual(rows(menu(slug).join('\n')), rows(sourcePilot(name)), slug);
  }
  for (const slug of ['catherine-glass', 'bobby-margot']) assert.match(menu(slug).join('\n'), /50/, `${slug}: pula SP podpilota`);
  assert.deepEqual(bySlug.get('macross-quarter').piloci, ['jeffrey-wilder', 'bobby-margot', 'catherine-glass']);
});
test('OE 6-1: granice ustaleń i nawiązania do odcinków 7 oraz 25, bez wymyślonego finału', () => {
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.match(analysis, /nie pokazane odnalezienie/);
  assert.match(analysis, /nie rozstrzyga jego indywidualnego losu/);
  assert.match(analysis, /nie kapitulacją ani śmiercią/);
  assert.match(analysis, /Nie jest to jeszcze meldunek o zakończeniu walk lądowych/);
  assert.match(scene.body, /odcinka 25 „The Sound Of You”/);
  assert.match(scene.body, /odcinek 7 „First Attack”/);
  assert.match(scene.body, /nie ta sama operacja ani koncert pożegnalny/);
  assert.ok(scene.zrodla.includes('https://en.wikipedia.org/wiki/List_of_Macross_Frontier_episodes'));
  assert.ok(scene.pojecia.includes('stacja-connect-frontier'));
  assert.ok(!scene.pojecia.includes('stacja-connect'), 'stacja przy Ziemi nie jest stacją we Frontier');
  for (const slug of ['ark-ship', 'brama-warp', 'eskadra-skull', 'grados', 'balarant', 'connect-force']) assert.match(bySlug.get(slug).body, /\[\[srw-oe-ep6-macross-frontier\|/);
  const rawGallery = p => [...p.body.matchAll(/!\[[^\n]+/g)].map(m => m[0]);
  assert.equal(rawGallery(bySlug.get('bat-shu')).length, 2, 'istniejąca galeria pozostaje nienaruszona');
});
