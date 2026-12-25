/** SRW Y 2-1: pełna dostawa, nowy epizod, wspólne encje i nienaruszone OE. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony, wczytajSkrypty } from '../tools/content-loader.mjs';
import { sprawdzWiernoscSceny, serieDlaGry } from '../src/srw/registry.js';
import { renderMarkdown } from '../src/srw/markdown.js';
import { porownajZBaza, porownajZalogi } from '../tools/uczestnicy-dostaw.mjs';

const expected = {
  "chars": [
    "akira-hibiki",
    "cross-tsukinowa",
    "echika-y-franburnett",
    "gauma",
    "takuma-nagare",
    "tetsuya-tsurugi",
    "annina-servania",
    "baku-yamagishi",
    "chise-asukagawa",
    "daizaburo-higashiyama",
    "domon-kasshu",
    "hayato-jin",
    "ichiro-hibiki",
    "koyomi-yamanaka",
    "kyuzo-hibiki",
    "mari-sakurano",
    "mina-narive",
    "novey-dickens",
    "rain-mikamura",
    "rei-asuka",
    "reiko-hibiki",
    "show-kamui",
    "tajemniczy-glos",
    "taro-sarumaru",
    "wren",
    "yomogi-asanaka",
    "yume-minami"
  ],
  "machines": [
    "dynazenon",
    "great-mazinger",
    "burning-gundam",
    "getter-arc",
    "a-advent",
    "reideen",
    "lunedrache",
    "rising-gundam",
    "dlome",
    "polaczona-bestia-gandon",
    "gante"
  ],
  "series": [
    "super-robot-wars-original",
    "ssss-dynazenon",
    "mazinkaiser-vs-the-great-general-of-darkness",
    "mobile-fighter-g-gundam",
    "getter-robo-arc",
    "reideen-the-brave"
  ],
  "concepts": [
    "kanal-aad",
    "krolestwo-sanc",
    "mutropolis",
    "imperium-mu",
    "gwiazda-ra-mu",
    "energia-mutron",
    "oddzial-cross",
    "ninja",
    "nira-kana-i",
    "nowa-liga-narodow",
    "gundam-fight",
    "wojna-rewolucyjna",
    "imperium-yoma",
    "barao",
    "chikara-jinguji",
    "miasto-yagami",
    "laboratorium-saotome",
    "campbellianie"
  ],
  "stages": [
    "Sen Crossa",
    "A. Advent - dzielnica mieszkalna",
    "A. Advent - sala konferencyjna",
    "Mutropolis - centrum dowodzenia",
    "Mapa taktyczna",
    "Mutropolis - centrum dowodzenia",
    "A. Advent - hangar"
  ],
  "rawSHA": "28ac9e9d65307f20b6b9f1fd2073fa75963b1c7958b0d799c0feab96c5681299"
};
const historic = {
  "scripts": {
    "episodes/srw-oe/ep000.md": "eb0e7664ce239b89bad5b868dade916b70b63c4bab129d68a987c5529735472c",
    "episodes/srw-oe/ep001.md": "6aa635eb54faed7d1fa07269d887a9a890ecdc1089f1f40898e0992926befb2a",
    "episodes/srw-oe/ep002.md": "64e7e7130b0c26c535e8f6cb36c4d6f243362848106e79529c1a83d4f28cc0bc",
    "episodes/srw-oe/ep003.md": "40930bec01e3e7f2ca2cda1fb94c36bbbf782b2354a34396bdc30da172f6f8c8",
    "episodes/srw-oe/ep004.md": "53a602a04c95fe273351a1c24fcccb94722a79eb45306dfd8e8f7c4280cb96cc",
    "episodes/srw-oe/ep005.md": "88a247051723084073feffd8c997da0e18d61bc7e63a5a7944a18e34e5c46ffe",
    "episodes/srw-oe/ep006.md": "056955b5fa57b27d3abdb997e6a5b68a9ef1a7e1b17ba52bf98c8e304648fd49",
    "episodes/srw-y/ep001.md": "87010e1d93af6c696b728d056cb73e29cb5032d10bdf2bf9d42b240658047d2b"
  },
  "profiles": {
    "a-advent": {
      "hash": "c75052b9510aeefb80c91d80f1d0c7c49ce8400f10d50db316fef4c339eb4d8a",
      "source": "dostawy/srw-y/dostawa_1_3a.txt"
    },
    "burning-gundam": {
      "hash": "76762ddef7ac4a476ef6042049751de92a7f01df1dfe40c669f21d8f9bc40716",
      "source": "dostawy/srw-y/Y_dostawa_1_4.txt"
    },
    "dynazenon": {
      "hash": "877704fcf7126bf001a71b3af73bd5e2ed7dc9470560438d175b2051d3120122",
      "source": "dostawy/srw-y/dostawa_1_3a.txt"
    },
    "getter-arc": {
      "hash": "234a6f286fa73065974a01051c73d16896ac3cf9074b92c07cb4e10adb6e4d24",
      "source": "dostawy/srw-y/dostawa_1_3a.txt"
    },
    "getter-kirik": {
      "hash": "c18edd6ffdfa2bc53fc4aa7bee6c00e7249ea167e089cedd52a766be9101a4d6",
      "source": "dostawy/srw-y/dostawa_1_3a.txt"
    },
    "getter-khan": {
      "hash": "34af685abb5ee56cf2ecde6e328eafd0ff1ffb16b3e54c08ee6d0e7a9ab17972",
      "source": "dostawy/srw-y/dostawa_1_3a.txt"
    },
    "lunedrache": {
      "hash": "137883e5d31793f05484b9d588b5158a6e284a4cb41d60a48a398e25bc315047",
      "source": "dostawy/srw-y/dostawa_1_3a.txt"
    },
    "rising-gundam": {
      "hash": "f9fbf9251ad9c1e4e93847bb641848e6136dbe9dba4925a78789b38644ba987d",
      "source": "dostawy/srw-y/Y_dostawa_1_4.txt"
    }
  },
  "galleries": {
    "akira-hibiki": [],
    "cross-tsukinowa": [
      "![Cross Tsukinowa — portret](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Tsukinowa%20Cross.png)"
    ],
    "echika-y-franburnett": [
      "![Echika Y. Franburnett — portret](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Echika%20Y.%20Franburnett.png)"
    ],
    "annina-servania": [
      "![Annina Servania — portret](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Annina%20Servania.png)"
    ],
    "baku-yamagishi": [
      "![Baku Yamagishi — portret](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Baku%20Yamagishi.png)"
    ],
    "chise-asukagawa": [
      "![Chise Asukagawa — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Chise%20Asukagawa.png)"
    ],
    "domon-kasshu": [
      "![Domon Kasshu — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Domon%20Kasshu.png)",
      "![Domon Kasshu — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Domon%20(OE).png)"
    ],
    "hayato-jin": [
      "![Hayato Jin — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Hayato%20Jin.png)"
    ],
    "koyomi-yamanaka": [
      "![Koyomi Yamanaka — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Koyomi%20Yamanaka.png)"
    ],
    "mina-narive": [
      "![Mina Narive — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Mina%20Narive.png)"
    ],
    "novey-dickens": [
      "![Novey Dickens — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Novey%20Dickens.png)"
    ],
    "rain-mikamura": [
      "![Rain Mikamura — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Rain%20Mikamura.png)"
    ],
    "show-kamui": [
      "![Show Kamui — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Show%20Kamui.png)"
    ],
    "takuma-nagare": [
      "![Takuma Nagare — portret](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Takuma%20Nagare.png)"
    ],
    "tetsuya-tsurugi": [],
    "wren": [
      "![Wren — portret](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Wren.png)"
    ],
    "yomogi-asanaka": [
      "![Yomogi Asanaka — portret](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Yomogi.png)"
    ],
    "yume-minami": [
      "![Yume Minami — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Yuma%20Minami.png)"
    ]
  },
  "oeBlocks": {
    "domon-kasshu": [
      "{{skrypt gra=srw-oe\n\nNosiciel znaku [[krol-kier|Króla Kier]] na prawej dłoni, Gundam Fighter i mistrz kolonijnych sztuk walki. Po zwycięstwie nad Devil Gundamem wraca na krótko do spokojnego życia. Gdy dowiaduje się, że [[dg-cells|Komórki DG]] rozproszyły się w kosmosie, ponownie wyrusza w drogę.\n\nW [[srw-oe-ep5-groza-komorek-dg|„Grozie komórek DG”]] przyjmuje od [[connect-force|Connect]] zadanie polowania na potwory w [[doki-doki-space|Doki Doki Space]]. Nie kieruje się samymi pieniędzmi i odrzuca część zleceń. [[bouleuse-gotho|Gotho]] zapewnia mu transport, a dwaj [[pilot-at|piloci AT]] — drogę odwrotu. Domon bada planetoidę pieszo, nie chcąc, by eskorta go spowalniała.\n\nRozpoznaje [[death-army|Death Army]] i [[gundam-head|Gundam Head]], przywołuje [[burning-gundam|God Gundama]] i osłania odwrót słabszych maszyn. Gotho oraz eskorta nie opuszczają go mimo niebezpieczeństwa. Po oczyszczeniu asteroidy Domon nazywa tę postawę odwagą. Zleca przewoźnikowi osobiste poszukiwania śladów komórek poza zasięgiem siatki Connect; obaj uzgadniają dalszą współpracę.\n}}",
      "{{menu gra=srw-oe\n\n## Ilustracje\n\n![Domon Kasshu — ilustracja 1 z 1](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/characters/Domon%20(OE).png)\n}}",
      "{{menu gra=srw-oe\n\n## Parametry\n\n**Nazwa skrócona:** Domon\n\n| Parametr    | Wartość bazowa |\n| ----------- | -------------: |\n| **SP**      |             60 |\n| **Atak**    |            128 |\n| **Obrona**  |             79 |\n| **Celność** |            129 |\n| **Unik**    |             58 |\n\n### Komendy Ducha\n\n| Slot | Duch       | Poz. nauki | Koszt SP | Efekt bazowy                                            |\n| ---: | ---------- | ---------: | -------: | ------------------------------------------------------- |\n|    1 | **Duch**   |          1 |       15 | Cel: ty — Morale+5                                      |\n|    2 | **Zapał**  |          6 |       20 | Cel: ty Efekt: 1 razy — Zadawane obrażenia x1,5         |\n\n### Umiejętności pilota\n\n| Slot | Umiejętność       | Poz. nauki | Efekt bazowy                                         |\n| ---: | ----------------- | ---------: | ---------------------------------------------------- |\n|    1 | **Meikyo Shisui** |          1 | Morale 130 lub więcej: Hyper Mode / Atk/Cel/Unik+18% |\n|    2 | **Potencjał**     |          3 | Pozostałe HP 10%: Obr/Cel/Unik/Kryt+4%               |\n}}"
    ],
    "rain-mikamura": [],
    "burning-gundam": [
      "{{skrypt gra=srw-oe\n\nW [[srw-oe|Super Robot Wars OE]] nosi nazwę **God Gundam**. [[domon-kasshu|Domon Kasshu]] przewozi go w kontenerze podczas [[srw-oe-ep5-groza-komorek-dg|wyprawy na planetoidę w Doki Doki Space]]. Początkowo nie chce korzystać z maszyny. Gdy broń eskortujących [[scopedog-standard|Scopedogów]] nie zatrzymuje Death Army, przywołuje Gundama i sam przejmuje walkę.\n\nSiła oraz zwrotność God Gundama robią wrażenie na [[pilot-at|pilotach AT]] i [[bouleuse-gotho|Gotho]]. Domon oczyszcza asteroidę z [[death-army|Death Army]] oraz [[gundam-head|Gundam Head]], podczas gdy pozostali zabezpieczają powrót na statek.\n}}",
      "{{menu gra=srw-oe\n\n## Ilustracje\n\n![God Gundam — ilustracja 1 z 2](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/God%20Gundam.png)\n\n![God Gundam — ilustracja 2 z 2](https://pub-f065608b5a964f3fb44480d8c9df01de.r2.dev/God%20Gundam%202.png)\n}}",
      "{{menu gra=srw-oe\n\n## Parametry\n\nGod Shadow daje szansę całkowitego uniku po osiągnięciu odpowiedniego Morale. Działko Vulcan pozwala strzelać i odskoczyć, God Slash wzmacnia obronę, a God Slash Typhoon odpycha wroga.\n\n**Seria:** Mobile Fighter G Gundam\n\n### Macierzyste zdolności maszyny\n\n- **God Shadow (poziom bazowy 1):** Morale 130 lub więcej Szansa 20%\n  W walce: po aktyw. pełny unik\n\n### Uzbrojenie i wymienione działania\n\n#### Broń i działania z niezerowym selektorem\n\n| Miejsce | Nazwa             | Moc bazowa | Zasięg | Trafienie |  EN | Morale | Warunek         | Zdolności — opisy bazowe                                            |\n| ------: | ----------------- | ---------: | :----: | --------: | --: | -----: | --------------- | ------------------------------------------------------------------- |\n|       0 | Działko Vulcan    |       2500 |  1–4   |       +30 |   0 |      — | Brak w tym polu | **Uderz-odskocz (bez poziomu):** Po ataku można ruszyć resztą Ruchu |\n|         |                   |            |        |           |     |        |                 | **Ucieczka (poziom bazowy 1):** Unik+18%                            |\n|       1 | God Slash         |       3000 |  1–1   |       +50 |   5 |      — | Brak w tym polu | **Garda (poziom bazowy 1):** Obr+20%                                |\n|       2 | God Slash Typhoon |       3600 |  1–3   |       +10 |  10 |      — | Brak w tym polu | **Pchnięcie (poziom bazowy 1):** Odpycha wroga o 1 pole             |\n|         |                   |            |        |           |     |        |                 |   Zderzenie Obraż.500 Obraż. od upadku 1000                         |\n|         |                   |            |        |           |     |        |                 |   Ignoruje Osłonę; bez wsparcia                                     |\n\n### Hyper Mode\n\n[[god-gundam-hyper-mode|God Gundam/Hyper Mode]] rozszerza zestaw technik Domona. Jego Meikyo Shisui aktywuje Hyper Mode i wzmacnia atak, celność oraz unik przy Morale 130 lub wyższym.\n}}"
    ]
  }
};
const source = 'dostawy/srw-y/Y_dostawa_2_1.txt';
const raw = fs.readFileSync(source);
const text = raw.toString('utf8').replace(/\r\n/g, '\n');
const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const scene = bySlug.get('srw-y-ep2-misja-1-bohaterowie-ktorym-zaufano');
const episode = bySlug.get('srw-y-ep2');
const archive = wczytajSkrypty().get('episodes/srw-y/ep002.md');
const sha = s => createHash('sha256').update(s).digest('hex');
const clean = s => s.split('\n').map(l => l.trimEnd()).join('\n').trim();
// Nagłówek techniczny nie jest postacią, a forma transformacji nie jest nowym wystawieniem.
const unitsPart = text.split('#### Domyślne mechy i jednostki w misji')[1].split('#### Piloci i postacie występujące w misji')[0];
const pilotsPart = text.split('#### Piloci i postacie występujące w misji')[1].split('#### Hasła encyklopedii')[0];
const sections = (part, h) => [...part.matchAll(new RegExp(`^${h} (.+)\\n([\\s\\S]*?)(?=^${h} |(?![\\s\\S]))`, 'gm'))]
  .map(([, name, data]) => [name, data.split('\n---\n')[0].trim()]);
const units = sections(unitsPart, '##');
const pilots = sections(pilotsPart, '####').filter(([, data]) => data.includes('**Seria:**'));
const stats = s => s.includes('| Parametr') ? s.slice(s.indexOf('| Parametr')) : '';
const menu = slug => [...bySlug.get(slug).body.matchAll(/\{\{menu gra=srw-y\n([\s\S]*?)\n\}\}/g)]
  .map(m => m[1]).find(s => /## Parametry/.test(s)) ?? '';
const cells = s => s.split('\n').filter(l => l.startsWith('|') && !/^\|[\s|:-]+$/.test(l))
  .map(l => l.split('|').slice(1, -1).map(c => c.trim().replaceAll("''", "'")).join('|')).join('\n');
const enc = s => /\*\*Encyklopedia:\*\*\n\n([\s\S]*?)(?=\n\| Parametr|$)/.exec(s)?.[1]?.trim();

test('Y 2-1: oryginał Drive zachowany bajtowo, pełny dialog w scenie i nowym ep002', () => {
  assert.equal(raw.length, 87075);
  assert.equal(createHash('md5').update(raw).digest('hex'), 'becdb23161b01a125132a67a55a50df7');
  assert.equal(sha(raw), '28ac9e9d65307f20b6b9f1fd2073fa75963b1c7958b0d799c0feab96c5681299');
  assert.ok(fs.readFileSync('.gitattributes', 'utf8').includes(`${source} -text whitespace=-blank-at-eol,cr-at-eol`));
  const full = text.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0];
  const dialogue = full.slice(full.indexOf('**Tajemniczy głos:**')).trim();
  const sceneScript = scene.body.match(/:::skrypt\n([\s\S]*?)\n:::/)[1];
  assert.equal(sceneScript, `### Sen Crossa\n\n${dialogue}`);
  assert.equal(archive.split(dialogue).length, 2, 'dialog dokładnie raz, bez katalogu parametrów');
  assert.doesNotMatch(archive, /UCZESTNICY|#### Domyślne mechy/);
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive), []);
});

test('Y 2-1: stare skrypty i epizod OE 6 pozostają nienaruszone', () => {
  for (const [file, hash] of Object.entries(historic.scripts)) assert.equal(sha(fs.readFileSync(file)), hash, file);
  assert.equal(sha(fs.readFileSync('dostawy/srw-oe/OE_6_1.md')), '9aa04e065b2920a7e51fea9ea6930026b4ca50d6b192624340eec00807a0e692');
  assert.equal(sha(fs.readFileSync('dostawy/srw-oe/OE_6_2.md')), 'c3f07f494403c8296bbc7d506b4f8e8c80e313ece56cdcca52b4f8a2bef4b4bb');
  assert.equal(episode.gra, 'srw-y');
  assert.equal(episode.numer, 2);
  assert.equal(episode.skrypt, 'episodes/srw-y/ep002.md');
  assert.equal(scene.epizod, 'srw-y-ep2');
  assert.equal(scene.numer_sceny, '2-1');
  assert.equal(scene.tytul, 'Bohaterowie, którym zaufano');
});

test('Y 2-1: siedem etapów z kotwicami i pełna obsada, bez domyślnych form w scenie', () => {
  assert.deepEqual(scene.postacie, expected.chars);
  assert.deepEqual(scene.mechy, expected.machines);
  assert.deepEqual(episode.postacie, expected.chars);
  assert.deepEqual(episode.mechy, expected.machines);
  assert.deepEqual(episode.serie, expected.series);
  assert.equal(scene.postacie.length, 27);
  assert.equal(scene.mechy.length, 11);
  assert.equal(scene.sekcje_analizy.length, 7);
  assert.deepEqual(scene.sekcje_analizy.map(s => s.split(' → ')[1]), expected.stages);
  for (const pair of scene.sekcje_analizy) {
    const [heading, target] = pair.split(' → ');
    assert.ok(scene.body.includes(`### ${heading}\n`), heading);
    assert.ok(scene.body.includes(`### ${target}\n`), target);
  }
  for (const slug of ['getter-kirik', 'getter-khan']) {
    assert.ok(!scene.mechy.includes(slug));
    assert.ok(bySlug.get(slug).body.includes(`[[${scene.slug}|`));
  }
  assert.ok(!bySlug.has('obywatel'));
});

test('Y 2-1: trzynaście kompletnych kart jednostek, każda komórka i efekt uzbrojenia', () => {
  assert.equal(units.length, 13);
  for (const [profile, data] of units) {
    const name = profile.split(' — ')[0];
    const page = pages.find(p => p.typ === 'mech' && p.tytul === name);
    assert.ok(page, name);
    const visible = menu(page.slug).split('### Profil bojowy jednostki')[0];
    assert.equal(cells(visible), cells(stats(data)), name);
    const record = JSON.parse(page.w_gre['srw-y']);
    assert.equal(cells(record.dane), cells(stats(data)), `${name}: pełne dane w_gre`);
    for (const [, ability] of stats(data).matchAll(/\*\*([^*]+):\*\*/g)) {
      assert.ok(visible.includes(`**${ability}:**`), `${name}: ${ability}`);
    }
  }
  for (const slug of ['dlome', 'gante', 'polaczona-bestia-gandon', 'reideen', 'great-mazinger']) {
    const page = bySlug.get(slug), record = JSON.parse(page.w_gre['srw-y']);
    assert.equal(record.dostawa, source);
    assert.equal(record.profil, page.tytul);
    assert.equal(record.dane, clean(units.find(([name]) => name === page.tytul)[1]));
    assert.deepEqual(page.gry, ['srw-y']);
    assert.equal(page.w_gre['srw-oe'], undefined);
    const html = renderMarkdown(page.body).html;
    for (const [, weapon] of record.dane.matchAll(/^\|\s*\d+\s*\|\s*([^|]+?)\s*\|/gm)) {
      assert.ok(html.includes(`<td>${weapon.trim()}</td>`), weapon);
    }
  }
});

