/** OE 5-6: ilustracje nie zmieniają tekstu, profili ani wariantu Y. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const pages = new Map(wczytajStrony().map(p => [p.slug, p]));
const expected = {
  "lancelot": [
    "Lancelot.png",
    "Lancelot 2.png"
  ],
  "cecile-croomy": [
    "characters/Cecile Croomy.png"
  ],
  "karl-lichten-schubaltz": [
    "characters/Karl Lichen Schubaltz.png"
  ],
  "lloyd-asplund": [
    "characters/Lloyd Asplund.png"
  ],
  "suzaku-kururugi": [
    "characters/Suzaku Kururugi.png"
  ]
};
const galleryPattern = /\{\{menu gra=srw-oe\n\n## Ilustracje\n[\s\S]*?\n\}\}\n*/;
test('OE 5-6: sześć kluczy z pełnego odczytu nr 40 w pięciu galeriach OE', () => {
  assert.match(manifest.podstawa, /OE 5-6/);
  assert.match(manifest.uwaga, /49841949608/);
  assert.match(manifest.uwaga, /153577667355/);
  assert.match(manifest.uwaga, /411\/411/);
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
    if (page.body.includes('## Parametry')) assert.ok(page.body.indexOf(gallery) < page.body.indexOf('## Parametry'));
  }
});
test('Suzaku: portrety OE i Y w oddzielnych galeriach, Schubaltz bez zmiany tytułu', () => {
  const suzaku = pages.get('suzaku-kururugi');
  assert.match(suzaku.body, /\{\{menu gra=srw-y\n\n## Ilustracje\n\n!\[Suzaku Kururugi jako Zero — portret\]\([^\n]+\/characters\/Zero.png\)\n\}\}/);
  assert.deepEqual(manifest.encje['suzaku-kururugi'], ['characters/Zero.png', 'characters/Suzaku Kururugi.png']);
  assert.equal(pages.get('karl-lichten-schubaltz').tytul, 'Karl Lichten Schubaltz');
  assert.deepEqual(manifest.encje.lancelot, ['Lancelot.png', 'Lancelot 2.png']);
});
