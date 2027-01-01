/** OE 6-3: dwie formy VF-25F Super Pack, po dwa rzeczywiste klucze R2. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony } from '../tools/content-loader.mjs';
import { renderMarkdown } from '../src/srw/markdown.js';
const manifest = JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8'));
const pages = new Map(wczytajStrony().map(p => [p.slug, p]));
const battroid = 'vf-25f-messiah-battroid-super-pack';
const fighter = 'vf-25f-messiah-fighter-super-pack';
const expected = {
  [battroid]: ['VF-25 SuperPack Battleroid Mode.png', 'VF-25 SuperPack Battleroid Mode 2.png'],
  [fighter]: ['VF-25 SuperPack Fighter Mode.png', 'VF-25 SuperPack Fighter Mode 2.png'],
};
const before = {
  "content/mechy/vf-25f-messiah-battroid-super-pack.md": "d52efd004bbb7b3e42863365ebd739150a781992cd8e50afb66057faaa8bf36e",
  "content/postacie/alto-saotome.md": "a7bc93a0d4244127d43c6e107298fbd5b66c3b59d4babe43610c7d81a436f24a",
  "content/serie/macross-frontier.md": "c284101d76ade2d7d267199fa5828869518175c2ec2329315b3841f9ec5190fb",
  "content/pojecia/super-pack.md": "3471a8ebf086aba908a1d679dbbce8ceeca536b21465b69d4948fc645c0107b3",
  "content/mechy/vf-25f-messiah.md": "acf8fa9d9c790613fd0f07d43b1b21156a147a2ae0a0688ba4584bff2a53b83a",
  "content/mechy/vf-25f-messiah-battroid.md": "06b798b323d3ea33e6fa93cc335a3a0641e59bb54e322065d72a274a8c6977d6",
  "content/co-nowego.md": "074253c8eb02ecc9faa5ddaf2e3e9a0e64a916c30d7df98bffd2793c7d96fc07",
  "content/sceny/srw-oe-ep6-flota-isto.md": "5071e8631b57e6fad2f304c3057157d9f0b3316016b6bad2e615034dbe975c95",
  "content/epizody/srw-oe-ep6.md": "0df4109c872895bdfe98ce9261d271da807c842d84b88c831f490da5c09a6b0f",
  "episodes/srw-oe/ep006.md": "b35e96482e3a7546e82c22377e25f700c87d0a22f0989c7fddaf4e54b71a76e1",
  "dostawy/srw-oe/OE_6_3.md": "6165f13334cd3143b83630cd65b04a9683d2f33b4a5cb8633f2837056dfe2b2f"
};
const additions = {
  "content/serie/macross-frontier.md": "[[vf-25f-messiah-battroid-super-pack|Battroid z Super Packiem]] zachowuje transformację w [[vf-25f-messiah-fighter-super-pack|VF-25F Messiah/Fighter Super Pack]].",
  "content/pojecia/super-pack.md": "Maszyna może korzystać z pakietu w [[vf-25f-messiah-fighter-super-pack|formie myśliwca]] oraz [[vf-25f-messiah-battroid-super-pack|Battroida]], nie tracąc zdolności transformacji.",
  "content/mechy/vf-25f-messiah.md": "[[vf-25f-messiah-fighter-super-pack|VF-25F Messiah/Fighter Super Pack]] jest osobną konfiguracją myśliwca z dodatkowym wyposażeniem, połączoną transformacją z [[vf-25f-messiah-battroid-super-pack|Battroidem Super Pack]]."
};
const sha = text => createHash('sha256').update(text).digest('hex');
const galleryPattern = /\{\{menu gra=srw-oe\n\n## Ilustracje\n[\s\S]*?\n\}\}\n*/;

