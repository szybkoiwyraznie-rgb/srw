/** OE 5-3: nowy wątek na Zi, bez dopowiadania spotkania z Connect ani losów Fiony. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { normalizujTekst, sprawdzWiernoscSceny } from '../src/srw/registry.js';
import { profileWGrze, stronyUczestnika } from '../tools/uczestnicy-dostaw.mjs';
import { plikiDostaw, ostatnieBlokiDuchow, ostatnieBlokiUmiejetnosci, ostatniePuleSP } from './helpers/komendy.js';

const pages = wczytajStrony();
const bySlug = new Map(pages.map((p) => [p.slug, p]));
const bytes = fs.readFileSync('dostawy/srw-oe/OE_5_3.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const extract = (text, end) => text.split('---\nSKRYPT\n---\n')[1].split(`\n---\n${end}\n---`)[0]
  .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
const delivered = extract(raw, 'UCZESTNICY');
const archive = fs.readFileSync('episodes/srw-oe/ep005.md', 'utf8');
const scene = bySlug.get('srw-oe-ep5-chlopiec-z-planety-zi');
const episode = bySlug.get('srw-oe-ep5');
const characters = ['van-flyheight', 'fiona-elisi-linette', 'zeke', 'irvine', 'moonbay', 'viola', 'pilot-zoida'];
const machines = ['shield-liger', 'command-wolf-black-upgraded', 'gustav-moonbay-special', 'molga', 'redler', 'redler-viola'];
const stages = ['Chłopiec z planety Zi', 'Pustkowie', 'Wartość Organoida', 'Bandyci',
  'Przebudzenie Shield Ligera', 'Odwrót bandytów', 'Pustkowie — po bitwie', 'Wspólny wymarsz'];

test('OE_5_3.md pozostaje bajt w bajt, a archiwum zawiera wszystkie trzy misje bez zmiany poprzednich', () => {
  assert.equal(bytes.length, 26947);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), '034c0eb02a36a963664fd1a57dd39a24dd2fe9aae2d9534925fa4fd3bb09c048');
  const first = extract(fs.readFileSync('dostawy/srw-oe/dostawa_5_1.txt', 'utf8').replace(/\r\n/g, '\n'), 'UCZESTNICY');
  const second = extract(fs.readFileSync('dostawy/srw-oe/OE_5_2.txt', 'utf8').replace(/\r\n/g, '\n'), 'DEPLOYMENT');
  assert.ok(archive.startsWith(`# Super Robot Wars OE — Epizod 5\n\n---\n\n${first}\n\n---\n\n${second}\n\n---\n\n${delivered}\n\n---\n`));
  assert.equal(fs.existsSync('google_drive'), false);
  assert.equal(scene.epizod, episode.slug);
  assert.equal(scene.numer_sceny, '5-3');
});

test('pełny skrypt 5-3 i osiem etapów analizy, także kwestie sytuacyjne bez nagłówka redakcyjnego', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map((m) => m[1]);
  assert.equal(blocks.length, 8);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(delivered));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
  assert.ok(blocks[4].includes('**Pilot Zoida:** Cholera... System bojowy mi się zawiesił!'));
  assert.ok(blocks.at(-1).endsWith('**Zeke:** Groooooo.'));
  assert.ok(!blocks.join('\n').includes('Dialogi warunkowe'));
  const map = scene.sekcje_analizy.map((line) => line.split(' → '));
  assert.deepEqual(map.map(([, target]) => target), stages);
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.deepEqual([...analysis.matchAll(/^### (.+)$/gm)].map((m) => m[1]), map.map(([heading]) => heading));
});

test('obsada 5-3: pełne załogi i siedem postaci, Zeke bez zmyślonego profilu pilota', () => {
  assert.deepEqual(scene.postacie, characters);
  assert.deepEqual(scene.mechy, machines);
  const crews = {
    'shield-liger': ['van-flyheight', 'fiona-elisi-linette'],
    'command-wolf-black-upgraded': ['irvine'],
    'gustav-moonbay-special': ['moonbay'],
    molga: ['pilot-zoida'], redler: ['pilot-zoida'], 'redler-viola': ['viola'],
  };
  for (const [slug, crew] of Object.entries(crews)) {
    assert.deepEqual(bySlug.get(slug).piloci, slug === 'molga' ? [...crew, 'zolnierz-guylos'] : crew);
    assert.ok(episode.mechy.includes(slug));
    for (const pilot of crew) assert.ok(bySlug.get(pilot).mechy.includes(slug));
  }
  for (const slug of [...characters, ...machines]) {
    const p = bySlug.get(slug);
    assert.ok(p.gry.includes('srw-oe'));
    if (slug !== 'pilot-zoida') assert.equal(p.seria, 'zoids-chaotic-century');
    if (characters.includes(slug)) assert.ok(episode.postacie.includes(slug));
  }
  assert.equal(bySlug.get('pilot-zoida').seria, undefined, 'dostawa nie podaje słownikowej serii');
  assert.equal(bySlug.get('fiona-elisi-linette').tytul, 'Fiona Elisi Linette');
  assert.equal(bySlug.get('zeke').typ, 'postac');
  assert.deepEqual(bySlug.get('zeke').mechy, []);
  assert.doesNotMatch(bySlug.get('zeke').body, /## Parametry|Pula SP|Komendy Ducha/);
});

test('pełne sześć profili uzbrojenia: osobne malowania Redlera, bez uśredniania', () => {
  const names = {
    'command-wolf-black-upgraded': ['Command Wolf (Command Wolf/Black/Upgraded)'],
    'gustav-moonbay-special': ['Gustav MS (Gustav/Moonbay Special)'],
    molga: ['Molga'], redler: ['Redler'], 'redler-viola': ['Redler (Redler (Viola))'], 'shield-liger': ['Shield Liger'],
  };
  for (const [slug, profiles] of Object.entries(names)) {
    const p = bySlug.get(slug);
    assert.deepEqual(profileWGrze(p, 'srw-oe'), profiles);
    const records = [p.w_gre['srw-oe'], ...(p.w_gre_dodatkowe ?? [])].map(JSON.parse);
    for (const record of records) {
      const source = raw.split(`\n## ${record.profil}\n`)[1].split('\n---\n')[0].trim();
      assert.equal(record.dostawa, 'dostawy/srw-oe/OE_5_3.md');
      assert.equal(record.dane, source);
      assert.ok(p.body.includes(source), `${slug}: pełny blok w treści`);
    }
  }
  const redler = bySlug.get('redler');
  assert.equal(pages.filter((p) => p.typ === 'mech' && p.tytul.startsWith('Redler')).length, 2);
  assert.deepEqual(stronyUczestnika('Redler (Viola)', 'srw-oe', pages, { typ: 'mech' }).map((p) => p.slug), ['redler-viola']);
  const viola = bySlug.get('redler-viola');
  assert.equal(redler.w_gre_dodatkowe, undefined);
  assert.equal(viola.w_gre_dodatkowe, undefined);
  assert.deepEqual(bySlug.get('viola').mechy, ['redler-viola']);
  assert.deepEqual(bySlug.get('pilot-zoida').mechy, ['molga', 'redler']);
  assert.match(redler.body, /\[\[redler-viola\|/);
  assert.match(viola.body, /\[\[redler\|/);
  assert.match(viola.body, /inne malowanie/);
  assert.match(JSON.parse(redler.w_gre['srw-oe']).dane, /1200/);
  assert.match(JSON.parse(viola.w_gre['srw-oe']).dane, /2400/);
  assert.match(bySlug.get('shield-liger').body, /Fuzja z Org\./);
  assert.match(bySlug.get('gustav-moonbay-special').body, /Zaopatrzenie EN/);
});

test('nowy format nazwy OE_5_3.md uczestniczy w kontroli najnowszych tabel pilotów', () => {
  const files = plikiDostaw();
  assert.ok(files.indexOf('dostawa_5_1.txt') < files.indexOf('OE_5_2.txt'));
  assert.ok(files.indexOf('OE_5_2.txt') < files.indexOf('OE_5_3.md'));
  for (const name of ['Van Flyheight', 'Irvine', 'Moonbay', 'Fiona Elisi Linette']) {
    assert.ok(files.indexOf(ostatnieBlokiDuchow().get(name).plik) >= files.indexOf('OE_5_3.md')); // 6-5 powtarza te same tabele
  }
  for (const name of ['Van Flyheight', 'Irvine', 'Moonbay', 'Viola', 'Pilot Zoida']) {
    assert.ok(files.indexOf(ostatnieBlokiUmiejetnosci().get(name).plik) >= files.indexOf('OE_5_3.md'));
    const source = raw.split(`\n#### ${name}\n`)[1].split('\n---\n')[0].trim();
    const page = pages.find((p) => p.typ === 'postac' && p.tytul === name);
    for (const row of source.split('\n').filter((line) => line.startsWith('|'))) {
      assert.ok(page.body.includes(row), `${name}: wiersz parametrów/umiejętności ${row}`);
    }
  }
  assert.equal(ostatniePuleSP().get('Fiona Elisi Linette').sp, 80);
  assert.match(bySlug.get('fiona-elisi-linette').body, /\*\*Pula SP:\*\* \*\*80\*\*/);
});

