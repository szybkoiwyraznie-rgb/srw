/** OE 6-1: trzy portrety i po dwa ujęcia dwóch odrębnych Fatty. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const pages = new Map(wczytajStrony().map(p => [p.slug, p]));
const expected = {
  "ozma-lee": [
    "characters/Ozma Lee.png"
  ],
  "ranka-lee": [
    "characters/Ranka Lee.png"
  ],
  "sheryl-nome": [
    "characters/Sheryl Nome.png"
  ],
  "fatty": [
    "Fatty.png",
    "Fatty 2.png"
  ],
  "fatty-na-okrety": [
    "Fatty (na okręty).png",
    "Fatty (na okręty) 2.png"
  ]
};
const originals = {
  "content/postacie/ozma-lee.md": "92aa8803d32ef4441d74e5b04f530fc9bf6d0f2209c3e36c6b8b97976b5937d4",
  "content/postacie/ranka-lee.md": "1c696dc03c212659c2c121feabeaa06e167560afba8097cdc2a3241ebbc777c9",
  "content/postacie/sheryl-nome.md": "1fd7cf07e1e6aad9db3e3547378ba739c140de7c7bb1c85e2f418c7241311cff",
  "content/mechy/fatty.md": "fdafd9fbefb25daad23aeb99aee38e1e432f0ab8746c5479f940ede633871166",
  "content/mechy/fatty-na-okrety.md": "d65e633651f49edba78f37f91139ec2f4e7d8844fa545c4bf554e13e6569369c"
};
const galleryPattern = /\{\{menu gra=srw-oe\n\n## Ilustracje\n[\s\S]*?\n\}\}\n*/;
test('OE 6-1: siedem kluczy R2 w pięciu galeriach OE, także nawiasy i polskie litery', () => {
  assert.match(manifest.podstawa, /Dostawa ilustracji OE 6-1/);
  assert.match(manifest.uwaga, /50679160923/);
  assert.match(manifest.uwaga, /156380593262/);
  assert.match(manifest.uwaga, /437\/437/);
  assert.equal(manifest.weryfikacjaZdalna, false);
  assert.ok(manifest.dostarczono >= '2026-12-01');
  for (const [slug, files] of Object.entries(expected)) {
    const page = pages.get(slug), gallery = galleryPattern.exec(page.body)?.[0];
    assert.ok(gallery, slug);
    assert.deepEqual(manifest.encje[slug], files);
    assert.equal([...gallery.matchAll(/!\[/g)].length, files.length);
    const html = renderMarkdown(page.body).html;
    for (const file of files) {
      const url = `${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`;
      assert.ok(gallery.includes(url), file);
      assert.ok(html.includes(`src="${url}"`), file);
    }
    if (page.body.includes('## Parametry')) assert.ok(page.body.indexOf(gallery) < page.body.indexOf('## Parametry'));
  }
});
test('OE 6-1: Fatty i Fatty/Na okręty mają odrębne galerie, bez dodatkowych jednostek od drugiego ujęcia', () => {
  assert.deepEqual([...pages.values()].filter(p => p.typ === 'mech' && p.slug.startsWith('fatty')).map(p => p.slug).sort(), ['fatty', 'fatty-ground', 'fatty-na-okrety']);
  for (const slug of ['fatty', 'fatty-na-okrety']) {
    const other = slug === 'fatty' ? 'fatty-na-okrety' : 'fatty';
    assert.deepEqual(pages.get(slug).piloci, ['zolnierz-balarantu']);
    assert.ok(expected[other].every(f => !manifest.encje[slug].includes(f)));
  }
  for (const slug of ['ozma-lee', 'ranka-lee', 'sheryl-nome']) assert.deepEqual(pages.get(slug).mechy, []);
});
// Dopiski fabularne 6-2 są sprawdzane oddzielnie; odcisk chroni starszą treść.
test('OE 6-1: galerie zachowują wcześniejszą treść pięciu stron, niezależnie od dopisków 6-2', () => {
  for (const [file, hash] of Object.entries(originals)) {
    const withoutGallery = fs.readFileSync(file, 'utf8').replace(galleryPattern, '').replace(/\n\nW \[\[srw-oe-ep6-operacja-przeciac-szlak-warp[^\n]+/g, '').replace(/\n\n[^\n]*\[\[srw-oe-ep6-rodzima-planeta-vajra\|[^\n]*(?=\n)/g, '').trimEnd() + '\n';
    assert.equal(createHash('sha256').update(withoutGallery).digest('hex'), hash, file);
  }
});
