/** OE 6-2: cztery ilustracje trzech istniejących jednostek. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const pages = new Map(wczytajStrony().map(p => [p.slug, p]));
const expected = {
  "b-fh-14-mysliwiec-dwuzadaniowy": [
    "Balarant Fighter.png"
  ],
  "fatty-ground": [
    "Ground Fatty.png",
    "Ground Fatty 2.png"
  ],
  "pancernik-kosmiczny-klasy-lesrion": [
    "Lesrion-class.png"
  ]
};
const originals = {
  "content/mechy/b-fh-14-mysliwiec-dwuzadaniowy.md": "8a54fbe187edbe669d3544047177683027c42b0bacceef83386419595c6b1730",
  "content/mechy/fatty-ground.md": "cdf585db89c194418f5730797b148188d381fbba20cdd6d9b408e1ea13a332c8",
  "content/mechy/pancernik-kosmiczny-klasy-lesrion.md": "450ce8bd1690ce4eea4c510b5c22c1fb6eff6a657471970a439d4b8ad273314a"
};
const galleryPattern = /\{\{menu gra=srw-oe\n\n## Ilustracje\n[\s\S]*?\n\}\}\n*/;
test('OE 6-2: cztery klucze z pełnego odczytu R2 w trzech galeriach OE przed parametrami', () => {
  assert.match(manifest.podstawa, /Dostawa ilustracji OE 6-2/);
  assert.match(manifest.uwaga, /51189235233/);
  assert.match(manifest.uwaga, /158103691163/);
  assert.match(manifest.uwaga, /441\/441/);
  assert.equal(manifest.weryfikacjaZdalna, false);
  assert.ok(manifest.dostarczono >= '2026-12-01');
  for (const [slug, files] of Object.entries(expected)) {
    const p = pages.get(slug), gallery = galleryPattern.exec(p.body)?.[0];
    assert.ok(gallery, slug);
    assert.deepEqual(manifest.encje[slug], files, slug);
    assert.equal([...gallery.matchAll(/!\[/g)].length, files.length);
    assert.ok(p.body.indexOf(gallery) < p.body.indexOf('## Parametry'));
    const html = renderMarkdown(p.body).html;
    for (const file of files) {
      const url = `${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`;
      assert.ok(gallery.includes(url), file);
      assert.ok(html.includes(`src="${url}"`), file);
    }
  }
});
test('OE 6-2: Balarant Fighter i Lesrion mają nazwy stron z tekstu, dwa Ground Fatty to jedna jednostka', () => {
  assert.equal(pages.get('b-fh-14-mysliwiec-dwuzadaniowy').tytul, 'B-FH-14/Myśliwiec dwuzadaniowy');
  assert.equal(pages.get('pancernik-kosmiczny-klasy-lesrion').tytul, 'Pancernik kosmiczny klasy Lesrion');
  assert.equal(pages.get('fatty-ground').tytul, 'Fatty (Ground)');
  assert.deepEqual([...pages.values()].filter(p => p.typ === 'mech' && p.slug.startsWith('fatty')).map(p => p.slug).sort(), ['fatty', 'fatty-ground', 'fatty-na-okrety']);
  assert.deepEqual(manifest.encje.fatty, ['Fatty.png', 'Fatty 2.png']);
  assert.deepEqual(manifest.encje['fatty-na-okrety'], ['Fatty (na okręty).png', 'Fatty (na okręty) 2.png']);
  const ground = galleryPattern.exec(pages.get('fatty-ground').body)[0];
  assert.match(ground, /!\[Fatty \(Ground\) — ilustracja 1 z 2\]/);
  assert.match(ground, /!\[Fatty \(Ground\) — ilustracja 2 z 2\]/);
  for (const slug of ['fatty', 'fatty-na-okrety']) assert.ok(!pages.get(slug).body.includes('Ground%20Fatty'));
  for (const slug of ['ground-fatty', 'ground-fatty-2', 'balarant-fighter', 'lesrion-class']) assert.equal(pages.has(slug), false);
});
test('OE 6-2: ilustracje nie zmieniają żadnego wcześniejszego bajtu opisów, źródeł, relacji i parametrów', () => {
  for (const [file, hash] of Object.entries(originals)) {
    const withoutGallery = fs.readFileSync(file, 'utf8').replace(galleryPattern, '').replace(/\n\nW \[\[srw-oe-ep6-operacja-przeciac-szlak-warp[^\n]+/g, '');
    assert.equal(createHash('sha256').update(withoutGallery).digest('hex'), hash, file);
  }
});
