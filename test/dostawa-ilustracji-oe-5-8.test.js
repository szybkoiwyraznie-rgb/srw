/** OE 5-8: pięć osobnych jednostek potwierdzonych przez właściciela. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const pages = new Map(wczytajStrony().map(p => [p.slug, p]));
const expected = {
  "dark-knight-steru": [
    "Dark Knight Steru.png",
    "Dark Knight Steru 2.png"
  ],
  "rune-knight-steru": [
    "Rune Knight Steru.png",
    "Rune Knight Steru 2.png"
  ],
  "dragon-escort": [
    "Dragon Escort.png"
  ],
  "zolnierz-mrocznego-smoka-jednostka": [
    "Żołnierz Smoka.png",
    "Żołnierz Smoka 2.png"
  ],
  "zolnierz-smoka-gun": [
    "Żołnierz Smoka Gun.png",
    "Żołnierz Smoka Gun 2.png"
  ],
  "galden": [
    "characters/Galden.png"
  ]
};
const originals = {
  "content/mechy/dark-knight-steru.md": "239c8990a10a6674a808fa7ce3e18e643b70c0ce576cdff034a267ac6ae6ea5a",
  "content/mechy/rune-knight-steru.md": "1f88adacd6f4999284bdeab80379adc793ca729f1cd1d95ae3d3b95c8342ba69",
  "content/mechy/dragon-escort.md": "db9723e4ba21f1c9ca2b12f34c74caa863e1e512ff3d59234ebf1402373e6d5a",
  "content/mechy/zolnierz-mrocznego-smoka-jednostka.md": "509c165faa281e8452ce9e874500e5c4a826b78b5a8834dd50fce95e642b17df",
  "content/mechy/zolnierz-smoka-gun.md": "eb3083d519457fa1bffd84262fe7f5dc5735d49aa6c2c6887f65e8db97fb6903",
  "content/postacie/galden.md": "4120f2f0e2436335fe2412669a7ba45248664e6735c7f9baac0c62558dc12704"
};
const galleryPattern = /\{\{menu gra=srw-oe\n\n## Ilustracje\n[\s\S]*?\n\}\}\n*/;
test('OE 5-8: dziesięć kluczy z pełnego odczytu R2 w sześciu galeriach OE', () => {
  assert.match(manifest.uwaga, /50522394123/);
  assert.match(manifest.uwaga, /155890429491/);
  assert.match(manifest.uwaga, /430\/430/);
  assert.equal(manifest.weryfikacjaZdalna, false);
  for (const [slug, files] of Object.entries(expected)) {
    const p = pages.get(slug), gallery = galleryPattern.exec(p.body)?.[0];
    assert.ok(gallery, slug);
    assert.deepEqual(manifest.encje[slug], files, slug);
    assert.equal([...gallery.matchAll(/!\[/g)].length, files.length);
    const html = renderMarkdown(p.body).html;
    for (const file of files) {
      const url = `${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`;
      assert.ok(gallery.includes(url), file);
      assert.ok(html.includes(`src="${url}"`), file);
    }
    assert.ok(p.body.indexOf(gallery) < p.body.indexOf('## Parametry'), slug);
  }
});
test('OE 5-8: dokładnie cztery mechy i okręt-baza, bez trzeciego Steru ani dodatkowego /Lot', () => {
  const units = Object.keys(expected).filter(s => s !== 'galden');
  const scene = pages.get('srw-oe-ep5-niedobitki-klanu-mrocznego-smoka');
  assert.equal(units.length, 5);
  assert.deepEqual([...scene.mechy].sort(), [...units].sort());
  assert.deepEqual([...pages.values()].filter(p => p.typ === 'mech' && p.seria === 'ryu-knight').map(p => p.slug).sort(), [...units].sort());
  assert.equal(pages.get('dark-knight-steru').tytul, 'Dark Knight Steru');
  assert.equal(pages.get('rune-knight-steru').tytul, 'Rune Knight Steru');
  assert.equal(pages.get('zolnierz-mrocznego-smoka-jednostka').tytul, 'Żołnierz Smoka');
  assert.equal(pages.get('zolnierz-smoka-gun').tytul, 'Żołnierz Smoka Gun');
  assert.equal(pages.has('dark-knight-steru-dark-dragon-form'), false);
  assert.equal(pages.has('zolnierz-mrocznego-smoka-lot'), false);
  assert.ok(!('dark-knight-steru-dark-dragon-form' in manifest.encje));
  assert.ok(!('zolnierz-mrocznego-smoka-lot' in manifest.encje));
  assert.deepEqual(pages.get('galden').mechy, ['dark-knight-steru', 'rune-knight-steru']);
  assert.deepEqual(pages.get('dark-knight-steru').piloci, ['galden']);
  assert.deepEqual(pages.get('rune-knight-steru').piloci, ['galden']);
  assert.match(pages.get('dark-knight-steru').body, /Morale 120/);
  assert.match(pages.get('rune-knight-steru').body, /Morale 120/);
  assert.match(pages.get('dragon-escort').body, /Dragon Escort.*okręt-baza/);
  assert.equal(pages.get('dragon-escort').tytul, 'Dragon Escort');
  assert.equal(pages.has('okret-eskorty-mrocznego-smoka'), false);
  assert.match(galleryPattern.exec(pages.get('dragon-escort').body)[0], /!\[Dragon Escort — ilustracja/);
  assert.deepEqual(manifest.encje['dragon-escort'], ['Dragon Escort.png']);
  assert.equal('okret-eskorty-mrocznego-smoka' in manifest.encje, false);
});
test('OE 5-8: podpisy i obrazy rozdzielają miecz od Gun oraz podstawowy Steru od Rune', () => {
  for (const [slug, files] of Object.entries(expected)) {
    for (const [otherSlug, otherFiles] of Object.entries(expected)) {
      if (slug === otherSlug) continue;
      for (const file of otherFiles) assert.ok(!manifest.encje[slug].includes(file), `${slug}: obcy obraz ${file}`);
    }
  }
  const sword = pages.get('zolnierz-mrocznego-smoka-jednostka').body;
  const gun = pages.get('zolnierz-smoka-gun').body;
  assert.match(sword, /Wersja z mieczem/);
  assert.match(gun, /Wersja .* z karabinem/);
  assert.doesNotMatch(gun.split('{{menu')[0], /Latająca odmiana|odmiana latająca/);
  // Tożsamość określa właściciel, a oryginalne oznaczenia i tabele pozostają.
  assert.equal(JSON.parse(pages.get('dark-knight-steru').w_gre['srw-oe']).profil, 'D.Steru/Dragon (Dark Knight Steru/Dark Dragon Form)');
  assert.equal(JSON.parse(pages.get('zolnierz-smoka-gun').w_gre['srw-oe']).profil, 'Żołnierz Smoka (Żołnierz Mrocznego Smoka/Lot)');
});
test('OE 5-8: ilustracje nie zmieniają skorygowanych opisów ani pełnych parametrów', () => {
  for (const [file, hash] of Object.entries(originals)) {
    const withoutGallery = fs.readFileSync(file, 'utf8').replace(galleryPattern, '');
    assert.equal(createHash('sha256').update(withoutGallery).digest('hex'), hash, file);
  }
});