test('Y 2-1: osiem powtórzonych profili zachowuje wartości oraz pierwsze źródło identycznych danych', () => {
  for (const [slug, { hash, source: original }] of Object.entries(historic.profiles)) {
    assert.equal(sha(JSON.stringify(bySlug.get(slug).w_gre)), hash, slug);
    assert.equal(JSON.parse(bySlug.get(slug).w_gre['srw-y']).dostawa, original, slug);
  }
  for (const [slug, blocks] of Object.entries(historic.oeBlocks)) {
    assert.deepEqual([...bySlug.get(slug).body.matchAll(/\{\{\w+ gra=srw-oe\n[\s\S]*?\n\}\}/g)].map(m => m[0]), blocks, slug);
  }
});

test('Y 2-1: osiem kart bojowych pilotów i bestii bez fikcyjnych osób we własnych ciałach', () => {
  const combat = pilots.filter(([, data]) => data.includes('| Parametr'));
  assert.equal(combat.length, 8);
  for (const [name, data] of combat) {
    const page = pages.find(p => ['postac', 'mech'].includes(p.typ) && p.tytul === name);
    const visible = menu(page.slug);
    const pilotPart = page.typ === 'mech' ? visible.split('### Profil bojowy jednostki')[1] : visible;
    assert.equal(cells(pilotPart), cells(stats(data)), name);
  }
  for (const slug of ['dlome', 'gante', 'polaczona-bestia-gandon']) {
    assert.equal(bySlug.get(slug).typ, 'mech');
    assert.deepEqual(bySlug.get(slug).piloci, []);
    assert.ok(!fs.existsSync(`content/postacie/${slug}.md`));
  }
  assert.match(menu('reideen'), /God Bird Attack/);
  assert.ok(!bySlug.has('god-bird'));
  assert.match(menu('akira-hibiki'), /Psychokineza L4/);
  assert.match(menu('tetsuya-tsurugi'), /Blok L1/);
  assert.doesNotMatch(bySlug.get('polaczona-bestia-gandon').body, /\*\*Połączenie\b/);
});