test('OE 6-3 ilustracje: cztery klucze odczytu 46 należą do dwóch odrębnych galerii OE', () => {
  assert.match(manifest.podstawa, /Dostawa ilustracji OE 6-3/);
  assert.match(manifest.uwaga, /52161792258/);
  assert.match(manifest.uwaga, /161296197385/);
  assert.match(manifest.uwaga, /7\/7 części i 459\/459/);
  assert.equal(manifest.weryfikacjaZdalna, false);
  assert.ok(manifest.dostarczono >= '2026-12-27');
  for (const [slug, files] of Object.entries(expected)) {
    const p = pages.get(slug), gallery = galleryPattern.exec(p.body)?.[0];
    assert.ok(gallery, slug);
    assert.deepEqual(manifest.encje[slug], files);
    assert.equal([...gallery.matchAll(/!\[/g)].length, 2);
    const html = renderMarkdown(p.body).html;
    for (let i = 0; i < files.length; i++) {
      const url = `${manifest.baseUrl}/${encodeURIComponent(files[i])}`;
      assert.ok(gallery.includes(`![${p.tytul} — ilustracja ${i + 1} z 2](${url})`));
      assert.ok(html.includes(`src="${url}"`));
      assert.ok(html.includes('loading="lazy"'));
    }
    for (const other of Object.keys(expected).filter(k => k !== slug)) {
      for (const file of expected[other]) assert.ok(!gallery.includes(encodeURIComponent(file)));
    }
  }
  assert.ok(pages.get(battroid).body.indexOf('## Ilustracje') < pages.get(battroid).body.indexOf('## Parametry'));
});

test('OE 6-3 ilustracje: Fighter ma własną stronę i linki, ale nie przejmuje parametrów Battroida ani deploymentu', () => {
  const f = pages.get(fighter), b = pages.get(battroid);
  assert.equal(f.tytul, 'VF-25F Messiah/Fighter Super Pack');
  assert.equal(b.tytul, 'VF-25F Messiah/Battroid Super Pack');
  assert.equal(f.seria, 'macross-frontier');
  assert.deepEqual(f.gry, ['srw-oe']);
  assert.deepEqual(f.piloci, ['alto-saotome']);
  assert.ok(pages.get('alto-saotome').mechy.includes(fighter));
  assert.ok(f.body.includes(`[[${battroid}|`));
  assert.ok(b.body.includes(`[[${fighter}|`));
  assert.ok(pages.get('macross-frontier').body.includes(`[[${fighter}|`));
  assert.equal(f.w_gre, undefined);
  assert.equal(f.w_gre_dodatkowe, undefined);
  assert.doesNotMatch(f.body, /## Parametry|\| Miejsce|ISC Maneuver|Moc bazowa/);
  assert.deepEqual(pages.get('srw-oe-ep6-flota-isto').mechy.filter(slug => slug.includes('super-pack')), [battroid]);
  assert.ok(!pages.get('srw-oe-ep6').mechy.includes(fighter));
  for (const slug of ['vf-25f-messiah', 'vf-25f-messiah-battroid']) {
    for (const file of [...expected[battroid], ...expected[fighter]]) assert.ok(!pages.get(slug).body.includes(encodeURIComponent(file)));
  }
  assert.deepEqual([...pages.values()].filter(p => p.typ === 'mech' && p.slug.startsWith('vf-25f')).map(p => p.slug).sort(),
    ['vf-25f-messiah', 'vf-25f-messiah-battroid', battroid, fighter]);
});

test('OE 6-3 ilustracje: poprzednie opisy, pełny profil, dziennik i nietykalne archiwa zostają bez innych zmian', () => {
  for (const file of ['content/sceny/srw-oe-ep6-flota-isto.md', 'dostawy/srw-oe/OE_6_3.md', 'content/mechy/vf-25f-messiah-battroid.md']) {
    assert.equal(sha(fs.readFileSync(file)), before[file], file);
  }
  // OE 6-4 to legalny nowy dopisek do epizodu: chronimy wcześniejsze bajty archiwum.
  assert.equal(sha(fs.readFileSync('episodes/srw-oe/ep006.md').subarray(0, 25255)), before['episodes/srw-oe/ep006.md']);
  const episode = fs.readFileSync('content/epizody/srw-oe-ep6.md', 'utf8')
    // 6-5 legalnie rozszerza epizod; po odjęciu dokładnie tych dodatków nadal obowiązuje dawny hash.
    .replace("postacie: [adeu-waltham, alan-igor, albatro-null-eiji-asuka, asuma-shinohara, bright-noa, himari-yaegaki, isao-ota, kanuka-clancy, kiichi-goto, koji-kabuto, luca-angeloni, maria-shiratori, masaki-andoh, michael-blanc, mikiyasu-shinshi, mina-roshan, monica-lang, noa-izumi, ozma-lee, ram-hoa, ranka-lee, rei, sara-yuki, seishiro, sheryl-nome, shigeo-shiba, shinobu-fujiwara, alto-saotome, jeffrey-wilder, catherine-glass, bobby-margot, zolnierz-gradosu, oficer-gradosu, zolnierz-balarantu, gavlet-gablae, eledore-massis, kai-shiden, mirai-yashima, oficer-balarantu, fraw-bow, marker, oscar-dublin, shiro-amada, sergeant-keroro, hiromi-yamazaki, kei, gai, seitaro-sakaki, amuro-ray, jin-hyuga, shingo-hojo, killy-gagley, remy-shimada, kamina, van-flyheight, fiona-elisi-linette, moonbay, irvine, zolnierz-republiki-helic, zeke, rob-herman, raven, shadow, oficer-imperium-guylos, zolnierz-guylos]", "postacie: [adeu-waltham, alan-igor, albatro-null-eiji-asuka, asuma-shinohara, bright-noa, himari-yaegaki, isao-ota, kanuka-clancy, kiichi-goto, koji-kabuto, luca-angeloni, maria-shiratori, masaki-andoh, michael-blanc, mikiyasu-shinshi, mina-roshan, monica-lang, noa-izumi, ozma-lee, ram-hoa, ranka-lee, rei, sara-yuki, seishiro, sheryl-nome, shigeo-shiba, shinobu-fujiwara, alto-saotome, jeffrey-wilder, catherine-glass, bobby-margot, zolnierz-gradosu, oficer-gradosu, zolnierz-balarantu, gavlet-gablae, eledore-massis, kai-shiden, mirai-yashima, oficer-balarantu, fraw-bow, marker, oscar-dublin, shiro-amada, sergeant-keroro, hiromi-yamazaki, kei, gai, seitaro-sakaki, amuro-ray, jin-hyuga, shingo-hojo, killy-gagley, remy-shimada, kamina]")
    .replace("mechy: [macross-quarter, vf-25f-messiah, bat-shu, braver, fatty, fatty-na-okrety, lotniskowiec-gradosu, white-base, b-fh-14-mysliwiec-dwuzadaniowy, fatty-ground, pancernik-kosmiczny-klasy-lesrion, enh-layzner, vf-25f-messiah-battroid-super-pack, command-wolf-black-upgraded, gustav-moonbay-special, shield-liger, command-wolf-white, dark-horn, molga, saber-tiger-raven]", "mechy: [macross-quarter, vf-25f-messiah, bat-shu, braver, fatty, fatty-na-okrety, lotniskowiec-gradosu, white-base, b-fh-14-mysliwiec-dwuzadaniowy, fatty-ground, pancernik-kosmiczny-klasy-lesrion, enh-layzner, vf-25f-messiah-battroid-super-pack]")
    .replace("pojecia: [uklad-frontier, planeta-vajr, vajra, stacja-connect-frontier, connect-force, ark-ship, brama-warp, eskadra-skull, grados, balarant, armored-trooper, isto, pentagona, planeta-zi, strefa-zoidow, zoidy, rdzen-zoida, imperium-guylos, republika-helic, prozen, super-pack, minovsky-particles, labor, baza-wysunieta-isto, organoid, dan-flyheight, new-helic-city, zoid-eve]", "pojecia: [uklad-frontier, planeta-vajr, vajra, stacja-connect-frontier, connect-force, ark-ship, brama-warp, eskadra-skull, grados, balarant, armored-trooper, isto, pentagona, planeta-zi, strefa-zoidow, zoidy, rdzen-zoida, imperium-guylos, republika-helic, prozen, super-pack, minovsky-particles, labor, baza-wysunieta-isto]")
    .replace('  - https://zoids.fandom.com/wiki/Zoids:_Chaotic_Century_Episode_12\n', '')
    .replace(/\n\nW \[\[srw-oe-ep6-czarny-organoid[^\n]+/g, '')
    .replace(/^\| (?:Wojna żywych maszyn i osobista podróż|Zoid Eve jako ślad pamięci|Kontrola transportu i zainteresowanie Organoidem|Dan Flyheight i propozycja służby|Okrucieństwo Ravena i wyzwanie Vana|Shadow, osłona Ligera i dobrowolne odejście rywala|Pokonanie regularnego wojska i zachowanie wolności) \|[^\n]*\n/gm, '')
    .replace(/\n\nRaven i Van walczą o znaczenie słabości[^\n]+/, '')
    .replace(/\n\nWydarzenia „Czarnego Organoida”[^\n]+/, '')
    .replace(', jin-hyuga, shingo-hojo, killy-gagley, remy-shimada, kamina]', ']')
    .replace(', baza-wysunieta-isto]', ']')
    .replace(', goshogun, tengen-toppa-gurren-lagann]', ']')
    .replace(/\n\nW \[\[srw-oe-ep6-operacja-przeciac-szlak-warp[^\n]+/g, '')
    .replace(/^\| (?:Zapisy z wraku ujawniają bazę wysuniętą|Nieukończona brama ogranicza przewóz floty|Dawne dane o miejscach łączenia wszechświatów|Piloci różnych światów ostrzegają przed brawurą|Poddanie bazy i wysłanie zespołu badawczego) \|[^\n]*\n/gm, '')
    .replace(/\n\nPrzewaga w podróżowaniu przechodzi w przewagę planowania:[^\n]+/, '');
  assert.equal(sha(episode), before['content/epizody/srw-oe-ep6.md']);
  const file = `content/mechy/${battroid}.md`;
  const restored = fs.readFileSync(file, 'utf8').replace(galleryPattern, '')
    .replace(`([[${fighter}|VF-25 F Messiah SP/Fighter]])`, '(VF-25 F Messiah SP/Fighter)');
  assert.equal(sha(restored), before[file], 'Battroid: wyłącznie galeria i link transformacji');
  for (const [file, addition] of Object.entries(additions)) {
    assert.equal(sha(fs.readFileSync(file, 'utf8').replace(/\n\nW \[\[srw-oe-ep6-operacja-przeciac-szlak-warp[^\n]+/g, '').replace(`\n\n${addition}`, '')), before[file], file);
  }
  const pilot = 'content/postacie/alto-saotome.md';
  assert.equal(sha(fs.readFileSync(pilot, 'utf8').replace(`, ${fighter}]`, ']')), before[pilot]);
  const journal = 'content/co-nowego.md';
  assert.equal(sha(fs.readFileSync(journal, 'utf8').replace(/^# Co nowego\n\n## [^\n]+\n[\s\S]*?(?=\n## 2026-12-27 20:38)/, '# Co nowego\n').replace(` Maszyna nadal może przyjąć [[${fighter}|formę myśliwca]].`, '')), before[journal], 'data i 219 historycznych wpisów bez zmian');
});

test('OE 6-3 ilustracje: wszystkie wcześniejsze przypisania manifestu pozostają identyczne', () => {
  const old = Object.fromEntries(Object.entries(manifest.encje).filter(([slug]) => !Object.hasOwn(expected, slug) && !["dark-horn", "saber-tiger-raven", "raven", "rob-herman", "shadow"].includes(slug)));
  assert.equal(sha(JSON.stringify(old)), "677a288603a07c28957d76e0c91607a447b7d6adb9c401816e077e87c357ba4d");
  assert.deepEqual(manifest.encje['vf-25f-messiah'], ['VF-25F (F).png', 'VF-25F (F) 2.png']);
  assert.deepEqual(manifest.encje['vf-25f-messiah-battroid'], ['VF-25F (B).png', 'VF-25F (B) 2.png']);
});
