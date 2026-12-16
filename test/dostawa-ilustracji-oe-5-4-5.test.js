/** Dostawa ilustracji dwóch misji: bez zmiany ich obsady i danych surowych. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const expected = {
  "assam-postac": [
    "characters/Assam (character).png"
  ],
  "byman-hagard": [
    "characters/Byman Hagard.png"
  ],
  "chirico-cuvie": [
    "characters/Chirico Cuvie.png"
  ],
  "cocoa-arara": [
    "characters/Cocoa Arara.png"
  ],
  "da-cider": [
    "characters/Da Cider.png"
  ],
  "gregore-garosh": [
    "characters/Gregore Garosh.png"
  ],
  "hebi-metako": [
    "characters/Hebi Metako.png"
  ],
  "inge-riemann": [
    "characters/Inge Riemann.png"
  ],
  "hero-lamuness": [
    "characters/Lamune Baba.png"
  ],
  "cafe-au-lait-arara": [
    "characters/Lesca Arara.png"
  ],
  "milk-arara": [
    "characters/Milk Arara.png"
  ],
  "murza-melym": [
    "characters/Murza Melym.png"
  ],
  "natsumi-hinata": [
    "characters/Natsumi Hinata.png"
  ],
  "seirohm-postac": [
    "characters/Seirohm (character).png"
  ],
  "tama-q": [
    "characters/Tama-Q.png"
  ],
  "yoran-pailsen": [
    "characters/Yoran Pailsen.png"
  ],
  "assam": [
    "Assam.png",
    "Assam 2.png"
  ],
  "king-squasher": [
    "King Squasher.png",
    "King Squasher 2.png"
  ],
  "monskar-medessa": [
    "Medessa.png",
    "Medessa 2.png"
  ],
  "monskar-neppoon": [
    "Neppoon.png",
    "Neppoon 2.png"
  ],
  "queen-cideron": [
    "Queen Cideron.png",
    "Queen Cideron 2.png"
  ],
  "samurion": [
    "Samurion.png",
    "Samurion 2.png"
  ],
  "scopedog-rsc-byman": [
    "Scopedog TC-RS (Byman).png",
    "Scopedog TC-RS (Byman) 2.png"
  ],
  "scopedog-rsc-chirico": [
    "Scopedog TC-RS (Chirico).png",
    "Scopedog TC-RS (Chirico) 2.png"
  ],
  "scopedog-rsc-gregore": [
    "Scopedog TC-RS (Gregore).png",
    "Scopedog TC-RS (Gregore) 2.png"
  ],
  "scopedog-rsc-murza": [
    "Scopedog TC-RS (Murza).png",
    "Scopedog TC-RS (Murza) 2.png"
  ],
  "seirohm": [
    "Seirohm.png",
    "Seirohm 2.png"
  ],
  "yari-panther": [
    "Yari Panther.png",
    "Yari Panther 2.png"
  ]
};

test('OE 5-4/5-5: czterdzieści dokładnych kluczy, 28 galerii menu i poprawne URL', () => {
  assert.equal(Object.keys(expected).length, 28);
  assert.equal(Object.values(expected).flat().length, 40);
  assert.match(manifest.uwaga, /49414729671/);
  assert.match(manifest.uwaga, /152099182876/);
  assert.match(manifest.uwaga, /405\/405/);
  assert.equal(manifest.weryfikacjaZdalna, false);
  for (const [slug, files] of Object.entries(expected)) {
    assert.deepEqual(manifest.encje[slug], files, slug);
    const p = bySlug.get(slug);
    assert.equal(p.typ, files[0].startsWith('characters/') ? 'postac' : 'mech');
    const gallery = /\{\{menu gra=srw-oe\n\n## Ilustracje\n([\s\S]*?)\n\}\}/.exec(p.body)?.[1];
    assert.ok(gallery, slug);
    assert.equal([...gallery.matchAll(/!\[/g)].length, files.length, slug);
    if (p.body.includes('## Parametry')) assert.ok(p.body.indexOf('## Ilustracje') < p.body.indexOf('## Parametry'), slug);
    const html = renderMarkdown(p.body).html;
    for (const [i, file] of files.entries()) {
      const url = `${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`;
      assert.ok(gallery.includes(url), slug);
      assert.ok(html.includes(`src="${url}"`), slug);
      assert.ok(gallery.includes(`ilustracja ${i + 1} z ${files.length}`), slug);
    }
  }
});

test('Assam i Seirohm mają osobowości i mechy, nie wymyślonych pilotów w kabinie', () => {
  for (const slug of ['assam', 'seirohm']) {
    const mech = bySlug.get(slug), character = bySlug.get(slug + '-postac');
    assert.equal(mech.typ, 'mech');
    assert.equal(character.typ, 'postac');
    assert.deepEqual(mech.piloci, []);
    assert.deepEqual(character.mechy, [slug]);
    for (const p of [mech, character]) {
      assert.equal(p.seria, 'ng-knight-lamune-40');
      assert.ok(p.body.includes('{{zrodlo gra=wspolne'));
      assert.ok(p.body.includes('https://srw.wiki.cre.jp/wiki/'));
      assert.doesNotMatch(p.body, /## Parametry|Pula SP|Komendy Ducha/);
    }
    assert.ok(mech.body.includes('Przywołanie: '));
  }
});

test('formy są oddzielnymi mechami tej samej maszyny, bez dopisania do misji', () => {
  for (const [slug, base] of [['samurion', 'king-squasher'], ['yari-panther', 'queen-cideron']]) {
    const p = bySlug.get(slug);
    assert.equal(p.typ, 'mech');
    assert.ok(p.body.includes(`[[${base}|`));
    assert.ok(bySlug.get(base).body.includes(`[[${slug}|`));
    assert.deepEqual(p.piloci, bySlug.get(base).piloci);
    for (const pilot of p.piloci) assert.ok(bySlug.get(pilot).mechy.includes(slug));
    assert.ok(p.body.includes('{{zrodlo gra=wspolne'));
    assert.doesNotMatch(p.body, /## Parametry/);
  }
  const added = ['assam', 'seirohm', 'assam-postac', 'seirohm-postac', 'samurion', 'yari-panther'];
  for (const slug of ['srw-oe-ep5', 'srw-oe-ep5-bohater-lamuness-znow-wyrusza']) {
    const p = bySlug.get(slug);
    for (const field of ['postacie', 'mechy']) for (const newSlug of added) assert.ok(!(p[field] || []).includes(newSlug));
  }
  assert.equal(pages.filter(p => p.typ === 'mech' && p.slug.startsWith('scopedog-rsc-')).length, 4);
  assert.deepEqual(manifest.encje['scopedog-rsc-gregore'], ['Scopedog TC-RS (Gregore).png', 'Scopedog TC-RS (Gregore) 2.png']);
  assert.match(bySlug.get('scopedog-rsc-gregore').body, /TC-RS\/M/);
});