test('Y 2-1: Akira zachowuje slug i dawną treść, a pełne encyklopedie nie znikają w parafrazie', () => {
  const akira = bySlug.get('akira-hibiki');
  assert.equal(akira.typ, 'postac');
  assert.ok(!fs.existsSync('content/pojecia/akira-hibiki.md'));
  assert.ok(akira.body.includes('„Prawda, Akira…?”'));
  assert.match(akira.body, /sprawdzono 2026-11-09/);
  for (const owner of ['srw-y-ep1', 'srw-y-ep1-misja-1-kwiaty-ninja-i-urodziny']) {
    assert.ok(!bySlug.get(owner).pojecia.includes('akira-hibiki'));
    assert.ok(bySlug.get(owner).postacie.includes('akira-hibiki'));
  }
  for (const [name, data] of [...units, ...pilots]) {
    const description = enc(data);
    if (!description) continue;
    const page = pages.find(p => ['postac', 'mech'].includes(p.typ) && p.tytul === name.split(' — ')[0]);
    assert.ok(page.body.includes(description), name);
  }
  const identity = bySlug.get('tajemniczy-glos');
  assert.equal(identity.seria, 'super-robot-wars-original');
  assert.match(identity.body, /Tożsamość głosu nie zostaje ujawniona/);
  assert.equal(identity.mechy, undefined);
});

