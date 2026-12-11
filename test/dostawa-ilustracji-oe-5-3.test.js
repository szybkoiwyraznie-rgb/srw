/** Ilustracje OE 5-3: sześć portretów, sześć jednostek i dwa odrębne malowania Redlera. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';

const pages = wczytajStrony();
const bySlug = new Map(pages.map((p) => [p.slug, p]));
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const expected = {
  'command-wolf-black-upgraded': ['Command Wolf.png', 'Command Wolf 2.png'],
  'gustav-moonbay-special': ['Gustav MS.png'],
  molga: ['Molga.png'], redler: ['Redler.png'], 'redler-viola': ['Redler (Viola).png'],
  'shield-liger': ['Shield Liger.png', 'Shield Liger 2.png'],
  'fiona-elisi-linette': ['characters/Fiona Elisi Linette.png'],
  irvine: ['characters/Irvine.png'], moonbay: ['characters/Moonbay.png'],
  'van-flyheight': ['characters/Van Flyheight.png'],
  viola: ['characters/Viola.png'], zeke: ['characters/Zeke.png'],
};

test('OE 5-3: dokładne klucze galerii z odczytu R2 nr 38, zakres i kolejność przed parametrami', () => {
  assert.ok(manifest.dostarczono >= '2026-12-01');
  assert.match(manifest.podstawa, /OE 5-3/);
  assert.match(manifest.uwaga, /48831747692/);
  assert.match(manifest.uwaga, /150147707803/);
  assert.equal(manifest.weryfikacjaZdalna, false, 'lista kluczy nie oznacza oględzin');
  for (const [slug, files] of Object.entries(expected)) {
    assert.deepEqual(manifest.encje[slug], files, slug);
    const p = bySlug.get(slug);
    const gallery = /\{\{menu gra=srw-oe\n\n## Ilustracje\n([\s\S]*?)\n\}\}/.exec(p.body)?.[1];
    assert.ok(gallery, `${slug}: galeria menu OE`);
    assert.equal([...gallery.matchAll(/!\[/g)].length, files.length);
    if (slug !== 'zeke') assert.ok(p.body.indexOf('## Ilustracje') < p.body.indexOf('## Parametry'));
    const html = renderMarkdown(p.body).html;
    for (const [i, file] of files.entries()) {
      // Renderer obsługuje nawiasy w nazwach; spacje muszą być zakodowane.
      const url = `${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`;
      assert.ok(gallery.includes(url), `${slug}: ${url}`);
      assert.ok(gallery.includes(`ilustracja ${i + 1} z ${files.length}`));
      assert.ok(html.includes(`src="${url}"`), `${slug}: poprawnie wyrenderowany URL`);
    }
  }
});

test('malowania Redlera nie dzielą ilustracji ani załogi; portret Violi jest na postaci', () => {
  const base = bySlug.get('redler');
  const special = bySlug.get('redler-viola');
  assert.deepEqual(base.piloci, ['pilot-zoida']);
  assert.deepEqual(special.piloci, ['viola']);
  assert.equal(base.typ, 'mech');
  assert.equal(special.typ, 'mech');
  assert.equal(bySlug.get('viola').typ, 'postac');
  assert.deepEqual(bySlug.get('viola').mechy, ['redler-viola']);
  assert.ok(!base.body.includes('/Redler%20(Viola).png'));
  assert.ok(!special.body.includes('/Redler.png'));
  assert.ok(!special.body.includes('/characters/Viola.png'));
  assert.equal(JSON.parse(base.w_gre['srw-oe']).profil, 'Redler');
  assert.equal(JSON.parse(special.w_gre['srw-oe']).profil, 'Redler (Redler (Viola))');
});

test('oba ujęcia Shield Ligera i Command Wolfa pozostają przy właściwych jednostkach, Zeke bez parametrów', () => {
  assert.equal(manifest.encje['shield-liger'].length, 2);
  assert.equal(manifest.encje['command-wolf-black-upgraded'].length, 2);
  assert.deepEqual(bySlug.get('command-wolf-black-upgraded').piloci, ['irvine']);
  assert.deepEqual(bySlug.get('gustav-moonbay-special').piloci, ['moonbay']);
  const zeke = bySlug.get('zeke');
  assert.equal(zeke.typ, 'postac');
  assert.deepEqual(zeke.mechy, []);
  assert.doesNotMatch(zeke.body, /## Parametry|Pula SP|Komendy Ducha/);
  for (const [slug, files] of Object.entries(expected)) {
    assert.equal(bySlug.get(slug).typ, files[0].startsWith('characters/') ? 'postac' : 'mech');
  }
});
