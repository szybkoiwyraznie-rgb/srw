/** OE 6-4: bajty źródła, pełny dialog, logistyka bramy i najnowszy profil Quartera. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony, wczytajCoNowego } from '../tools/content-loader.mjs';
import { normalizujTekst, sprawdzWiernoscSceny } from '../src/srw/registry.js';
import { porownajZBaza, porownajZalogi } from '../tools/uczestnicy-dostaw.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const expected = {
  "rawSHA": "88958aa80d6d05ed3e9573fe1dfa0eb4fd416fe558fd430f6be5d78fe6f2072b",
  "archivePrefixBytes": 25255,
  "archivePrefixSHA": "b35e96482e3a7546e82c22377e25f700c87d0a22f0989c7fddaf4e54b71a76e1",
  "chars": [
    "seishiro",
    "himari-yaegaki",
    "monica-lang",
    "jeffrey-wilder",
    "ram-hoa",
    "catherine-glass",
    "jin-hyuga",
    "shingo-hojo",
    "killy-gagley",
    "remy-shimada",
    "kamina",
    "albatro-null-eiji-asuka",
    "bobby-margot",
    "zolnierz-gradosu",
    "zolnierz-balarantu",
    "oficer-balarantu"
  ],
  "machines": [
    "macross-quarter",
    "braver",
    "fatty",
    "fatty-na-okrety",
    "pancernik-kosmiczny-klasy-lesrion"
  ],
  "concepts": [
    "connect-force",
    "isto",
    "baza-wysunieta-isto",
    "brama-warp",
    "strefa-zoidow",
    "planeta-zi",
    "grados",
    "balarant"
  ],
  "series": [
    "super-robot-wars-original",
    "macross-frontier",
    "matchless-raijin-oh",
    "goshogun",
    "tengen-toppa-gurren-lagann",
    "blue-comet-spt-layzner",
    "votoms"
  ],
  "stages": [
    "Operacja: przeciąć szlak warp",
    "Macross Quarter / Mostek",
    "Kapitulacja bazy"
  ],
  "unchangedProfiles": {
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
    }
  },
  "historicFiles": {
    "content/sceny/srw-oe-ep6-macross-frontier.md": "60cd055ed7bed14aad226c25fd75de59c25e12e6b3556af049e68b09876bbc33",
    "content/sceny/srw-oe-ep6-rodzima-planeta-vajra.md": "d9d9b868a085ec538431da42e7dcd35889f778387e577333dbc96aea146800c4",
    "content/sceny/srw-oe-ep6-flota-isto.md": "5071e8631b57e6fad2f304c3057157d9f0b3316016b6bad2e615034dbe975c95"
  },
  "attackModeSHA": "210c75593d6c272fbef05525d79e2c4a7323bc3c2a9b80567bd20e1ae9ff92c1",
  "manifestSHA": "57536716ad6773da1ac3659d6fde3620454809c6d6dca630c8f66f3473bad87f",
  "galleriesSHA": "861cd9e8a8d97c092e2cd4ec56a1416122b4b64582aa6b46b7a3a3fa160379e6",
  "otherGamesSHA": "68df817e27bb3089d9c88003933607ae759e52f86be09dec515b889a3c1cb26e",
  "quarterPriorTableSHA": "f7034e1433f5180973995b31672445a251b12624fef9583944c5e21225ac63f8",
  "episodePrior": {
    "postacie": [
      "adeu-waltham",
      "alan-igor",
      "albatro-null-eiji-asuka",
      "asuma-shinohara",
      "bright-noa",
      "himari-yaegaki",
      "isao-ota",
      "kanuka-clancy",
      "kiichi-goto",
      "koji-kabuto",
      "luca-angeloni",
      "maria-shiratori",
      "masaki-andoh",
      "michael-blanc",
      "mikiyasu-shinshi",
      "mina-roshan",
      "monica-lang",
      "noa-izumi",
      "ozma-lee",
      "ram-hoa",
      "ranka-lee",
      "rei",
      "sara-yuki",
      "seishiro",
      "sheryl-nome",
      "shigeo-shiba",
      "shinobu-fujiwara",
      "alto-saotome",
      "jeffrey-wilder",
      "catherine-glass",
      "bobby-margot",
      "zolnierz-gradosu",
      "oficer-gradosu",
      "zolnierz-balarantu",
      "gavlet-gablae",
      "eledore-massis",
      "kai-shiden",
      "mirai-yashima",
      "oficer-balarantu",
      "fraw-bow",
      "marker",
      "oscar-dublin",
      "shiro-amada",
      "sergeant-keroro",
      "hiromi-yamazaki",
      "kei",
      "gai",
      "seitaro-sakaki",
      "amuro-ray"
    ],
    "mechy": [
      "macross-quarter",
      "vf-25f-messiah",
      "bat-shu",
      "braver",
      "fatty",
      "fatty-na-okrety",
      "lotniskowiec-gradosu",
      "white-base",
      "b-fh-14-mysliwiec-dwuzadaniowy",
      "fatty-ground",
      "pancernik-kosmiczny-klasy-lesrion",
      "enh-layzner",
      "vf-25f-messiah-battroid-super-pack"
    ],
    "pojecia": [
      "uklad-frontier",
      "planeta-vajr",
      "vajra",
      "stacja-connect-frontier",
      "connect-force",
      "ark-ship",
      "brama-warp",
      "eskadra-skull",
      "grados",
      "balarant",
      "armored-trooper",
      "isto",
      "pentagona",
      "planeta-zi",
      "strefa-zoidow",
      "zoidy",
      "rdzen-zoida",
      "imperium-guylos",
      "republika-helic",
      "prozen",
      "super-pack",
      "minovsky-particles",
      "labor"
    ],
    "serie": [
      "ryu-knight",
      "super-beast-machine-god-dancouga",
      "blue-comet-spt-layzner",
      "mobile-police-patlabor",
      "mobile-suit-gundam-1979",
      "super-robot-wars-original",
      "mazinger-edition-z-the-impact",
      "macross-frontier",
      "matchless-raijin-oh",
      "heavy-metal-l-gaim",
      "mobile-suit-gundam-08th-ms-team",
      "votoms",
      "sgt-frog",
      "getter-robo-armageddon",
      "zoids-chaotic-century"
    ]
  }
};

const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const scene = bySlug.get('srw-oe-ep6-operacja-przeciac-szlak-warp');
const episode = bySlug.get('srw-oe-ep6');
const source = 'dostawy/srw-oe/OE_6_4.md';
const bytes = fs.readFileSync(source);
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const script = raw.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep006.md');
const sha = text => createHash('sha256').update(text).digest('hex');
const profiles = raw.split('#### Domyślne mechy i jednostki')[1].split('#### Piloci i postacie')[0];
const pilots = raw.split('#### Piloci i postacie w misji')[1].split('*Postacie wypowiadające')[0];
const sourceProfile = name => profiles.split(`\n## ${name}\n`)[1].split('\n---\n')[0].trim();
const sourcePilot = name => pilots.split(`\n#### ${name}\n`)[1].split('\n---\n')[0].trim();
const menu = slug => [...bySlug.get(slug).body.matchAll(/\{\{menu gra=srw-oe\n([\s\S]*?)\n\}\}/g)]
  .filter(m => /## Parametry/.test(m[1])).map(m => m[1]).join('\n');
const tableValues = text => text.split('\n').filter(l => l.startsWith('|') && !/^\|[\s|:-]+\|$/.test(l)).join('')
  .replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1').replace(/[\s|;*'\\]/g, '');
const speeches = text => [...text.matchAll(/^\*\*[^*]+?:\*\*.*$/gm)].map(m => m[0]);

test('OE 6-4: nietykalny oryginał Drive i przyrostowy zapis po pełnym prefiksie epizodu', () => {
  assert.equal(bytes.length, 17617);
  assert.equal(createHash('md5').update(bytes).digest('hex'), '0b8de0ffa2240605b1a808800120f009');
  assert.equal(sha(bytes), expected.rawSHA);
  assert.equal(sha(archive.subarray(0, expected.archivePrefixBytes)), expected.archivePrefixSHA);
  const addition = Buffer.from(`\n${script}\n\n---\n`);
  assert.deepEqual(archive.subarray(expected.archivePrefixBytes, expected.archivePrefixBytes + addition.length), addition);
  for (const [file, hash] of Object.entries(expected.historicFiles)) assert.equal(sha(fs.readFileSync(file)), hash, file);
  assert.match(fs.readFileSync('.gitattributes', 'utf8'), /^dostawy\/srw-oe\/OE_6_4\.md -text whitespace=-blank-at-eol,cr-at-eol$/m);
});

test('OE 6-4: trzy etapy, każda kwestia, trzy analizy i dokładne kotwice', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, 3);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(script));
  assert.deepEqual(speeches(blocks.join('\n')), speeches(script));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive.toString('utf8')), []);
  assert.deepEqual(scene.sekcje_analizy.map(s => s.split(' → ')[1]), expected.stages);
  assert.deepEqual([...scene.body.split('## Analiza')[1].split('\n}}')[0].matchAll(/^### (.+)$/gm)].map(m => m[1]), scene.sekcje_analizy.map(s => s.split(' → ')[0]));
  assert.doesNotMatch(scene.body, /#### Dialogi warunkowe/);
  assert.match(raw, /#### Dialogi warunkowe/);
  assert.match(blocks.join('\n'), /\*\*Jin:\*\* Tch/);
});

test('OE 6-4: dwanaście głosów i cztery rekordy tylko z deploymentu, bez mecha dopisanego do każdego mówcy', () => {
  assert.equal(scene.numer_sceny, '6-4');
  assert.equal(scene.epizod, episode.slug);
  assert.deepEqual(scene.postacie, expected.chars);
  assert.equal(new Set(speeches(script).map(s => s.split(':')[0])).size, 12);
  assert.deepEqual(scene.mechy, expected.machines);
  assert.deepEqual(scene.pojecia, expected.concepts);
  for (const [key, values] of Object.entries(expected.episodePrior)) assert.deepEqual(episode[key].slice(0, values.length), values);
  for (const [key, values] of Object.entries({ postacie: expected.chars, mechy: expected.machines, pojecia: expected.concepts, serie: expected.series })) {
    for (const slug of values) assert.ok(episode[key].includes(slug), `${key}/${slug}`);
  }
  assert.ok(!scene.mechy.includes('goshogun-robo'));
  assert.ok(!scene.mechy.includes('raijin-oh'));
  assert.ok(!scene.mechy.includes('enh-layzner'));
  assert.ok(!scene.mechy.includes('gurren-lagann'));
  assert.ok(!scene.mechy.includes('macross-quarter-attack-mode'));
  assert.match(raw, /DL206_60/);
  assert.match(raw, /×3 rekordy źródłowe Entry ID/);
  assert.equal(bySlug.get('baza-wysunieta-isto').typ, 'pojecie');
});

test('OE 6-4: Quarter ma Śpiew od tej operacji, bez technicznej flagi w kronice, a stare trzy bronie nie zmieniają żadnej wartości', () => {
  const quarter = bySlug.get('macross-quarter'), data = JSON.parse(quarter.w_gre['srw-oe']);
  const name = 'M.Quarter/Fort (Macross Quarter (forteca))';
  assert.equal(data.dostawa, source);
  assert.equal(data.profil, 'M.Quarter/Fort');
  // Korekta właściciela: flaga katalogowa nie jest warunkiem fabularnym.
  // Jedyna różnica względem nietykalnego oryginału to usunięcie tej technicznej komórki.
  const publicProfile = sourceProfile(name).replace('Flaga warunkowa 1129', '—');
  assert.equal(data.dane, publicProfile);
  assert.equal(tableValues(menu(quarter.slug)), tableValues(publicProfile));
  const beforeSong = data.dane.replace(/^\|\s*3\s*\|[^\n]+\n?/m, '');
  assert.equal(sha(tableValues(beforeSong)), expected.quarterPriorTableSHA);
  assert.match(menu(quarter.slug), /\|\s*3\s*\| Śpiew\s*\|\s*0\s*\|\s*1–4\s*\|\s*\+0\s*\|\s*0\s*\|\s*—\s*\|\s*—\s*\|/);
  assert.match(menu(quarter.slug), /SP\+2 Morale\+1/);
  const html = renderMarkdown(quarter.body).html;
  for (const word of ['Śpiew', 'Macross Cannon', 'SP+2 Morale+1']) assert.ok(html.includes(word));
  assert.match(raw, /Flaga warunkowa 1129/); // historia źródłowa bez zmian
  for (const page of pages) {
    assert.doesNotMatch(page.body, /1129|warunkow[\p{L}]* Śpiew/u, page.slug);
    assert.doesNotMatch(JSON.stringify(page.w_gre ?? {}), /1129/, page.slug);
  }
  for (const slug of ['macross-quarter', 'macross-frontier']) {
    assert.match(bySlug.get(slug).body, /Od tej operacji Quarter dysponuje Śpiewem/);
  }
  assert.equal(sha(fs.readFileSync('content/mechy/macross-quarter-attack-mode.md')), expected.attackModeSHA);
});

test('OE 6-4: cztery powtórzone profile i sześć kart pilotów nadal zgodne, bez wymiany pierwotnej proweniencji', () => {
  const names = { braver: 'Braver', fatty: 'Fatty', 'fatty-na-okrety': 'Fatty (Fatty/Na okręty)', 'pancernik-kosmiczny-klasy-lesrion': 'Lesrion-class (Pancernik kosmiczny klasy Lesrion)' };
  for (const [slug, name] of Object.entries(names)) {
    assert.equal(tableValues(menu(slug)), tableValues(sourceProfile(name)), slug);
    for (const [game, hash] of Object.entries(expected.unchangedProfiles[slug])) assert.equal(sha(bySlug.get(slug).w_gre[game]), hash, `${slug}/${game}`);
  }
  for (const [slug, name] of [['jeffrey-wilder', 'Jeffrey Wilder'], ['bobby-margot', 'Bobby Margot'], ['catherine-glass', 'Catherine Glass'], ['zolnierz-gradosu', 'Żołnierz Gradosu'], ['zolnierz-balarantu', 'Żołnierz Balarantu'], ['oficer-balarantu', 'Oficer Balarantu']]) {
    assert.equal(tableValues(menu(slug)), tableValues(sourcePilot(name)), slug);
  }
  for (const slug of ['zolnierz-gradosu', 'zolnierz-balarantu', 'oficer-balarantu']) assert.equal(bySlug.get(slug).seria, undefined);
});

test('OE 6-4: wzajemne załogi i wszystkie przypisania uczestników pozostają zgodne z dostawami', () => {
  assert.deepEqual(bySlug.get('macross-quarter').piloci, ['jeffrey-wilder', 'bobby-margot', 'catherine-glass']);
  for (const slug of expected.machines) for (const pilot of bySlug.get(slug).piloci) assert.ok(bySlug.get(pilot).mechy.includes(slug), `${slug}/${pilot}`);
  for (const report of [porownajZBaza({ strony: pages }), porownajZalogi({ strony: pages })]) {
    for (const value of Object.values(report)) if (Array.isArray(value)) assert.deepEqual(value, []);
  }
});

test('OE 6-4: kapitulacja i rozkaz badania, nie potwierdzone wysadzenie pierścienia lub występ śpiewaczek', () => {
  const analysis = scene.body.split('## Analiza')[1];
  for (const word of ['wraku', 'ładunku', 'jednym końcu']) {
    assert.ok(analysis.includes(word), word);
  }
  assert.match(analysis, /zespół badawczy/);
  assert.match(analysis, /Kapitulacja nie potwierdza wysadzenia pierścienia/);
  assert.match(analysis, /Przyczyna.*pozostaje nieznana/);
  assert.ok(!scene.postacie.includes('ranka-lee') && !scene.postacie.includes('sheryl-nome'));
  assert.doesNotMatch(scene.body, /## Nawiązania do oryginalnych odcinków/);
  const message = wczytajCoNowego().find(e => e.tekst.includes(scene.slug));
  assert.ok(message?.czas);
  assert.match(message.tekst, /kapituluje/);
  assert.match(message.tekst, /zespół badawczy/);
});

test('OE 6-4: wszystkie dotychczasowe galerie, manifest i bloki innych gier pozostają nietknięte', () => {
  const galleries = pages.filter(p => !["dark-horn", "saber-tiger-raven", "raven", "rob-herman", "shadow"].includes(p.slug)).filter(p => /!\[[^\n]+/.test(p.body)).map(p => [p.slug, [...p.body.matchAll(/!\[[^\n]+/g)].map(m => m[0])]).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  assert.equal(sha(JSON.stringify(galleries)), expected.galleriesSHA);
  const other = pages.filter(p => p.slug !== 'srw-oe-ep6-czarny-organoid').map(p => [p.slug, [...p.body.matchAll(/\{\{\w+ gra=(?!srw-oe\b)[^\n]+\n[\s\S]*?\n\}\}/g)].map(m => m[0].replace(/\n\nWydarzenia „Czarnego Organoida”[^\n]+/, ''))]).filter(([, b]) => b.length).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  assert.equal(sha(JSON.stringify(other)), expected.otherGamesSHA);
  // Późniejsza dostawa ilustracji 6-5 zmienia tylko pięć jawnych galerii i metadane odczytu.
  const priorAssignments = Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8')).encje).filter(([slug]) => !["dark-horn", "saber-tiger-raven", "raven", "rob-herman", "shadow"].includes(slug)));
  assert.equal(sha(JSON.stringify(priorAssignments)), '119b934cdcf01df2002747e1c4ed95564c7a66fd1fc470a4eccee4dabce38eb1');
});
