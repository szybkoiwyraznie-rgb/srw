/** OE 6-5: siedem ilustracji przy pięciu istniejących encjach, bez zmian fabuły i profili. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const expected = {
  "dark-horn": [
    "Dark Horn.png",
    "Dark Horn 2.png"
  ],
  "saber-tiger-raven": [
    "Saber Tiger.png",
    "Saber Tiger 2.png"
  ],
  "raven": [
    "characters/Raven.png"
  ],
  "rob-herman": [
    "characters/Rob Herman.png"
  ],
  "shadow": [
    "characters/Shadow.png"
  ]
};
const originals = {
  "content/mechy/dark-horn.md": "a15ddfea28e5d7045696ef18092438645ebb49f7a78b39650086cf7f0c8b1a8a",
  "content/mechy/saber-tiger-raven.md": "eb41730a3ae0e42f274ec45c3f5a2db38d5c38906399e6658b82745985b9fff9",
  "content/postacie/raven.md": "b3c185dd9186f1ab591a665817d9b34c76a3e3b534d401f0ed0e43c56b97fc06",
  "content/postacie/rob-herman.md": "71c4dba970e1a69d62d90985a98223ea61302c077639ee65cc91de122bb35cf7",
  "content/postacie/shadow.md": "11dd70966eff9973318d66a8ee283275a20a1cfd836744587412509b51d5a3d8",
  "content/co-nowego.md": "6aac4e9c1b12b92441c1f17f149ed25a3be8333ed5cdbe76451c3ebc170fafb7",
  "episodes/srw-oe/ep006.md": "c9811d5dabf32397c740956cdf88b64e9f1ce723e3d96d9690da5afc2a3e5239",
  "content/sceny/srw-oe-ep6-czarny-organoid.md": "5728e144db32d63f25183cbc1c69fdf3791ab618911467cc8d6437a560180e9c",
  "content/epizody/srw-oe-ep6.md": "d482070a0a68ddbde7220b651c2b9418d19befb4e55c948f191795a59e07c211",
  "dostawy/srw-oe/OE_6_5.md": "66c8e13c87e56dc9ab462f2ab8c9ab61c0d21fb2a22002954c0ebff7b070ce14",
  "content/mechy/command-wolf-white.md": "26409798b8e996e284e7eea09f5715c20be866099209a65f6d08140a8cf62892"
};
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const pages = new Map(wczytajStrony().map(p => [p.slug, p]));
const sha = text => createHash('sha256').update(text).digest('hex');
const galleryPattern = /\{\{menu gra=srw-oe\n\n## Ilustracje\n[\s\S]*?\n\}\}\n*/;
test('OE 6-5 ilustracje: dokładne siedem kluczy, pięć galerii z zakresem OE i podpisami', () => {
  assert.match(manifest.podstawa, /Dostawa ilustracji OE 6-5/);
  assert.match(manifest.uwaga, /53151511334/);
  assert.match(manifest.uwaga, /164591530402/);
  assert.match(manifest.uwaga, /6\/6 części i 466\/466/);
  assert.ok(manifest.dostarczono >= '2027-01-01');
  assert.equal(manifest.weryfikacjaZdalna, false);
  for (const [slug, files] of Object.entries(expected)) {
    const p = pages.get(slug), gallery = galleryPattern.exec(p.body)?.[0];
    assert.ok(gallery, slug);
    assert.deepEqual(manifest.encje[slug], files);
    assert.equal([...gallery.matchAll(/!\[/g)].length, files.length);
    const html = renderMarkdown(p.body).html;
    for (const [i, file] of files.entries()) {
      const url = `${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`;
      assert.ok(gallery.includes(`![${p.tytul} — ilustracja ${i + 1} z ${files.length}](${url})`));
      assert.ok(html.includes(`src="${url}"`));
      assert.ok(html.includes('loading="lazy"'));
    }
    if (p.body.includes('## Parametry')) assert.ok(p.body.indexOf('## Ilustracje') < p.body.indexOf('## Parametry'));
  }
});
test('OE 6-5 ilustracje: dwie maszyny, nie cztery; Saber Tiger pozostaje konfiguracją Ravena', () => {
  assert.equal(pages.get('saber-tiger-raven').tytul, 'Saber Tiger (Raven)');
  assert.deepEqual(pages.get('saber-tiger-raven').piloci, ['raven']);
  assert.deepEqual(pages.get('dark-horn').piloci, ['oficer-imperium-guylos']);
  for (const slug of ['saber-tiger', 'saber-tiger-2', 'dark-horn-2']) assert.equal(pages.has(slug), false);
  assert.deepEqual(pages.get('shadow').mechy, []);
  assert.doesNotMatch(pages.get('shadow').body, /## Parametry/);
  assert.equal(manifest.encje['command-wolf-white'], undefined);
  assert.doesNotMatch(pages.get('command-wolf-white').body, /## Ilustracje/);
  for (const [slug, files] of Object.entries(expected))
    for (const p of pages.values()) if (p.slug !== slug)
      for (const file of files) assert.ok(!p.body.includes(`${manifest.baseUrl}/${file.split('/').map(encodeURIComponent).join('/')}`), p.slug + ': cudzy obraz');
});
test('OE 6-5 ilustracje: po odjęciu wyłącznie galerii wszystkie wcześniejsze bajty zostają identyczne', () => {
  for (const [file, hash] of Object.entries(originals)) {
    let contents = fs.readFileSync(file);
    if (Object.keys(expected).some(slug => file.endsWith('/' + slug + '.md'))) contents = Buffer.from(contents.toString().replace(galleryPattern, ''));
    assert.equal(sha(contents), hash, file);
  }
});
test('OE 6-5 ilustracje: wcześniejsze 456 przypisań i wszystkie stare galerie nietknięte', () => {
  const priorAssignments = Object.fromEntries(Object.entries(manifest.encje).filter(([slug]) => !Object.hasOwn(expected, slug)));
  assert.equal(sha(JSON.stringify(priorAssignments)), '119b934cdcf01df2002747e1c4ed95564c7a66fd1fc470a4eccee4dabce38eb1');
  assert.deepEqual(manifest.nieprzypisane, []);
  const galleries = [...pages.values()].filter(p => !Object.hasOwn(expected, p.slug) && /!\[[^\n]+/.test(p.body)).map(p => [p.slug, [...p.body.matchAll(/!\[[^\n]+/g)].map(m => m[0])]).sort(([a],[b]) => a < b ? -1 : a > b ? 1 : 0);
  assert.equal(sha(JSON.stringify(galleries)), '861cd9e8a8d97c092e2cd4ec56a1416122b4b64582aa6b46b7a3a3fa160379e6');
});
