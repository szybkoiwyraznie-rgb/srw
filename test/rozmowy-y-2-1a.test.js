/** Rozmowy SRW Y 2-1a: nie misja, pełne dialogi i rozwój państwa bez zmiany profili. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony, wczytajSkrypty } from '../tools/content-loader.mjs';
import { sprawdzWiernoscSceny } from '../src/srw/registry.js';
import { zbudujDane } from '../tools/build.mjs';

const baseline = {
  "archivePrefixSHA": "889923b7085ecb39dde608891ac01d938ca3a62786dd86a88f9ba647cca348cf",
  "archivePrefixBytes": 29088,
  "pages": {
    "content/postacie/echika-y-franburnett.md": "9b091973b3aed2ae25c110db2e9a81130158c1ff2d30fdfc89696b6907d9fe77",
    "content/postacie/annina-servania.md": "bc42c82bcf96272e2c24b9902b5eaca92f96fbc1cebb3f5e4f06e89249670e37",
    "content/mechy/a-advent.md": "251ecd1ce4f01aa472b6071adb5500bae1135199661d79761d1bed70802a37f0",
    "content/pojecia/nira-kana-i.md": "7af10c5ed072a365f88f036a0650e40ae88b138d2b88affb0333799d13a789c1",
    "content/pojecia/zaloga-asysty.md": "37ab767f619d1153848082f3342a9f46c6067699c5414826f6ff6ac18e82efb4",
    "content/pojecia/pamiec-stg.md": "f6f04f74865e97950d70edf056b7493c3eb3504d1724022503ad63b9e128e207",
    "content/pojecia/oddzial-cross.md": "a4b521721cd5164122dda3763eca34baad819cb8c25885b5afc33d950d30d518"
  },
  "oldSceneSHA": "63e49c867fb6119df3d0d870ca63697aa57c24b717f8c906b6ce7b293151ff5d"
};
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const pages = new Map(wczytajStrony().map(p => [p.slug, p]));
const slug = 'srw-y-ep2-rozmowy-pokladowe-o-rozwoju-a-adventu';
const scene = pages.get(slug), episode = pages.get('srw-y-ep2');
const archive = fs.readFileSync('episodes/srw-y/ep002.md');
const raw = fs.readFileSync('dostawy/srw-y/Y_dostawa_2_1a.txt');
const source = raw.toString().replace(/\r\n/g, '\n').split('---\nSKRYPT\n---\n')[1].trim();
const titles = [...source.matchAll(/^# (.+)$/gm)].map(m => m[1]);
const concepts = ['pilot-as', 'relikty-pradawnych-supercywilizacji', 'mxp', 'ranga-oddzialu'];

test('Y 2-1a: oryginał Drive zachowany bajtowo, stary ep002 bez wymiany ani poprawek', () => {
  assert.equal(raw.length, 8817);
  assert.equal(createHash('md5').update(raw).digest('hex'), '4064c7a9fcd6e600a36e0833daba0b4b');
  assert.equal(sha(raw), '2bef8af80fc5e142650864bc3543835c327d11a1122b58e782a8074588cd4a74');
  assert.equal(sha(archive.subarray(0, baseline.archivePrefixBytes)), baseline.archivePrefixSHA);
  assert.match(fs.readFileSync('.gitattributes', 'utf8'), /Y_dostawa_2_1a\.txt -text/);
  assert.equal(sha(fs.readFileSync('content/sceny/srw-y-ep2-misja-1-bohaterowie-ktorym-zaufano.md')), baseline.oldSceneSHA);
});

test('Y 2-1a: siedem pełnych rozmów w kolejności oryginału, tylko poziomy nagłówków zmienione', () => {
  assert.equal(titles.length, 7);
  const canonical = source.replace(/^### /gm, '#### ').replace(/^# /gm, '### ');
  const visible = scene.body.match(/:::skrypt\n([\s\S]*?)\n:::/)[1];
  assert.equal(visible, canonical);
  assert.equal(archive.toString().split(canonical).length, 2, 'cały zbiór dokładnie raz');
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive.toString()), []);
  const lines = source.split('\n').filter(line => line.startsWith('**'));
  assert.deepEqual(visible.split('\n').filter(line => line.startsWith('**')), lines);
  assert.deepEqual([...new Set(lines.map(line => line.split(':**')[0]))], ['**Echika Y. Franburnett', '**Annina Servania']);
  assert.equal(scene.sekcje_analizy.length, 7);
  assert.deepEqual(scene.sekcje_analizy.map(pair => pair.split(' → ')[1]), titles);
});

test('Y 2-1a: rozmowy na pokładzie istniejącego epizodu, nie dodatkowa misja lub nowa obsada', () => {
  assert.equal(scene.epizod, 'srw-y-ep2');
  assert.equal(scene.numer_sceny, '2-1a — rozmowy pokładowe');
  assert.deepEqual(scene.postacie, ['echika-y-franburnett', 'annina-servania']);
  assert.deepEqual(scene.mechy, ['a-advent'], 'okręt jest miejscem rozmów, bez dopisanych jednostek bojowych');
  assert.deepEqual(scene.pojecia, ['pilot-as', 'zaloga-asysty', 'relikty-pradawnych-supercywilizacji', 'nira-kana-i', 'ranga-oddzialu', 'mxp', 'pamiec-stg', 'oddzial-cross']);
  assert.ok(scene.tagi.includes('rozmowy-pokladowe'));
  assert.doesNotMatch(scene.body, /^## Nawiązania do oryginalnych odcinków/m);
  assert.match(scene.body, /rozmowy na pokładzie, a nie misja bojowa/);
  assert.ok(episode.body.includes(`[[${slug}|Rozmowy pokładowe:`));
  assert.equal(episode.skrypt, 'episodes/srw-y/ep002.md');
  assert.equal(wczytajSkrypty().size, 9, 'rozmowy nie tworzą nowego epizodu');
  for (const concept of concepts) {
    const page = pages.get(concept);
    assert.equal(page.typ, 'pojecie');
    assert.equal(page.pochodzenie, 'skrypt');
    assert.deepEqual(page.gry, ['srw-y']);
    assert.match(page.body, /\{\{skrypt gra=srw-y/);
    assert.ok(page.body.includes(`[[${slug}|`));
    assert.ok(episode.pojecia.includes(concept));
    assert.equal(page.w_gre, undefined);
  }
});

test('Y 2-1a: progi, zamiary i salda opisane bez dopisywania osiągnięć bohaterom', () => {
  assert.match(pages.get('pilot-as').body, /co najmniej \*\*70 wrogich maszyn\*\*/);
  assert.match(pages.get('pilot-as').body, /nie nadaje go żadnemu konkretnemu pilotowi/);
  assert.match(pages.get('zaloga-asysty').body, /\*\*cztery etapy\*\*/);
  assert.match(pages.get('zaloga-asysty').body, /nie przyznaje najwyższej rangi/);
  assert.match(pages.get('mxp').body, /30 000 łącznie zdobytych MXP/);
  assert.match(pages.get('mxp').body, /nie bieżąca pula niewydanych punktów/);
  assert.match(pages.get('mxp').body, /Nie podaje kursu wymiany/);
  assert.match(pages.get('ranga-oddzialu').body, /osiągnięcie \*\*rangi F\*\*/);
  assert.match(pages.get('relikty-pradawnych-supercywilizacji').body, /Nie wskazuje jeszcze konkretnego celu ani znaleziska/);
  const analysis = scene.body.split('## Analiza')[1];
  assert.match(analysis, /wydatki są jeszcze większe/i);
  assert.match(analysis, /nie rozstrzyga pochodzenia systemu|nie ustala również.*pochodzenia Nira-Kana-I/s);
});

