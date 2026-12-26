/** Właściciel: Vasage → postać, Nekton Hauser → mech; Mucus S bez nowej ilustracji. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { stronyUczestnika } from '../tools/uczestnicy-dostaw.mjs';

const strony = wczytajStrony();
const bySlug = new Map(strony.map((s) => [s.slug, s]));
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));

test('ilustracje OE 5-2: portret Vasage i dwa ujęcia Hausera z odczytu R2 nr 37', () => {
  assert.ok(manifest.dostarczono >= '2026-12-01');
  assert.equal(manifest.weryfikacjaZdalna, false);
  assert.match(manifest.podstawa, /OE 5-2/);
  assert.match(manifest.uwaga, /47512864179/);
  for (const [slug, keys] of Object.entries({
    'vasage-postac': ['characters/Vasage.png'],
    'nekton-hauser': ['Nekton Hauser.png', 'Nekton Hauser 2.png'],
  })) {
    assert.deepEqual(manifest.encje[slug], keys);
    const body = bySlug.get(slug).body;
    assert.match(body, /\{\{menu gra=srw-oe\n\n## Ilustracje/);
    assert.ok(body.indexOf('## Ilustracje') < body.indexOf('## Parametry'));
    const gallery = body.slice(body.indexOf('## Ilustracje')).split('\n## Parametry')[0];
    assert.equal([...gallery.matchAll(/!\[/g)].length, keys.length);
    for (const [i, key] of keys.entries()) {
      assert.ok(gallery.includes(`${manifest.baseUrl}/${key.split('/').map(encodeURIComponent).join('/')}`));
      assert.ok(gallery.includes(`ilustracja ${i + 1} z ${keys.length}`));
    }
  }
});

test('Vasage to postać oraz jej dotychczasowa jednostka, nie nowy człowiek-pilot', () => {
  const postac = bySlug.get('vasage-postac');
  const jednostka = bySlug.get('vasage');
  assert.equal(postac.typ, 'postac');
  assert.equal(postac.tytul, 'Vasage');
  assert.deepEqual(postac.mechy, ['vasage']);
  assert.equal(jednostka.typ, 'mech');
  assert.deepEqual(jednostka.piloci, []);
  assert.match(jednostka.body, /\[\[vasage-postac\|/);
  assert.match(postac.body, /\[\[vasage\|/);
  assert.deepEqual(manifest.encje.vasage, ['Vasage.png', 'Vasage 2.png']);
  assert.match(postac.body, /\*\*Pula SP:\*\* 80/);
  for (const duch of ['Wiatr', 'Więź']) assert.ok(postac.body.includes(`**${duch}**`));
  assert.doesNotMatch(jednostka.body, /Pula SP|### Komendy Ducha/);
  assert.doesNotMatch(postac.body, /Emperion Glanz|Vario Reflect/);
  const profil = JSON.parse(jednostka.w_gre['srw-oe']);
  assert.equal(profil.profil, 'Vasage');
  for (const atak of ['Emperion Glanz', 'Vario Reflect']) assert.ok(profil.dane.includes(atak));
  assert.deepEqual(stronyUczestnika('Vasage', 'srw-oe', strony, { typ: 'postac' }).map((s) => s.slug), ['vasage-postac']);
  assert.ok(bySlug.get('srw-oe-ep5-viral-zwierzoczlowiek').postacie.includes(postac.slug));
  assert.ok(bySlug.get('srw-oe-ep5').postacie.includes(postac.slug));
});

test('Hauser pozostaje mechem Mucus, a wcześniejsze galerie Mucus S pozostają bez zmian', () => {
  const hauser = bySlug.get('nekton-hauser');
  assert.equal(hauser.typ, 'mech');
  assert.deepEqual(hauser.piloci, ['mucus']);
  assert.equal(strony.filter((s) => s.typ === 'postac' && s.tytul === 'Nekton Hauser').length, 0);
  for (const [slug, key] of [
    ['mucus-gate-s-in', 'Mucus Gate S IN.png'],
    ['mucus-gate-s-mc', 'Mucus Gate S MC.png'],
  ]) {
    assert.deepEqual(manifest.encje[slug], [key]);
    assert.ok(bySlug.get(slug).body.includes(`${manifest.baseUrl}/${encodeURIComponent(key)}`));
    assert.match(bySlug.get(slug).body, /\[\[mucus-gate-s\|/);
  }
  // Nazwany wprost profil 5-2 bez sufiksu nie uprawnia do pożyczenia obrazu IN/MC.
  assert.equal(manifest.encje['mucus-gate-s'], undefined);
  assert.doesNotMatch(bySlug.get('mucus-gate-s').body, /!\[/);
});
