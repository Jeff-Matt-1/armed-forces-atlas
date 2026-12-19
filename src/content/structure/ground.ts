// AUTO-AUTHORED CONTENT — open-source, public-source material only.
//
// The ground chain of command, from the district's armies down to the eight
// men in one BMP. Figures are establishment strengths, which wartime units
// rarely hold; they are here to give the echelons their relative size.
import type { Formation } from "@/content/types";

export const groundFormations: Formation[] = [
  {
    slug: "combined-arms-army",
    parent: "military-district",
    kind: "echelon",
    name: "Combined Arms Army",
    aka: "Obshchevoyskovaya armiya (OA)",
    category: "obyedineniye",
    echelon: "army",
    icon: "combined-arms",
    strength: "Typically 25,000–40,000",
    commander: "General-Leytenant or General-Mayor",
    summary:
      "The level between the district and the formations that fight. An army holds several manoeuvre brigades and divisions and the support brigades they draw on — artillery, air defence, engineer, signal and logistics — and detaches those assets downwards as a mission requires. No two armies hold the same set, though the Ministry of Defence has been working towards a standard one.",
    composition: [
      "Three to five manoeuvre brigades or divisions",
      "Artillery brigade and rocket artillery brigade, and a missile brigade with the Iskander",
      "Air defence brigade, engineer regiment, NBC regiment, signal brigade",
      "An MTO brigade that feeds, fuels and repairs the manoeuvre formations",
    ],
    equipment: ["iskander-m", "bm-30-smerch", "buk-m2"],
    doctrineNote:
      "The army's artillery and MTO brigades are what make a manoeuvre brigade capable of more than a few days of fighting. A brigade detached from its army is a much smaller fact than its own strength suggests.",
    sort: 20,
  },

  {
    slug: "army-corps",
    parent: "military-district",
    kind: "echelon",
    name: "Army Corps",
    aka: "Armeyskiy korpus (AK)",
    category: "obyedineniye",
    echelon: "corps",
    icon: "combined-arms",
    strength: "Smaller than an army, often two to four manoeuvre formations",
    commander: "General-Mayor",
    summary:
      "A command one step below an army, used where a full army is not warranted. The older corps were raised for coastal defence and sat with a fleet headquarters; since 2022 new corps have been formed as ordinary ground commands, and some have since been upgraded to armies.",
    composition: [
      "Two to four manoeuvre brigades or regiments",
      "Artillery and air defence units of its own, lighter than an army's",
      "Coastal-defence corps still answer to a fleet rather than to a district's ground chain",
    ],
    equipment: [],
    doctrineNote:
      "A corps appearing where an army used to be, or an army appearing where a corps was, is usually a sign of how much force the General Staff intends to hold in that direction rather than a change in how it will be used.",
    sort: 21,
  },

  {
    slug: "group-of-forces",
    parent: "military-district",
    kind: "concept",
    name: "Group of Forces",
    aka: "Gruppirovka voysk",
    category: null,
    echelon: null,
    icon: "headquarters",
    strength: "Variable; several armies in the largest",
    commander: "General-Polkovnik, often dual-hatted with another command",
    summary:
      "A wartime operational grouping formed on a district headquarters and given whatever units the theatre requires, regardless of which district raised them. The groupings used in Ukraine are Sever, Zapad, Yug, Tsentr, Vostok and Dnepr.",
    composition: [
      "A district or army headquarters, reinforced with staff from above",
      "Armies, corps and separate brigades drawn from across the Armed Forces",
      "VDV, naval infantry and volunteer formations attached as needed",
    ],
    equipment: [],
    doctrineNote:
      "This is the layer that makes peacetime orbats misleading. A brigade's district tells you where it was raised and garrisoned; its group of forces tells you where it is fighting, and the two frequently have nothing to do with each other.",
    sort: 22,
  },

  {
    slug: "battalion-tactical-group",
    parent: "military-district",
    kind: "concept",
    name: "Battalion Tactical Group",
    aka: "Batalonnaya takticheskaya gruppa (BTG)",
    category: null,
    echelon: null,
    icon: "combined-arms",
    strength: "600–900",
    commander: "Podpolkovnik, the parent battalion's commander",
    summary:
      "Not a permanent formation but a way of detaching a brigade's combat power: a manoeuvre battalion reinforced with a tank company, an artillery battery, air defence, reconnaissance and logistics so that it can act alone. It was the standard Russian deployment unit from 2014, and its use fell away after 2022 as losses made the pattern hard to sustain.",
    composition: [
      "One motor rifle or tank battalion as the base",
      "A tank or motor rifle company swapped in from the sister battalion",
      "A self-propelled howitzer battery and often a rocket battery",
      "Air defence, reconnaissance, engineer and MTO elements from the brigade",
    ],
    equipment: ["t-72b3", "bmp-2", "2s19-msta-s", "strela-10"],
    doctrineNote:
      "The BTG was always meant as an instrument of the brigade rather than a replacement for it. Its weakness is the one its structure cannot fix: a battalion staff is tiny, and a reinforced battalion operating alone asks that staff to do a brigade's planning.",
    sort: 23,
  },

  {
    slug: "motor-rifle-division",
    parent: "combined-arms-army",
    kind: "echelon",
    name: "Motor Rifle Division",
    aka: "Motostrelkovaya diviziya (msd)",
    category: "soyedineniye",
    echelon: "division",
    icon: "motor-rifle",
    strength: "10,000–12,000",
    commander: "General-Mayor",
    summary:
      "The heavier of the two manoeuvre formations. Divisions were almost abolished in the 2008 reforms and have been reintroduced since 2016, mostly facing NATO and Ukraine. A division fights through regiments rather than battalions, which gives it one more layer of command than a brigade but far more combat power.",
    composition: [
      "Three motor rifle regiments and one tank regiment",
      "A self-propelled artillery regiment and an air defence missile regiment",
      "Reconnaissance, engineer, signal, NBC, MTO and repair battalions",
      "A tank division inverts the proportion: three tank regiments and one motor rifle regiment",
    ],
    equipment: ["t-90m", "bmp-3", "2s19-msta-s", "tor-m2"],
    doctrineNote:
      "Brigades are never subordinated to divisions. Both answer directly to the army, which is the opposite of the American arrangement and the first thing to get right when reading a Russian order of battle.",
    sort: 24,
  },

  {
    slug: "motor-rifle-regiment",
    parent: "motor-rifle-division",
    kind: "echelon",
    name: "Motor Rifle Regiment",
    aka: "Motostrelkovyy polk (msp)",
    category: "chast",
    echelon: "regiment",
    icon: "motor-rifle",
    strength: "2,000–2,500",
    commander: "Polkovnik",
    summary:
      "The division's manoeuvre unit, and the smallest echelon the Russian system calls a unit rather than a subunit. It holds the same battalions a brigade does but fewer of the supporting ones, because the division keeps those at its own level.",
    composition: [
      "Three motor rifle battalions and one tank battalion",
      "One self-propelled howitzer battalion and one air defence battalion",
      "Reconnaissance, engineer, signal, NBC and MTO companies",
    ],
    equipment: ["bmp-2", "t-72b3m", "2s3-akatsiya", "strela-10"],
    doctrineNote:
      "A regiment leans on its division the way a brigade leans on its army. It cannot be detached and sent somewhere on its own in the way a brigade can, which is exactly the trade the 2008 reforms were trying to make.",
    sort: 25,
  },

  {
    slug: "motor-rifle-brigade",
    parent: "combined-arms-army",
    kind: "echelon",
    name: "Motor Rifle Brigade",
    aka: "Motostrelkovaya brigada (msbr)",
    category: "soyedineniye",
    echelon: "brigade",
    icon: "motor-rifle",
    strength: "3,500–4,500",
    commander: "Polkovnik",
    summary:
      "The standard manoeuvre formation of the Ground Forces, and the lowest level that can fight independently for any length of time. It carries its own artillery, air defence, reconnaissance, engineers and logistics, so it does not need a division above it. A tank brigade is the same thing with the proportions reversed.",
    composition: [
      "Three motor rifle battalions and one tank battalion",
      "Two self-propelled howitzer battalions and one rocket artillery battalion",
      "Two air defence battalions, one missile and one missile-gun",
      "An antitank battalion, a reconnaissance battalion, an engineer-sapper battalion, a signal battalion",
      "EW, NBC, sniper, unmanned aircraft and commandant companies",
      "An MTO battalion, a repair battalion and a medical company",
    ],
    equipment: [
      "bmp-2",
      "btr-82a",
      "t-72b3m",
      "2s19-msta-s",
      "bm-21-grad",
      "tunguska",
      "khrizantema-s",
    ],
    doctrineNote:
      "A Russian brigade commander has companies and platoons reporting to him directly as well as battalions, which would be unmanageable in a Western headquarters. It works because the tactics are drilled and standard, so most of those subunits need instructions rather than planning.",
    sort: 26,
  },

  {
    slug: "artillery-brigade",
    parent: "combined-arms-army",
    kind: "echelon",
    name: "Artillery Brigade",
    aka: "Artilleriyskaya brigada (abr)",
    category: "soyedineniye",
    echelon: "brigade",
    icon: "artillery",
    strength: "1,500–2,000",
    commander: "Polkovnik",
    summary:
      "The army's own guns, held above the manoeuvre brigades and pushed down to them when a fight requires it. Detachments from here are what form a brigade artillery group, which is the mechanism by which a manoeuvre brigade's fires are reinforced for an attack.",
    composition: [
      "Three to four howitzer or gun battalions, each of three batteries",
      "An artillery reconnaissance battery with counter-battery radar and observation vehicles",
      "Separate rocket artillery brigades hold the Uragan and Smerch",
    ],
    equipment: ["2s19-msta-s", "2a65-msta-b", "2s7-pion", "bm-27-uragan", "zoopark-1"],
    doctrineNote:
      "Where the army's artillery goes is the clearest statement of where the army intends to fight. The guns move before the manoeuvre units do, because the plan is built around them rather than the other way round.",
    sort: 27,
  },

  {
    slug: "motor-rifle-battalion",
    parent: "motor-rifle-brigade",
    kind: "echelon",
    name: "Motor Rifle Battalion",
    aka: "Motostrelkovyy batalon (msb)",
    category: "podrazdeleniye",
    echelon: "battalion",
    icon: "motor-rifle",
    strength: "About 500",
    commander: "Podpolkovnik, sometimes a Mayor",
    summary:
      "The lowest echelon with artillery of its own, and the one around which a battalion tactical group is built. Its shape depends on the vehicle: a BTR battalion carries an extra antitank platoon because the BTR's gun cannot do what a BMP's cannon does.",
    composition: [
      "Three motor rifle companies",
      "A mortar battery of six to eight tubes",
      "A grenade launcher platoon with the AGS-17",
      "An antitank platoon in BTR-mounted battalions",
      "Reconnaissance, signal, engineer and MTO platoons, and a medical post",
      "An air defence section with shoulder-launched missiles",
    ],
    equipment: ["bmp-2", "btr-82a", "2b14-podnos", "ags-17", "kornet"],
    doctrineNote:
      "The battalion staff is tiny by Western standards — a senior deputy, a deputy for personnel, a deputy for logistics and an artillery adviser. That is sufficient because the tactics come off a shelf, and it is the reason an independently deployed battalion is reinforced with staff from above.",
    sort: 28,
  },

  {
    slug: "motor-rifle-company",
    parent: "motor-rifle-battalion",
    kind: "echelon",
    name: "Motor Rifle Company",
    aka: "Motostrelkovaya rota (msr)",
    category: "podrazdeleniye",
    echelon: "company",
    icon: "motor-rifle",
    strength: "About 100",
    commander: "Kapitan",
    summary:
      "Three platoons and a small headquarters. A company on BTRs usually carries an extra antitank squad and a machine gun platoon that a BMP company does not need, so the two look different on paper despite doing the same job.",
    composition: [
      "Three motor rifle platoons",
      "A headquarters of about seven: commander, deputy, senior sergeant, senior mechanic, medic, grenadier, radar operator",
      "A machine gun platoon and an antitank squad in BTR-mounted companies",
    ],
    equipment: ["bmp-2", "btr-82a", "pkp-pecheneg", "rpg-7"],
    doctrineNote:
      "A company is the smallest element routinely given a reconnaissance or security mission of its own — a reconnaissance detachment is normally a reinforced company, working up to fifty kilometres ahead of the main body.",
    sort: 29,
  },

  {
    slug: "motor-rifle-platoon",
    parent: "motor-rifle-company",
    kind: "echelon",
    name: "Motor Rifle Platoon",
    aka: "Motostrelkovyy vzvod (msv)",
    category: "podrazdeleniye",
    echelon: "platoon",
    icon: "motor-rifle",
    strength: "About 32 on BMPs",
    commander: "Leytenant or Starshiy leytenant",
    summary:
      "Three squads and their three vehicles, plus a command element that fights as a fourth group. The platoon is the smallest element with a commissioned officer in charge and the one that a reconnaissance patrol is normally built from.",
    composition: [
      "Three motor rifle squads, each with its own BMP or BTR",
      "A command element: platoon commander, senior sergeant, designated marksman, machine gunner, crewman, medic",
    ],
    equipment: ["bmp-2", "btr-82a", "svd", "ak-74m"],
    doctrineNote:
      "A reconnaissance patrol operates up to ten kilometres ahead of its parent unit and is usually a platoon reinforced with engineers or other specialists. That is the distance at which a brigade expects to see the enemy first.",
    sort: 30,
  },

  {
    slug: "motor-rifle-squad",
    parent: "motor-rifle-platoon",
    kind: "echelon",
    name: "Motor Rifle Squad",
    aka: "Motostrelkovoye otdeleniye (mso)",
    category: "podrazdeleniye",
    echelon: "squad",
    icon: "motor-rifle",
    strength: "Eight on a BMP, eight or nine on a BTR",
    commander: "Mladshiy serzhant or Serzhant, who also commands the vehicle",
    summary:
      "The smallest formation in the Russian Armed Forces, and the bottom of this block. Two men stay with the vehicle and the rest dismount. Every role in it exists to generate suppressive fire: one machine gun, one grenade launcher, and riflemen to carry the ammunition for both.",
    composition: [
      "Squad leader, who commands the vehicle as well as the dismounts",
      "Driver-mechanic and gunner, who stay with the vehicle",
      "Machine gunner with the PKP and an assistant machine gunner",
      "Grenadier with the RPG-7 and an assistant grenadier",
      "Senior rifleman, and on BTRs a designated marksman as well",
    ],
    equipment: ["bmp-2", "btr-82a", "ak-74m", "pkp-pecheneg", "rpg-7"],
    doctrineNote:
      "Six dismounts cannot assault anything on their own, and are not meant to. The squad's purpose is to pin an enemy position with its machine gun and grenade launcher until something heavier arrives, which is the whole Russian system written small.",
    sort: 31,
  },

  {
    slug: "tank-battalion",
    parent: "motor-rifle-brigade",
    kind: "echelon",
    name: "Tank Battalion",
    aka: "Tankovyy batalon (tb)",
    category: "podrazdeleniye",
    echelon: "battalion",
    icon: "armour",
    strength: "About 170 men and 31 tanks",
    commander: "Podpolkovnik, sometimes a Mayor",
    summary:
      "One per motor rifle brigade, and the formation's direct-fire punch. It is rarely used as a whole: its companies are normally detached to the infantry battalions, one each, which is how a battalion tactical group gets its armour.",
    composition: [
      "Three tank companies of ten tanks each",
      "The battalion commander's tank, making thirty-one",
      "Signal, MTO and repair platoons; no organic infantry",
    ],
    equipment: ["t-72b3m", "t-80bvm", "t-90m"],
    doctrineNote:
      "A tank battalion fighting as a battalion is unusual enough to be worth noting. Finding one concentrated normally means either a tank brigade or regiment, or an attack that somebody expects to break through.",
    sort: 32,
  },

  {
    slug: "tank-company",
    parent: "tank-battalion",
    kind: "echelon",
    name: "Tank Company",
    aka: "Tankovaya rota (tr)",
    category: "podrazdeleniye",
    echelon: "company",
    icon: "armour",
    strength: "About 30 men and 10 tanks",
    commander: "Kapitan, who commands from his own tank",
    summary:
      "Three platoons and the commander's tank. A company is the unit of armour that gets attached to an infantry battalion, so it is the size of tank element a motor rifle commander normally has to work with.",
    composition: [
      "Three tank platoons of three tanks",
      "The company commander's tank",
      "No separate headquarters element: the commander fights his own vehicle",
    ],
    equipment: ["t-72b3m", "t-80bvm"],
    doctrineNote:
      "Because the commander fights his own tank, a tank company has almost no capacity to coordinate anything beyond itself. That is deliberate — the coordination is expected to come from the infantry battalion it is attached to.",
    sort: 33,
  },

  {
    slug: "tank-platoon",
    parent: "tank-company",
    kind: "echelon",
    name: "Tank Platoon",
    aka: "Tankovyy vzvod (tv)",
    category: "podrazdeleniye",
    echelon: "platoon",
    icon: "armour",
    strength: "Nine men and three tanks",
    commander: "Leytenant",
    summary:
      "Three tanks moving and firing together. It is the smallest armoured element that is ever detached, and a tank platoon working with an infantry company is one of the most common groupings on the battlefield.",
    composition: ["Three tanks, the leading one the platoon commander's"],
    equipment: ["t-72b3m", "t-80bvm", "t-90m"],
    doctrineNote:
      "A platoon of three is deliberately small enough that the commander can control it by hand signal and radio alone, which matters when jamming has taken the radios away.",
    sort: 34,
  },

  {
    slug: "tank-crew",
    parent: "tank-platoon",
    kind: "echelon",
    name: "Tank Crew",
    aka: "Ekipazh tanka",
    category: "podrazdeleniye",
    echelon: "squad",
    icon: "armour",
    strength: "Three on a T-72, T-80 or T-90; four on a T-62",
    commander: "Serzhant, or a Leytenant in the platoon commander's tank",
    summary:
      "Commander, gunner and driver-mechanic. The fourth man a Western tank carries is replaced by the autoloader, which is what lets a Russian tank be so much smaller and lower than its counterparts — and what puts the ammunition in the crew compartment with them.",
    composition: [
      "Tank commander",
      "Gunner",
      "Driver-mechanic",
      "A loader as well on the T-62 and T-55, which have no autoloader",
    ],
    equipment: ["t-72b3m", "t-62m"],
    doctrineNote:
      "The autoloader is the reason three men crew the tank, and the carousel it feeds from is the reason a penetrating hit so often removes the turret. Both facts come from the same design decision.",
    sort: 35,
  },

  {
    slug: "sp-howitzer-battalion",
    parent: "motor-rifle-brigade",
    kind: "echelon",
    name: "Self-Propelled Howitzer Battalion",
    aka: "Samokhodnyy artilleriyskiy divizion (sadn)",
    category: "podrazdeleniye",
    echelon: "battalion",
    icon: "artillery",
    strength: "About 250 men and 18 guns",
    commander: "Podpolkovnik or Mayor",
    summary:
      "A brigade holds two of these. The Russian word for an artillery battalion is divizion rather than batalon, which is worth knowing because it is easy to mistranslate as division. Eighteen guns in three batteries is the standard, and the battalion fires as one.",
    composition: [
      "Three firing batteries of six guns",
      "A control platoon with the fire direction and survey parties",
      "Forward observers attached to the manoeuvre companies",
    ],
    equipment: ["2s19-msta-s", "2s3-akatsiya", "2s1-gvozdika"],
    doctrineNote:
      "Russian artillery is fired by the battalion, not the battery, and concentrated on an area rather than adjusted onto a point. A single gun firing is a registration; eighteen firing is the actual attack.",
    sort: 36,
  },

  {
    slug: "artillery-battery",
    parent: "sp-howitzer-battalion",
    kind: "echelon",
    name: "Artillery Battery",
    aka: "Artilleriyskaya batareya (abatr)",
    category: "podrazdeleniye",
    echelon: "company",
    icon: "artillery",
    strength: "About 70 men and 6 guns",
    commander: "Kapitan",
    summary:
      "Six guns in two firing platoons, with the battery commander forward with the supported infantry rather than back with the guns. That split is the normal arrangement: the man who decides where the fire goes stands where he can see.",
    composition: [
      "Two firing platoons of three guns",
      "A command and reconnaissance group forward with the manoeuvre subunit",
      "Ammunition and maintenance sections",
    ],
    equipment: ["2s19-msta-s", "2s3-akatsiya"],
    doctrineNote:
      "A battery commander forward with an infantry company is the link that turns a contact into an artillery strike. Finding and killing him is more valuable than finding one of his guns.",
    sort: 37,
  },

  {
    slug: "mortar-battery",
    parent: "motor-rifle-battalion",
    kind: "echelon",
    name: "Mortar Battery",
    aka: "Minomyotnaya batareya (minbatr)",
    category: "podrazdeleniye",
    echelon: "company",
    icon: "artillery",
    strength: "About 60 men and 6–8 tubes",
    commander: "Kapitan or Starshiy leytenant",
    summary:
      "The battalion's own indirect fire, and the only artillery a battalion commander controls without asking anyone. The tubes are 120 mm in most battalions and 82 mm in some, which is the difference between reaching seven kilometres and reaching four.",
    composition: [
      "Two firing platoons",
      "A fire control section",
      "Towed behind MT-LBs or carried on the battalion's own transport",
    ],
    equipment: ["2b14-podnos", "2b16-nona-k"],
    doctrineNote:
      "Mortars belong to the artillery arm but sit inside an infantry battalion, which is the oldest working example of Russian combined arms: the crews train on the artillery's programme and move on the infantry's vehicles.",
    sort: 38,
  },

  {
    slug: "mlrs-battalion",
    parent: "motor-rifle-brigade",
    kind: "echelon",
    name: "Rocket Artillery Battalion",
    aka: "Reaktivnyy artilleriyskiy divizion (readn)",
    category: "podrazdeleniye",
    echelon: "battalion",
    icon: "rocket-artillery",
    strength: "About 200 men and 18 launchers",
    commander: "Podpolkovnik or Mayor",
    summary:
      "Eighteen Grad launchers in three batteries. A rocket battalion exists to put a great deal of fire on an area in a few seconds and then leave, so it is judged on how quickly it can shoot and move rather than on accuracy.",
    composition: [
      "Three batteries of six launchers",
      "A transloader section, since reloading takes longer than firing",
      "A control platoon",
    ],
    equipment: ["bm-21-grad"],
    doctrineNote:
      "A single battalion salvo covers several hectares. That is why rocket artillery is used against troops in the open, assembly areas and gun positions, and almost never against a point target.",
    sort: 39,
  },

  {
    slug: "air-defence-battalion",
    parent: "motor-rifle-brigade",
    kind: "echelon",
    name: "Air Defence Battalion",
    aka: "Zenitnyy raketnyy divizion (zrdn)",
    category: "podrazdeleniye",
    echelon: "battalion",
    icon: "air-defence",
    strength: "About 200 each; a brigade holds two",
    commander: "Podpolkovnik or Mayor",
    summary:
      "A brigade carries two air defence battalions: one with missiles, usually Strela-10 or Tor, and one mixing gun and missile systems such as the Tunguska with shoulder-launched teams. Together they cover the formation out to a few kilometres and up to a few thousand metres.",
    composition: [
      "A missile battalion of three batteries",
      "A missile-gun battalion with Tunguska or Shilka and MANPADS sections",
      "A target acquisition radar and a command post vehicle",
    ],
    equipment: ["strela-10", "tunguska", "tor-m2", "zsu-23-4-shilka"],
    doctrineNote:
      "Short-range air defence now spends most of its effort on drones rather than aircraft, a job its radars and fuzes were not designed for. That mismatch is why gun systems have become more useful than the missile ones beside them.",
    sort: 40,
  },

  {
    slug: "recon-battalion",
    parent: "motor-rifle-brigade",
    kind: "echelon",
    name: "Reconnaissance Battalion",
    aka: "Razvedyvatelnyy batalon (rb)",
    category: "podrazdeleniye",
    echelon: "battalion",
    icon: "recon",
    strength: "About 250",
    commander: "Podpolkovnik or Mayor",
    summary:
      "The brigade's own eyes. It runs armoured scout companies, a dismounted company for work on foot, a radar section and now an unmanned aircraft element, and it supplies the reconnaissance detachments and patrols that move ahead of the brigade.",
    composition: [
      "Two reconnaissance companies on BRM and BRDM vehicles",
      "A dismounted reconnaissance company",
      "A radio and radar reconnaissance company",
      "An unmanned aircraft element flying Orlan-class airframes",
    ],
    equipment: ["brm-1k", "brdm-2", "snar-10", "orlan-10", "irm"],
    doctrineNote:
      "The battalion's product goes to the artillery before it goes to the manoeuvre commander. Understanding that ordering explains why reconnaissance units are resourced far better than the number of their vehicles suggests.",
    sort: 41,
  },
];