test('Y 2-1a: poza nowym blokiem narracji siedem wcześniejszych stron pozostaje bajtowo bez zmian', () => {
  const block = /\{\{skrypt gra=srw-y\n\n## Rozmowy pokładowe\n[\s\S]*?\n\}\}/;
  for (const [file, hash] of Object.entries(baseline.pages)) {
    const page = fs.readFileSync(file, 'utf8');
    const match = page.match(block);
    assert.ok(match, file);
    const original = page.includes('## Ilustracje')
      ? page.replace(`${match[0]}\n\n`, '')
      : page.replace(`\n${match[0]}\n`, '');
    assert.equal(sha(original), hash, `${file}: dawne opisy, profile i ilustracje`);
  }
});

test('Y 2-1a: renderowane kotwice siedmiu analiz prowadzą do rozmów, a epizod pokazuje nową scenę', async () => {
  globalThis.SRW_DATA = await zbudujDane({ root: process.cwd() });
  const { renderScena } = await import('../src/srw/render-scene.js');
  const { renderEpizod } = await import('../src/srw/render-episode.js');
  const html = renderScena(slug);
  const analysis = globalThis.SRW_DATA.strony[slug].sekcje.find(s => s.tytul === 'Analiza').html;
  const targets = [...analysis.matchAll(/data-cel="([^"]+)"/g)].map(m => m[1]);
  assert.equal(targets.length, 7);
  assert.equal(new Set(targets).size, 7);
  for (const target of targets) assert.ok(html.includes(`id="${target}"`), target);
  assert.ok(renderEpizod('srw-y-ep2').includes(scene.tytul));
});
