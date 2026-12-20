// AUTO-AUTHORED CONTENT — open-source, public-source material only.
//
// The airborne chain, which runs to squad like the ground one, and the naval
// and aerospace branches, which are carried only far enough to show what each
// service is made of.
import type { Formation } from "@/content/types";

export const otherFormations: Formation[] = [
  // --- Airborne Troops -----------------------------------------------------
  {
    slug: "airborne-division",
    parent: "airborne-forces",
    kind: "echelon",
    name: "Airborne Division",
    aka: "Vozdushno-desantnaya diviziya (vdd)",
    category: "soyedineniye",
    echelon: "division",
    icon: "airborne",
    strength: "6,000–7,000",
    commander: "General-Mayor",
    summary:
      "The VDV's main formation, and the reason the arm kept its regiments when the Ground Forces gave theirs up. A division holds three manoeuvre regiments with the enablers a Ground Forces division would have, scaled down to what transport aircraft can carry.",
    composition: [
      "Three parachute or air assault regiments",
      "An artillery regiment, an air defence battalion and since 2019 a tank battalion",
      "Reconnaissance, signal, engineer, NBC, landing support and MTO battalions",
      "An unmanned aircraft company",
    ],
    equipment: ["bmd-4m", "btr-mdm-rakushka", "2s9-nona-s", "t-72b3"],
    doctrineNote:
      "A division is reckoned able to take two to four objectives behind enemy lines, each held by an enemy infantry battalion, and to sustain itself there for two to three days. Those numbers are the whole argument for the arm's existence, and they assume an air landing that has not been attempted at scale since 2022.",
    sort: 50,
  },

  {
    slug: "air-assault-brigade",
    parent: "airborne-forces",
    kind: "echelon",
    name: "Air Assault Brigade",
    aka: "Desantno-shturmovaya brigada (dshbr)",
    category: "soyedineniye",
    echelon: "brigade",
    icon: "air-assault",
    strength: "3,000–3,500",
    commander: "Polkovnik",
    summary:
      "An air assault regiment with a division's supporting units bolted on, so that it can act alone. Brigades are inserted by helicopter rather than by parachute. There are no parachute brigades left in the VDV: those that existed were converted to divisions.",
    composition: [
      "Three air assault battalions on BMDs",
      "An artillery battalion, an air defence battalion and a tank battalion",
      "Reconnaissance, signal, engineer, NBC, landing support and MTO units",
    ],
    equipment: ["bmd-4m", "bmd-2", "2s9-nona-s", "mi-8"],
    doctrineNote:
      "A brigade is credited with two to three objectives behind enemy lines, each held by an enemy company, and about three days of independent action. Half a division's reach for roughly half a division's strength, delivered by helicopter instead of by parachute.",
    sort: 51,
  },

  {
    slug: "parachute-regiment",
    parent: "airborne-division",
    count: 3,
    kind: "echelon",
    name: "Parachute Regiment",
    aka: "Parashyutno-desantnyy polk (pdp)",
    category: "chast",
    echelon: "regiment",
    icon: "airborne",
    strength: "1,500–2,000",
    commander: "Polkovnik",
    summary:
      "The division's manoeuvre unit. Dropped by parachute it can be put down up to a hundred kilometres beyond the front line and fight on its own for about a week, raiding up to eighty kilometres from where it landed.",
    composition: [
      "Three parachute battalions",
      "A self-propelled artillery battalion and an air defence battery",
      "Reconnaissance, signal, engineer and MTO companies",
    ],
    equipment: ["bmd-4m", "2s9-nona-s", "btr-d"],
    doctrineNote:
      "An air assault regiment is the same unit delivered by helicopter instead of by parachute, with a shallower reach and a shorter clock. The distinction is in the delivery, not in the structure.",
    sort: 52,
  },

  {
    slug: "parachute-battalion",
    parent: "parachute-regiment",
    count: 3,
    kind: "echelon",
    name: "Parachute Battalion",
    aka: "Parashyutno-desantnyy batalon (pdb)",
    category: "podrazdeleniye",
    echelon: "battalion",
    icon: "airborne",
    strength: "400–450",
    commander: "Podpolkovnik",
    summary:
      "Smaller than a motor rifle battalion because everything in it has to fit inside an Il-76. It carries the same kinds of subunit — three companies, a mortar battery, support platoons — in lighter form.",
    composition: [
      "Three parachute companies",
      "A mortar battery",
      "Antitank, air defence, signal and MTO platoons",
      "A drone platoon, added during the war in Ukraine",
    ],
    equipment: ["bmd-4m", "2b14-podnos", "kornet"],
    doctrineNote:
      "The battalion is the largest element that can be dropped in one lift, which is why so much VDV planning is written at battalion level rather than at regiment level.",
    sort: 53,
  },

  {
    slug: "parachute-company",
    parent: "parachute-battalion",
    count: 3,
    kind: "echelon",
    name: "Parachute Company",
    aka: "Parashyutno-desantnaya rota (pdr)",
    category: "podrazdeleniye",
    echelon: "company",
    icon: "airborne",
    strength: "About 80",
    commander: "Kapitan",
    summary:
      "Three platoons and a headquarters, roughly four-fifths the size of its motor rifle counterpart. Since 2023 some companies have been reorganised as assault companies for the kind of fighting the war in Ukraine actually demands.",
    composition: [
      "Three parachute platoons",
      "A company headquarters with a machine gun and antitank section",
    ],
    equipment: ["bmd-4m", "ak-12", "pkp-pecheneg"],
    doctrineNote:
      "VDV companies have been used as assault infantry against prepared positions far more than as airborne troops. The assault company is an admission of that, and it is an open question whether it becomes a permanent structure.",
    sort: 54,
  },

  {
    slug: "parachute-platoon",
    parent: "parachute-company",
    count: 3,
    kind: "echelon",
    name: "Parachute Platoon",
    aka: "Parashyutno-desantnyy vzvod (pdv)",
    category: "podrazdeleniye",
    echelon: "platoon",
    icon: "airborne",
    strength: "About 28",
    commander: "Leytenant or Starshiy leytenant",
    summary:
      "Three squads with their three BMDs and a small command element. The platoon is the element the VDV manuals use for most of their worked examples — reconnaissance, defence of a position, assault on a strongpoint are all written at this level.",
    composition: [
      "Three parachute squads, each with a BMD",
      "A command element with the platoon commander, his deputy and a medic",
    ],
    equipment: ["bmd-4m", "svd", "ak-12"],
    doctrineNote:
      "A platoon task-organised for reconnaissance is the VDV's standard reconnaissance patrol. It is a heavier patrol than a Ground Forces one, because it has to survive without anything behind it.",
    sort: 55,
  },

  {
    slug: "parachute-squad",
    parent: "parachute-platoon",
    count: 3,
    kind: "echelon",
    name: "Parachute Squad",
    aka: "Parashyutno-desantnoye otdeleniye (pdo)",
    category: "podrazdeleniye",
    echelon: "squad",
    icon: "airborne",
    strength: "Six or seven",
    commander: "Mladshiy serzhant or Serzhant",
    summary:
      "One or two men smaller than a motor rifle squad, because a BMD carries five passengers where a BMP carries eight. The same roles are there, with less ammunition behind each of them.",
    composition: [
      "Squad leader, who commands the BMD",
      "Driver-mechanic and gunner",
      "Machine gunner and grenadier",
      "One or two riflemen",
    ],
    equipment: ["bmd-4m", "ak-12", "pkp-pecheneg", "rpg-7"],
    doctrineNote:
      "Everything the squad owns was sized to be dropped with it, which is why the vehicle is aluminium and the squad is small. Those are the same decision seen from two directions.",
    sort: 56,
  },

  // --- Navy ---------------------------------------------------------------
  {
    slug: "surface-forces",
    parent: "navy",
    kind: "branch",
    name: "Surface Forces",
    aka: "Nadvodnye sily",
    category: null,
    echelon: null,
    icon: "naval",
    strength: "A few large hulls and a great many small ones",
    commander: null,
    summary:
      "Organised into brigades and divisions of ships within each fleet rather than into task groups. The force is unusually top-light: a handful of cruisers and destroyers, and a large number of corvettes and missile ships that carry the same land-attack missiles as the big ones.",
    composition: [
      "Brigades of surface ships and divisions of missile ships in each fleet",
      "Minesweeping and landing ship brigades",
      "Auxiliaries, survey ships and tugs",
    ],
    equipment: ["pyotr-velikiy", "admiral-gorshkov", "steregushchiy", "buyan-m", "ropucha"],
    doctrineNote:
      "Because a 950-tonne corvette can fire the same cruise missile as a 24,000-tonne cruiser, displacement is a poor guide to reach. That is the single most useful thing to hold on to when identifying Russian warships.",
    sort: 60,
  },

  {
    slug: "submarine-forces",
    parent: "navy",
    kind: "branch",
    name: "Submarine Forces",
    aka: "Podvodnye sily",
    category: null,
    echelon: null,
    icon: "submarine",
    strength: "Concentrated in the Northern and Pacific Fleets",
    commander: null,
    summary:
      "Ballistic missile boats, cruise missile boats and attack boats, grouped into submarine divisions under each fleet. The ballistic missile force is the survivable leg of the nuclear triad and absorbs a disproportionate share of naval investment.",
    composition: [
      "Strategic missile submarine divisions, mainly Borei and Delta IV",
      "Nuclear attack and cruise missile submarine divisions",
      "Diesel-electric brigades, including the Black Sea and Baltic boats",
    ],
    equipment: ["borei", "delta-iv", "oscar-ii", "akula", "kilo"],
    doctrineNote:
      "The submarine force is the one part of the Navy whose purpose does not change with the surface balance. Recognition here is about class rather than individual boat, because the class defines the weapon.",
    sort: 61,
  },

  {
    slug: "naval-aviation",
    parent: "navy",
    kind: "branch",
    name: "Naval Aviation",
    aka: "Morskaya aviatsiya",
    category: null,
    echelon: null,
    icon: "aviation",
    strength: "Regiments and squadrons under each fleet",
    commander: null,
    summary:
      "The Navy's own aircraft: shipborne helicopters, land-based anti-submarine and patrol aircraft, and the fighters of the one carrier air wing. It belongs to the fleets rather than to the Aerospace Forces.",
    composition: [
      "Shipborne helicopter squadrons",
      "Land-based anti-submarine and maritime patrol regiments",
      "The carrier fighter regiment",
    ],
    equipment: ["ka-27", "ka-29", "ka-31", "su-33"],
    doctrineNote:
      "Most of this force exists to find submarines, which is a defensive task tied to protecting the ballistic missile boats' own operating areas. The carrier wing is the exception and has seen very little use.",
    sort: 62,
  },

  {
    slug: "coastal-troops",
    parent: "navy",
    kind: "branch",
    name: "Coastal Troops",
    aka: "Beregovye voyska",
    category: null,
    echelon: null,
    icon: "infantry",
    strength: "About 35,000",
    commander: null,
    summary:
      "The Navy's ground component: naval infantry brigades and the coastal missile and artillery troops that hold the shoreline. They answer to a fleet, not to the Ground Forces, which is why a naval infantry brigade in an inland battle is an anomaly worth noticing.",
    composition: [
      "Naval infantry brigades and regiments, one per fleet and more",
      "Coastal missile brigades with the Bastion and Bal",
      "Coastal artillery units",
    ],
    equipment: ["bastion-p", "bal", "btr-82a"],
    doctrineNote:
      "Naval infantry has been used as ordinary assault infantry throughout the war in Ukraine, far from any coast. The structure was built for amphibious landings and shore defence, and the mismatch shows in its casualties.",
    sort: 63,
  },

  {
    slug: "naval-infantry-brigade",
    parent: "coastal-troops",
    kind: "echelon",
    name: "Naval Infantry Brigade",
    aka: "Brigada morskoy pekhoty (brmp)",
    category: "soyedineniye",
    echelon: "brigade",
    icon: "infantry",
    strength: "2,500–3,000",
    commander: "Polkovnik",
    summary:
      "A motor rifle brigade with an amphibious role and one battalion trained for air assault. It is lighter than a Ground Forces brigade: fewer tanks, lighter artillery, and vehicles chosen to swim ashore rather than to fight an armoured force.",
    composition: [
      "Two or three naval infantry battalions and one air assault battalion",
      "A tank battalion or company",
      "Self-propelled artillery, rocket artillery and air defence battalions",
      "Reconnaissance, engineer, signal and MTO units",
    ],
    equipment: ["btr-82a", "t-72b3", "2s1-gvozdika", "bm-21-grad"],
    doctrineNote:
      "Every naval infantry brigade holds one air assault battalion, and its officers train alongside the VDV at Ryazan. That shared schooling is why officers move between the two arms far more readily than between either and the Ground Forces.",
    sort: 64,
  },

  // --- Aerospace Forces ----------------------------------------------------
  {
    slug: "air-force",
    parent: "aerospace-forces",
    kind: "branch",
    name: "Air Force",
    aka: "Voyenno-vozdushnye sily (VVS)",
    category: null,
    echelon: null,
    icon: "aviation",
    strength: "Air and air defence armies aligned with the military districts",
    commander: null,
    summary:
      "Fighter, strike, bomber, transport and army aviation, grouped into regiments and brigades under air and air defence armies. Army aviation — the attack and transport helicopters — belongs here rather than to the Ground Forces, but works for the ground commander.",
    composition: [
      "Fighter, strike and bomber regiments",
      "Long-range aviation, which holds the strategic bombers",
      "Military transport aviation, which carries the VDV",
      "Army aviation brigades with attack and transport helicopters",
    ],
    equipment: ["su-34", "su-25", "su-35s", "tu-160", "il-76", "ka-52", "mi-8"],
    doctrineNote:
      "That army aviation sits in the Aerospace Forces but is used by the ground commander explains how the gunships are employed: in pairs at low level near the forward edge, as very mobile fire support rather than as air power.",
    sort: 70,
  },

  {
    slug: "air-missile-defence-troops",
    parent: "aerospace-forces",
    kind: "branch",
    name: "Air and Missile Defence Troops",
    aka: "Voyska protivovozdushnoy i protivoraketnoy oborony",
    category: null,
    echelon: null,
    icon: "air-defence",
    strength: "Regiments and brigades across the whole territory",
    commander: null,
    summary:
      "Strategic air defence, distinct from the army air defence that travels with the ground forces. It holds the S-300 and S-400 belts around cities, bases and industry, plus the radar network and the missile defence of Moscow.",
    composition: [
      "Air defence missile regiments with S-300 and S-400",
      "Radio-technical troops running the early warning radar chain",
      "The Moscow anti-ballistic missile system",
    ],
    equipment: ["s-400", "pantsir-s1", "nebo-m", "p-18"],
    doctrineNote:
      "Army air defence protects a formation that is moving; these troops protect places that are not. Reading which of the two you are looking at tells you whether the thing being covered is a manoeuvre force or a fixed asset.",
    sort: 71,
  },

  {
    slug: "space-forces",
    parent: "aerospace-forces",
    kind: "branch",
    name: "Space Forces",
    aka: "Kosmicheskiye voyska (KV)",
    category: null,
    echelon: null,
    icon: "headquarters",
    strength: "Not published",
    commander: null,
    summary:
      "Launch, satellite control and missile early warning. It operates the Plesetsk and Vostochny launch sites, the ground stations that fly military satellites, and the radar and satellite systems that would detect a missile launch against Russia.",
    composition: [
      "Space launch and test centres",
      "The main satellite control centre",
      "Missile attack warning: over-the-horizon radar and early warning satellites",
    ],
    equipment: [],
    doctrineNote:
      "Early warning is the part that matters to everything else: the time it buys is what makes a launch-on-warning posture possible, and so it underwrites the whole deterrent.",
    sort: 72,
  },
];
