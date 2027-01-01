/** OE 6-3: „Flota ISTO”, tylko dopisanie do epizodu i osobna konfiguracja Super Pack. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { normalizujTekst, sprawdzWiernoscSceny } from '../src/srw/registry.js';
import { porownajZBaza, porownajZalogi, stronyUczestnika } from '../tools/uczestnicy-dostaw.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const expected = {
  "archivePrefixBytes": 17679,
  "archivePrefixSHA": "056955b5fa57b27d3abdb997e6a5b68a9ef1a7e1b17ba52bf98c8e304648fd49",
  "rawSHA": "6165f13334cd3143b83630cd65b04a9683d2f33b4a5cb8633f2837056dfe2b2f",
  "stages": [
    "Flota ISTO",
    "Stacja Connect / Stołówka",
    "Macross Quarter / Hangar",
    "Stacja Connect / Sala odpraw",
    "Planeta Zi / Orbita",
    "Strefa Zoidów",
    "Posiłki wroga",
    "Zejście na Planetę Zi"
  ],
  "chars": [
    "himari-yaegaki",
    "noa-izumi",
    "seishiro",
    "sergeant-keroro",
    "asuma-shinohara",
    "mikiyasu-shinshi",
    "isao-ota",
    "hiromi-yamazaki",
    "kei",
    "gai",
    "shinobu-fujiwara",
    "alan-igor",
    "shigeo-shiba",
    "seitaro-sakaki",
    "catherine-glass",
    "alto-saotome",
    "shiro-amada",
    "luca-angeloni",
    "amuro-ray",
    "michael-blanc",
    "kai-shiden",
    "jeffrey-wilder",
    "bright-noa",
    "mirai-yashima",
    "oscar-dublin",
    "marker",
    "albatro-null-eiji-asuka",
    "zolnierz-gradosu",
    "zolnierz-balarantu",
    "oficer-balarantu"
  ],
  "machines": [
    "enh-layzner",
    "vf-25f-messiah-battroid-super-pack",
    "white-base",
    "b-fh-14-mysliwiec-dwuzadaniowy",
    "braver",
    "fatty",
    "fatty-na-okrety",
    "pancernik-kosmiczny-klasy-lesrion"
  ],
  "concepts": [
    "isto",
    "balarant",
    "grados",
    "pentagona",
    "connect-force",
    "planeta-zi",
    "strefa-zoidow",
    "zoidy",
    "rdzen-zoida",
    "imperium-guylos",
    "republika-helic",
    "prozen",
    "brama-warp",
    "uklad-frontier",
    "super-pack",
    "eskadra-skull",
    "minovsky-particles",
    "labor"
  ],
  "series": [
    "super-robot-wars-original",
    "mobile-police-patlabor",
    "sgt-frog",
    "getter-robo-armageddon",
    "super-beast-machine-god-dancouga",
    "macross-frontier",
    "mobile-suit-gundam-08th-ms-team",
    "mobile-suit-gundam-1979",
    "blue-comet-spt-layzner",
    "votoms",
    "zoids-chaotic-century",
    "heavy-metal-l-gaim"
  ],
  "aliases": {
    "Himari": "himari-yaegaki",
    "Izumi": "noa-izumi",
    "Seishiro": "seishiro",
    "Keroro": "sergeant-keroro",
    "Shinohara": "asuma-shinohara",
    "Shinshi": "mikiyasu-shinshi",
    "Ota": "isao-ota",
    "Yamazaki": "hiromi-yamazaki",
    "Kei": "kei",
    "Gai": "gai",
    "Shinobu": "shinobu-fujiwara",
    "Alan": "alan-igor",
    "Shige": "shigeo-shiba",
    "Sakaki": "seitaro-sakaki",
    "Cathy": "catherine-glass",
    "Alto": "alto-saotome",
    "Shiro": "shiro-amada",
    "Luca": "luca-angeloni",
    "Amuro": "amuro-ray",
    "Michel": "michael-blanc",
    "Kai": "kai-shiden",
    "Jeffrey": "jeffrey-wilder",
    "Bright": "bright-noa",
    "Mirai": "mirai-yashima",
    "Oscar": "oscar-dublin",
    "Marker": "marker",
    "Eiji": "albatro-null-eiji-asuka",
    "Żołnierz Gradosu": "zolnierz-gradosu"
  },
  "unchangedProfiles": {
    "enh-layzner": {
      "srw-oe": "f08c7df74f016b7e24ca7960d820d58e7f4e3642db203add24d1ddd368bee8a3"
    },
    "white-base": {
      "srw-oe": "2e73f0278bdd69316d586d65f13bd87ab40548a9bbf7d5c69245945c2d4cc960"
    },
    "b-fh-14-mysliwiec-dwuzadaniowy": {
      "srw-oe": "f3107b6c20ea57149be0b30ee99f948a6e5e97537eb9d27f9a87284f2ffeae7d"
    },
    "braver": {
      "srw-oe": "70574440174aaa1bc48c25b867842706c0d283eb87c965a613819f586cee33eb"
    },
    "fatty": {
      "srw-oe": "9267bad846e40acf76108bea1f019fb330903ae375f5389906159dcaf20e0140"
    },
    "fatty-na-okrety": {
      "srw-oe": "fa99159786a7cfdbbf2e2d0a34c5f3ed5117cfc0a6581e891f4ffde49a2eb773"
    },
    "pancernik-kosmiczny-klasy-lesrion": {
      "srw-oe": "d3a8f2b58c7b11d3af7c7b9d11b8ae4e183c106a3071558a2361830162a2bc48"
    },
    "vf-25f-messiah-battroid": {
      "srw-oe": "0f7d56a20a37638d408fac7360a0bab31ef1862d3d9bdf0f6f2c58ade2ab932b"
    },
    "vf-25f-messiah": {
      "srw-oe": "04653594113a8adde211575e1d2ab11c710969b98d8242d1981f7ca430a3bbde"
    }
  },
  "oldSceneHashes": {
    "srw-oe-ep6-macross-frontier": "60cd055ed7bed14aad226c25fd75de59c25e12e6b3556af049e68b09876bbc33",
    "srw-oe-ep6-rodzima-planeta-vajra": "d9d9b868a085ec538431da42e7dcd35889f778387e577333dbc96aea146800c4"
  },
  "galleries": {
    "white-base": "c3aa18bea02fa11a6d4ca07fe0fa012265bff00c9231e660192928d7b60730b2",
    "enh-layzner": "85b7a3fbc2163a7c481009b8b26a251f7372d50f02bc53f48bfd5ef9fcb9c909",
    "vf-25f-messiah-battroid": "80c5461460b46d2b45618d64436896b89af5737da7ac8eff53e9c21ef9bd4be9",
    "vf-25f-messiah": "19d4d3b4819ed337d0b9a4c327daacc9ce312bf6727f7496284ec453fe1f489f",
    "macross-quarter": "341ebad08b36a9d62f465a33ae3a7ae38f9192b042b93ea1beafc0dfac90079d",
    "alto-saotome": "cedac5389bdd30013323074b2a2451d66a9bc5dd3f21f0eff49bfbdba4d8aa73",
    "albatro-null-eiji-asuka": "7b38ef9b30736e91653c17faefa1aa12df79e4a6c183d36b2453590c6ba76ec7",
    "bright-noa": "ea59ceab695ed1333045bc08b247a48de91ff0f27c6ff5452b4c3ef22dd04baa",
    "seishiro": "c2ce5f3dfda87d368fccafce3efdb548ce5cd6b7adadd26ea9739776f847478c",
    "himari-yaegaki": "ad9efeaf072e6d70225269c384f21d565f0928728e420353f077b8eaba62e3d8",
    "seitaro-sakaki": "a532eee437f21aa820b88dbb35d0215195f6106a30d02c2eb8448bfd49a25e4d",
    "shigeo-shiba": "4dd193e52fd933b64361e9a8cdbab81b19e441dec81d2c652af011f411657ba2",
    "catherine-glass": "616ef015e4494f1e53d1d65d12e4d867881e907564d6557b955c8120f865d937",
    "jeffrey-wilder": "e992e09ae1b018517e81e66cd0a96da752d96df7e7102de0de3d013b34340c7b"
  }
};
const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const scene = bySlug.get('srw-oe-ep6-flota-isto');
const episode = bySlug.get('srw-oe-ep6');
const superSlug = 'vf-25f-messiah-battroid-super-pack';
const bytes = fs.readFileSync('dostawy/srw-oe/OE_6_3.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const script = raw.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi (?:warunkowe|sytuacyjne)[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep006.md');
const sha = text => createHash('sha256').update(text).digest('hex');
const profiles = raw.split('#### Domyślne mechy i jednostki')[1].split('#### Piloci i postacie')[0];
const pilots = raw.split('#### Piloci i postacie w misji')[1].split('*Postacie wypowiadające')[0];
const sourceProfile = name => profiles.split(`\n## ${name}\n`)[1].split('\n---\n')[0].trim();
const sourcePilot = name => pilots.split(`\n#### ${name}\n`)[1].split('\n---\n')[0].trim();
const menu = slug => [...bySlug.get(slug).body.matchAll(/\{\{menu gra=srw-oe\n([\s\S]*?)\n\}\}/g)]
  .filter(m => /## Parametry/.test(m[1])).map(m => m[1]).join('\n');
// Historyczne profile łączą efekty średnikiem; porównujemy wszystkie słowa i wartości.
const tableValues = text => text.split('\n').filter(l => l.startsWith('|') && !/^\|[\s|:-]+\|$/.test(l)).join('')
  .replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1').replace(/[\s|;*'\\]/g, '');
const speeches = text => [...text.matchAll(/^\*\*[^*]+?:\*\*.*$/gm)].map(m => m[0]);

test('OE 6-3: oryginalne bajty Drive, prefiks epizodu i wcześniejsze sceny bez zmian', () => {
  assert.equal(bytes.length, 31598);
  assert.equal(createHash('md5').update(bytes).digest('hex'), 'adc401774e01ef0aa36bbf3bfb05e2e1');
  assert.equal(sha(bytes), expected.rawSHA);
  assert.equal(sha(archive.subarray(0, expected.archivePrefixBytes)), expected.archivePrefixSHA);
  const addition = Buffer.from(`\n${script}\n\n---\n`);
  assert.deepEqual(archive.subarray(expected.archivePrefixBytes, expected.archivePrefixBytes + addition.length), addition);
  for (const [slug, hash] of Object.entries(expected.oldSceneHashes)) assert.equal(sha(fs.readFileSync(`content/sceny/${slug}.md`)), hash, slug);
  assert.match(raw, /DL206_50/);
  assert.equal(fs.existsSync('google_drive'), false);
  assert.equal(episode.rozegrano, undefined);
});

test('OE 6-3: osiem etapów, wszystkie kwestie i komplet kotwic analizy bez etykiet ekstraktu', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, 8);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(script));
  assert.deepEqual(speeches(blocks.join('\n')), speeches(script));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive.toString('utf8')), []);
  assert.match(raw, /#### Dialogi warunkowe i sytuacyjne/);
  for (const text of [scene.body, archive.toString('utf8')]) assert.doesNotMatch(text, /#### Dialogi (?:warunkowe|sytuacyjne)/);
  assert.deepEqual(scene.sekcje_analizy.map(l => l.split(' → ')[1]), expected.stages);
  const titles = [...scene.body.split('## Analiza')[1].split('\n}}')[0].matchAll(/^### (.+)$/gm)].map(m => m[1]);
  assert.deepEqual(scene.sekcje_analizy.map(l => l.split(' → ')[0]), titles);
  assert.equal(scene.epizod, episode.slug);
  assert.equal(scene.numer_sceny, '6-3');
});

test('OE 6-3: pełna obsada, w tym Shiro i Shinobu spoza dodatku; Michel to Michael Blanc', () => {
  assert.deepEqual(scene.postacie, expected.chars);
  assert.equal(scene.postacie.length, 30);
  assert.deepEqual(scene.mechy, expected.machines);
  assert.equal(scene.mechy.length, 8);
  assert.deepEqual(scene.pojecia, expected.concepts);
  const speakers = new Set(speeches(script).map(l => /^\*\*(.+?):/.exec(l)[1]));
  assert.deepEqual([...speakers], Object.keys(expected.aliases));
  for (const [name, slug] of Object.entries(expected.aliases)) assert.ok(scene.postacie.includes(slug), name);
  for (const [, name, series] of raw.matchAll(/^- (.+) — seria: (.+)$/gm)) {
    const hits = stronyUczestnika(name, 'srw-oe', pages, { typ: 'postac' });
    assert.equal(hits.length, 1, name);
    assert.ok(scene.postacie.includes(hits[0].slug), name);
    assert.equal(hits[0].seria, pages.find(p => p.typ === 'seria' && p.tytul === series).slug, name);
  }
  assert.ok(scene.postacie.includes('shiro-amada') && scene.postacie.includes('shinobu-fujiwara'));
  assert.ok(!scene.postacie.includes('michel-ninorich'));
  for (const [key, values] of [['postacie', expected.chars], ['mechy', expected.machines], ['pojecia', expected.concepts], ['serie', expected.series]]) {
    for (const slug of values) assert.ok(episode[key].includes(slug), `${key}: ${slug}`);
  }
  // Maszyny rozmówców nie są automatycznie maszynami misji.
  for (const slug of ['exart', 'macross-quarter', 'rx-78-2-gundam', 'dancouga', 'shin-getter-1', 'gundam-ez8', 'fatty-ground']) assert.ok(!scene.mechy.includes(slug), slug);
});

test('OE 6-3: Super Pack ma własną kartę i pełny profil, zwykły Battroid nie zostaje nadpisany', () => {
  const page = bySlug.get(superSlug), data = JSON.parse(page.w_gre['srw-oe']);
  const name = 'VF-25F SP (B) (VF-25F Messiah/Battroid Super Pack)';
  assert.equal(page.tytul, 'VF-25F Messiah/Battroid Super Pack');
  assert.equal(page.seria, 'macross-frontier');
  assert.equal(data.dostawa, 'dostawy/srw-oe/OE_6_3.md');
  assert.equal(data.profil, name);
  assert.equal(data.dane, sourceProfile(name));
  assert.equal(tableValues(menu(superSlug)), tableValues(sourceProfile(name)));
  assert.match(menu(superSlug), /Transf.\/Odrz/);
  assert.match(menu(superSlug), /odnowa HP\/EN/);
  assert.match(menu(superSlug), /Bariera punktowa/);
  assert.match(menu(superSlug), /Gerwalk/);
  assert.match(menu(superSlug), /Grupa \(GR\)/);
  assert.match(menu(superSlug), /Tylko w wybranych misjach/);
  const weapons = [...sourceProfile(name).matchAll(/^\|\s*\d+\s*\|\s*([^|]+?)\s*\|/gm)].map(m => m[1]);
  assert.equal(weapons.length, 5);
  const html = renderMarkdown(page.body).html;
  for (const weapon of weapons) assert.ok(html.includes(`<td>${weapon}</td>`), weapon);
  for (const image of [...bySlug.get('vf-25f-messiah-battroid').body.matchAll(/!\[[^\n]+/g)].map(m => m[0])) {
    assert.ok(!page.body.includes(image.slice(image.indexOf('](') + 2, -1)), 'galeria zwykłego Battroida nie staje się galerią Super Packa');
  }
  assert.ok(bySlug.get('vf-25f-messiah-battroid').body.includes(`[[${superSlug}|`));
  assert.ok(bySlug.get('macross-frontier').body.includes(`[[${superSlug}|`));
  assert.ok(!scene.mechy.includes('vf-25f-messiah-battroid'));
});

test('OE 6-3: siedem powtórzonych kart zachowuje wszystkie wartości i pierwotną proweniencję', () => {
  const names = {
    'enh-layzner': 'Enh. Layzner (Enhanced Layzner)',
    'white-base': 'White Base',
    'b-fh-14-mysliwiec-dwuzadaniowy': 'Balarant Ftr. (B-FH-14/Myśliwiec dwuzadaniowy)',
    braver: 'Braver', fatty: 'Fatty', 'fatty-na-okrety': 'Fatty (Fatty/Na okręty)',
    'pancernik-kosmiczny-klasy-lesrion': 'Lesrion-class (Pancernik kosmiczny klasy Lesrion)',
  };
  for (const [slug, name] of Object.entries(names)) assert.equal(tableValues(menu(slug)), tableValues(sourceProfile(name)), slug);
  for (const [slug, games] of Object.entries(expected.unchangedProfiles)) {
    for (const [game, hash] of Object.entries(games)) assert.equal(sha(bySlug.get(slug).w_gre[game]), hash, `${slug}/${game}`);
  }
  for (const [slug, name] of [['bright-noa', 'Bright Noa'], ['alto-saotome', 'Alto Saotome'], ['albatro-null-eiji-asuka', 'Albatro Null Eiji Asuka'], ['mirai-yashima', 'Mirai Yashima'], ['zolnierz-gradosu', 'Żołnierz Gradosu'], ['zolnierz-balarantu', 'Żołnierz Balarantu'], ['oficer-balarantu', 'Oficer Balarantu']]) {
    assert.equal(tableValues(menu(slug)), tableValues(sourcePilot(name)), slug);
  }
  assert.match(menu('mirai-yashima'), /Pula SP.*50/);
});

test('OE 6-3: pełne wzajemne załogi, techniczne rekordy nie mnożą maszyn', () => {
  assert.deepEqual(bySlug.get(superSlug).piloci, ['alto-saotome']);
  assert.ok(bySlug.get('alto-saotome').mechy.includes(superSlug));
  assert.deepEqual(bySlug.get('white-base').piloci, ['bright-noa', 'mirai-yashima']);
  for (const slug of expected.machines) for (const pilot of bySlug.get(slug).piloci) assert.ok(bySlug.get(pilot).mechy.includes(slug), `${slug}/${pilot}`);
  for (const report of [porownajZBaza({ strony: pages }), porownajZalogi({ strony: pages })]) {
    for (const value of Object.values(report)) if (Array.isArray(value)) assert.deepEqual(value, []);
  }
  for (const slug of ['zolnierz-gradosu', 'zolnierz-balarantu', 'oficer-balarantu']) assert.equal(bySlug.get(slug).seria, undefined);
  assert.deepEqual(pages.filter(p => p.typ === 'mech' && p.slug.startsWith('fatty')).map(p => p.slug).sort(), ['fatty', 'fatty-ground', 'fatty-na-okrety']);
  assert.deepEqual(pages.filter(p => p.typ === 'mech' && p.slug.startsWith('vf-25f')).map(p => p.slug).sort(), ['vf-25f-messiah', 'vf-25f-messiah-battroid', superSlug, 'vf-25f-messiah-fighter-super-pack']);
  assert.match(raw, /×6 rekordów źródłowych Entry ID/);
  assert.doesNotMatch(scene.body.split('## Analiza')[1], /\b11 Braver|\b8 B-FH/);
});

test('OE 6-3: Prozen to wzmiankowane hasło, a polityka i finał nie wyprzedzają gry', () => {
  for (const slug of ['isto', 'prozen', 'rdzen-zoida', 'strefa-zoidow', 'super-pack']) {
    const page = bySlug.get(slug);
    assert.equal(page.typ, 'pojecie');
    assert.deepEqual(page.gry, ['srw-oe']);
    assert.match(page.body, /\[\[srw-oe-ep6-flota-isto\|/);
  }
  assert.ok(!scene.postacie.includes('prozen'));
  assert.equal(fs.existsSync('content/postacie/prozen.md'), false);
  assert.match(scene.body, /nie jest więc przedstawiona jako jednomyślnie przyjęta służba sojuszowi/);
  assert.match(bySlug.get('imperium-guylos').body, /Nie oznacza to ogłoszenia formalnego członkostwa Guylos w ISTO/);
  assert.match(bySlug.get('republika-helic').body, /od dawna pokojowym partnerem/);
  assert.match(bySlug.get('rdzen-zoida').body, /Dopóki rdzeń pozostaje cały/);
  assert.match(scene.body, /nie pokazuje jeszcze spotkania z władzami Helic ani bitwy na powierzchni/);
  assert.match(scene.body, /Nie jest to pewność zniszczenia całej floty ISTO/);
  assert.match(bySlug.get('alto-saotome').body, /Atakujący \[\[eskadra-skull/);
  assert.doesNotMatch(bySlug.get('alto-saotome').body, /Dowódca \[\[eskadra-skull/);
  assert.doesNotMatch(scene.body, /Death Saurer|Rudolph|Dark Kaiser/);
  // To motywy całych serii, nie ustalona adaptacja konkretnego odcinka.
  assert.doesNotMatch(scene.body, /## Nawiązania do oryginalnych odcinków/);
  assert.ok(episode.zrodla.includes('https://www.mahq.net/vf-25f-super/'));
  assert.ok(episode.zrodla.includes('https://en.wikipedia.org/wiki/Zoids:_Chaotic_Century'));
  assert.match(episode.body, /nie jest to odtworzenie jednego wskazanego odcinka anime/);
});

test('OE 6-3: galerie wcześniejszych stron zachowane bez podmiany lub przypisania do nowej konfiguracji', () => {
  for (const [slug, hash] of Object.entries(expected.galleries)) {
    const images = [...bySlug.get(slug).body.matchAll(/!\[[^\n]+/g)].map(m => m[0]);
    assert.equal(sha(images.join('\n')), hash, slug);
  }
});
