/** OE 5-7: galerie OE bez zmian wcześniejszej treści, profili i galerii Y. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const pages = new Map(wczytajStrony().map(p => [p.slug, p]));
const expected = {
  "domon-kasshu": [
    "characters/Domon (OE).png"
  ],
  "burning-gundam": [
    "God Gundam.png",
    "God Gundam 2.png"
  ],
  "god-gundam-hyper-mode": [
    "God Gundam Hyper Mode.png",
    "God Gundam Hyper Mode 2.png"
  ],
  "death-army": [
    "Death Army.png",
    "Death Army 2.png"
  ],
  "gundam-head": [
    "Gundam Head.png",
    "Gundam Head 2.png"
  ]
};
const originals = {
  "content/postacie/domon-kasshu.md": "b88962979226aaf89fc7764c92ceebc4c7c6c659ab8ea0d6f4c78a23279339cf",
  "content/mechy/burning-gundam.md": "d80f95b3c42c5ebc974bab07f406f6158a9668c3955d3cc99222a173e6c7edec",
  "content/mechy/god-gundam-hyper-mode.md": "86b74d73506e870a4a736da7c30a4bb9c1363bdd319089642c4cb62d2da1f8c1",
  "content/mechy/death-army.md": "4eda5fc3ec6216ebbac9c50571d9744ab98736db26bb5dde596064839d5e5db0",
  "content/mechy/gundam-head.md": "f1022fca875ce75bf35bb69fc68d19bebd79430274b91868dc553567855333ab"
};
const galleryPattern = /\{\{menu gra=srw-oe\n\n## Ilustracje\n[\s\S]*?\n\}\}\n*/;
test('OE 5-7: dziewięć potwierdzonych kluczy w pięciu galeriach OE, osobne formy', () => {
  assert.match(manifest.uwaga, /49904384114/);
  assert.match(manifest.uwaga, /153800013607/);
  assert.match(manifest.uwaga, /420\/420/);
  assert.equal(manifest.weryfikacjaZdalna, false);
  for (const [slug, files] of Object.entries(expected)) {
    const page = pages.get(slug);
    const gallery = galleryPattern.exec(page.body)?.[0];
    assert.ok(gallery, slug);
    assert.equal([...gallery.matchAll(/!\[/g)].length, files.length);
    const html = renderMarkdown(page.body).html;
    for (const file of files) {
      assert.ok(manifest.encje[slug].includes(file), file);
      const url = `${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`;
      assert.ok(gallery.includes(url), file);
      assert.ok(html.includes(`src="${url}"`), file);
    }
    assert.ok(page.body.indexOf(gallery) < page.body.indexOf('## Parametry'));
  }
  assert.deepEqual(manifest.encje['god-gundam-hyper-mode'], expected['god-gundam-hyper-mode']);
  assert.deepEqual(manifest.encje['gundam-head'], expected['gundam-head']);
});
test('Domon i God/Burning Gundam: portret i jednostka Y nie trafiają do galerii OE', () => {
  for (const [slug, file] of [['domon-kasshu', 'characters/Domon Kasshu.png'], ['burning-gundam', 'Burning Gundam.png']]) {
    const body = pages.get(slug).body;
    const galleryY = /\{\{menu gra=srw-y\n\n## Ilustracje\n[\s\S]*?\n\}\}/.exec(body)?.[0];
    const url = `${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`;
    assert.ok(galleryY?.includes(url), slug);
    assert.ok(!galleryPattern.exec(body)[0].includes(url));
    assert.deepEqual(manifest.encje[slug], [file, ...expected[slug]]);
  }
});
test('OE 5-7: dodanie galerii nie zmienia wcześniejszej treści pięciu stron', () => {
  for (const [file, hash] of Object.entries(originals)) {
    // Nowe wystąpienie Y 2-1 nie jest zmianą historycznej treści OE 5-7.
    const withoutGallery = fs.readFileSync(file, 'utf8').replace(galleryPattern, '')
      .replace(/\n\nW \[\[srw-y-ep2-misja-1-bohaterowie-ktorym-zaufano\|[^\n]+/g, '');
    assert.equal(createHash('sha256').update(withoutGallery).digest('hex'), hash, file);
  }
});
