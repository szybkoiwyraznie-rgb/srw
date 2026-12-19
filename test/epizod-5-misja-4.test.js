/** OE 5-4: Odon, cztery odrębne maszyny i otwarta przyszłość czwórki. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { sprawdzWiernoscSceny, normalizujTekst } from '../src/srw/registry.js';
import { profileWGrze } from '../tools/uczestnicy-dostaw.mjs';

const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const bytes = fs.readFileSync('dostawy/srw-oe/OE_5_4.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const delivered = raw.split('--- SKRYPT ---')[1].split('--- UCZESTNICY ---')[0]
  .replace(/^#### Dialogi sytuacyjne[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep005.md', 'utf8');
const scene = bySlug.get('srw-oe-ep5-zrodla-ambicji');
const episode = bySlug.get('srw-oe-ep5');
const mechs = ['scopedog-rsc-chirico', 'scopedog-rsc-gregore', 'scopedog-rsc-murza', 'scopedog-rsc-byman', 'turret'];
const crew = ['chirico-cuvie', 'gregore-garosh', 'murza-melym', 'byman-hagard', 'zolnierz-red-shoulder', 'zolnierz-red-shoulder'];
const stages = ['Źródła ambicji', 'Baza Odon', 'Baza Odon / Opuszczony magazyn', 'Baza Odon / Centrum kontroli',
  'Baza Odon / Opuszczony magazyn', 'Baza Odon / Hangar AT', 'Wydostanie się z bazy', 'Rozkaz Pailsena',
  'Baza Odon', 'Czterej ludzie, którzy oszukali śmierć', 'W następnym odcinku — Rozdział 2'];

test('surowa dostawa 5-4 bez zmiany bajtów, starsze misje bez zmiany ani usunięcia', () => {
  assert.equal(bytes.length, 31449);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), '8a5fbdf3550acf7a5bb1d5d459efa94d9ef4f280b6807de5c55b9d99cc18ec47');
  const prefix = archive.slice(0, archive.indexOf('\n## Źródła ambicji\n'));
  assert.equal(createHash('sha256').update(prefix).digest('hex'), '096cb10ea42d5aa1160788a904521c4eb312db89b4ba7211eb04a2ccd15228ae');
  assert.ok(archive.slice(prefix.length).startsWith(`\n${delivered}\n\n---\n`));
  assert.equal(scene.numer_sceny, '5-4');
  assert.equal(scene.epizod, episode.slug);
});

test('jedenaście etapów skryptu i analizy, powtórzone lokacje zachowują kolejność', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, stages.length);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(delivered));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
  assert.doesNotMatch(blocks.join('\n'), /Dialogi sytuacyjne/);
  const mapping = scene.sekcje_analizy.map(line => line.split(' → '));
  assert.deepEqual(mapping.map(([, target]) => target), stages);
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.deepEqual([...analysis.matchAll(/^### (.+)$/gm)].map(m => m[1]), mapping.map(([heading]) => heading));
  assert.match(blocks[5], /\*\*Murza:\*\* Cholera! Nie zdechnę w takim miejscu!/);
});

test('wszystkie Scopedogi mają własne profile, kompletną wzajemną załogę i odsyłacze', () => {
  assert.deepEqual(scene.mechy, mechs);
  for (const [i, slug] of mechs.slice(0, 4).entries()) {
    const mech = bySlug.get(slug);
    assert.deepEqual(mech.piloci, i < 2 ? [crew[i], 'zolnierz-red-shoulder'] : [crew[i]]);
    assert.ok(bySlug.get(crew[i]).mechy.includes(slug));
    assert.equal(mech.seria, 'votoms-red-shoulder-document');
    const profile = JSON.parse(mech.w_gre['srw-oe']);
    assert.equal(profile.dostawa, 'dostawy/srw-oe/OE_5_4.md');
    assert.ok(raw.includes(`## ${profile.profil}\n`));
    assert.ok(episode.mechy.includes(slug));
    // Pełne wiersze uzbrojenia, także kontynuacje efektów, pozostają widoczne.
    const source = raw.split(`\n## ${profile.profil}\n`)[1].split('\n---\n')[0];
    for (const row of source.split('\n').filter(l => l.startsWith('|'))) assert.ok(mech.body.includes(row), `${slug}: ${row}`);
    assert.equal(profileWGrze(mech, 'srw-oe').length, i < 2 ? 2 : 1);
    for (const other of mechs.slice(0, 4).filter(m => m !== slug)) assert.ok(mech.body.includes(`[[${other}|`));
    if (i < 4) {
      assert.match(mech.body, /Oddział Gregore'a/);
      assert.match(mech.body, /Zdolność stanu grupy \(warunkowa, nie przypisanie macierzyste\)/);
      assert.doesNotMatch(mech.body, /### Macierzyste zdolności maszyny/);
    }
  }
  assert.equal(bySlug.has('scopedog'), false, 'bez generycznej strony rodziny');
  assert.match(bySlug.get('scopedog-rsc-byman').body, /Zaopatrzenie EN/);
  assert.match(bySlug.get('scopedog-rsc-murza').body, /Naprawa/);
  assert.match(bySlug.get('scopedog-rsc-chirico').body, /Assault Combat/);
  assert.match(bySlug.get('scopedog-rsc-gregore').body, /Atak MAP/);
});

test('wieżyczka aktualizuje istniejącą stronę, SI nie staje się jej załogą', () => {
  const turret = bySlug.get('turret');
  assert.equal(JSON.parse(turret.w_gre['srw-oe']).dostawa, 'dostawy/srw-oe/OE_5_4.md');
  assert.deepEqual(turret.piloci, []);
  assert.equal(turret.seria, undefined);
  assert.ok(!bySlug.get('control-ai').mechy.includes('turret'));
  assert.match(turret.body, /Turret\.png/);
  assert.match(turret.body, /Obiekt stały/);
  assert.match(bySlug.get('control-ai').body, /srw-oe-ep5-zrodla-ambicji/);
  assert.deepEqual(scene.postacie, [...crew.slice(0, 4), 'inge-riemann', 'yoran-pailsen', 'zolnierz-red-shoulder', 'oficer-gilgameshu', 'control-ai']);
  assert.doesNotMatch(scene.body, /13 (?:wrogów|przeciwników)|8 (?:wrogów|przeciwników)/, 'alternatywne Entry ID nie są liczbą równoczesnych przeciwników');
});

test('parametry czterech pilotów oraz teoria Pailsena bez uznania awansu fabularnego za dokonany', () => {
  for (const slug of crew.slice(0, 4)) {
    const page = bySlug.get(slug);
    const source = raw.split(`\n#### ${page.tytul}\n`)[1].split(/\n---\n|\n#### /)[0];
    assert.match(page.body, /### Komendy Ducha/);
    assert.match(page.body, /### Umiejętności pilota/);
    for (const row of source.split('\n').filter(l => /^\|\s*\*\*/.test(l))) assert.ok(page.body.includes(row));
  }
  assert.equal(bySlug.get('chirico-cuvie').seria, 'votoms');
  for (const slug of crew.slice(1, 4)) assert.equal(bySlug.get(slug).seria, 'votoms-red-shoulder-document');
  assert.match(bySlug.get('chirico-cuvie').body, /flaga 0x461 = 1/);
  assert.match(bySlug.get('chirico-cuvie').body, /nie oznacza, że awans już nastąpił/);
  for (const slug of ['inge-riemann', 'yoran-pailsen', 'oficer-gilgameshu']) assert.doesNotMatch(bySlug.get(slug).body, /## Parametry/);
});