test('nawiązania 5-3 do odcinków 1, 2, 3 i 5 są sprawdzone, a epizod zachowuje kolejność wątków', () => {
  const titles = ['The Boy From Planet Zi', 'The Mysterious Fiona', 'Memory', 'Sleeper Trap'];
  for (const [i, n] of [1, 2, 3, 5].entries()) {
    const url = `https://zoids.fandom.com/wiki/Zoids:_Chaotic_Century_Episode_${n}`;
    for (const p of [scene, episode]) {
      assert.ok(p.zrodla.includes(url));
      assert.ok(p.body.includes(titles[i]));
    }
  }
  const motifs = (body, header) => body.split(header)[1].split('\n}}')[0].split('\n')
    .filter((line) => line.startsWith('| ')).slice(1).map((line) => line.split('|')[1].trim());
  const added = motifs(scene.body, '## Wątki w scenie');
  assert.equal(added.length, 6);
  assert.deepEqual(motifs(episode.body, '## Wątki fabularne').slice(15, 21), added);
});

test('granica fabuły: wybór podróży, nie spotkanie z Connect, odzyskanie pamięci ani sojusz Violi', () => {
  for (const slug of ['planeta-zi', 'zoidy', 'organoid']) {
    assert.ok(scene.pojecia.includes(slug));
    assert.ok(episode.pojecia.includes(slug));
    assert.match(bySlug.get(slug).body, /\[\[srw-oe-ep5-chlopiec-z-planety-zi\|/);
  }
  assert.doesNotMatch(scene.body, /Zoid Eve/); // nazwa pojawia się dopiero w 6-5
  const newPages = [...characters, ...machines, 'planeta-zi', 'zoidy', 'organoid'];
  for (const slug of newPages) {
    assert.doesNotMatch(bySlug.get(slug).body, /Viola \(Ally\)|Ancient Zoidian|Blade Liger|Death Saurer/);
    assert.ok(!bySlug.get('srw-oe-ep5-brama-warp').postacie.includes(slug));
  }
  assert.match(bySlug.get('fiona-elisi-linette').body, /Pamięta jedynie swoje imię/);
  assert.match(bySlug.get('viola').body, /nakazuje odwrót/);
  assert.match(episode.body, /Nie dochodzi jeszcze do spotkania z Connect Force/);
  assert.match(scene.body, /nie oglądamy jeszcze tego pożegnania/);
  const series = bySlug.get('zoids-chaotic-century');
  for (const slug of [...characters, ...machines]) assert.ok(series.body.includes(`[[${slug}|`));
});
