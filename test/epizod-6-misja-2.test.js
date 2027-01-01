/** OE 6-2: drugi front i dołączenie piosenkarek, bez zmiany misji 6-1. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { normalizujTekst, sprawdzWiernoscSceny } from '../src/srw/registry.js';
import { porownajZBaza, porownajZalogi, stronyUczestnika } from '../tools/uczestnicy-dostaw.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const expected = {
  "chars": [
    "bright-noa",
    "mirai-yashima",
    "zolnierz-gradosu",
    "zolnierz-balarantu",
    "oficer-balarantu",
    "albatro-null-eiji-asuka",
    "alto-saotome",
    "asuma-shinohara",
    "fraw-bow",
    "himari-yaegaki",
    "koji-kabuto",
    "luca-angeloni",
    "marker",
    "michael-blanc",
    "noa-izumi",
    "oscar-dublin",
    "ranka-lee",
    "seishiro",
    "sheryl-nome",
    "shiro-amada",
    "sergeant-keroro"
  ],
  "machines": [
    "white-base",
    "b-fh-14-mysliwiec-dwuzadaniowy",
    "braver",
    "fatty",
    "fatty-ground",
    "pancernik-kosmiczny-klasy-lesrion"
  ],
  "concepts": [
    "planeta-vajr",
    "uklad-frontier",
    "stacja-connect-frontier",
    "connect-force",
    "balarant",
    "grados",
    "armored-trooper"
  ],
  "series": [
    "mobile-suit-gundam-1979",
    "blue-comet-spt-layzner",
    "macross-frontier",
    "mobile-police-patlabor",
    "super-robot-wars-original",
    "mazinger-edition-z-the-impact",
    "mobile-suit-gundam-08th-ms-team",
    "sgt-frog",
    "votoms"
  ],
  "stages": [
    "Ep. 6 Rodzima planeta Vajra",
    "White Base na planecie macierzystej Vajry",
    "Zasadzka AT",
    "Zatopienie wrogiego okrętu",
    "Koniec bitwy naziemnej",
    "Stacja Connect / Sala konferencyjna"
  ],
  "rawSHA": "c3f07f494403c8296bbc7d506b4f8e8c80e313ece56cdcca52b4f8a2bef4b4bb",
  "archivePrefixSHA": "89a6f312f7fc0a1bfd462db5e5ecb937bdd8ea029ec4c5a9bd6327154fd843d6",
  "archivePrefixBytes": 13193,
  "profiles": {
    "b-fh-14-mysliwiec-dwuzadaniowy": "Balarant Ftr. (B-FH-14/Myśliwiec dwuzadaniowy)",
    "fatty-ground": "Ground Fatty (Fatty (Ground))",
    "pancernik-kosmiczny-klasy-lesrion": "Lesrion-class (Pancernik kosmiczny klasy Lesrion)"
  }
};
const historic = {
  "scene61": "60cd055ed7bed14aad226c25fd75de59c25e12e6b3556af049e68b09876bbc33",
  "episodeCharacters": [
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
    "sergeant-keroro"
  ],
  "episodeMachines": [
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
    "pancernik-kosmiczny-klasy-lesrion"
  ],
  "episodeSeries": [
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
    "sgt-frog"
  ],
  "profiles": {
    "white-base": {
      "srw-oe": "{\"dostawa\": \"dostawy/srw-oe/jednostki-piloci-i-uzbrojenie-pl.md\", \"profil\": \"White Base\", \"dane\": \"**Seria:** Mobile Suit Gundam\\n### Macierzyste zdolności maszyny\\n- **Okręt-matka (poziom bazowy 1):** Sojusznicy: przewóz i start; HP/EN przewoż.+20%; SP/Morale pilota+2; Odporn.: \\\"Przebicie\\\" \\\"Pchnięcie\\\" \\\"Rzut\\\"\\n- **Ciężki panc. (poziom bazowy 1):** Obraż.-12%\\n- **Odnowa EN (poziom bazowy 1):** EN co turę+4%\\n### Uzbrojenie i wymienione działania\\n#### Broń i działania z niezerowym selektorem\\n| Miejsce | Nazwa | Moc bazowa | Zasięg | Trafienie | EN | Morale | Warunek | Zdolności — opisy bazowe |\\n|---:|---|---:|:---:|---:|---:|---:|---|---|\\n| 0 | Karabin przeciwlotniczy | 1800 | 1–3 | +30 | 40 | — | Brak w tym polu | **Atak MAP (bez poziomu):** Atakuje wrogów w Zasięg; Bez kontry; Nie do wsparcia ani kontry |\\n| 1 | Duże rakiety | 2200 | 1–4 | +20 | 30 | — | Brak w tym polu | Brak odwołania w dwóch polach efektów broni |\\n| 2 | Podwójne działo główne | 2800 | 1–6 | +30 | 60 | — | Brak w tym polu | **Na okręty (poziom bazowy 1):** \\\"Okręt-matka\\\" \\\"Okręt\\\": Cel+70% Atk x1.8; **Broń wiązkowa (poziom bazowy 1):** Kryt+4% Unik-4% |\\n| 3 | Działo megacząsteczkowe | 3200 | 3–5 | +0 | 80 | — | Brak w tym polu | **Na okręty (poziom bazowy 1):** \\\"Okręt-matka\\\" \\\"Okręt\\\": Cel+70% Atk x1.8; **Broń wiązkowa (poziom bazowy 1):** Kryt+4% Unik-4% |\"}"
    },
    "braver": {
      "srw-oe": "{\"dostawa\": \"dostawy/srw-oe/dostawa_3_5.txt\", \"profil\": \"Braver\", \"dane\": \"### Uzbrojenie i wymienione działania\\n\\n#### Broń i działania z niezerowym selektorem\\n\\n| Miejsce | Nazwa        | Moc bazowa | Zasięg | Trafienie |  EN | Morale | Warunek         | Zdolności — opisy bazowe                                |\\n| ------: | ------------ | ---------: | :----: | --------: | --: | -----: | --------------- | ------------------------------------------------------- |\\n|       0 | Knuckle Shot |       1400 |  1–1   |       +50 |   0 |      — | Brak w tym polu | **Pchnięcie (poziom bazowy 1):** Odpycha wroga o 1 pole |\\n|         |              |            |        |           |     |        |                 |   Zderzenie Obraż.500 Obraż. od upadku 1000             |\\n|         |              |            |        |           |     |        |                 |   Ignoruje Osłonę; bez wsparcia                         |\\n|       1 | Laserd Rifle |       1600 |  1–4   |       +20 |  10 |      — | Brak w tym polu | **Broń wiązkowa (poziom bazowy 1):** Kryt+4% Unik-4%    |\"}"
    },
    "fatty": {
      "srw-oe": "{\"dostawa\": \"dostawy/srw-oe/OE_6_1.md\", \"profil\": \"Fatty\", \"dane\": \"**Seria:** VOTOMS\\n\\n### Uzbrojenie i wymienione działania\\n\\n#### Broń i działania z niezerowym selektorem\\n\\n| Miejsce | Nazwa             | Moc bazowa | Zasięg | Trafienie |  EN | Morale | Warunek         | Zdolności — opisy bazowe                    |\\n| ------: | ----------------- | ---------: | :----: | --------: | --: | -----: | --------------- | ------------------------------------------- |\\n|       0 | Catapult Launcher |       1400 |  1–4   |       +50 |   5 |      — | Brak w tym polu | Brak odwołania w dwóch polach efektów broni |\"}"
    }
  },
  "galleries": {
    "albatro-null-eiji-asuka": [
      "![Albatro Null Eiji Asuka — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Albatro%20Null%20Eiji%20Asuka.png)"
    ],
    "alto-saotome": [
      "![Alto Saotome — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Alto%20Saotome.png)"
    ],
    "asuma-shinohara": [
      "![Asuma Shinohara — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Asuma%20Shinohara.png)"
    ],
    "bright-noa": [
      "![Bright Noa — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Bright%20Noa.png)"
    ],
    "fraw-bow": [
      "![Fraw Bow — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Fraw%20Bow.png)"
    ],
    "himari-yaegaki": [
      "![Himari Yaegaki — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Himari%20Yaegaki.png)"
    ],
    "koji-kabuto": [
      "![Koji Kabuto — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Koji%20Kabuto.png)"
    ],
    "luca-angeloni": [
      "![Luca Angeloni — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Luca%20Angeloni.png)"
    ],
    "marker": [
      "![Marker Clan — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Marker%20Clan.png)"
    ],
    "michael-blanc": [
      "![Michael Blanc — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Michael%20Blanc.png)"
    ],
    "mirai-yashima": [
      "![Mirai Yashima — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Mirai%20Yashima.png)"
    ],
    "noa-izumi": [
      "![Noa Izumi — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Noa%20Izumi.png)"
    ],
    "oscar-dublin": [
      "![Oscar Dublin — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Oscar%20Dublin.png)"
    ],
    "ranka-lee": [
      "![Ranka Lee — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Ranka%20Lee.png)"
    ],
    "seishiro": [
      "![Seishiro Kusanagi — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Seishiro%20Kusanagi.png)"
    ],
    "sergeant-keroro": [
      "![Sierżant Keroro — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Sier%C5%BCant%20Keroro.png)"
    ],
    "sheryl-nome": [
      "![Sheryl Nome — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Sheryl%20Nome.png)"
    ],
    "shiro-amada": [
      "![Shiro Amada — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Shiro%20Amada.png)"
    ],
    "braver": [
      "![Braver — ilustracja 1 z 2](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/Braver.png)",
      "![Braver — ilustracja 2 z 2](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/Braver%202.png)"
    ],
    "fatty": [
      "![Fatty — ilustracja 1 z 2](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/Fatty.png)",
      "![Fatty — ilustracja 2 z 2](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/Fatty%202.png)"
    ],
    "white-base": [
      "![White Base — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/White%20Base.png)"
    ]
  }
};
const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const scene = bySlug.get('srw-oe-ep6-rodzima-planeta-vajra');
const episode = bySlug.get('srw-oe-ep6');
const bytes = fs.readFileSync('dostawy/srw-oe/OE_6_2.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const script = raw.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep006.md');
const sha = text => createHash('sha256').update(text).digest('hex');
const profiles = raw.split('#### Domyślne mechy i jednostki')[1].split('#### Piloci i postacie')[0];
const pilots = raw.split('#### Piloci i postacie w misji')[1].split('*Postacie wypowiadające')[0];
const sourceProfile = name => profiles.split(`\n## ${name}\n`)[1].split('\n---\n')[0].trim();
const sourcePilot = name => pilots.split(`\n#### ${name}\n`)[1].split('\n---\n')[0].trim();
const clean = text => text.replace(/### Macierzyste zdolności maszyny\n\nBrak niezerowego przypisania[^\n]*\n\n/g, '').split('\n').map(l => l.trimEnd()).join('\n').trim();
const menu = slug => [...bySlug.get(slug).body.matchAll(/\{\{menu gra=srw-oe\n([\s\S]*?)\n\}\}/g)].filter(m => /## Parametry/.test(m[1])).map(m => m[1]).join('\n');
// Dawne tabele łączą efekty średnikiem zamiast osobnego wiersza kontynuacji.
// Wszystkie wartości i słowa efektów pozostają w porównaniu, także kolejność.
const tableValues = text => text.split('\n').filter(l => l.startsWith('|') && !/^\|[\s|:-]+\|$/.test(l)).join('')
  .replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1').replace(/[\s|;*'\\]/g, '');
test('OE 6-2: oryginał Drive bajtowo i tylko dopisanie do archiwum po skorygowanej misji 6-1', () => {
  assert.equal(bytes.length, 19301);
  assert.equal(createHash('md5').update(bytes).digest('hex'), 'd49b932b1f863f680242ab2ff50741b2');
  assert.equal(sha(bytes), expected.rawSHA);
  assert.equal(sha(archive.subarray(0, expected.archivePrefixBytes)), expected.archivePrefixSHA);
  const addition = Buffer.from(`\n${script}\n\n---\n`);
  assert.deepEqual(archive.subarray(expected.archivePrefixBytes, expected.archivePrefixBytes + addition.length), addition);
  assert.equal(sha(fs.readFileSync('dostawy/srw-oe/OE_6_1.md')), '9aa04e065b2920a7e51fea9ea6930026b4ca50d6b192624340eec00807a0e692');
  assert.equal(sha(fs.readFileSync('content/sceny/srw-oe-ep6-macross-frontier.md')), historic.scene61);
  assert.equal(fs.existsSync('google_drive'), false);
  assert.match(raw, /DL206_12/);
  assert.equal(scene.numer_sceny, '6-2');
  assert.equal(scene.epizod, episode.slug);
  assert.equal(episode.rozegrano, undefined);
});
test('OE 6-2: pełny dialog, sześć etapów i dokładnie sześć odsyłaczy z analizy', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, 6);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(script));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive.toString('utf8')), []);
  const speeches = text => [...text.matchAll(/^\*\*[^*]+?:\*\*.*$/gm)].map(m => m[0]);
  assert.deepEqual(speeches(blocks.join('\n')), speeches(script));
  assert.match(raw, /#### Dialogi warunkowe/);
  assert.doesNotMatch(scene.body, /#### Dialogi warunkowe/);
  assert.deepEqual(scene.sekcje_analizy.map(l => l.split(' → ')[1]), expected.stages);
  const analysisTitles = [...scene.body.split('## Analiza')[1].split('\n}}')[0].matchAll(/^### (.+)$/gm)].map(m => m[1]);
  assert.deepEqual(scene.sekcje_analizy.map(l => l.split(' → ')[0]), analysisTitles);
});
test('OE 6-2: 21 postaci, sześć jednostek i pełna agregacja epizodu, bez zgadywania maszyn mówców', () => {
  assert.deepEqual(scene.postacie, expected.chars);
  assert.deepEqual(scene.mechy, expected.machines);
  assert.deepEqual(episode.postacie.slice(0, historic.episodeCharacters.length), historic.episodeCharacters);
  assert.deepEqual(episode.mechy.slice(0, historic.episodeMachines.length), historic.episodeMachines);
  assert.deepEqual(episode.serie.slice(0, historic.episodeSeries.length), historic.episodeSeries);
  assert.deepEqual(scene.pojecia, expected.concepts);
  assert.equal(expected.series.length, 9);
  for (const [, name, seriesTitle] of raw.matchAll(/^- (.+) — seria: (.+)$/gm)) {
    const hits = stronyUczestnika(name, 'srw-oe', pages, { typ: 'postac' });
    assert.equal(hits.length, 1, name);
    assert.ok(scene.postacie.includes(hits[0].slug), name);
    assert.equal(hits[0].seria, pages.find(p => p.typ === 'seria' && p.tytul === seriesTitle).slug, name);
  }
  assert.ok(scene.postacie.includes('michael-blanc'));
  assert.ok(!scene.postacie.includes('michel-ninorich'));
  assert.ok(!scene.mechy.includes('fatty-na-okrety'));
  assert.deepEqual(pages.filter(p => p.typ === 'mech' && p.slug.startsWith('fatty')).map(p => p.slug).sort(), ['fatty', 'fatty-ground', 'fatty-na-okrety']);
  for (const slug of ['ranka-lee', 'sheryl-nome']) assert.deepEqual(bySlug.get(slug).mechy, []);
});
test('OE 6-2: trzy nowe karty wierne każdej komórce i każdemu efektowi, z pełnymi danymi w w_gre', () => {
  for (const [slug, name] of Object.entries(expected.profiles)) {
    const page = bySlug.get(slug), data = JSON.parse(page.w_gre['srw-oe']);
    assert.equal(data.dostawa, 'dostawy/srw-oe/OE_6_2.md');
    assert.equal(data.profil, name);
    assert.equal(data.dane, clean(sourceProfile(name)));
    assert.equal(tableValues(menu(slug)), tableValues(sourceProfile(name)), slug);
    assert.equal(page.seria, 'votoms');
    assert.doesNotMatch(page.body, /Brak niezerowego przypisania/);
    const html = renderMarkdown(page.body).html;
    for (const [, weapon] of sourceProfile(name).matchAll(/^\|\s*\d+\s*\|\s*([^|]+?)\s*\|/gm)) assert.ok(html.includes(`<td>${weapon.trim()}</td>`), weapon);
  }
  assert.match(menu('pancernik-kosmiczny-klasy-lesrion'), /Atak MAP/);
  assert.match(menu('pancernik-kosmiczny-klasy-lesrion'), /Odporn\..*Przebicie.*Pchnięcie.*Rzut/);
  assert.match(menu('fatty-ground'), /Ostrzał pośr/);
  assert.match(menu('fatty-ground'), /Na ląd/);
  assert.match(menu('b-fh-14-mysliwiec-dwuzadaniowy'), /Na powietrze/);
  assert.match(menu('b-fh-14-mysliwiec-dwuzadaniowy'), /Ucieczka/);
});
test('OE 6-2: powtórzone trzy profile i pięć kart pilotów zachowują wszystkie wartości', () => {
  for (const [slug, name] of [['white-base', 'White Base'], ['braver', 'Braver'], ['fatty', 'Fatty']]) {
    assert.equal(tableValues(menu(slug)), tableValues(sourceProfile(name)), slug);
    assert.deepEqual(bySlug.get(slug).w_gre, historic.profiles[slug], `${slug}: pierwotna proweniencja bez zmiany dla identycznych danych`);
  }
  for (const [slug, name] of [['bright-noa', 'Bright Noa'], ['mirai-yashima', 'Mirai Yashima'], ['zolnierz-gradosu', 'Żołnierz Gradosu'], ['zolnierz-balarantu', 'Żołnierz Balarantu'], ['oficer-balarantu', 'Oficer Balarantu']]) {
    assert.equal(tableValues(menu(slug)), tableValues(sourcePilot(name)), slug);
  }
  assert.match(menu('mirai-yashima'), /Pula SP.*50/);
  assert.match(menu('oficer-balarantu'), /Potencjał/);
  for (const slug of ['oficer-balarantu', 'zolnierz-balarantu', 'zolnierz-gradosu']) assert.equal(bySlug.get(slug).seria, undefined);
});
test('OE 6-2: pełne i wzajemne załogi oraz seria zgodna z dostawą', () => {
  assert.deepEqual(bySlug.get('white-base').piloci, ['bright-noa', 'mirai-yashima']);
  assert.deepEqual(bySlug.get('oficer-balarantu').mechy, ['pancernik-kosmiczny-klasy-lesrion']);
  for (const slug of expected.machines) {
    for (const pilot of bySlug.get(slug).piloci) assert.ok(bySlug.get(pilot).mechy.includes(slug));
  }
  for (const report of [porownajZBaza({ strony: pages }), porownajZalogi({ strony: pages })]) {
    for (const value of Object.values(report)) if (Array.isArray(value)) assert.deepEqual(value, []);
  }
});
test('OE 6-2: granica losu oficera, oczekiwanie na wsparcie i własna trasa Connect zamiast przypisania jej anime', () => {
  assert.match(scene.body, /Zgoda na ewakuację nie jest potwierdzeniem ocalenia ani schwytania oficera/);
  assert.match(scene.body, /White Base pozostaje na miejscu, czekając na wsparcie/);
  assert.match(scene.body, /nie pokazany już wylot do kolejnego świata/);
  assert.match(scene.body, /odcinka 25 „The Sound Of You”/);
  assert.match(scene.body, /odcinek 7 „First Attack”/);
  assert.match(scene.body, /Ranka jest wówczas na widowni/);
  assert.ok(scene.zrodla.includes('https://en.wikipedia.org/wiki/List_of_Macross_Frontier_episodes'));
  assert.match(bySlug.get('oficer-balarantu').body, /nie przesądza, czy dotarł do kapsuły i ocalał/);
  assert.match(bySlug.get('connect-force').body, /trasę koncertową/);
  assert.match(bySlug.get('pancernik-kosmiczny-klasy-lesrion').body, /indywidualny los dowódcy pozostaje nierozstrzygnięty/);
});
test('OE 6-2: wcześniejsze galerie i przypisania pozostają mimo kolejnych dostaw ilustracji', () => {
  const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
  assert.equal(manifest.weryfikacjaZdalna, false);
  for (const [slug, gallery] of Object.entries(historic.galleries)) {
    assert.deepEqual([...bySlug.get(slug).body.matchAll(/!\[[^\n]+/g)].map(m => m[0]), gallery, slug);
    for (const image of gallery) {
      const url = image.slice(image.indexOf('](') + 2, -1);
      const file = decodeURIComponent(url.slice(manifest.baseUrl.length + 1));
      assert.ok(manifest.encje[slug].includes(file), `${slug}: ${file}`);
    }
  }
});