test('Odon zachowuje istniejące mocarstwa i ich wcześniejsze wystąpienia, nie tworzy dubletów', () => {
  assert.equal(bySlug.has('gilgamesh'), false);
  assert.equal(pages.filter(p => p.tytul === 'Związek Gilgamesh').length, 1);
  for (const slug of ['balarant', 'zwiazek-gilgamesh']) {
    assert.match(bySlug.get(slug).body, /srw-oe-ep4-atak-na-okret-gradosu/);
    assert.match(bySlug.get(slug).body, /srw-oe-ep5-zrodla-ambicji/);
    assert.ok(scene.pojecia.includes(slug));
  }
  assert.match(bySlug.get('balarant').body, /ukraść \[\[brama-warp\|bramę warp\]\]/);
  for (const slug of scene.pojecia) assert.ok(episode.pojecia.includes(slug));
});

test('nawiązanie do pojedynczej OVA, Sunsa i rozdział 2 pozostają zapowiedziami', () => {
  for (const p of [scene, episode]) {
    assert.ok(p.zrodla.includes('https://www.animenewsnetwork.com/encyclopedia/anime.php?id=6971'));
    assert.match(p.body, /jednoodcinkowej OVA/);
    assert.match(p.body, /Roots of Ambition/);
  }
  const analysis = scene.body.split('## Analiza')[1];
  assert.match(analysis, /to zamiar, nie pokazana realizacja/);
  assert.match(analysis, /nie pokazuje takiego spotkania/);
  assert.match(analysis, /nie kolejna misja/);
  const fresh = [...new Set([...crew, 'inge-riemann', 'yoran-pailsen', ...mechs.slice(0, 4)])];
  for (const slug of fresh) assert.doesNotMatch(bySlug.get(slug).body, /Fyana|Virgil Carson|Wiseman|Perfect Soldier/);
  assert.match(bySlug.get('anomalny-ocalaly').body, /Według niego/);
});

test('korekta właściciela: tylko cztery typy, TC-RS to Chirico, a TC-RS/M to Gregore', () => {
  assert.deepEqual(pages.filter(p => p.typ === 'mech' && p.slug.startsWith('scopedog-rsc-')).map(p => p.slug).sort(), mechs.slice(0, 4).sort());
  const pairs = [
    ['scopedog-tc-rs', 'scopedog-rsc-chirico', 'Scopedog TC-RS', 'Chirico'],
    ['scopedog-tc-rs-m', 'scopedog-rsc-gregore', 'Scopedog TC-RS (Scopedog TC-RS/M)', 'Gregore'],
  ];
  for (const [old, slug, profile, name] of pairs) {
    assert.equal(bySlug.has(old), false, 'bez dodatkowego typu dla żołnierzy');
    const mech = bySlug.get(slug);
    const additional = JSON.parse(mech.w_gre_dodatkowe[0]);
    assert.equal(additional.gra, 'srw-oe');
    assert.equal(additional.dostawa, 'dostawy/srw-oe/OE_5_4.md');
    assert.equal(additional.profil, profile);
    assert.match(mech.body, new RegExp(`## Parametry — ${name}`));
    const enemySection = mech.body.split('## Parametry — Żołnierz Red Shoulder')[1];
    const source = raw.split(`\n## ${profile}\n`)[1].split('\n---\n')[0];
    for (const row of source.split('\n').filter(l => l.startsWith('|'))) assert.ok(enemySection.includes(row));
    assert.deepEqual(bySlug.get('zolnierz-red-shoulder').mechy, mechs.slice(0, 2));
    for (const page of pages) {
      assert.ok(!page.body.includes(`[[${old}|`), `${page.slug}: brak martwego odsyłacza`);
      assert.ok(!(page.mechy ?? []).includes(old));
    }
  }
});
