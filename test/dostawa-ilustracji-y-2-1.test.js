/** Galerie dostawy SRW Y 2-1: nazwy plików nie zmieniają nazw z tekstu. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const expected = {
  "dlome": "Dlome.png",
  "gante": "Gante.png",
  "great-mazinger": "Great Mazinger.png",
  "polaczona-bestia-gandon": "Połączona Bestia Gandon.png",
  "reideen": "Raideen.png",
  "akira-hibiki": "characters/Akira Hibiki.png",
  "daizaburo-higashiyama": "characters/Daizaburo Higashiyama.png",
  "ichiro-hibiki": "characters/Ichiro Hibiki.png",
  "kyuzo-hibiki": "characters/Kyuzo Hibiki.png",
  "mari-sakurano": "characters/Mari Sakurano.png",
  "rei-asuka": "characters/Rei Asuka.png",
  "reiko-hibiki": "characters/Reiko Hibiki.png",
  "taro-sarumaru": "characters/Taro Sarumaru.png",
  "tetsuya-tsurugi": "characters/Tetsuya Tsurgi.png"
};
const originals = {
  "content/mechy/dlome.md": "56a324b56296f83acc2c926a44f3461c422d0e779c87592dad3974a30d47720b",
  "content/mechy/gante.md": "9f6a73804edb4d6a0daf2cbd59a130f858524b4f8e4e5212b8d250eec28ce9d1",
  "content/mechy/great-mazinger.md": "a77887c1518b5ba647455642a849680efbcb0ab0ad05fe85cac5b0e7a458b419",
  "content/mechy/polaczona-bestia-gandon.md": "0efcc98c6eece485b1db1983bf0995bd8c2c8032d4aaacbbb46cd41db4609d6a",
  "content/mechy/reideen.md": "712126e3d031117cf9b7de6913f89269afceaa84036e7f28cd05813ba2b79e42",
  "content/postacie/akira-hibiki.md": "3600a5bd35b6f8c2992f80de156dc9f68eeaa7a30fed17b62806dce4e7a4e650",
  "content/postacie/daizaburo-higashiyama.md": "ed0f50d8026a4cf3b00bf8660f07021d12c83d27ecd24d7ffd344e3484cbe8a5",
  "content/postacie/ichiro-hibiki.md": "4b8dc48104df18ed5d14133315a5a80446973070a34d691da76e7802cbaab2fb",
  "content/postacie/kyuzo-hibiki.md": "5ac9ee425d56ec34612fef5a944f5d31797f689e4fa18b9db9f787e405daa308",
  "content/postacie/mari-sakurano.md": "ef38f1f4c306a979da64247bb8379f823d3b67ace2a0d588023030b7e910a120",
  "content/postacie/rei-asuka.md": "191d061d7a8282a52fb8e9b32698fe7bc4ec940b6dd750d92f0c676a35ebc303",
  "content/postacie/reiko-hibiki.md": "0a08d9acfa227880104bcef7d0f593b819855a03f7fe7238b8924281405007cc",
  "content/postacie/taro-sarumaru.md": "d7783646a9a555a7af655c137330adeae2ec7a0026421247d1e6bc36981283a6",
  "content/postacie/tetsuya-tsurugi.md": "eae1acec29eb61d0a3e75f82440ce470060276e243510a0bdd70df8b0b933d95"
};
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const pages = new Map(wczytajStrony().map(p => [p.slug, p]));
const galleryPattern = /\{\{menu gra=srw-y\n\n## Ilustracje\n[\s\S]*?\n\}\}\n*/;
test('Y 2-1: czternaście dokładnych kluczy R2 na istniejących stronach, tylko w Y', () => {
  assert.equal(Object.keys(expected).length, 14);
  assert.match(manifest.podstawa, /Dostawa ilustracji SRW Y 2-1/);
  assert.match(manifest.uwaga, /51834419833/);
  assert.match(manifest.uwaga, /160250450786/);
  assert.match(manifest.uwaga, /455\/455/);
  assert.equal(manifest.weryfikacjaZdalna, false);
  assert.ok(manifest.dostarczono >= '2026-12-01');
  for (const [slug, file] of Object.entries(expected)) {
    const page = pages.get(slug), gallery = galleryPattern.exec(page.body)?.[0];
    assert.ok(gallery, slug);
    assert.deepEqual(page.gry, ['srw-y']);
    assert.deepEqual(manifest.encje[slug], [file]);
    assert.equal([...gallery.matchAll(/!\[/g)].length, 1);
    const url = `${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`;
    const alt = `${page.tytul} — ${page.typ === 'postac' ? 'portret' : 'ilustracja'}`;
    assert.ok(gallery.includes(`![${alt}](${url})`), slug);
    const html = renderMarkdown(page.body).html;
    assert.ok(html.includes(`src="${url}"`), file);
    if (page.body.includes('## Parametry')) assert.ok(page.body.indexOf(gallery) < page.body.indexOf('## Parametry'), slug);
    assert.doesNotMatch(page.body, /\{\{menu gra=srw-oe/);
  }
});
test('Y 2-1: pisownia Raideen i Tsurgi pozostaje wyłącznie w kluczach, nie w tożsamości encji', () => {
  assert.equal(pages.get('reideen').tytul, 'Reideen');
  assert.equal(pages.get('tetsuya-tsurugi').tytul, 'Tetsuya Tsurugi');
  assert.equal(expected.reideen, 'Raideen.png');
  assert.equal(expected['tetsuya-tsurugi'], 'characters/Tetsuya Tsurgi.png');
  for (const slug of ['raideen', 'tetsuya-tsurgi', 'akira-hibiki-srw-y', 'great-mazinger-srw-y']) assert.equal(pages.has(slug), false);
  for (const slug of ['dlome', 'gante', 'polaczona-bestia-gandon']) assert.deepEqual(pages.get(slug).piloci, []);
  assert.deepEqual(pages.get('reideen').piloci, ['akira-hibiki']);
  assert.deepEqual(pages.get('great-mazinger').piloci, ['tetsuya-tsurugi']);
});
test('Y 2-1: po odjęciu galerii wszystkie wcześniejsze bajty czternastu stron pozostają', () => {
  for (const [file, hash] of Object.entries(originals)) {
    const original = fs.readFileSync(file, 'utf8').replace(galleryPattern, '');
    assert.equal(createHash('sha256').update(original).digest('hex'), hash, file);
  }
});