test('Y 2-1: serie i wzajemne załogi, rezerwowa Chise nie staje się pilotką Dynazenona', () => {
  assert.deepEqual(bySlug.get('reideen').piloci, ['akira-hibiki']);
  assert.deepEqual(bySlug.get('akira-hibiki').mechy, ['reideen']);
  assert.deepEqual(bySlug.get('great-mazinger').piloci, ['tetsuya-tsurugi']);
  assert.ok(bySlug.get('tetsuya-tsurugi').mechy.includes('great-mazinger'));
  assert.deepEqual(bySlug.get('dynazenon').piloci, ['gauma', 'koyomi-yamanaka', 'yomogi-asanaka', 'yume-minami']);
  assert.ok(!bySlug.get('chise-asukagawa').mechy?.includes('dynazenon'));
  assert.equal(serieDlaGry(bySlug.get('tetsuya-tsurugi'), 'srw-y')[0], 'mazinkaiser-vs-the-great-general-of-darkness');
  for (const report of [porownajZBaza({ strony: pages }), porownajZalogi({ strony: pages })]) {
    for (const result of Object.values(report)) if (Array.isArray(result)) assert.deepEqual(result, []);
  }
});

test('Y 2-1: granica fabuły i konkretne odcinki, bez przedwczesnej walki z Barao i użycia Gwiazdy', () => {
  const analysis = scene.body.split('## Analiza')[1];
  assert.match(analysis, /Barao się nie pojawia i wojna z imperium trwa/);
  assert.match(analysis, /62％ to obecny stan magazynów, a 90％ dopiero cel/);
  assert.match(analysis, /Annina tylko podejrzewa związek z Yoma/);
  assert.match(analysis, /następna trasa nie zostaje jeszcze wybrana/);
  assert.match(episode.body, /Reiko pozostaje żywa, Gwiazda Ra Mu nie zostaje użyta/);
  for (const n of [41, 46, 48, 49]) assert.match(analysis, new RegExp(`odcink[ua] ${n}|Odcinek ${n}`));
  assert.ok(scene.zrodla.includes('https://bandai-ch.flat-flat.jp/bdc/ProductDetail.jsp?ttlmmm_c=2670'));
  assert.ok(!scene.postacie.includes('barao'));
  assert.ok(!scene.mechy.includes('getter-kirik'));
});

test('Y 2-1: wszystkie dawne ilustracje postaci pozostają, bez zmyślonych nowych portretów', () => {
  const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
  for (const [slug, images] of Object.entries(historic.galleries)) {
    const current = [...bySlug.get(slug).body.matchAll(/!\[[^\n]+/g)].map(m => m[0]);
    assert.deepEqual(current.filter(s => images.includes(s)), images, slug);
  }
  for (const slug of ['reideen', 'great-mazinger', 'dlome', 'gante', 'polaczona-bestia-gandon', 'akira-hibiki', 'mari-sakurano']) {
    assert.equal(manifest.encje[slug], undefined);
    assert.doesNotMatch(bySlug.get(slug).body, /!\[/);
  }
});
