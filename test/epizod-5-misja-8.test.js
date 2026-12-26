/** OE 5-8: wierny dialog, przemiana a kapitulacja, kompletne formy i serie. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { normalizujTekst, sprawdzWiernoscSceny } from '../src/srw/registry.js';
import { stronyUczestnika, porownajZBaza, porownajZalogi, rekordBezOsoby } from '../tools/uczestnicy-dostaw.mjs';
const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const bytes = fs.readFileSync('dostawy/srw-oe/OE_5_8.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const delivered = raw.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi bojowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep005.md', 'utf8');
const scene = bySlug.get('srw-oe-ep5-niedobitki-klanu-mrocznego-smoka');
const episode = bySlug.get('srw-oe-ep5');
const rowKeys = text => text.split('\n').filter(l => l.startsWith('|')).map(l => l.split('|').map(c => c.trim()).join('|'));
const menu = page => [...page.body.matchAll(/\{\{menu gra=srw-oe\n([\s\S]*?)\n\}\}/g)]
  .find(m => m[1].includes('## Parametry'))?.[1];
const profiles = raw.split('#### Domyślne mechy i jednostki')[1].split('#### Piloci i postacie')[0];
const sourceProfile = name => profiles.split(`\n## ${name}\n`)[1].split('\n---\n')[0].trim();
const sourcePilot = name => raw.split('#### Piloci i postacie w misji')[1].split(`\n#### ${name}\n`)[1].split('\n---\n')[0];
const stages = ['Niedobitki Klanu Mrocznego Smoka', 'Oddział Mrocznego Smoka Galdena / Okręt flagowy', 'Piraci Mrocznego Smoka', 'Kapitulacja piratów', 'Oddział Mrocznego Smoka Galdena / Okręt flagowy'];
const chars = ['galden', 'zolnierz-mrocznego-smoka'];
const machines = ['dark-knight-steru', 'rune-knight-steru', 'dragon-escort', 'zolnierz-mrocznego-smoka-jednostka', 'zolnierz-smoka-gun'];

test('OE 5-8: oryginał bajtowy i archiwum wcześniejszych siedmiu misji niezmienione', () => {
  assert.equal(bytes.length, 20491);
  assert.equal(createHash('md5').update(bytes).digest('hex'), '449fac427866acccde6a29dbac9fe59b');
  assert.equal(createHash('sha256').update(bytes).digest('hex'), 'f8b7ced1b2f5d61353d6376ff2da76fb32bf26440f1ea88ab5c5095eb453863f');
  const prefix = archive.slice(0, archive.indexOf('\n## Niedobitki Klanu Mrocznego Smoka\n'));
  assert.equal(createHash('sha256').update(prefix).digest('hex'), '7e0f1474cf0c091307b1b044131a10668cace6bccbc79d208210ab61202a6bcc');
  assert.ok(archive.slice(prefix.length).startsWith(`\n${delivered}\n\n---\n`));
  assert.match(raw, /Dialogi bojowe — warunkowe i sytuacyjne/);
  assert.equal(scene.numer_sceny, '5-8');
  assert.equal(scene.epizod, episode.slug);
});
test('OE 5-8: pięć pełnych etapów z analizą i dwiema kotwicami okrętu flagowego', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, 5);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(delivered));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
  const mapping = scene.sekcje_analizy.map(line => line.split(' → '));
  assert.deepEqual(mapping.map(([, target]) => target), stages);
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.deepEqual([...analysis.matchAll(/^### (.+)$/gm)].map(m => m[1]), mapping.map(([title]) => title));
  assert.doesNotMatch(scene.body, /#### Dialogi bojowe/);
  const dialogue = text => [...text.matchAll(/^\*\*[^*]+?:\*\*.*$/gm)].map(m => m[0]);
  assert.deepEqual(dialogue(blocks.join('\n')), dialogue(delivered));
});
test('OE 5-8: skład sceny i agregat epizodu, seria tylko tam, gdzie podaje ją dostawa', () => {
  assert.deepEqual(scene.postacie, chars);
  assert.deepEqual(scene.mechy, machines);
  assert.ok(episode.serie.includes('ryu-knight'));
  for (const slug of [...chars, ...machines]) {
    const p = bySlug.get(slug);
    assert.ok((p.typ === 'postac' ? episode.postacie : episode.mechy).includes(slug));
    assert.deepEqual(p.gry, ['srw-oe']);
    assert.equal(p.seria ?? null, slug === chars[1] ? null : 'ryu-knight');
  }
  assert.equal(bySlug.get(chars[1]).pseudonim_w_grze['srw-oe'], 'Żołnierz Smoka');
  assert.deepEqual(stronyUczestnika('Żołnierz Smoka', 'srw-oe', pages, { typ: 'postac' }).map(p => p.slug), [chars[1]]);
  for (const report of [porownajZBaza({ strony: pages }), porownajZalogi({ strony: pages })]) {
    for (const value of Object.values(report)) if (Array.isArray(value)) assert.deepEqual(value, []);
  }
});
test('OE 5-8: pięć profili jednostek zachowuje każdą komórkę tabel', () => {
  for (const [slug, name] of [
    [machines[0], 'D.Steru/Dragon (Dark Knight Steru/Dark Dragon Form)'],
    [machines[1], 'R.Knight Steru (Rune Knight Steru)'],
    [machines[2], 'Dragon Escort (Okręt eskorty Mrocznego Smoka)'],
    [machines[3], 'Żołnierz Smoka (Żołnierz Mrocznego Smoka)'],
    [machines[4], 'Żołnierz Smoka (Żołnierz Mrocznego Smoka/Lot)'],
  ]) {
    const p = bySlug.get(slug), data = JSON.parse(p.w_gre['srw-oe']);
    assert.equal(data.dostawa, 'dostawy/srw-oe/OE_5_8.md');
    assert.equal(data.profil, name);
    assert.deepEqual(rowKeys(data.dane), rowKeys(sourceProfile(name)), slug);
    assert.deepEqual(rowKeys(menu(p).split('### Rekord bojowy żołnierza')[0]), rowKeys(sourceProfile(name)), slug);
    assert.doesNotMatch(menu(p), /^\|\s*(?:HP|EN|Mobilność|Pancerz)\s*\|/m);
  }
  assert.match(menu(bySlug.get(machines[0])), /Morale 120 lub więcej Pełne HP\/EN po zmianie klasy/);
  assert.match(menu(bySlug.get(machines[4])), /EN co turę\+4%/);
});
test('OE 5-8: obie pełne tabele pilotów oraz ten sam rekord bojowy w ciałach żołnierzy', () => {
  for (const [slug, name] of [[chars[0], 'Galden'], [chars[1], 'Żołnierz Mrocznego Smoka']]) {
    assert.deepEqual(rowKeys(menu(bySlug.get(slug))), rowKeys(sourcePilot(name)), slug);
  }
  for (const slug of machines.slice(3)) {
    assert.deepEqual(rowKeys(menu(bySlug.get(slug)).split('### Rekord bojowy żołnierza')[1]), rowKeys(sourcePilot('Żołnierz Mrocznego Smoka')));
  }
  assert.match(menu(bySlug.get('galden')), /Black Knight/);
  assert.match(menu(bySlug.get('galden')), /Skupienie/);
});
test('OE 5-8: Galden w obu klasach, żołnierz w okręcie, nie we własnym ciele', () => {
  assert.deepEqual(bySlug.get('galden').mechy, machines.slice(0, 2));
  for (const slug of machines.slice(0, 2)) assert.deepEqual(bySlug.get(slug).piloci, ['galden']);
  assert.deepEqual(bySlug.get(chars[1]).mechy, [machines[2]]);
  assert.deepEqual(bySlug.get(machines[2]).piloci, [chars[1]]);
  for (const slug of machines.slice(3)) assert.deepEqual(bySlug.get(slug).piloci, []);
  assert.equal(rekordBezOsoby('Żołnierz Mrocznego Smoka/Lot', 'Żołnierz Mrocznego Smoka'), true);
  assert.equal(rekordBezOsoby('Okręt eskorty Mrocznego Smoka', 'Żołnierz Mrocznego Smoka'), false);
  assert.equal(rekordBezOsoby('Dark Knight Steru/Dark Dragon Form', 'Galden'), false);
  assert.equal(rekordBezOsoby('Inna maszyna/Lot', 'Inna maszyna'), false, 'brak ogólnego skracania nazw maszyn');
  assert.match(bySlug.get(machines[2]).body, /nie utożsamiamy go automatycznie/);
});
test('OE 5-8: motywy i źródła w epizodzie; odcinki 51–52 nie stają się nową sceną z cesarzem', () => {
  for (const p of [scene, episode]) {
    for (const ep of [51, 52]) {
      assert.ok(p.zrodla.includes(`https://anime.astronerdboy.com/2007/12/haou-taikei-ryuu-knight-${ep}.html`));
      assert.match(p.body, new RegExp(`odcink[au] ${ep}`));
    }
  }
  const rows = (p, title) => p.body.split(title)[1].split(/\n## |\n\}\}/)[0].split('\n').filter(l => l.startsWith('| ')).slice(1);
  const expected = rows(scene, '## Wątki w scenie');
  assert.equal(expected.length, 6);
  assert.deepEqual(rows(episode, '## Wątki fabularne').slice(-6), expected);
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.match(analysis, /nie zostało jeszcze ujawnione/);
  assert.match(analysis, /nie jest zgodą na koronę/);
  assert.match(analysis, /Uznanie władzy nie jest jednak przyjęciem ideałów/);
  assert.ok(!scene.postacie.includes('domon-kasshu') && !scene.postacie.includes('hero-lamuness'));
  assert.ok(!scene.postacie.includes('adeu-waltham') && !episode.postacie.includes('adeu-waltham'),
    'Adeu z późniejszej listy uczestników 6-1 nie trafia wstecz do obsady 5-8');
});
test('OE 5-8: zdolności i warunki maszyn pochodzą w całości z menu, bez komentarza ekstraktora', () => {
  const diagnostic = '### Macierzyste zdolności maszyny\n\nBrak niezerowego przypisania w trzech polach macierzystych umiejętności maszyny. Nie wyklucza to efektów grupy, stosu, wyposażenia ani skryptów.\n\n';
  for (const slug of machines) {
    const p = bySlug.get(slug), data = JSON.parse(p.w_gre['srw-oe']);
    assert.equal(data.dane, sourceProfile(data.profil).replace(diagnostic, ''), slug);
    const body = menu(p).replace(/^\s*## Parametry\n\n/, '').split('### Rekord bojowy żołnierza')[0];
    assert.equal(normalizujTekst(body), normalizujTekst(data.dane), slug);
    assert.doesNotMatch(menu(p), /Brak niezerowego przypisania|skryptów/);
  }
});
