import type { FormationTranslation } from "@/content/translations";

/**
 * Estonian force-structure text.
 *
 * `aka` is deliberately absent throughout: it holds the Russian name in
 * English transliteration, which does not change with the reading language.
 * Terminology follows Militerm — jagu, rühm, kompanii, patarei, pataljon,
 * divisjon for an artillery battalion, rügement, brigaad, diviis.
 */
export const etFormations: Record<string, FormationTranslation> = {
  // --- Tipp ---------------------------------------------------------------
  "armed-forces": {
    name: "Vene Föderatsiooni relvajõud",
    strength: "Kehtestatud koosseisus umbes 1,5 miljonit sõjaväelast",
    commander: "President ülemjuhatajana, kindralstaabi ülema kaudu",
    summary:
      "Kõik, mida kaitseministeerium välja paneb. Jaguneb kolmeks väeliigiks, milleks on maavägi, õhu-kosmosevägi ja merevägi, ning kolmeks iseseisvaks relvaliigiks, mis alluvad otse kindralstaabile. Nende kõrval seisab tagala- ja tehnilise toetuse struktuur, mis varustab tervikut.",
    composition: [
      "Kaitseministeerium — mehitamine, hanked ja eelarve",
      "Kindralstaap — operatiivplaneerimine, luure ja juhtimine sõjas",
      "Kolm väeliiki ja kolm iseseisvat relvaliiki",
      "Viis sõjaväeringkonda, mis juhivad oma territooriumi vägesid operatiivselt",
    ],
    doctrineNote:
      "Kaks ahelat jooksevad paralleelselt. Väeliik värbab, õpetab ja varustab oma vägesid; sõjaväeringkond juhib neid operatsioonidel. Teadmine, kummale ahelale üksus parajasti allub, näitab kas tegemist on halduslikku või operatiivset laadi faktiga.",
  },
  "ground-forces": {
    name: "Maavägi",
    strength: "Enne 2022. aastat umbes 350 000, sellest ajast oluliselt kasvanud",
    commander: "General-Armii või General-Polkovnik ülemjuhatajana",
    summary:
      "Suurim väeliik ning see, mida käesolev plokk jälgib jaoni välja. Korraldus käib relvaliikide kaupa: motolaskur- ja tankivägi manööverdavad, raketi- ja suurtükivägi hävitavad ning erivägede komplekt teeb mõlema töö võimalikuks. Maavägi õpetab ja varustab need väed, ringkonnad juhivad neid lahingus.",
    composition: [
      "Lahingurelvaliigid: motolaskurvägi, tankivägi, raketi- ja suurtükivägi, maaväe õhutõrje",
      "Eriväed: luure, pioneer, side, elektrooniline võitlus, KBRT-kaitse",
      "Tagala- ja tehnilise toetuse üksused igal tasandil",
    ],
    doctrineNote:
      "Grau ja Bartles kirjeldavad maaväge suurtükiväearmeena, millel on manööverkomponent. Relvaliigid on eespool loetletud tähtsuse järjekorras: motolaskur- ja tankivägi leiavad vastase üles ning seovad ta kinni, et suurtükid saaksid ta hävitada.",
  },
  "aerospace-forces": {
    name: "Õhu-kosmosevägi",
    strength: "Umbes 165 000",
    commander: "General-Polkovnik ülemjuhatajana",
    summary:
      "Lennuvägi, strateegiline õhutõrje ja sõjaline kosmosetegevus, 2015. aastal üheks väeliigiks liidetud. Lahingulennuvägi on koondatud õhu- ja õhutõrjearmeedesse, mis on seotud sõjaväeringkondadega, nii et ringkonna ülemal on lisaks maavägedele ka lennuvahendid.",
    composition: [
      "Õhuvägi — hävitus-, ründe-, pommitus-, transpordi- ja armeelennuvägi",
      "Õhu- ja raketitõrjevägi — S-300 ja S-400 vöönd ning Moskva raketitõrje",
      "Kosmosevägi — kosmosestardid, satelliidijuhtimine ja raketirünnaku eelhoiatus",
    ],
    doctrineNote:
      "Vene õhuvõimu kasutatakse selleks, et ulatuda sinna kuhu suurtükid ei ulatu, mitte selleks et lahingut üksinda võita. Sellest tuleneb ründelennukite ülekaal hävitajate üle ning see, et raskeimad lennukid on raketikandjad, mis kaitstud õhuruumi ei sisene.",
  },
  navy: {
    name: "Merevägi",
    strength: "Umbes 150 000",
    commander: "Admiral ülemjuhatajana",
    summary:
      "Neli laevastikku ja üks flotill: Põhja-, Vaikse ookeani, Musta mere, Läänemere laevastik ning Kaspia flotill. Iga laevastik on omaette ühendjuhatus, millel on oma pealveelaevad, allveelaevad, lennuvahendid ja maaväeosad. Just seepärast on merejalaväebrigaad mereväe ning mitte maaväe koosseisus.",
    composition: [
      "Pealveejõud, allveejõud ja mereväelennuvägi",
      "Rannikuväed: merejalavägi ning ranniku raketi- ja suurtükivägi",
      "Põhjalaevastik, Vaikse ookeani laevastik, Musta mere laevastik, Läänemere laevastik, Kaspia flotill",
    ],
    doctrineNote:
      "Laevastikud kannavad kahte asja, mis ulatuvad merest kaugemale: ballistiliste rakettide allveelaevades peituvat tuumaheidutuse püsivamat poolt ning maismaasihtmärkide vastast tiibraketivõimet, mis on nüüd olemas isegi väikestel korvettidel.",
  },
  "strategic-rocket-forces": {
    name: "Strateegiline raketivägi",
    strength: "Umbes 50 000",
    commander: "General-Polkovnik ülemana",
    summary:
      "Tuumatriaadi maismaapool ning pigem iseseisev relvaliik kui väeliik. See on ainus osa relvajõududest, mille üle sõjaväeringkonna ülemal võimu ei ole: kasutusluba kulgeb presidendilt kindralstaabi kaudu ning mitte kuskilt mujalt.",
    composition: [
      "Kolm raketiarmeed Vladimiris, Orenburgis ja Omskis",
      "Raketidiviisid iga armee all, šahtidega või liikurlahendusega",
      "Raketirügemendid tulistavate üksustena",
    ],
    doctrineNote:
      "Kogu struktuur tuleneb ellujäämisvõimest. Liikurrügemendid hajuvad hoiatuse korral metsapositsioonidele ning šahtiväljad asuvad sügaval sisemaal, nii et garnisonis olevate stardiseadmete lugemine ütleb lahinguvalmis jõudude kohta väga vähe.",
  },
  "airborne-forces": {
    name: "Õhudessantvägi",
    strength: "Umbes 60 000",
    commander: "General-Polkovnik ülemana",
    summary:
      "Iseseisev relvaliik, mida kindralstaap hoiab omaenda reservina, mitte maaväe osa. See säilitas diviisi- ja rügemendistruktuuri ka siis kui maavägi läks üle brigaadidele ning see on ainus relvaliik, mille masinad on piisavalt kerged langevarjuga heitmiseks.",
    composition: [
      "Õhudessant- ja dessantründediviisid, igaühes kolm manöövrirügementi",
      "Eraldiseisvad dessantründebrigaadid",
      "Staabi all suurtükiväebrigaad, sidebrigaad ja erirügemendid",
    ],
    doctrineNote:
      "Alates 2022. aastast on õhudessantväge kasutatud valdavalt ründejalaväena, mitte langevarjuväena. Struktuur eeldab endiselt õhudessantrolli, sellest ka õhuke soomus ja kerge suurtükivägi. See lahknevus on esimene asi, mida maalahingus olevat dessantüksust nähes tähele panna.",
  },
  "unmanned-systems-forces": {
    name: "Mehitamata süsteemide vägi",
    strength: "Alles moodustamisel, värbamiseesmärgid ulatuvad kümnetesse tuhandetesse",
    commander: "General-Polkovnik ülemana",
    summary:
      "Uusim relvaliik, välja kuulutatud 2025. aasta novembris ja endiselt moodustamisel. See loodi selleks, et tõmmata droonüksused välja improviseeritud lahendustest, mille iga koosseis oli endale ise ehitanud, ning anda neile ühtsed standardid, ühtne teenistuskäik ja ühtne hankeahel.",
    composition: [
      "Eraldiseisvad mehitamata süsteemide brigaadid sõjaväeringkondade all",
      "Mehitamata süsteemide rügemendid armee tasandil ja pataljonid sellest allpool",
      "Rubiconi keskus, mis arendab taktikat ja õpetab operaatoreid",
    ],
    doctrineNote:
      "Selle olemasolu on selgeim tunnistus, et luure- ja tuleahel on liikunud masinatelt ja radaritelt väikestele lennumasinatele. Droonüksuse saabumist lõigule tasub võtta nii nagu suurtükiväe luurepatarei saabumist: see on löögi sensoripool.",
  },
  mto: {
    name: "Materiaal-tehniline tagala",
    strength: "Ei ole avaldatud, esindatud igal tasandil armeest pataljonini",
    commander: "Kaitseministri asetäitja, igal tasandil oma tagalaülema asetäitja",
    summary:
      "Varustus, transport, remont, kütus ja meditsiin, 2010. aastal ühe ministri asetäitja alla koondatud. See ei ole väeliik, kuid tal on oma brigaadide ja pataljonide ahel, mis ulatub keskladudest kuni rühmani, mis veab pataljoni laskemoona.",
    composition: [
      "Tagalabrigaadid üldväearmee tasandil",
      "Tagalapataljonid ja remondikompaniid igas manöövribrigaadis",
      "Raudteeväed, torujuhtmeväed ja teekomandandi üksused",
    ],
    doctrineNote:
      "Vene koosseisudel on vähe oma veovõimet ning nad toetuvad tugevalt raudteele, nii et kaugus raudteejaamast piirab tegelikult seda kui kaugel grupeering võidelda saab. Kütuse- ja laskemoonaveokite lugemine on üks väheseid viise seda ulatust väljastpoolt hinnata.",
  },
  "military-district": {
    name: "Sõjaväeringkond",
    strength: "Mitu armeed, tüüpiliselt 100 000 või rohkem",
    commander: "General-Polkovnik",
    summary:
      "Territoriaalne ühendjuhatus ning tasand, millel relvajõude tegelikult juhitakse. Neid on viis — Moskva, Leningradi, Lõuna-, Kesk- ja Ida-ringkond — pärast seda kui Lääne-ringkond 2024. aastal taas Moskva ja Leningradi ringkonnaks jagati. Ringkond juhib oma piirkonna maa-, õhu- ja vajaduse korral mereväeosi; strateegilist raketiväge ta ei juhi.",
    composition: [
      "Üldväearmeed ja armeekorpused",
      "Õhu-kosmoseväe õhu- ja õhutõrjearmee",
      "Ringkonna tasandi suurtükiväe-, õhutõrje-, pioneer-, KBRT-, side- ja mehitamata süsteemide brigaadid",
    ],
    doctrineNote:
      "Sõjas saab ringkonna staabist rinde staap. Ukrainas kasutatavad sõjaaja grupeeringud — Sever, Zapad, Yug, Tsentr, Vostok ja Dnepr — moodustatakse ringkonnastaapide baasil ning koondavad üksusi üle ringkonnapiiride. Seepärast näitab üksuse ringkond seda, kus ta formeeriti, mitte seda, kus ta võitleb.",
  },

  // --- Maaväe relvaliigid --------------------------------------------------
  "motor-rifle-troops": {
    name: "Motolaskurvägi",
    strength: "Maaväe suurim relvaliik",
    summary:
      "Vene jalavägi, ning kogu see on masinal. Maaväes kergjalaväge ei ole: iga laskur sõidab lahingusse BMP, BTR või MT-LB pardal ning masin kuulub jao koosseisu, mitte ei ole transport mis ta maha paneb. Relvaliik annab nii brigaadide kui rügementide manööverpataljonid.",
    composition: [
      "Motolaskurbrigaadid ja diviiside motolaskurrügemendid",
      "Üks motolaskurpataljon iga tankibrigaadi koosseisus",
      "BMP, BTR või MT-LB baasil; šassii muudab pataljoni kuju",
    ],
    doctrineNote:
      "Dessantrühma ülesanne on siduda vastane automaattulega kinni, et suurtükivägi saaks ta hävitada. Seepärast on jaos enne kõike muud kuulipilduja ja granaadiheitja ning seepärast püsib masin piisavalt lähedal, et oma kahurit lisada.",
  },
  "tank-troops": {
    name: "Tankivägi",
    strength:
      "Üks tankipataljon igas motolaskurbrigaadis, lisaks terved tankibrigaadid ja -diviisid",
    summary:
      "Löögielement. Tankivägi annab tankipataljoni, mis kuulub iga motolaskurbrigaadi koosseisu, diviiside tankirügemendid ning omaenda tankibrigaadid ja -diviisid. Teenistuses on kolm peret: T-72 ja sellest põlvnev T-90, gaasiturbiiniga T-80 ning taaskasutusse võetud T-62 ja T-55.",
    composition: [
      "Tankipataljonid motolaskurbrigaadides ja -rügementides",
      "Tankibrigaadid ja tankidiviisid üldväearmeede all",
      "Üks tankiarmee, 1. kaardiväe tankiarmee, mis on Vene jõududes ainus",
    ],
    doctrineNote:
      "Tankid ei ole süsteemi keskmes. Nad manööverdavad selleks, et tule tulemust ära kasutada, mitte selleks et otsida tankiduelle. Seepärast lisatakse tankikompanii jalaväepataljonile palju sagedamini kui ta võitleb oma pataljoni koosseisus.",
  },
  "missile-troops-artillery": {
    name: "Raketivägi ja suurtükivägi",
    strength: "Esindatud igal tasandil pataljoni miinipildujapatareist armee raketibrigaadini",
    summary:
      "Relvaliik, mille ümber kogu ülejäänud jõud on ehitatud. See ulatub jalaväepataljoni sees olevast miinipildujapatareist läbi brigaadi haubitsa- ja raketidivisjonide kuni Iskanderi brigaadideni armee tasandil. Selle oma luure — kaudtuleradarid, vaatlusmasinad ja nüüd droonid — kuulub samasse relvaliiki.",
    composition: [
      "Pataljoni miinipildujapatareid ja brigaadi iseliikuvate haubitsate divisjonid",
      "Brigaadi ja armee reaktiivsuurtükivägi, Gradist Smerchini",
      "Armee tasandi raketibrigaadid Iskanderiga",
      "Suurtükiväeluure: kaudtuleradarid, vaatlusmasinad, droonid",
    ],
    doctrineNote:
      "Manööverüksused leiavad üles ja seovad kinni, suurtükid hävitavad. See pöörab ümber lääneliku harjumuse käsitleda suurtükiväge toetusena ning seepärast ütleb patarei tuvastamine koosseisu kavatsuste kohta rohkem kui tankide lugemine.",
  },
  "army-air-defence": {
    name: "Maaväe õhutõrje",
    strength: "Motolaskurbrigaadis kaks õhutõrjedivisjoni, armee tasandil brigaadid",
    summary:
      "Maaväeülemale kuuluv õhutõrje, mis erineb õhu-kosmoseväe strateegilisest õhutõrjest. See on kihiline: jalaväepataljoni sees õlalt lastavate rakettidega rühm, manööverüksuste juures kahuri- ja raketisüsteemid ning nende taga kogu koosseisu katvad keskmaasüsteemid.",
    composition: [
      "Õlalt lastavate rakettide jaod manööverpataljonides",
      "Brigaadi õhutõrjedivisjonid Strela-10, Tunguska või Toriga",
      "Armee õhutõrjebrigaadid Bukiga ning ringkonna tasandil S-300V",
    ],
    doctrineNote:
      "Kuna iga tasand kannab oma katet, asub koosseis mitme kattuva süsteemi all, mitte ühe all. See, millist kihti sa näed, ütleb millisele tasandile vaadeldav maa-ala kuulub.",
  },
  "special-troops": {
    name: "Eriväed ja -teenistused",
    summary:
      "Mitte erioperatsioonide väed. Kaitseministeerium loetleb maaväe nelja relvaliigina ning nende kõrval erivägede ja -teenistuste koosseisud: luure, side, elektroonilise võitluse, pioneeri, KBRT-kaitse, infooperatsioonide, tehnilise toetuse ja tagalakaitse omad. Need teevad relvaliikide tegevuse võimalikuks, kuid ise nad ei manööverda ning ükski neist ei ole relvaliik.",
    composition: [
      "Luure-, side- ja elektroonilise võitluse üksused",
      "Pioneeri- ja KBRT-kaitse üksused",
      "Infooperatsioonide, tehnilise toetuse ja tagalakaitse üksused",
    ],
    doctrineNote:
      "Luure pidamine viiendaks relvaliigiks tekitab ootuse, et ta maad hoiab. Seda luure ei tee. Erivägesid mõõdetakse selle järgi, mida nad manööver- ja suurtükiüksustel teha võimaldavad. Nad on laiali jaotatud, mitte koondatud: enamik neist tuleb sellel lehel allpool uuesti ette pataljoni või kompaniina brigaadi koosseisus.",
  },

  "recon-troops": {
    name: "Luureüksused",
    strength: "Brigaadis luurepataljon, manööverpataljonis luurerühm",
    summary:
      "Oma luure igal tasandil, eraldi GRU eriotstarbelistest brigaadidest. Brigaadi luurepataljonil on soomustatud luuremasinad ja jalgsipatrullid; allpool moodustavad pataljonid ja kompaniid patrulle oma koosseisust siis kui vaja.",
    composition: [
      "Brigaadi luurepataljon: luurekompaniid, radarijagu, droonielement",
      "Pataljoni luurerühm",
      "Ülesande tarbeks moodustatud luuresalgad, -grupid ja -patrullid",
    ],
    doctrineNote:
      "Luure on siin luure- ja tulesüsteemi esiots, mitte eesmärk omaette: selle toode on sihtmärk suurtükkidele. See teeb suurtükiväe oma luuremasinast väärtuslikuma objekti kui enamik tanke.",
  },
  "engineer-troops": {
    name: "Pioneervägi",
    strength: "Brigaadis pioneerpataljon, armee tasandil ründepioneeribrigaadid",
    summary:
      "Liikuvus, liikuvuse tõkestamine ja varjatus. Pioneerid murravad enne rünnakut läbi miiniväljadest ja tõketest, rajavad neid kaitses, kaevavad sisse juhtimispunktid ja tulepositsioonid ning ehitavad ülepääsud, mis lasevad koosseisul jõe ületada.",
    composition: [
      "Brigaadi pioneerpataljon: sapööri-, tõkkeraivamis- ja tehnilised kompaniid",
      "Pontoonsillaüksused armee ja ringkonna tasandil",
      "Ründepioneeribrigaadid, moodustatud ettevalmistatud kaitse murdmiseks",
    ],
    doctrineNote:
      "Liikuvust käsitletakse lahingufunktsioonina, mitte toetusfunktsioonina. Eriti jõeületus on planeeritud etteaste, nii et ettepoole liikuv pontoonkolonn on üks selgemaid kavatsuse märke, mida koosseis endast annab.",
  },
  "signal-troops": {
    name: "Sidevägi",
    strength: "Brigaadis sidepataljon, manööverpataljonis siderühm",
    summary:
      "Ühendused, mis hoiavad juhtimispunkti koos. Sama ohvitser juhib tavaliselt sideüksust ning istub ka ülema staabis, mis on üks põhjus miks Vene brigaadistaabile allub otse rohkem allüksusi kui lääne omale.",
    composition: [
      "Brigaadi sidepataljon, mis peab ülal juhtimispunkte ja raadioreleeahelat",
      "Pataljoni siderühm",
      "Juhtimis- ja staabimasinad sellel šassiil, mida tasand niikuinii kasutab",
    ],
    doctrineNote:
      "Juhtimispunkti leidmine on viis suurtükikeskne jõud halvata ning mõlemad pooled teavad seda. Seepärast on juhtimismasinad ehitatud silmapaistmatuks ning peidavad end tavaliste kolonnide sisse.",
  },
  "ew-troops": {
    name: "Elektroonilise võitluse vägi",
    strength: "Brigaadis üks kompanii, ringkonna tasandil brigaadid",
    summary:
      "Segamine, suunamääramine ja elektrooniline kaitse, omaette relvaliigina ning orgaaniliselt brigaadini välja, mitte ülalt juurde antuna. Süsteemid sõidavad samadel veoki- ja roomikšassiidel nagu kõik muu, nii et tuvastamine käib antenni järgi.",
    composition: [
      "Brigaadi elektroonilise võitluse kompanii, mis kaitseb koosseisu ja segab taktikalisi ühendusi",
      "Ringkonna brigaadid kaugsegajate ja suunamääramissüsteemidega",
      "Droonivastane segamine, mis on nüüd viidud pataljoni tasandile ja allapoole",
    ],
    doctrineNote:
      "Eesmärk on katkestada side vastase sensorite ja suurtükkide vahel — sama side, millele Vene süsteem ise toetub. See sümmeetria teeb elektroonilise võitluse üksustest korraga väärtuslikud sihtmärgid ja tugevalt kaitstud objektid.",
  },
  "nbc-troops": {
    name: "KBRT-kaitse vägi",
    strength: "Brigaadis üks kompanii, ringkonna tasandil rügemendid",
    summary:
      "Avastamine, saastest puhastamine ja suitsu panemine. Relvaliigile kuuluvad ka rasked leegiheitesüsteemid, mistõttu lõigule ilmunud TOS-1A on KBRT-kaitse vahend, mitte suurtükiväe oma, kuigi näeb välja nagu raketiheitja.",
    composition: [
      "Brigaadi KBRT-kaitse kompanii: luure-, puhastus- ja suitsurühmad",
      "Ringkonna KBRT-kaitse rügemendid",
      "Raske leegiheite üksused TOS-perekonnaga",
    ],
    doctrineNote:
      "Relvaliik on olemas sellepärast, et jõud plaanib endiselt võidelda lahinguväljal kus on kasutatud tuuma- ja keemiarelva. Igapäevane rahuaegne töö on suits ja puhastus, kuid struktuur on mõõdetud raskema juhu järgi.",
  },

  // --- Maaväe käsuahel -----------------------------------------------------
  "combined-arms-army": {
    name: "Üldväearmee",
    strength: "Tüüpiliselt 25 000–40 000",
    commander: "General-Leytenant või General-Mayor",
    summary:
      "Tasand ringkonna ja võitlevate koosseisude vahel. Armeel on mitu manööverbrigaadi ja -diviisi ning toetusbrigaadid, millele need toetuvad: suurtükivägi, õhutõrje, pioneerid, side ja tagala. Neid vahendeid antakse allapoole vastavalt ülesandele. Kahel armeel ei ole ühesugust komplekti, kuigi kaitseministeerium on liikunud ühtse poole.",
    composition: [
      "Kolm kuni viis manööverbrigaadi või -diviisi",
      "Suurtükiväebrigaad ja reaktiivsuurtükiväe brigaad ning raketibrigaad Iskanderiga",
      "Õhutõrjebrigaad, pioneerrügement, KBRT-rügement, sidebrigaad",
      "Tagalabrigaad, mis toidab, tangib ja remondib manööverkoosseise",
    ],
    doctrineNote:
      "Armee suurtükiväe- ja tagalabrigaadid on see, mis teeb manööverbrigaadist millegi enama kui paar päeva võitleva üksuse. Armeest lahutatud brigaad on palju väiksem fakt kui tema oma koosseis arvata laseb.",
  },
  "army-corps": {
    name: "Armeekorpus",
    strength: "Armeest väiksem, sageli kaks kuni neli manööverkoosseisu",
    commander: "General-Mayor",
    summary:
      "Juhtimistasand ühe astme võrra armeest allpool, kasutusel seal kus terve armee ei ole põhjendatud. Vanemad korpused loodi rannikukaitseks ja asusid laevastiku staabi juures; alates 2022. aastast on uusi korpusi moodustatud tavaliste maaväejuhatustena ning mõni neist on sellest ajast armeeks ümber nimetatud.",
    composition: [
      "Kaks kuni neli manööverbrigaadi või -rügementi",
      "Oma suurtükivägi ja õhutõrje, armee omast kergem",
      "Rannikukaitsekorpused alluvad endiselt laevastikule, mitte ringkonna maaväeahelale",
    ],
    doctrineNote:
      "Korpus seal kus varem oli armee, või armee seal kus oli korpus, näitab tavaliselt seda kui palju jõudu kindralstaap sellel suunal hoida kavatseb, mitte muutust selles kuidas seda kasutatakse.",
  },
  "group-of-forces": {
    name: "Väegrupeering",
    strength: "Muutuv, suurimates mitu armeed",
    commander: "General-Polkovnik, sageli kahe ametikoha peal korraga",
    summary:
      "Sõjaaja operatiivgrupeering, mis moodustatakse ringkonna staabi baasil ja millele antakse need üksused mida operatsioonisuund nõuab, sõltumata sellest milline ringkond nad formeeris. Ukrainas kasutatavad grupeeringud on Sever, Zapad, Yug, Tsentr, Vostok ja Dnepr.",
    composition: [
      "Ringkonna või armee staap, ülalt staabiohvitseridega tugevdatud",
      "Armeed, korpused ja eraldiseisvad brigaadid üle kogu relvajõudude",
      "Vajaduse korral juurde antud õhudessant-, merejalaväe- ja vabatahtlike koosseisud",
    ],
    doctrineNote:
      "See kiht muudab rahuaegsed lahingukoosseisu loetelud eksitavaks. Brigaadi ringkond ütleb kus ta formeeriti ja kus on tema garnison; väegrupeering ütleb kus ta võitleb ning need kaks ei ole sageli omavahel seotud.",
  },
  "battalion-tactical-group": {
    name: "Pataljoni taktikaline grupp",
    strength: "600–900",
    commander: "Podpolkovnik, emapataljoni ülem",
    summary:
      "Mitte püsiv koosseis vaid viis brigaadi lahingujõudu lahti haakida: manööverpataljon, mida on tugevdatud tankikompanii, suurtükipatarei, õhutõrje, luure ja tagalaga nii et ta saaks üksi tegutseda. Alates 2014. aastast oli see Vene standardne lähetusüksus ning pärast 2022. aastat jäi selle kasutamine soiku, kuna kaotused muutsid mustri raskesti ülalpeetavaks.",
    composition: [
      "Üks motolaskur- või tankipataljon alusena",
      "Tanki- või motolaskurkompanii, vahetatud sisse naaberpataljonist",
      "Iseliikuvate haubitsate patarei ja sageli ka raketipatarei",
      "Brigaadilt saadud õhutõrje-, luure-, pioneeri- ja tagalaelemendid",
    ],
    doctrineNote:
      "Taktikaline grupp oli alati mõeldud brigaadi tööriistaks, mitte brigaadi asendajaks. Selle nõrkus on see, mida struktuur parandada ei saa: pataljonistaap on pisike ning üksi tegutsev tugevdatud pataljon nõuab sellelt staabilt brigaadi mahus planeerimist.",
  },
  "motor-rifle-division": {
    name: "Motolaskurdiviis",
    strength: "10 000–12 000",
    commander: "General-Mayor",
    summary:
      "Kahest manööverkoosseisust raskem. 2008. aasta reformidega kaotati diviisid peaaegu täielikult ning alates 2016. aastast on neid taastatud, enamasti NATO ja Ukraina suunal. Diviis võitleb rügementide ning mitte pataljonide kaudu, mis annab talle brigaadiga võrreldes ühe juhtimistasandi rohkem kuid ka tunduvalt suurema lahingujõu.",
    composition: [
      "Kolm motolaskurrügementi ja üks tankirügement",
      "Iseliikuva suurtükiväe rügement ja õhutõrjerakettide rügement",
      "Luure-, pioneer-, side-, KBRT-, tagala- ja remondipataljonid",
      "Tankidiviisis on vahekord vastupidine: kolm tankirügementi ja üks motolaskurrügement",
    ],
    doctrineNote:
      "Brigaade ei allutata kunagi diviisidele. Mõlemad alluvad otse armeele, mis on Ameerika korraldusele vastupidine ning esimene asi, mis Vene lahingukoosseisu lugedes paika panna.",
  },
  "motor-rifle-regiment": {
    name: "Motolaskurrügement",
    strength: "2000–2500",
    commander: "Polkovnik",
    summary:
      "Diviisi manööverüksus ning madalaim tasand, mida Vene süsteem nimetab väeosaks ja mitte allüksuseks. Tal on samad pataljonid mis brigaadil kuid vähem toetusüksusi, sest diviis hoiab need enda tasandil.",
    composition: [
      "Kolm motolaskurpataljoni ja üks tankipataljon",
      "Üks iseliikuvate haubitsate divisjon ja üks õhutõrjedivisjon",
      "Luure-, pioneer-, side-, KBRT- ja tagalakompaniid",
    ],
    doctrineNote:
      "Rügement toetub oma diviisile nii nagu brigaad oma armeele. Teda ei saa lahti haakida ja kuhugi üksi saata nii nagu brigaadi, mis on täpselt see vahetus, mida 2008. aasta reformid teha püüdsid.",
  },
  "motor-rifle-brigade": {
    name: "Motolaskurbrigaad",
    strength: "3500–4500",
    commander: "Polkovnik",
    summary:
      "Maaväe tavapärane manööverkoosseis ning madalaim tasand, mis suudab pikemat aega iseseisvalt võidelda. Tal on oma suurtükivägi, õhutõrje, luure, pioneerid ja tagala, nii et tema kohal ei pea diviisi olema. Tankibrigaad on sama asi vastupidiste vahekordadega.",
    composition: [
      "Kolm motolaskurpataljoni ja üks tankipataljon",
      "Kaks iseliikuvate haubitsate divisjoni ja üks reaktiivsuurtükiväe divisjon",
      "Kaks õhutõrjedivisjoni, üks raketi- ja üks raketi-kahuridivisjon",
      "Tankitõrjedivisjon, luurepataljon, pioneerpataljon, sidepataljon",
      "Elektroonilise võitluse, KBRT-, snaiprite ja droonikompaniid ning komandandikompanii",
      "Tagalapataljon, remondipataljon ja meditsiinikompanii",
    ],
    doctrineNote:
      "Vene brigaadiülemale alluvad otse lisaks pataljonidele ka kompaniid ja rühmad, mis lääne staabis oleks hallatamatu. See toimib sellepärast, et taktika on sisse treenitud ja ühetaoline, nii et enamik neist allüksustest vajab käsku ja mitte planeerimist.",
  },
  "artillery-brigade": {
    name: "Suurtükiväebrigaad",
    strength: "1500–2000",
    commander: "Polkovnik",
    summary:
      "Armee omad suurtükid, mida hoitakse manööverbrigaadidest kõrgemal ja antakse neile alla siis kui lahing seda nõuab. Siit tulevad need vahendid, millest moodustatakse brigaadi suurtükigrupp, mille kaudu manööverbrigaadi tuld rünnakuks tugevdatakse.",
    composition: [
      "Kolm kuni neli haubitsa- või kahuridivisjoni, igaühes kolm patareid",
      "Suurtükiväe luurepatarei kaudtuleradari ja vaatlusmasinatega",
      "Eraldiseisvad reaktiivsuurtükiväe brigaadid hoiavad Uragani ja Smerchi",
    ],
    doctrineNote:
      "Kuhu armee suurtükivägi liigub, on selgeim avaldus selle kohta kus armee võidelda kavatseb. Suurtükid liiguvad enne manööverüksusi, sest plaan on ehitatud nende ümber ja mitte vastupidi.",
  },
  "motor-rifle-battalion": {
    name: "Motolaskurpataljon",
    strength: "Umbes 500",
    commander: "Podpolkovnik, mõnikord Mayor",
    summary:
      "Madalaim tasand, millel on oma suurtükivägi, ning see, mille ümber pataljoni taktikaline grupp ehitatakse. Kuju sõltub masinast: BTR-pataljonis on lisaks tankitõrjerühm, sest BTR-i relv ei tee seda mida BMP kahur teeb.",
    composition: [
      "Kolm motolaskurkompaniid",
      "Miinipildujapatarei kuue kuni kaheksa toruga",
      "Granaadiheitjarühm AGS-17-ga",
      "Tankitõrjerühm BTR-idel olevates pataljonides",
      "Luure-, side-, pioneeri- ja tagalarühmad ning meditsiinipunkt",
      "Õhutõrjejagu õlalt lastavate rakettidega",
    ],
    doctrineNote:
      "Pataljonistaap on lääne mõõdupuu järgi tilluke — vanemasetäitja, asetäitja isikkoosseisu alal, asetäitja tagala alal ja suurtükiväenõunik. Sellest piisab, sest taktika võetakse riiulilt, ning just seepärast tugevdatakse iseseisvalt lähetatud pataljoni ülalt staabiohvitseridega.",
  },
  "motor-rifle-company": {
    name: "Motolaskurkompanii",
    strength: "Umbes 100",
    commander: "Kapitan",
    summary:
      "Kolm rühma ja väike staabielement. BTR-idel kompaniis on tavaliselt lisaks tankitõrjejagu ja kuulipildujarühm, mida BMP-kompanii ei vaja, nii et paberil näevad need kaks erinevad välja kuigi teevad sama tööd.",
    composition: [
      "Kolm motolaskurrühma",
      "Umbes seitsmeliikmeline staabielement: ülem, asetäitja, vanemseersant, vanemmehaanik, meedik, granaadiheitja, maaradari operaator",
      "Kuulipildujarühm ja tankitõrjejagu BTR-idel olevates kompaniides",
    ],
    doctrineNote:
      "Kompanii on väikseim element, millele antakse tavapäraselt oma luure- või julgestusülesanne — luuresalk on tavaliselt tugevdatud kompanii, mis töötab kuni viiskümmend kilomeetrit põhijõududest eespool.",
  },
  "motor-rifle-platoon": {
    name: "Motolaskurrühm",
    strength: "BMP-del umbes 32",
    commander: "Leytenant või Starshiy leytenant",
    summary:
      "Kolm jagu ja nende kolm masinat ning lisaks juhtimiselement, mis võitleb neljanda grupina. Rühm on väikseim element, mille eesotsas on ohvitser, ning see, millest luurepatrull tavaliselt moodustatakse.",
    composition: [
      "Kolm motolaskurjagu, igaühel oma BMP või BTR",
      "Juhtimiselement: rühmaülem, vanemseersant, täpsuslaskur, kuulipildur, masinamees, meedik",
    ],
    doctrineNote:
      "Luurepatrull töötab kuni kümme kilomeetrit emaüksusest eespool ning on tavaliselt rühm, mida on tugevdatud pioneeride või muude erialameestega. See on kaugus, kus brigaad vastast esimesena näha loodab.",
  },
  "motor-rifle-squad": {
    name: "Motolaskurjagu",
    strength: "BMP-l kaheksa, BTR-il kaheksa või üheksa",
    commander: "Mladshiy serzhant või Serzhant, kes juhib ka masinat",
    summary:
      "Vene relvajõudude väikseim koosseis ning selle ploki põhi. Kaks meest jäävad masina juurde ning ülejäänud lähevad maha. Iga ametikoht selles on olemas tulega summutamiseks: üks kuulipilduja, üks granaadiheitja ning laskurid, kes kannavad mõlema laskemoona.",
    composition: [
      "Jaoülem, kes juhib lisaks dessantrühmale ka masinat",
      "Juhtmehaanik ja laskur-operaator, kes jäävad masina juurde",
      "Kuulipildur PKP-ga ja kuulipilduja abi",
      "Granaadiheitja RPG-7-ga ja granaadiheitja abi",
      "Vanemlaskur ning BTR-idel lisaks täpsuslaskur",
    ],
    doctrineNote:
      "Kuus mahaläinud meest ei suuda üksi midagi rünnata ning neilt ei oodatagi seda. Jao eesmärk on naelutada vastase positsioon kuulipilduja ja granaadiheitjaga kinni kuni saabub midagi raskemat, mis on kogu Vene süsteem väikeses mõõtkavas.",
  },
  "tank-battalion": {
    name: "Tankipataljon",
    strength: "Umbes 170 meest ja 31 tanki",
    commander: "Podpolkovnik, mõnikord Mayor",
    summary:
      "Üks iga motolaskurbrigaadi kohta ning koosseisu otsetule löögijõud. Tervikuna kasutatakse teda harva: kompaniid antakse tavaliselt jalaväepataljonidele, igaühele üks, ning nii saab pataljoni taktikaline grupp oma soomuse.",
    composition: [
      "Kolm tankikompaniid, igaühes kümme tanki",
      "Pataljoniülema tank, mis teeb kokku kolmkümmend üks",
      "Side-, tagala- ja remondirühmad; oma jalaväge ei ole",
    ],
    doctrineNote:
      "Tankipataljon, mis võitleb pataljonina, on piisavalt ebatavaline, et seda tähele panna. Koondunud pataljoni leidmine tähendab tavaliselt kas tankibrigaadi või -rügementi või rünnakut, mille puhul keegi loodab läbi murda.",
  },
  "tank-company": {
    name: "Tankikompanii",
    strength: "Umbes 30 meest ja 10 tanki",
    commander: "Kapitan, kes juhib oma tanki pardalt",
    summary:
      "Kolm rühma ja ülema tank. Kompanii on see soomusüksus, mis jalaväepataljonile juurde antakse, nii et see on tankielemendi suurus millega motolaskurülem tavaliselt tööd teeb.",
    composition: [
      "Kolm tankirühma, igaühes kolm tanki",
      "Kompaniiülema tank",
      "Eraldi staabielementi ei ole: ülem võitleb oma masinaga",
    ],
    doctrineNote:
      "Kuna ülem võitleb oma tanki pardal, ei ole tankikompaniil peaaegu mingit võimet midagi endast väljaspool koordineerida. See on teadlik valik — koordineerimist oodatakse jalaväepataljonilt, millele kompanii on antud.",
  },
  "tank-platoon": {
    name: "Tankirühm",
    strength: "Üheksa meest ja kolm tanki",
    commander: "Leytenant",
    summary:
      "Kolm tanki, mis liiguvad ja tulistavad koos. See on väikseim soomuselement, mida kunagi lahti haagitakse, ning jalaväekompaniiga töötav tankirühm on üks lahinguvälja tavalisemaid koosseise.",
    composition: ["Kolm tanki, eesmine neist rühmaülema oma"],
    doctrineNote:
      "Kolmest tankist koosnev rühm on teadlikult nii väike, et ülem saab seda juhtida ka ainult käemärkide ja raadio abil, mis loeb siis kui segamine on raadiod ära võtnud.",
  },
  "tank-crew": {
    name: "Tankimeeskond",
    strength: "T-72, T-80 ja T-90 puhul kolm, T-62 puhul neli",
    commander: "Serzhant, rühmaülema tankis Leytenant",
    summary:
      "Ülem, laskur ja juhtmehaanik. Neljas mees, keda lääne tank kannab, on asendatud automaatlaaduriga. Just see laseb Vene tankil olla nii palju väiksem ja madalam kui tema vastetel — ning paneb laskemoona meeskonnaruumi nendega koos.",
    composition: [
      "Tankiülem",
      "Laskur",
      "Juhtmehaanik",
      "Lisaks laadur T-62 ja T-55 puhul, millel automaatlaadurit ei ole",
    ],
    doctrineNote:
      "Automaatlaadur on põhjus miks tanki mehitab kolm meest ning karussell, mida see toidab, on põhjus miks läbiv tabamus nii sageli torni maha võtab. Mõlemad faktid tulenevad samast konstruktsiooniotsusest.",
  },
  "sp-howitzer-battalion": {
    name: "Iseliikuvate haubitsate divisjon",
    strength: "Umbes 250 meest ja 18 relva",
    commander: "Podpolkovnik või Mayor",
    summary:
      "Brigaadis on neid kaks. Vene keeles on suurtükiväepataljon divizion ning mitte batalon, mida tasub teada, sest tõlkes läheb see kergesti diviisiks. Kaheksateist relva kolmes patareis on standard ning divisjon tulistab ühe tervikuna.",
    composition: [
      "Kolm tulepatareid, igaühes kuus relva",
      "Juhtimisrühm tulejuhtimis- ja mõõdistusrühmadega",
      "Manööverkompaniide juurde antud tulejuhid",
    ],
    doctrineNote:
      "Vene suurtükiväge tulistatakse divisjoni ning mitte patarei kaupa ning koondatakse alale, mitte ühele punktile sisse lastuna. Üks tulistav relv on sisselaskmine; kaheksateist tulistavat relva on tegelik rünnak.",
  },
  "artillery-battery": {
    name: "Suurtükiväepatarei",
    strength: "Umbes 70 meest ja 6 relva",
    commander: "Kapitan",
    summary:
      "Kuus relva kahes tulerühmas ning patareiülem on eespool toetatava jalaväe juures, mitte tagapool relvade juures. See jaotus on tavapärane: mees, kes otsustab kuhu tuli läheb, seisab seal kust ta näeb.",
    composition: [
      "Kaks tulerühma, igaühes kolm relva",
      "Juhtimis- ja luuregrupp eespool manöövriallüksuse juures",
      "Laskemoona- ja hooldusjaod",
    ],
    doctrineNote:
      "Patareiülem eespool jalaväekompanii juures on lüli, mis muudab kokkupuute suurtükituleks. Tema leidmine ja kõrvaldamine on väärtuslikum kui ühe tema relva leidmine.",
  },
  "mortar-battery": {
    name: "Miinipildujapatarei",
    strength: "Umbes 60 meest ja 6–8 toru",
    commander: "Kapitan või Starshiy leytenant",
    summary:
      "Pataljoni oma kaudtuli ning ainus suurtükivägi, mida pataljoniülem kelleltki luba küsimata juhib. Enamikus pataljonides on torud 120 mm ning mõnes 82 mm, mis on vahe seitsme kilomeetri ja nelja kilomeetri vahel.",
    composition: [
      "Kaks tulerühma",
      "Tulejuhtimisjagu",
      "Veetakse MT-LB järel või liigutatakse pataljoni oma transpordiga",
    ],
    doctrineNote:
      "Miinipildujad kuuluvad suurtükiväe relvaliiki kuid asuvad jalaväepataljoni sees, mis on vanim toimiv näide Vene ühendrelvaliikide koostööst: meeskonnad õpivad suurtükiväe kava järgi ja liiguvad jalaväe masinatel.",
  },
  "mlrs-battalion": {
    name: "Reaktiivsuurtükiväe divisjon",
    strength: "Umbes 200 meest ja 18 heitjat",
    commander: "Podpolkovnik või Mayor",
    summary:
      "Kaheksateist Gradi heitjat kolmes patareis. Raketidivisjon on olemas selleks, et panna mõne sekundiga alale väga palju tuld ja siis lahkuda, nii et teda hinnatakse selle järgi kui kiiresti ta suudab tulistada ja liikuda, mitte täpsuse järgi.",
    composition: [
      "Kolm patareid, igaühes kuus heitjat",
      "Ümberlaadimisjagu, sest laadimine võtab kauem kui tulistamine",
      "Juhtimisrühm",
    ],
    doctrineNote:
      "Ühe divisjoni salvo katab mitu hektarit. Seepärast kasutatakse reaktiivsuurtükiväge lageda maa peal oleva isikkoosseisu, koondumisalade ja tulepositsioonide vastu ning peaaegu kunagi punktsihtmärgi vastu.",
  },
  "air-defence-battalion": {
    name: "Õhutõrjedivisjon",
    strength: "Kummaski umbes 200, brigaadis on neid kaks",
    commander: "Podpolkovnik või Mayor",
    summary:
      "Brigaadis on kaks õhutõrjedivisjoni: üks rakettidega, tavaliselt Strela-10 või Tor, ning teine, kus on segamini kahuri- ja raketisüsteemid nagu Tunguska koos õlalt lastavate meeskondadega. Koos katavad nad koosseisu mõne kilomeetri kaugusele ja mõne tuhande meetri kõrgusele.",
    composition: [
      "Raketidivisjon kolme patareiga",
      "Raketi-kahuridivisjon Tunguska või Shilkaga ning õlalt lastavate rakettide jagudega",
      "Sihtmärgituvastusradar ja juhtimispunkti masin",
    ],
    doctrineNote:
      "Lähimaaõhutõrje kulutab nüüd suurema osa jõust droonidele ning mitte lennukitele, milleks tema radarid ja süütikud ei olnud ette nähtud. Sellest lahknevusest tuleneb, et kahurisüsteemid on muutunud kasulikumaks kui nende kõrval seisvad raketisüsteemid.",
  },
  "recon-battalion": {
    name: "Luurepataljon",
    strength: "Umbes 250",
    commander: "Podpolkovnik või Mayor",
    summary:
      "Brigaadi omad silmad. Tal on soomustatud luurekompaniid, jalgsitööks mõeldud kompanii, radarijagu ja nüüd ka droonielement ning ta annab välja luuresalgad ja -patrullid, mis liiguvad brigaadist eespool.",
    composition: [
      "Kaks luurekompaniid BRM- ja BRDM-masinatel",
      "Jalgsiluure kompanii",
      "Raadio- ja radariluure kompanii",
      "Droonielement Orlani klassi lennumasinatega",
    ],
    doctrineNote:
      "Pataljoni toode jõuab suurtükiväeni enne kui manööverülemani. Selle järjekorra mõistmine selgitab, miks luureüksusi varustatakse palju paremini kui nende masinate arv arvata laseb.",
  },

  // --- Õhudessantvägi ------------------------------------------------------
  "airborne-division": {
    name: "Õhudessantdiviis",
    strength: "6000–7000",
    commander: "General-Mayor",
    summary:
      "Õhudessantväe põhikoosseis ning põhjus miks relvaliik oma rügemendid alles jättis siis kui maavägi omadest loobus. Diviisis on kolm manöövrirügementi koos nende toetusüksustega, mis maaväediviisil oleksid, vähendatuna selleni mida transpordilennukid kanda jaksavad.",
    composition: [
      "Kolm langevarjudessant- või dessantründerügementi",
      "Suurtükiväerügement, õhutõrjedivisjon ja alates 2019. aastast tankipataljon",
      "Luure-, side-, pioneer-, KBRT-, dessanditoetus- ja tagalapataljonid",
      "Droonikompanii",
    ],
    doctrineNote:
      "Diviisilt eeldatakse võimet võtta vastase seljataga kaks kuni neli objekti, millest igaüht kaitseb vastase jalaväepataljon, ning seal kaks kuni kolm päeva vastu pidada. Need numbrid on kogu relvaliigi olemasolu põhjendus ning nad eeldavad õhudessanti, mida pärast 2022. aastat ei ole suures mahus proovitud.",
  },
  "air-assault-brigade": {
    name: "Dessantründebrigaad",
    strength: "3000–3500",
    commander: "Polkovnik",
    summary:
      "Dessantründerügement, millele on külge pandud diviisi toetusüksused, nii et ta saaks üksi tegutseda. Brigaade viiakse sisse helikopteritega, mitte langevarjuga. Langevarjubrigaade õhudessantväes enam ei ole: olemasolevad kujundati ümber diviisideks.",
    composition: [
      "Kolm dessantründepataljoni BMD-del",
      "Suurtükiväedivisjon, õhutõrjedivisjon ja tankipataljon",
      "Luure-, side-, pioneer-, KBRT-, dessanditoetus- ja tagalaüksused",
    ],
    doctrineNote:
      "Brigaadilt eeldatakse kahte kuni kolme objekti vastase seljataga, millest igaüht kaitseb vastase kompanii, ning umbes kolme päeva iseseisvat tegevust. Pool diviisi ulatusest ligikaudu poole diviisi jõuga, kohale toimetatuna helikopteriga langevarju asemel.",
  },
  "parachute-regiment": {
    name: "Langevarjudessantrügement",
    strength: "1500–2000",
    commander: "Polkovnik",
    summary:
      "Diviisi manööverüksus. Langevarjuga heidetuna saab ta maanduda kuni sada kilomeetrit rindejoonest kaugemal ning võidelda iseseisvalt umbes nädala, tehes reide kuni kaheksakümne kilomeetri kaugusele maandumisalast.",
    composition: [
      "Kolm langevarjudessantpataljoni",
      "Iseliikuva suurtükiväe divisjon ja õhutõrjepatarei",
      "Luure-, side-, pioneeri- ja tagalakompaniid",
    ],
    doctrineNote:
      "Dessantründerügement on sama üksus, mis toimetatakse kohale helikopteriga langevarju asemel, väiksema ulatuse ja lühema ajaga. Vahe on kohaletoimetamises, mitte struktuuris.",
  },
  "parachute-battalion": {
    name: "Langevarjudessantpataljon",
    strength: "400–450",
    commander: "Podpolkovnik",
    summary:
      "Motolaskurpataljonist väiksem, sest kõik selle sees peab mahtuma Il-76 pardale. Tal on samad allüksuste liigid — kolm kompaniid, miinipildujapatarei, toetusrühmad — kergemal kujul.",
    composition: [
      "Kolm langevarjudessantkompaniid",
      "Miinipildujapatarei",
      "Tankitõrje-, õhutõrje-, side- ja tagalarühmad",
      "Droonirühm, lisatud Ukraina sõja käigus",
    ],
    doctrineNote:
      "Pataljon on suurim element, mida saab ühe lennuga alla heita, mistõttu nii suur osa õhudessantväe planeerimisest on kirja pandud pataljoni ning mitte rügemendi tasandil.",
  },
  "parachute-company": {
    name: "Langevarjudessantkompanii",
    strength: "Umbes 80",
    commander: "Kapitan",
    summary:
      "Kolm rühma ja staap, umbes neli viiendikku oma motolaskurvastest. Alates 2023. aastast on osa kompaniisid ümber korraldatud ründekompaniideks sellise lahingutegevuse jaoks, mida Ukraina sõda tegelikult nõuab.",
    composition: [
      "Kolm langevarjudessantrühma",
      "Kompanii staap koos kuulipilduja- ja tankitõrjejaoga",
    ],
    doctrineNote:
      "Õhudessantväe kompaniisid on ettevalmistatud positsioonide vastu kasutatud ründejalaväena palju rohkem kui õhudessantväena. Ründekompanii on selle tunnistamine ning on lahtine kas sellest saab püsiv struktuur.",
  },
  "parachute-platoon": {
    name: "Langevarjudessantrühm",
    strength: "Umbes 28",
    commander: "Leytenant või Starshiy leytenant",
    summary:
      "Kolm jagu koos oma kolme BMD-ga ja väike juhtimiselement. Rühm on see element, mida õhudessantväe käsiraamatud oma näidetes enamasti kasutavad — luure, positsiooni kaitse ja tugipunkti ründamine on kõik kirjutatud sellel tasandil.",
    composition: [
      "Kolm langevarjudessantjagu, igaühel BMD",
      "Juhtimiselement rühmaülema, tema asetäitja ja meedikuga",
    ],
    doctrineNote:
      "Luureks ümber komplekteeritud rühm on õhudessantväe tavapärane luurepatrull. See on maaväe omast raskem patrull, sest ta peab hakkama saama ilma et taga oleks midagi.",
  },
  "parachute-squad": {
    name: "Langevarjudessantjagu",
    strength: "Kuus või seitse",
    commander: "Mladshiy serzhant või Serzhant",
    summary:
      "Motolaskurjaost ühe või kahe mehe võrra väiksem, sest BMD kannab viit reisijat seal kus BMP kannab kaheksat. Samad ametikohad on olemas, iga mehe taga on vähem laskemoona.",
    composition: [
      "Jaoülem, kes juhib BMD-d",
      "Juhtmehaanik ja laskur-operaator",
      "Kuulipildur ja granaadiheitja",
      "Üks või kaks laskurit",
    ],
    doctrineNote:
      "Kõik mis jaol on, on mõõdetud nii et seda saaks koos temaga alla heita. Seepärast on masin alumiiniumist ja jagu väike. Need on sama otsus kahest suunast vaadatuna.",
  },

  // --- Merevägi ------------------------------------------------------------
  "surface-forces": {
    name: "Pealveejõud",
    strength: "Mõni suur laevakere ja väga palju väikeseid",
    summary:
      "Korraldatud iga laevastiku sees laevabrigaadideks ja -diviisideks, mitte löögigruppideks. Jõud on ebatavaliselt kerge ülaosaga: käputäis ristlejaid ja hävitajaid ning suur hulk korvette ja raketilaevu, mis kannavad maasihtmärkide vastu samu rakette nagu suured.",
    composition: [
      "Pealveelaevade brigaadid ja raketilaevade diviisid igas laevastikus",
      "Miinitraalerite ja dessantlaevade brigaadid",
      "Abilaevad, uurimislaevad ja puksiirid",
    ],
    doctrineNote:
      "Kuna 950-tonnine korvett saab tulistada sama tiibraketti mis 24 000-tonnine ristleja, on veeväljasurve halb ulatuse mõõdupuu. See on ainus kõige kasulikum asi, mida Vene sõjalaevu tuvastades meeles pidada.",
  },
  "submarine-forces": {
    name: "Allveejõud",
    strength: "Koondunud Põhjalaevastikku ja Vaikse ookeani laevastikku",
    summary:
      "Ballistiliste rakettide paadid, tiibrakettide paadid ja ründepaadid, rühmitatud allveelaevadiviisidesse iga laevastiku all. Ballistiliste rakettide jõud on tuumatriaadi püsivaim haru ning võtab ebaproportsionaalselt suure osa mereväe investeeringutest.",
    composition: [
      "Strateegiliste raketiallveelaevade diviisid, peamiselt Borei ja Delta IV",
      "Tuumaründe- ja tiibraketiallveelaevade diviisid",
      "Diiselelektriliste paatide brigaadid, sealhulgas Musta mere ja Läänemere paadid",
    ],
    doctrineNote:
      "Allveejõud on ainus osa mereväest, mille eesmärk ei muutu koos pealvejõudude tasakaaluga. Tuvastamine käib siin klassi ning mitte üksiku paadi järgi, sest klass määrab relva.",
  },
  "naval-aviation": {
    name: "Mereväelennuvägi",
    strength: "Rügemendid ja eskadrillid iga laevastiku all",
    summary:
      "Mereväe omad lennuvahendid: laevadel olevad helikopterid, maismaabaasidega allveelaevatõrje- ja patrull-lennukid ning ainsa lennukikandja hävitajad. See kuulub laevastikele, mitte õhu-kosmoseväele.",
    composition: [
      "Laevahelikopterite eskadrillid",
      "Maismaabaasidega allveelaevatõrje ja merepatrulli rügemendid",
      "Lennukikandja hävituslennurügement",
    ],
    doctrineNote:
      "Suurem osa sellest jõust on olemas allveelaevade otsimiseks, mis on kaitseülesanne ning seotud ballistiliste rakettide paatide endi tegevuspiirkondade kaitsmisega. Lennukikandja rühm on erand ning seda on väga vähe kasutatud.",
  },
  "coastal-troops": {
    name: "Rannikuväed",
    strength: "Umbes 35 000",
    summary:
      "Mereväe maakomponent: merejalaväebrigaadid ning ranniku raketi- ja suurtükiväed, mis hoiavad rannajoont. Nad alluvad laevastikule, mitte maaväele, mistõttu merejalaväebrigaad sisemaal toimuvas lahingus on kõrvalekalle, mida tasub tähele panna.",
    composition: [
      "Merejalaväebrigaadid ja -rügemendid, vähemalt üks iga laevastiku kohta",
      "Ranniku raketibrigaadid Bastioni ja Baliga",
      "Ranniku suurtükiväe üksused",
    ],
    doctrineNote:
      "Merejalaväge on kogu Ukraina sõja vältel kasutatud tavalise ründejalaväena, rannikust kaugel. Struktuur oli ehitatud dessantoperatsioonideks ja rannikukaitseks ning see lahknevus paistab välja tema kaotustest.",
  },
  "naval-infantry-brigade": {
    name: "Merejalaväebrigaad",
    strength: "2500–3000",
    commander: "Polkovnik",
    summary:
      "Motolaskurbrigaad dessantrolli ja ühe õhudessandiks õpetatud pataljoniga. Ta on maaväebrigaadist kergem: vähem tanke, kergem suurtükivägi ning masinad, mis on valitud kaldale ujumiseks, mitte soomusjõuga võitlemiseks.",
    composition: [
      "Kaks või kolm merejalaväepataljoni ja üks dessantründepataljon",
      "Tankipataljon või -kompanii",
      "Iseliikuva suurtükiväe, reaktiivsuurtükiväe ja õhutõrje divisjonid",
      "Luure-, pioneeri-, side- ja tagalaüksused",
    ],
    doctrineNote:
      "Igas merejalaväebrigaadis on üks dessantründepataljon ning tema ohvitserid õpivad Rjazanis koos õhudessantväega. See ühine kool on põhjus miks ohvitserid liiguvad nende kahe relvaliigi vahel palju kergemini kui kummagi ja maaväe vahel.",
  },

  // --- Õhu-kosmosevägi -----------------------------------------------------
  "air-force": {
    name: "Õhuvägi",
    strength: "Õhu- ja õhutõrjearmeed, seotud sõjaväeringkondadega",
    summary:
      "Hävitus-, ründe-, pommitus-, transpordi- ja armeelennuvägi, rühmitatud rügementideks ja brigaadideks õhu- ja õhutõrjearmeede all. Armeelennuvägi — ründe- ja transpordihelikopterid — kuulub siia, mitte maaväkke, kuid töötab maaväeülema heaks.",
    composition: [
      "Hävitus-, ründe- ja pommituslennurügemendid",
      "Kauglennuvägi, mille käes on strateegilised pommitajad",
      "Sõjatranspordilennuvägi, mis kannab õhudessantväge",
      "Armeelennuväe brigaadid ründe- ja transpordihelikopteritega",
    ],
    doctrineNote:
      "See, et armeelennuvägi asub õhu-kosmoseväes kuid teda kasutab maaväeülem, seletab kuidas lahinguhelikoptereid rakendatakse: paarikaupa madalal lennates eesliini lähedal, väga liikuva tuletoetusena ning mitte õhuvõimuna.",
  },
  "air-missile-defence-troops": {
    name: "Õhu- ja raketitõrjevägi",
    strength: "Rügemendid ja brigaadid üle kogu territooriumi",
    summary:
      "Strateegiline õhutõrje, mis erineb maavägedega koos liikuvast maaväe õhutõrjest. Tema käes on linnu, baase ja tööstust ümbritsevad S-300 ja S-400 vööndid, radarivõrk ning Moskva raketitõrje.",
    composition: [
      "Õhutõrjerakettide rügemendid S-300 ja S-400-ga",
      "Raadiotehnilised väed, kes peavad ülal eelhoiatusradarite ahelat",
      "Moskva ballistiliste rakettide tõrjesüsteem",
    ],
    doctrineNote:
      "Maaväe õhutõrje kaitseb liikuvat koosseisu, need väed kaitsevad asju, mis ei liigu. Nende kahe eristamine ütleb kas kaetav objekt on manööverjõud või paikne vara.",
  },
  "space-forces": {
    name: "Kosmosevägi",
    strength: "Ei ole avaldatud",
    summary:
      "Kosmosestardid, satelliidijuhtimine ja raketirünnaku eelhoiatus. Haldab Plessetski ja Vostotšnõi stardikomplekse, maajaamu mis juhivad sõjalisi satelliite ning radari- ja satelliidisüsteeme, mis avastaksid Venemaa vastu suunatud raketistardi.",
    composition: [
      "Kosmosestardi ja katsetuste keskused",
      "Satelliidijuhtimise peakeskus",
      "Raketirünnaku eelhoiatus: horisondiülene radar ja eelhoiatussatelliidid",
    ],
    doctrineNote:
      "Eelhoiatus on see osa, mis kõigele muule loeb: aeg mille see annab, teeb võimalikuks hoiatuse peale laskmise hoiaku ning tagab seeläbi kogu heidutuse.",
  },
  "antitank-battalion": {
    name: "Tankitõrjedivisjon",
    strength: "Umbes 200",
    commander: "Mayor või Podpolkovnik",
    summary:
      "Brigaadi vastus soomukitele, mille peale ta ei taha oma tanke kulutada. Kaks juhitavate rakettide patareid, mida hoitakse brigaadiülema käes reservina, mitte ei jagata motolaskurpataljonide vahel laiali.",
    composition: [
      "Kaks tankitõrjeraketipatareid Kornet-S või Shturm-S-ga",
      "Juhtimisrühm ja varustusrühm",
    ],
    doctrineNote:
      "Ta antakse lahingusse tervikuna, mööda teed mille brigaadi pioneerid on juba läbi luuranud. Just see ettevalmistus laseb tal jõuda ohustatud tiivale enne soomukite saabumist, mitte pärast.",
  },
  "engineer-sapper-battalion": {
    name: "Pioneeripataljon",
    strength: "Umbes 300",
    commander: "Podpolkovnik",
    summary:
      "Liikuvus oma pealetungile ja liikumatus vastase omale. Ta murrab läbi, ehitab ülepääse ja mineerib ning kaitses koostatakse mineerimisplaan enne tuleplaani.",
    composition: [
      "Pioneeri-sapöörikompanii",
      "Pontoon- või sillakompanii",
      "Takistuste kõrvaldamise kompanii miinitõrjemasinatega",
      "Tehnika- ja varustusrühm",
    ],
    doctrineNote:
      "Vene kaitse rajaneb takistustel, mida ründaja peab vaatluse all oleva tule käes ületama, nii et see pataljon otsustab kus lahing toimub. Mineerimiskiirus, mitte jalaväe kaevamine, määrab kui kiiresti positsioon tugevaks saab.",
  },
  "brigade-signal-battalion": {
    name: "Sidepataljon",
    strength: "Umbes 250",
    commander: "Podpolkovnik",
    summary:
      "Brigaadi juhtimispunktid ja nendevahelised ühendused. Ta ehitab põhi-, varu- ja tagalajuhtimispunkti ning hoiab need rääkimas ka siis kui nad ümber paiknevad.",
    composition: [
      "Juhtimispunkti kompanii",
      "Raadiorelee- ja kaablikompanii",
      "Side turvalisuse jagu",
    ],
    doctrineNote:
      "Brigaadi juhitakse masinatest, mitte hoonetest, ning enamik neist masinatest kuulub sellele pataljonile. Antennikobara leidmine on kiireim viis ülema leidmiseks.",
  },
  "brigade-ew-company": {
    name: "Elektroonilise võitluse kompanii",
    strength: "Umbes 80",
    commander: "Kapitan või Mayor",
    summary:
      "Segamine ja suunamääramine brigaadi enda käes, eraldi raskematest elektroonilise võitluse üksustest mida hoitakse ringkonna tasandil. Tema töö käib droonide juhtimislinkide ja taktikaliste raadiote vastu.",
    composition: [
      "Segamisrühm taktikaliste raadiote ja droonilinkide vastu",
      "Suunamääramisrühm",
      "Tehnilise toetuse jagu",
    ],
    doctrineNote:
      "Segaja annab oma asukoha igale kuulajale ise teada, nii et kompanii töötab puhangutena positsioonidelt mille ta seejärel maha jätab. Pidevalt saatev segaja on suurtükiväe sihtmärk.",
  },
  "brigade-nbc-company": {
    name: "KBRT-kaitse kompanii",
    strength: "Umbes 90",
    commander: "Kapitan",
    summary:
      "Saastunud maastiku luure, inimeste ja masinate puhastamine ning suits. Kolmest ülesandest on tegelikult kasutuses suits.",
    composition: ["KBRT-luurerühm", "Puhastusrühm", "Suitsurühm"],
    doctrineNote:
      "Suitsu käsitatakse manöövrivahendina, mitte viimase abinõuna. Lagedat maad ületavale rünnakule eelneb tavaliselt selle kompanii pandud kate, mis teeb tema masinatest usaldusväärse hoiatuse, et rünnak on tulemas.",
  },
  "sniper-company": {
    name: "Snaiprikompanii",
    strength: "Umbes 60",
    commander: "Kapitan",
    summary:
      "Brigaadi väljaõpetatud laskurite varu, loodud pärast 2010. aastat ja kasutusel paaridena või väikeste gruppidena, mitte kompaniina.",
    composition: ["Kolm snaiprirühma, kasutusel paaridena", "Vaatlus- ja varustusjagu"],
    doctrineNote:
      "Teda hoitakse keskselt, et ülem saaks lõiku tugevdada vaatluse, mitte tulega. Tema tegelik toode on ettekanne: paar mis vaatleb, on väärtuslikum kui see mis tulistab.",
  },
  "uav-company": {
    name: "Mehitamata õhusõidukite kompanii",
    strength: "Umbes 70",
    commander: "Kapitan või Mayor",
    summary:
      "Brigaadi enda silmad eesliinist kaugemal ja allüksus mis on 2022. aastast kõige kiiremini kasvanud. Ta lennutab luuredroone suurtükiväe jaoks ning üha enam ka oma ründedroone.",
    composition: [
      "Luuredroonirühmad Orlan-10 ja Eleron-3-ga",
      "Ründe- ja ringlevmoona element",
      "Maapealse juhtimise ning hoolduse jaod",
    ],
    doctrineNote:
      "See kompanii sulgeb luure- ja tulesüsteemi ringi brigaadi sees: tema droon leiab sihtmärgi ja brigaadi enda suurtükid teenindavad selle ära ilma kelleltki kõrgemalt küsimata. Aeg avastamisest esimese lasuni on brigaadi mõõt ning selle määrab just see kompanii.",
  },
  "mto-battalion": {
    name: "Materiaal-tehnilise toetuse pataljon",
    strength: "Umbes 400",
    commander: "Podpolkovnik",
    summary:
      "Kütus, laskemoon, toit ja transport kogu brigaadile, lükatuna ratastel ettepoole pataljonideni.",
    composition: [
      "Autotranspordikompanii",
      "Kütuse- ja määrdeainete kompanii",
      "Varustus- ja teeninduskompanii",
      "Välipagaritöökoda ning pesu- ja saunaelement",
    ],
    doctrineNote:
      "Brigaadi ulatus on selle pataljoni veoautopark. Vene planeerimine eeldab varustamist umbes saja kilomeetri kauguselt raudteejaamast ning sellest kaugemal brigaad aeglustub, ükskõik mida tema lahingüksused veel suudavad.",
  },
  "repair-battalion": {
    name: "Remondipataljon",
    strength: "Umbes 200",
    commander: "Podpolkovnik või Mayor",
    summary:
      "Evakueerimine ja remont ilma tehaseni jõudmata: ta veab ära selle mida saab pukseerida ja parandab selle mida saab väliparklas parandada.",
    composition: [
      "Soomusmasinate remondikompanii",
      "Ratasmasinate ja suurtükiväe remondikompanii",
      "Evakuatsioonirühm soomusevakuatsioonimasinatega",
    ],
    doctrineNote:
      "Enamik Vene soomuskaotustest on mahajäetud, mitte hävitatud masinad, mis teeb evakuatsioonirühma väärtuslikumaks kui tema taga olevad remonditöökojad. Üleöö lahinguväljale jäänud tank on tavaliselt kaotatud tank.",
  },
  "brigade-medical-company": {
    name: "Meditsiinikompanii",
    strength: "Umbes 60",
    commander: "Meditsiiniteenistuse Mayor",
    summary:
      "Haavatute kogumine ja esmane kirurgiline abi, mis asub ees olevate pataljoni meditsiinipunktide ja taga olevate haiglate vahel.",
    composition: [
      "Kogumis- ja triaažirühm",
      "Kirurgiline element",
      "Evakuatsioonirühm soomustatud ja ratasambulantsidega",
    ],
    doctrineNote:
      "Nõrk lüli on evakueerimine, mitte ravi. Tagasisõit on nüüd ohtlik osa ning seepärast on esimene etapp üha enam langenud väikestele vähese jäljega masinatele, mitte tähistatud kiirabiautodele.",
  },
  "grenade-launcher-platoon": {
    name: "Granaadiheitjarühm",
    strength: "Umbes 26",
    commander: "Leytenant",
    summary:
      "Kuus automaatgranaadiheitjat AGS-17: pataljoni oma allasurumistuli, mis asub kuulipildujate ja miinipildujate vahel.",
    composition: ["Kolm jagu kahe AGS-17-ga", "Veetakse BTR-idel või MT-LB-del"],
    doctrineNote:
      "Ta katab vahe otsetule ja miinipildujapatarei vahel, pannes langeva tule kaevikusse kuhu vintpüssituli ei ulatu ja kuhu miinipildujate sisselaskmine võtaks liiga kaua.",
  },
  "battalion-antitank-platoon": {
    name: "Tankitõrjerühm",
    strength: "Umbes 25",
    commander: "Leytenant",
    summary:
      "Kuulub BTR-idel olevatele pataljonidele, kus veduki raskekuulipilduja soomukiga hakkama ei saa. BMP-pataljonid saavad ilma, sest BMP kahur ja tema oma rakett juba saavad.",
    composition: [
      "Tankitõrjeraketijagu Korneti või Metise heitjatega",
      "RPG-7 jagu mõnes koosseisus",
    ],
    doctrineNote:
      "Tema olemasolu on usaldusväärne märk pataljoni kohta: eraldi tankitõrjerühm tähendab tavaliselt, et pataljon on BTR-idel, mitte BMP-del.",
  },
  "battalion-recon-platoon": {
    name: "Luurerühm",
    strength: "Umbes 20",
    commander: "Leytenant",
    summary:
      "Pataljoniülema enda silmad, mis töötavad mõni kilomeeter kompaniidest ees, mitte sügaval.",
    composition: [
      "Kolm luurejagu BMP-del või BRDM-idel",
      "Väike droonielement enamikus pataljonides alates 2022. aastast",
    ],
    doctrineNote:
      "Tema ettekanne jõuab pataljoni enda miinipildujateni enne kõiki teisi. Pataljon mis on selle rühma kaotanud, on pime just sellel kaugusel mis tema lahingu otsustab.",
  },
  "battalion-signal-platoon": {
    name: "Siderühm",
    strength: "Umbes 20",
    commander: "Leytenant",
    summary: "Pataljoni juhtimispunkt ja raadiovõrgud kompaniideni.",
    composition: ["Juhtimispunkti jagu", "Raadiojagu", "Kaabli- ja käskjalajagu"],
    doctrineNote:
      "Pataljoni juhtimismasinal on rohkem antenne kui millelgi muul kolonnis. Just see teeb ta äratuntavaks ning teeb temast esimese pihta lastava.",
  },
  "battalion-engineer-platoon": {
    name: "Pioneerirühm",
    strength: "Umbes 22",
    commander: "Leytenant",
    summary:
      "Kiirtakistused, miinide kõrvaldamine ja väliskindlustamine pataljoni jaoks, ilma brigaadi pioneere ootamata.",
    composition: ["Kaks sapöörijagu", "Jagu pioneeriluuremasinaga"],
    doctrineNote:
      "See rühm kaevab pataljoni sisse. Kui kiiresti Vene pataljon raskesti nihutatavaks muutub, sõltub peamiselt temast ja teda tugevdavatest brigaadi pioneeridest.",
  },
  "battalion-mto-platoon": {
    name: "Materiaal-tehnilise toetuse rühm",
    strength: "Umbes 30",
    commander: "Leytenant või Starshiy leytenant",
    summary: "Kütus, laskemoon ja toit pataljonile ning varustusahela viimane lüli kompaniidesse.",
    composition: ["Transpordijagu", "Hooldusjagu", "Toitlustusjagu"],
    doctrineNote:
      "Tema veoautod peavad kompaniideni jõudma ja just selle on droonide tapatsoon kõige raskemaks teinud. See surve, mitte veoautode puudus, on põhjus miks sellel tasandil on ilmunud väikesed vähese jäljega masinad.",
  },
  "battalion-medical-post": {
    name: "Pataljoni meditsiinipunkt",
    strength: "Umbes kaheksa",
    commander: "Pataljoni meditsiiniohvitser",
    summary:
      "Esmaabi ja triaaž pataljonis ning punkt kuhu haavatud tuuakse enne kui brigaadi meditsiinikompanii nad üle võtab.",
    composition: [
      "Pataljoni meditsiiniohvitser ja sanitarid",
      "Soomustatud kiirabimasin või mis tahes saadaolev sõiduk",
    ],
    doctrineNote:
      "Punkt püsib kompaniide taga lähedal, sest kaevikust väljakandmine on piirav samm. Ta liigub koos nendega ning on harva rohkem kui paar kilomeetrit tagapool.",
  },
  "battalion-ad-section": {
    name: "Õhutõrjejagu",
    strength: "Umbes üheksa",
    commander: "Serzhant",
    summary:
      "Õlalt lastavad raketid pataljoni tasandil kopterite ja madalal lendavate lennukite vastu, nüüd peamiselt droonide poole suunatud.",
    composition: ["Kolm õlalt lastava raketi meeskonda Igla või Verbaga"],
    doctrineNote:
      "Rakett on ehitatud kopteri mootorit jälitama ning väikese elektridrooniga saab ta halvasti hakkama. Seepärast on pataljoni õhutõrje droonide vastu praktikas langenud kuulipildujatele ja segajatele.",
  },
  "company-mg-platoon": {
    name: "Kuulipildujarühm",
    strength: "Umbes 26",
    commander: "Leytenant",
    summary:
      "Kuulub BTR-kompaniidele, kus vedukite oma tulest ei piisa kaitsja allasurumiseks. Kuus PKM-i või Pechenegi.",
    composition: ["Kolm kuulipildujajagu kahe relvaga"],
    doctrineNote:
      "Tema ülesanne on hoida kaitsja pea all need paarsada meetrit mille laskurid lagedal veedavad, mis on hetk kus BTR-kompanii on kõige avatum.",
  },
  "company-antitank-squad": {
    name: "Tankitõrjejagu",
    strength: "Umbes üheksa",
    commander: "Serzhant",
    summary:
      "Kolm Metise või Fagoti heitjat BTR-kompaniis, mis annavad kompaniiülemale vastuse soomukitele mida ta muidu kahjustada ei suudaks.",
    composition: ["Kolm tankitõrjeraketimeeskonda"],
    doctrineNote:
      "BMP-kompaniil vastet ei ole, sest igal tema vedukil on juba rakett. See jagu on järjekordne märk, et kompanii on BTR-idel.",
  },
};
