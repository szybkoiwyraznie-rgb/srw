/** OE 6-5: pełny dialog, granica fabuły, załogi, proweniencja i nienaruszone media. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { wczytajStrony, wczytajCoNowego } from '../tools/content-loader.mjs';
import { normalizujTekst, sprawdzWiernoscSceny } from '../src/srw/registry.js';
import { porownajZBaza, porownajZalogi } from '../tools/uczestnicy-dostaw.mjs';
const expected = {
  "chars": [
    "van-flyheight",
    "fiona-elisi-linette",
    "moonbay",
    "irvine",
    "zolnierz-republiki-helic",
    "zeke",
    "rob-herman",
    "raven",
    "shadow",
    "oficer-imperium-guylos",
    "zolnierz-guylos"
  ],
  "mechs": [
    "command-wolf-black-upgraded",
    "gustav-moonbay-special",
    "shield-liger",
    "command-wolf-white",
    "dark-horn",
    "molga",
    "saber-tiger-raven"
  ],
  "concepts": [
    "planeta-zi",
    "zoidy",
    "organoid",
    "republika-helic",
    "imperium-guylos",
    "dan-flyheight",
    "new-helic-city",
    "zoid-eve"
  ],
  "stages": [
    "Czarny Organoid",
    "Gustav — przeprawa przez pustkowie",
    "Punkt kontrolny Republiki",
    "Pułkownik Herman",
    "Zbliża się groźny Zoid",
    "Van rzuca wyzwanie Ravenowi",
    "Raven i Shadow",
    "Osłona Shield Ligera",
    "Oddziały Imperium doganiają grupę",
    "Siły Imperium pokonane",
    "Pustkowie",
    "Zaproszenie Hermana"
  ],
  "newChars": [
    "rob-herman",
    "raven",
    "shadow",
    "zolnierz-republiki-helic",
    "oficer-imperium-guylos"
  ],
  "newMechs": [
    "command-wolf-white",
    "dark-horn",
    "saber-tiger-raven"
  ],
  "newConcepts": [
    "dan-flyheight",
    "new-helic-city",
    "zoid-eve"
  ],
  "prefixBytes": 27960,
  "prefixSHA": "f65c62cb7df096889b5aa59a4c140c39c61c856f7e556fcd9df5cc6b995ad6db",
  "profiles": {
    "a-advent": {
      "srw-y": "edd8563b9b31f8fcb3abc9d61cb5c48f49bb716e56ba98f105aca5207ff2d325"
    },
    "altron-gundam": {
      "srw-y": "b298ade3cc53af4fe9b2ced7299db35e778af3740a96f7bc89f2cf6f582ceb95"
    },
    "amx-003-gaza-c": {
      "srw-y": "85a43be805eb937a1ad508cf2760d9e6d16092288e01d0a88afc9ac42c8346ae"
    },
    "apsalus-iii": {
      "srw-oe": "653f44ce44105c277650c5aee4a6ef7418d48ca03138827e4d0e1c19ecc4f306"
    },
    "b-fh-14-mysliwiec-dwuzadaniowy": {
      "srw-oe": "baf2acfd31bfc1ae2bfebe90aa9c789464bb4d8bead4fd716832a2531c05fc68"
    },
    "bat-shu": {
      "srw-oe": "9d85b9cfe82f6fed73bd55d0d596c7ea2401fd487e88540c4249181e8747eb96"
    },
    "bigro": {
      "srw-oe": "2bfc123082cf65427e1d62f13ca91fd654245c90a74ace6eeac03cd76b6e4c98"
    },
    "bolt-robo-anti-air": {
      "srw-oe": "0036362457beeb06c282270141882a63ddde338f481610f273a40989a8b3319f"
    },
    "bolt-robo-long-range": {
      "srw-oe": "2797baaf96882b9a6fe5403474a64aa581ebeca000e93fc8031fe4985242da6e"
    },
    "bolt-robo-melee": {
      "srw-oe": "92b919694ec20d6b2b5dadf910825f8d1962a63c610d335e1a968185cebb84cd"
    },
    "bolt-robo-standard": {
      "srw-oe": "88651a0341288e95a4c46a8f0facfc3cc22d864cfad7ee704904d2dc32db4707"
    },
    "braver": {
      "srw-oe": "28b53b1c249eed5bc1d8dbe274b7774561b9f8e2f65aa495339ec9b9d7239ed0"
    },
    "brocken-cannon": {
      "srw-oe": "0dccd0d7a9d5a22db3e7912580b6428b60df9f51ad50937443dcf6102c0e44ef"
    },
    "brocken-dzialko-automatyczne": {
      "srw-oe": "9f28eaa588fe385d1fb3966800356b2756974c72bdf3bae57e7dc03e58d636c2"
    },
    "brocken": {
      "srw-oe": "854047b516790dfab8ea6f2dd25dd6760ed484b033f2396f19afc29ea789990f"
    },
    "burning-gundam": {
      "srw-oe": "15e5f1772293d103b22cf20cbae21d18b212e0a222963224960adf9f577d7881",
      "srw-y": "96fd142dab8cb4bf35cf494a43410c579d2350e43cf0002a4bafba3305957bc9"
    },
    "command-wolf-black-upgraded": {
      "srw-oe": "6df20ca43d80acd80a336a05e1c215538748274eee99b04470cbb88bf981d6a2"
    },
    "cybird": {
      "srw-oe": "fc7d10004cbfd6eb57a1172ed212905c9543bd2bdd8bf1d7d98f51f2f0fda94e"
    },
    "cybuster": {
      "srw-oe": "27ae7bc9d9812c0be3b63fa397d43ea123c9374ff9ef061612872ad183289667"
    },
    "daiteioh": {
      "srw-oe": "7d259200b623d38169726d0f6eaf0728124f47f7c472cbd022c7b7687e5f0038"
    },
    "daljan": {
      "srw-oe": "03d0d8524784d6e9b89ac2e30d25c5122dee71c899044ea30022f3036769ed0c"
    },
    "dark-go-saurer": {
      "srw-oe": "d9440db64ec132f215ab1ff09676d54b51eaf81a1548c0767beaac46f2b33126"
    },
    "dark-knight-steru": {
      "srw-oe": "e534488076a84ee82d484f6781cb9350d936067fa10e22724a748339a33adb9f"
    },
    "death-army": {
      "srw-oe": "1ed8ddb3fb9fb573bc9d73066f0366466aec9e86353565faf2473263c9bb30f4"
    },
    "dlome": {
      "srw-y": "d4c0a1d8b437ac5f1e1afa13e75f27931d679970809a9d58f82d230e28750476"
    },
    "dom": {
      "srw-oe": "78736f50c51bf746ce374a88192e1e807010af1f811815257bb68a7da308b284"
    },
    "dopp": {
      "srw-oe": "31499a35784f32b23969229fa0ada1bbcb220b0379ef312a2a58a6f7b08d0e55"
    },
    "dragon-escort": {
      "srw-oe": "4326ed44fe193908a3cd08dd0165327b43e51bce4f8c26df2ae18092ea4071c4"
    },
    "dynazenon": {
      "srw-y": "9a0f163246c4bf74219fdc9120b9f366dce1dd510dbe088a3fa9bb1a0494cb6a"
    },
    "enh-layzner": {
      "srw-oe": "52de41ab0fdefaeb0165ceccbe67bc754b7e2742125a081295eb9bb8de970bbd"
    },
    "enkidu": {
      "srw-oe": "edd7b48d55e52e31af1131f711be664154402108b39a3cc0c5075e093fad30cd"
    },
    "exart": {
      "srw-oe": "eedc6ddc1094483aa06cdd2135679b76f03e75861424175c041c4a1cec54b89a"
    },
    "fatty-ground": {
      "srw-oe": "405f59de30b3dae7e02d70ec017229b2e6c82dab256e59d24f8a12c5306d29cb"
    },
    "fatty-na-okrety": {
      "srw-oe": "d6cbab59c14a6730b57adb11e796d7e6fbdd1db25dc31e514c0928b2bcd01ce8"
    },
    "fatty": {
      "srw-oe": "f1eee029a7d685ea46947fef9045181ecb72b2585fb3140eed732f926afa278d"
    },
    "final-dancouga": {
      "srw-oe": "8075ea0f7f8b1ad27a62c92cb8b7c0a58fe222254404e66180b87c08cdb9becf"
    },
    "g-fighter": {
      "srw-oe": "909b71a2d0026d7da403e5841e82a2063b7a7bd084fe0e682a30cbd41d49d314"
    },
    "ganbaruger": {
      "srw-oe": "21f149759c2e03af18113e3d76c48d33dcc2d19c6ccd9a537a1c6f54f8764630"
    },
    "gandoppler": {
      "srw-oe": "6652bfc357bc11ace00321d0f48c121ff71413d3a433c7da0114677688e1a636"
    },
    "gante": {
      "srw-y": "447ca54cdd80a0fcc23ceaeac5c37219f5e37676053473b9457f84c75b40c10a"
    },
    "gawain": {
      "srw-oe": "fe8c265e905df7fa50200b57ac441b08af02867fbe6221c0cb0a8b7471d7c58a"
    },
    "gelgoog-char": {
      "srw-oe": "d6eb242a17a4cfc28d1f2eb4630dff1f935c8daf7395aa45c97ff4d812907c57"
    },
    "gelgoog": {
      "srw-oe": "7d7d55ad8c6e09b1eff7fb580959f17755c566a3ece2aea79cf7a2c96838ecee"
    },
    "getter-arc": {
      "srw-y": "11f4f7833128ac94cb5b47a7a52a6c105a7ddc7fdb9e2a0e30cfd1c652635fb0"
    },
    "getter-khan": {
      "srw-y": "2a9be51c519c3f26f3636e90f12ee211cf8d04458d0f6db8068afa1337ced1ba"
    },
    "getter-kirik": {
      "srw-y": "bed007931f988288202eb08868ce3beaf0ef7af317009c21064e24f6e8aa101f"
    },
    "go-saurer": {
      "srw-oe": "e0b414802421c7711aa433db776deedebbed9dc20f6abcaf94c19a4e52ee465e"
    },
    "god-gundam-hyper-mode": {
      "srw-oe": "ba59204526757795a43ba3cedc366ebbc3215ff53a9bd4407f1b074ba0c65341"
    },
    "god-raijin-oh": {
      "srw-oe": "33c4f802ecca8ca7d97eb94ede0b1e07ca9887e0d4e959652d3b46569e9c80fb"
    },
    "goshogun-robo": {
      "srw-oe": "7716728b7f80db910dddc219116e09cac5b4c8b4fdfd78e31ac03a910ba209f0"
    },
    "gouf-ramba-ral": {
      "srw-oe": "6bb8b6a4d4f3a0c2f080e2e3e595926c8abc012a31a482e410bfbc623765a40d"
    },
    "great-ganbaruger": {
      "srw-oe": "158b0e38d67c73a39fa3763a5fed066e13af9236a3337d8a264c61fc0687a0c6"
    },
    "great-mazinger": {
      "srw-y": "e548edabee6b57a40535162fff5bcb36f927eb706796f86523c1d80a9db2555e"
    },
    "griffon": {
      "srw-oe": "856c224776720fd399f58332718f2dbdb855b256a5e706bc2f9717a065be48eb"
    },
    "guncannon": {
      "srw-oe": "0fc17e524c46d76cf9137488f9532eb098bac84e49d833b855d6cd6e4d79cd6b"
    },
    "gundam-exia": {
      "srw-oe": "91a92827a4eedff30fb2c4c6ed3ffb483c11c1a9d651d006b9f4c337cbbf5041"
    },
    "gundam-ez8": {
      "srw-oe": "3edf8eaf898088b99f4ced9d002ecf342731f8f108952d7b7eb2b7d83e2c321c"
    },
    "gundam-ground-type-glowa-gm": {
      "srw-oe": "f5e4a277ebb38ce88ac8becfda0192d8710101a500f6269cb41c9ad0366a7ccf"
    },
    "gundam-ground-type": {
      "srw-oe": "a1a326bd3875383e844cc2a13b2e8d068c5c50429ea97aa94a4e5a09659ba68f"
    },
    "gundam-head": {
      "srw-oe": "509041a421858f7ac1d6076af2b5d66cef338cd68e03adf6165e0d23e0c6913a"
    },
    "guntank": {
      "srw-oe": "a3f572cae671010c655120cecc4a29478fa6b1d10fee62a3e964476764015eaa"
    },
    "gurren-lagann": {
      "srw-oe": "7f0c7226bb61298471dd52277c4fa65b8fa69e1fa62ae7a924bab98213380535"
    },
    "gustav-moonbay-special": {
      "srw-oe": "b9f05f9db62d2320889d042b4d5e257c9ccaca693bb3d39a4b57f3c6c2163722"
    },
    "h-bomb-missile": {
      "srw-oe": "0a9653378cfe236e2b33544091bc4942e4c1f9f9d2b49cf6b89666c42d7ac89c"
    },
    "hal-x10-green": {
      "srw-oe": "8b6bc3633783d9359c20a9e89802b90cc480f65d3f7d9419af42f08df5351ed0"
    },
    "hal-x10": {
      "srw-oe": "a022048a18bbb300970038b1e97a5e9cfc606509e37ad8f50c550110952b13a1"
    },
    "helldiver": {
      "srw-oe": "57a39be969957ec20a7ce6b59d69c35ea73a01a88a3b5d862956117006e907d7"
    },
    "hover-truck": {
      "srw-oe": "3c5a026fc4a251431ad0e2c07c817cd8da51bbfa821876e17cb8057dfb075f3a"
    },
    "ingram-nr-1": {
      "srw-oe": "107ea55476eebaebe00b6f3e608dc0d4464bb856cf78a2369c2486e1ce1d898b"
    },
    "ingram-nr-2": {
      "srw-oe": "9756ec5f3872c6e8b4039c626a976a12b75037ca00b6b694b742f36c2393ba23"
    },
    "insector": {
      "srw-y": "6db3bc928c7df340f8eec98928b06ec0572563aae4e60ff9af9f5754caa1a13d"
    },
    "invader-air": {
      "srw-oe": "4e0e9ca10de80ae95467b881c97bc030fed25623bb196c60a046068894a3fc46"
    },
    "invader-ground": {
      "srw-oe": "73f86e7bc459bcc738b7f3c68ece0d7f3ae2964724b533d6c2db21bb8e7c5d27"
    },
    "iron-kong-ss": {
      "srw-oe": "7fb1d78e5f54985e670a6e2294dd805293caafdf39f15fa1d00618842abec266"
    },
    "kampfer-bazooka": {
      "srw-oe": "98bf2ae843190a452bcc694e08e5ca58a300faab65e3b81c240f58f490afbf29"
    },
    "kampfer-high-mobility": {
      "srw-oe": "125e9f0a4e26d6e53ae876d4a7665d497bd7d6b00f1aa631669dc49ef1eb50fd"
    },
    "keroro-jet": {
      "srw-oe": "2bfe3717f0719976709bb25bc54a3415576ce7f50cbf96812e8f0eee314afa97"
    },
    "keroro-robo-mk-ii": {
      "srw-oe": "433e6886be26825e125362772d165eda9f967f7abb224cfd64d33f88d4e3a0f5"
    },
    "king-go-saurer": {
      "srw-oe": "96837ea423db845922b27d8f673780dacc4085c939b25da3385da3c45e45bf2b"
    },
    "king-squasher": {
      "srw-oe": "056fb12077e1d4bd53ef6f283a7589a881d66b77671449915eb0f2b6b5d6092e"
    },
    "l-gaim": {
      "srw-oe": "1dafd0179bb46379ae3a3099af1cd8308eed45808c3759bbdfa621ff06342b09"
    },
    "lancelot-albion-zero": {
      "srw-y": "1ab66575999923e48061a0a3c0afd9a40f1306b3040d2a83b77a9fffdbe91b0d"
    },
    "lancelot": {
      "srw-oe": "562fef370ac2c41c3efa5e73e469fe72d05cff925c2195817dd8cf79f670db0d"
    },
    "lct-05-at-space-landing-craft": {
      "srw-oe": "054a8acf818b1f5fb75cce31cb086a3d7806672b54115089e5a312bb873bcd9b"
    },
    "lotniskowiec-gradosu": {
      "srw-oe": "609c92e82e27a7f7fe4ed4b83ccb420dcdff9a5fbd5f70f9b4c89f9ab77dbe83"
    },
    "lumenus-yellow-version": {
      "srw-y": "5b71298fdb06793792b6759f0c3e73d1a4fb07c5894b39eef6fc4557a4eaee7a"
    },
    "lumenus": {
      "srw-y": "26d42a0e2e1f7dc7114e52bb6758b12cc52a5934bd71da3cc7626ac8629f88dc"
    },
    "lunedrache": {
      "srw-y": "4c27af29266dc31c15133aeb87b71d08835f6b743038df8aca3859827d655e93"
    },
    "macross-quarter-attack-mode": {
      "srw-oe": "497429f495b03cd69b5e30d16cdf66a7301fff90f7a8ec6753bcdcd2d9daf137"
    },
    "macross-quarter": {
      "srw-oe": "88bc8049df7d28950aeebaedf91726050b725294012b099543fe3b5ea6609735"
    },
    "mazinger-z": {
      "srw-oe": "46335c8481fb1d238ec20c79fe7c8a4a4e8eaa61ca0a51e9d487ee54454b4f3c"
    },
    "medea": {
      "srw-oe": "e8c2b3089371ce41e02e1355b5d78ea5b4e92626dc2db6f17832fcd62cfd8337"
    },
    "metal-beast-muszla": {
      "srw-oe": "ae5736b80b43d13f0d7dab5be087f4ec2d996dd1fc9e3a22047b89b2945764cd"
    },
    "molga": {
      "srw-oe": "32986468944d3de139d437e210050786cea97b0f5a323b06c4d0a369f5f348ec"
    },
    "monskar-medessa": {
      "srw-oe": "31263f188431c36272ac67fa526221030f95907699a3e6b6fd35fcf62be675e7"
    },
    "monskar-neppoon": {
      "srw-oe": "53795fa5b81176be0bdc830599ea0ade8d271a95807b6d7c96a9aa9d29c78e48"
    },
    "mucus-gate-s-in": {
      "srw-oe": "b9bef53f534aff61be033f694676db1a5e54e8cbee9c1813a4438c009a736a2b"
    },
    "mucus-gate-s-mc": {
      "srw-oe": "677aa08d16ff7aa289451cd859bf7d2462c0269c470559f65b5020f61603329c"
    },
    "mucus-gate-s": {
      "srw-oe": "20039c6a1cca69ad30a739b617d2915f86a485faa124156d8f2d29c777b9df91"
    },
    "musai": {
      "srw-oe": "360193f76c981f29b4e4e3f3521a59e069ebf6ffda90be8d84babcc1f1319bc6"
    },
    "nekton-assault": {
      "srw-oe": "be8e112c557f50cff87a3f767d5be97ac26017201123fe1c2666a6ffcb59639e"
    },
    "nekton-creek": {
      "srw-oe": "66d6acbf6a6c2a1e3bff92754664e1b3cbe5a75acef97117760235a504d5a0b5"
    },
    "nekton-hauser": {
      "srw-oe": "2ec39723e89cc291da7dc66fa2f8eb55a68a0be8f67008b7293a0f5b47b03599"
    },
    "novel-d-sserd": {
      "srw-oe": "ec76c94786c7ba7675758f83f8e29d141af1d9b8e92ba858cae9252a62131c15"
    },
    "pancernik-kosmiczny-klasy-lesrion": {
      "srw-oe": "eded89f7635a5424f481cd56ed374a2a530985f5619615dd55834f226190a916"
    },
    "perfect-daiteioh": {
      "srw-oe": "50a1570897ed59a0bb8e5b86c2722c7c58c348ad580cc179b8921b133c1af079"
    },
    "polaczona-bestia-gandon": {
      "srw-y": "d7f96c22785cbe521920d9f92ba13577fc6a6dc659ee85d1c3ab3ccb583c641c"
    },
    "queen-cideron": {
      "srw-oe": "09648ae2a68ce107e6f5f133ac241ec939349f57631b15887e5162e92249f8d4"
    },
    "raijin-oh": {
      "srw-oe": "87ed1f17bca3b64d241c1a33ee57978b3a00cbdaded6913c60c5a48555ad4f30"
    },
    "real-pg-gundam": {
      "srw-oe": "b00fdbb8c26f2fdc0310cb15a64af2dad17c572660cc0f5bb2104bab1c863a5b"
    },
    "redler-viola": {
      "srw-oe": "e22453d00212cf085130b204de2b0d1381596cc1a4a8f5ed2430050d7d995860"
    },
    "redler": {
      "srw-oe": "252d7db06dbd17d296f0b326af3144065e093bf7b9caef019d09f6f731734b12"
    },
    "reideen": {
      "srw-y": "673b966873233161f1da51f9ed37a9e67cfb390a7997a7291798945221b66c55"
    },
    "rick-dom": {
      "srw-oe": "657e3dbeac2509a58620b19f1875614131a6a78e5605e2ed7e3f9792ce477b43"
    },
    "rising-gundam": {
      "srw-y": "b9824b91e541e44bc09e16f343070e7797dca0ded71199e73c1124a9559ed286"
    },
    "rune-knight-steru": {
      "srw-oe": "16b1d30f0a053d31c50f32423bea34f5c59060e3ebfcc35dfdcbd05eb0af2a2f"
    },
    "rvf-25-messiah-battroid": {
      "srw-oe": "9165a2ce5a8762162534c926b946bc900d634e1856201c5e923da24c5ac75808"
    },
    "rvf-25-messiah": {
      "srw-oe": "b5615aa2766c4a63e7de55596697fd0f66c9677de1c3a82198834eaca5ba3e25"
    },
    "rx-78-2-gundam": {
      "srw-oe": "549299cf866b702602ea8f5c961c1e4c4e879fb1899530ffe503d9a231cf50ef"
    },
    "rx-78nt-1-gundam-alex": {
      "srw-oe": "09c45baae7cad9e8b610377ba87781c515695a1353cc7bac16389dfcc402056f"
    },
    "scopedog-rsc-byman": {
      "srw-oe": "37e1b9d875d016a555d8b7bbf8895c52d71e8f248cd6e6e5bc26277877156836"
    },
    "scopedog-rsc-chirico": {
      "srw-oe": "3c7096b1071803774f71b781e6fe9b81cb8f0de9b44f23a3426b9e6bdbc89afe"
    },
    "scopedog-rsc-gregore": {
      "srw-oe": "323574e0fa0f6120ca6d039a00e4ee9c4dceb7b40f6ab62f4f370000049c7939"
    },
    "scopedog-rsc-murza": {
      "srw-oe": "d2bdf26652b00926f81934ab39d05b0d6ecaec62d44196f12830d731b4be14f9"
    },
    "scopedog-standard": {
      "srw-oe": "fc624e60aca00fa12dd8c708e853ddc3dfc9fd0c3ebca6482d563fbd4e62b961"
    },
    "shalbandes": {
      "srw-y": "aeb2608507cdc18f6f3b8bd5b51d2e6b8b9a7fa00c0e3a41ac311a006af40651"
    },
    "shield-liger": {
      "srw-oe": "e8845446907bfbd343b7000ded8d56e30562ea588a173a05127cc120c303b109"
    },
    "shin-getter-1": {
      "srw-oe": "342f598c93b3164f587e63c948ae5de2cd3aee6cb85a1f72c29522379ed98a93"
    },
    "shin-getter-2": {
      "srw-oe": "2dd718d29dc1c3a0524206dc1a809005fd1b41f09056c9219a9fc75e62725ba3"
    },
    "shin-getter-3": {
      "srw-oe": "3ade2bb400120f20df8925b54051af0a8457535918092bf53abe83ffa7e857c8"
    },
    "taurus": {
      "srw-y": "8138d11624463c3bad46a91f64faa1de543442bf4753ca76a56dc0001f4eb7ac"
    },
    "turner": {
      "srw-oe": "deb6e43f7ae99555a2a365361b8a9f9c332ff4080aceb5f8ac7287ff682c6708"
    },
    "turret": {
      "srw-oe": "a94c7f18ad5451e10e301339f77b21cf42257dd98d343c883783d54a2377e693"
    },
    "vasage": {
      "srw-oe": "65acf8a1fc20fc78382227b8e0b0cccce32580485c8f26ed09b352e1ef2668a5"
    },
    "vf-25f-messiah-battroid-super-pack": {
      "srw-oe": "e688d8c7e92bd58abda1f1a87f44d99afec0e0f53cab7dfd09acb3e27e11dceb"
    },
    "vf-25f-messiah-battroid": {
      "srw-oe": "e256441a54e17e26825784c621b3b28fc5b6957c44ae30afe5407f0fec661eb4"
    },
    "vf-25f-messiah": {
      "srw-oe": "1fa3c16765cb80afbf7cc36968e9b31c0ed0a8d8a5e1ecb457b04b66419ce369"
    },
    "vf-25g-messiah-battroid": {
      "srw-oe": "919402f71300ede6fd844d68da06f6c970ecb65a2ae1a2d13d8bca993c125a69"
    },
    "vf-25g-messiah": {
      "srw-oe": "cd38901032068d36bc5bfc918fe3ac9a88918b486a2c6df45c883e24eaf39435"
    },
    "white-base": {
      "srw-oe": "4ebdf3623fd17def3a9b3e5ca9137f1a52577e4851d28dd0dda6089dcb89b7b4"
    },
    "wing-gundam-zero-nb": {
      "srw-oe": "f32c6139560ed5743ef6d2b03188269182cdb8f9d0110abbf8222eb29a1d458c"
    },
    "wing-gundam-zero": {
      "srw-oe": "19264d2ce59f11c2cd01503cb3a3eb6639716edc053c052aa76886f29d4ae526",
      "srw-y": "e95332a2fa861214f47cbcb332040082441da97379ef01e917e0ef736f21c18f"
    },
    "zaku-ii-bazooka": {
      "srw-oe": "d823cdb24645ee8cf79a68ab0391cc7f101278d71817b2e36813ceed9f33f561"
    },
    "zaku-ii-char": {
      "srw-oe": "996100e0feeb74bb684c98be2fcdbb5caf4f2240daf9157baae3b42c155b4156"
    },
    "zaku-ii-kai": {
      "srw-oe": "d90e1b73a6a51a5d3478a4df5ec11426fb4514d1b5795b768457845ffe1dfedb"
    },
    "zaku-ii-karabin-maszynowy": {
      "srw-oe": "ff3cc979f5cdbebf1ec80e27a4d206dc789a1af4d9d71bf854973ce0c35594e5"
    },
    "zamza-zah": {
      "srw-y": "08f43bf785a8f3821edb47edcbd17f97164268c71223255d639d57551d2d0fb9"
    },
    "zanzibar": {
      "srw-oe": "3ac285fc31f319ecad8d131e4b0bc5971c2b6f5b8c6d56cbea33ce4ffb6a9ebb"
    },
    "zolnierz-mrocznego-smoka-jednostka": {
      "srw-oe": "2487a5570fbe5237bcd8bcd1585f0d9736388c7daa665c516a139f1cf0e95126"
    },
    "zolnierz-smoka-gun": {
      "srw-oe": "b5b1e831b02a224842fcf205008dc00318fe7a4c0c0da1a9b1920fdae34f388b"
    },
    "zordo-xx": {
      "srw-y": "00679ccddac09aa5343a5ef46239c330fd5aeb0cef53dff121a22b8f9db13cc0"
    }
  },
  "galleriesSHA": "861cd9e8a8d97c092e2cd4ec56a1416122b4b64582aa6b46b7a3a3fa160379e6",
  "manifestSHA": "57536716ad6773da1ac3659d6fde3620454809c6d6dca630c8f66f3473bad87f"
};
const pages = wczytajStrony();
const bySlug = new Map(pages.map(p => [p.slug, p]));
const scene = bySlug.get('srw-oe-ep6-czarny-organoid');
const episode = bySlug.get('srw-oe-ep6');
const bytes = fs.readFileSync('dostawy/srw-oe/OE_6_5.md');
const raw = bytes.toString('utf8').replace(/\r\n/g, '\n');
const script = raw.split('---\nSKRYPT\n---')[1].split('---\nUCZESTNICY\n---')[0]
  .replace(/^#### Dialogi warunkowe[^\n]*\n\n?/gm, '').trim();
const archive = fs.readFileSync('episodes/srw-oe/ep006.md');
const sha = text => createHash('sha256').update(text).digest('hex');
const profiles = raw.split('#### Domyślne mechy i jednostki')[1].split('#### Piloci i postacie')[0];
const sourceProfile = name => profiles.split(`\n## ${name}\n`)[1].split('\n---\n')[0].trim();
const clean = s => s.replace('#### Broń i działania z niezerowym selektorem', '#### Broń i działania').replaceAll('Brak w tym polu', '—').replaceAll('Brak odwołania w dwóch polach efektów broni', '—');
test('OE 6-5: oryginalne CRLF i pełny poprzedni prefiks archiwum', () => {
  assert.equal(bytes.length, 37371);
  assert.equal(sha(bytes), '66c8e13c87e56dc9ab462f2ab8c9ab61c0d21fb2a22002954c0ebff7b070ce14');
  assert.equal(sha(archive.subarray(0, expected.prefixBytes)), expected.prefixSHA);
  assert.equal(archive.toString().split('## Czarny Organoid').length, 2);
  assert.equal(fs.existsSync('google_drive'), false);
});
test('OE 6-5: wszystkie kwestie i dwanaście etapów analizy z kotwicami', () => {
  const blocks = [...scene.body.matchAll(/:::skrypt\n([\s\S]*?)\n:::/g)].map(m => m[1]);
  assert.equal(blocks.length, 12);
  assert.equal(normalizujTekst(blocks.join('\n\n')), normalizujTekst(script));
  assert.deepEqual(sprawdzWiernoscSceny(scene, archive.toString()), []);
  assert.deepEqual(scene.sekcje_analizy.map(s => s.split(' → ')[1]), expected.stages);
  const analysis = scene.body.split('## Analiza')[1].split('\n}}')[0];
  assert.deepEqual([...analysis.matchAll(/^### (.+)$/gm)].map(m => m[1]), scene.sekcje_analizy.map(s => s.split(' → ')[0]));
  assert.doesNotMatch(blocks.join('\n'), /Dialogi warunkowe/);
});
test('OE 6-5: obsada, relacje i istniejący żołnierz Guylos bez duplikatu', () => {
  assert.deepEqual(scene.postacie, expected.chars);
  assert.deepEqual(scene.mechy, expected.mechs);
  assert.deepEqual(scene.pojecia, expected.concepts);
  for (const [field, values] of [['postacie', expected.chars], ['mechy', expected.mechs], ['pojecia', expected.concepts]])
    for (const slug of values) assert.ok(episode[field].includes(slug));
  const crews = { 'command-wolf-white': ['rob-herman', 'zolnierz-republiki-helic'], 'dark-horn': ['oficer-imperium-guylos'], 'saber-tiger-raven': ['raven'], molga: ['pilot-zoida', 'zolnierz-guylos'], 'shield-liger': ['van-flyheight', 'fiona-elisi-linette'] };
  for (const [slug, crew] of Object.entries(crews)) {
    assert.deepEqual(bySlug.get(slug).piloci, crew);
    for (const pilot of crew) assert.ok(bySlug.get(pilot).mechy.includes(slug));
  }
  assert.equal(bySlug.has('zolnierz-imperium-guylos'), false);
  for (const slug of ['zolnierz-guylos', 'zolnierz-republiki-helic', 'oficer-imperium-guylos']) assert.equal(bySlug.get(slug).seria, undefined);
  for (const slug of ['shadow', 'zeke']) { assert.deepEqual(bySlug.get(slug).mechy, []); assert.doesNotMatch(bySlug.get(slug).body, /## Parametry/); }
  assert.equal(bySlug.get('dan-flyheight').typ, 'pojecie');
  assert.ok(!scene.postacie.includes('dan-flyheight'));
});
test('OE 6-5: trzy nowe pełne karty maszyn, bez komentarzy technicznych', () => {
  for (const slug of expected.newMechs) {
    const page = bySlug.get(slug), profile = JSON.parse(page.w_gre['srw-oe']);
    assert.equal(profile.dostawa, 'dostawy/srw-oe/OE_6_5.md');
    assert.equal(normalizujTekst(profile.dane), normalizujTekst(clean(sourceProfile(profile.profil))));
    assert.doesNotMatch(page.body, /selektor|Brak odwołania|Brak w tym polu|1129/);
    const menu = page.body.split('## Parametry')[1].split('\n}}')[0];
    assert.equal(normalizujTekst(menu), normalizujTekst(profile.dane));
  }
  assert.match(bySlug.get('saber-tiger-raven').body, /Organoid: Atk,Obr,Cel\+/);
  assert.match(bySlug.get('shield-liger').body, /Organoid: Atk,Cel,Unik\+/);
});
test('OE 6-5: wszystkie wcześniejsze profile i ich proweniencja zostają bez zmian', () => {
  for (const [slug, games] of Object.entries(expected.profiles))
    for (const [game, hash] of Object.entries(games)) assert.equal(sha(JSON.stringify(bySlug.get(slug).w_gre[game])), hash, slug + '/' + game);
});
test('OE 6-5: pełne karty nowych pilotów, z zachowaniem powtórzonych tabel', () => {
  const section = raw.split('#### Piloci i postacie w misji')[1].split('*Postacie wypowiadające')[0];
  const pilotSections = [...section.matchAll(/^#### (.+)\n([\s\S]*?)(?=^#### |(?![\s\S]))/gm)];
  assert.equal(pilotSections.length, 9);
  for (const m of pilotSections) {
    const page = pages.find(p => p.typ === 'postac' && p.tytul === m[1]);
    assert.ok(page, m[1]);
    const fragment = m[2].split('\n---\n')[0];
    for (const row of fragment.split('\n').filter(l => l.startsWith('|'))) assert.ok(page.body.includes(row.trimEnd()), m[1] + ': ' + row);
  }
  assert.match(bySlug.get('raven').body, /Dwa ataki/);
  assert.doesNotMatch(bySlug.get('raven').body, /Komendy Ducha/);
  assert.match(bySlug.get('rob-herman').body, /Dow. Atk\/Obr/);
});
test('OE 6-5: granica fabuły, nawiązanie do odcinka 12 i agregacja', () => {
  assert.equal(scene.numer_sceny, '6-5');
  assert.equal(scene.epizod, episode.slug);
  for (const p of [scene, episode]) {
    assert.ok(p.zrodla.includes('https://zoids.fandom.com/wiki/Zoids:_Chaotic_Century_Episode_12'));
    assert.match(p.body, /The Black Organoid/);
    assert.match(p.body, /[Oo]dchodzi dobrowolnie|dobrowolnie odchodzi/);
  }
  const prose = [scene, ...expected.newChars.map(s => bySlug.get(s)), ...expected.newConcepts.map(s => bySlug.get(s))].map(p => p.body).join('\n');
  assert.doesNotMatch(prose, /Blade Liger|Death Saurer|Geno Saurer|Geno Breaker|Ancient Zoidian|1129/);
  assert.match(bySlug.get('van-flyheight').body, /odrzuca ofertę służby/);
  assert.match(bySlug.get('new-helic-city').body, /nie docierają jeszcze do celu/);
  assert.match(bySlug.get('zoid-eve').body, /niczego więcej nie potrafi sobie przypomnieć/);
  const message = wczytajCoNowego().find(e => e.tekst.includes(scene.slug));
  assert.ok(message?.czas);
});
test('OE 6-5: galerie, manifest oraz audyt serii i załóg', () => {
  const galleries = pages.filter(p => !["dark-horn", "saber-tiger-raven", "raven", "rob-herman", "shadow"].includes(p.slug)).filter(p => /!\[[^\n]+/.test(p.body)).map(p => [p.slug, [...p.body.matchAll(/!\[[^\n]+/g)].map(m => m[0])]).sort(([a],[b]) => a < b ? -1 : a > b ? 1 : 0);
  assert.equal(sha(JSON.stringify(galleries)), expected.galleriesSHA);
  // Późniejsza dostawa ilustracji 6-5 zmienia tylko pięć jawnych galerii i metadane odczytu.
  const priorAssignments = Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync('media/ilustracje.json', 'utf8')).encje).filter(([slug]) => !["dark-horn", "saber-tiger-raven", "raven", "rob-herman", "shadow"].includes(slug)));
  assert.equal(sha(JSON.stringify(priorAssignments)), '119b934cdcf01df2002747e1c4ed95564c7a66fd1fc470a4eccee4dabce38eb1');
  for (const audit of [porownajZBaza(), porownajZalogi()])
    for (const [key, value] of Object.entries(audit)) if (Array.isArray(value)) assert.deepEqual(value, [], key);
});
