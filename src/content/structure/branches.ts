// AUTO-AUTHORED CONTENT — open-source, public-source material only.
//
// Arms of service of the Ground Forces. These answer "who serves in it", not
// "what is it made of", so they hang off the Ground Forces as branches rather
// than as a chain of command.
import type { Formation } from "@/content/types";

export const branchFormations: Formation[] = [
  {
    slug: "motor-rifle-troops",
    parent: "ground-forces",
    kind: "branch",
    name: "Motor Rifle Troops",
    aka: "Motostrelkovye voyska (MSV)",
    category: null,
    echelon: null,
    icon: "motor-rifle",
    strength: "The largest arm of the Ground Forces",
    commander: null,
    summary:
      "Russian infantry, and all of it is mounted. There is no light infantry in the Ground Forces: every rifleman rides to the fight in a BMP, a BTR or an MT-LB, and the vehicle is part of his squad rather than transport that drops him off. The arm provides the manoeuvre battalions of both brigades and regiments.",
    composition: [
      "Motor rifle brigades and the motor rifle regiments of divisions",
      "One motor rifle battalion inside each tank brigade",
      "Mounted on BMP, BTR or MT-LB; the chassis changes the battalion's shape",
    ],
    equipment: ["bmp-2", "bmp-3", "btr-82a", "mt-lb", "ak-74m", "pkp-pecheneg", "rpg-7"],
    doctrineNote:
      "The dismounts' job is to fix an enemy in place with automatic fire so that artillery can destroy him. That is why a squad carries a machine gun and a grenade launcher before anything else, and why the vehicle stays close enough to add its cannon.",
    sort: 10,
  },

  {
    slug: "tank-troops",
    parent: "ground-forces",
    kind: "branch",
    name: "Tank Troops",
    aka: "Tankovye voyska (TV)",
    category: null,
    echelon: null,
    icon: "armour",
    strength:
      "One tank battalion in each motor rifle brigade; whole tank brigades and divisions besides",
    commander: null,
    summary:
      "The shock element. Tank troops furnish the tank battalion organic to every motor rifle brigade, the tank regiments of divisions, and tank brigades and divisions of their own. Three families are in service: the T-72 and its T-90 descendant, the gas-turbine T-80, and reactivated T-62 and T-55 stock.",
    composition: [
      "Tank battalions in motor rifle brigades and regiments",
      "Tank brigades and tank divisions under combined arms armies",
      "One tank army, the 1st Guards, which is the only one in the Russian force",
    ],
    equipment: ["t-72b3m", "t-90m", "t-80bvm", "t-62m"],
    doctrineNote:
      "Tanks are not the centre of the system. They manoeuvre to exploit fires rather than to seek tank duels, which is why a tank company is attached to an infantry battalion far more often than it fights as part of its own battalion.",
    sort: 11,
  },

  {
    slug: "missile-troops-artillery",
    parent: "ground-forces",
    kind: "branch",
    name: "Missile Troops and Artillery",
    aka: "Raketnye voyska i artilleriya (RViA)",
    category: null,
    echelon: null,
    icon: "artillery",
    strength: "Present at every echelon from battalion mortar battery to army missile brigade",
    commander: null,
    summary:
      "The arm the rest of the force is built around. It runs from the mortar battery inside an infantry battalion, through the howitzer and rocket battalions of a brigade, to the Iskander brigades held at army level. Its reconnaissance — counter-battery radars, observation vehicles and now drones — is part of the same arm.",
    composition: [
      "Battalion mortar batteries and brigade self-propelled howitzer battalions",
      "Brigade and army rocket artillery, from Grad to Smerch",
      "Army-level missile brigades with the Iskander",
      "Artillery reconnaissance: counter-battery radar, observation vehicles, drones",
    ],
    equipment: [
      "2s19-msta-s",
      "2s3-akatsiya",
      "bm-21-grad",
      "bm-30-smerch",
      "iskander-m",
      "zoopark-1",
    ],
    doctrineNote:
      "Manoeuvre units find and fix; the guns destroy. This inverts the Western habit of treating artillery as support, and it is why identifying a battery tells you more about a formation's intent than counting its tanks does.",
    sort: 12,
  },

  {
    slug: "army-air-defence",
    parent: "ground-forces",
    kind: "branch",
    name: "Army Air Defence",
    aka: "Voyska PVO Sukhoputnykh voysk",
    category: null,
    echelon: null,
    icon: "air-defence",
    strength: "Two air defence battalions in a motor rifle brigade; brigades at army level",
    commander: null,
    summary:
      "Air defence belonging to the ground commander, distinct from the strategic air defence of the Aerospace Forces. It is layered: a platoon with shoulder-launched missiles inside the infantry battalion, gun and missile systems with the manoeuvre units, and medium-range systems covering the whole formation from behind.",
    composition: [
      "MANPADS sections in manoeuvre battalions",
      "Brigade air defence battalions with Strela-10, Tunguska or Tor",
      "Army air defence brigades with Buk, and S-300V at district level",
    ],
    equipment: ["strela-10", "tunguska", "tor-m2", "buk-m2", "pantsir-s1"],
    doctrineNote:
      "Because each echelon carries its own cover, a formation sits under several overlapping systems rather than one. Which layer you are looking at tells you which echelon owns the ground you are looking at.",
    sort: 13,
  },

  {
    slug: "special-troops",
    parent: "ground-forces",
    kind: "branch",
    name: "Special Troops and Services",
    aka: "Spetsialnye voyska i sluzhby",
    category: null,
    echelon: null,
    // No symbol. This is a heading in the Ministry's own listing, not a unit
    // that would ever be drawn on a map.
    icon: null,
    strength: null,
    commander: null,
    summary:
      "Not special forces. The Ministry of Defence lists the Ground Forces as four arms of service and, beside them, the formations of the special troops and services: reconnaissance, signal, electronic warfare, engineer, NBC protection, information operations, technical support and rear security. These make the arms possible rather than manoeuvring in their own right, and not one of them is an arm.",
    composition: [
      "Reconnaissance, signal and electronic warfare units",
      "Engineer and NBC protection units",
      "Information operations, technical support and rear security units",
    ],
    equipment: [],
    doctrineNote:
      "A reader who counts reconnaissance as a fifth arm will expect it to hold ground, which it never does. The special troops are measured by what they let the manoeuvre and artillery units do, and they are distributed rather than concentrated: most of them are met again further down this page as a battalion or a company inside a brigade.",
    sort: 14,
  },

  {
    slug: "recon-troops",
    parent: "special-troops",
    kind: "branch",
    // There is no "Razvedyvatelnye voyska" in the Ministry's structure: the
    // listing says "razvedyvatelnye soyedineniya i voinskie chasti", and the
    // doctrinal term for what these units do is voyskovaya razvedka. Calling
    // it an arm of troops invented a branch that does not exist.
    name: "Reconnaissance Units",
    aka: "Voyskovaya razvedka",
    category: null,
    echelon: null,
    icon: "recon",
    strength:
      "A reconnaissance battalion per brigade, a reconnaissance platoon per manoeuvre battalion",
    commander: null,
    summary:
      "Organic reconnaissance at every echelon, separate from the GRU special-purpose brigades. A brigade's reconnaissance battalion fields armoured scout vehicles and dismounted patrols; below it, battalions and companies form patrols out of their own strength when they need them.",
    composition: [
      "Brigade reconnaissance battalion: scout companies, a radar section, a drone element",
      "Battalion reconnaissance platoon",
      "Ad hoc reconnaissance detachments, groups and patrols formed for a mission",
    ],
    equipment: ["brm-1k", "brdm-2", "prp-4a-argus", "snar-10", "orlan-10"],
    doctrineNote:
      "Reconnaissance here is the front half of a reconnaissance-fires system rather than an end in itself: its product is a target for the guns. That makes the artillery's own reconnaissance vehicle a higher-value objective than most tanks.",
    sort: 15,
  },

  {
    slug: "engineer-troops",
    parent: "special-troops",
    kind: "branch",
    name: "Engineer Troops",
    aka: "Inzhenernye voyska",
    category: null,
    echelon: null,
    icon: "engineer",
    strength: "An engineer-sapper battalion per brigade; assault engineer brigades at army level",
    commander: null,
    summary:
      "Mobility, counter-mobility and survivability. Engineer troops breach minefields and obstacles ahead of an attack, lay them in defence, dig in command posts and firing positions, and build the crossings that let a formation get over a river.",
    composition: [
      "Brigade engineer-sapper battalion: sapper, obstacle-clearing and technical companies",
      "Pontoon-bridge units held at army and district level",
      "Assault engineer brigades, raised for breaching prepared defences",
    ],
    equipment: ["imr-3m", "bat-2", "bmr-3m", "ur-77", "pmp", "mt-55", "gmz-3"],
    doctrineNote:
      "Mobility is treated as a combat function rather than a support one. River crossing in particular is a planned set-piece, so a pontoon column moving forward is among the clearest indicators of intent a formation gives away.",
    sort: 18,
  },

  {
    slug: "signal-troops",
    parent: "special-troops",
    kind: "branch",
    name: "Signal Troops",
    aka: "Voyska svyazi",
    category: null,
    echelon: null,
    icon: "signal",
    strength: "A signal battalion per brigade, a signal platoon per manoeuvre battalion",
    commander: null,
    summary:
      "The links that hold a command post together. The same officer usually commands the signal unit and sits on the commander's staff, which is one reason a Russian brigade headquarters has more subunits reporting to it directly than a Western one would.",
    composition: [
      "Brigade signal battalion, running the command posts and the radio relay chain",
      "Battalion signal platoon",
      "Command and staff vehicles built on the hull the echelon already uses",
    ],
    equipment: ["r-149ma1", "r-145bm", "bmp-1ksh", "strelets", "r-142n"],
    doctrineNote:
      "Finding the command post is how you paralyse an artillery-led force, and both sides know it. Command vehicles are therefore built to look unremarkable and hide inside ordinary columns.",
    sort: 16,
  },

  {
    slug: "ew-troops",
    parent: "special-troops",
    kind: "branch",
    name: "Electronic Warfare Troops",
    aka: "Voyska radioelektronnoy borby (REB)",
    category: null,
    echelon: null,
    icon: "ew",
    strength: "An EW company per brigade; EW brigades at district level",
    commander: null,
    summary:
      "Jamming, direction finding and electronic protection, held as an arm in its own right and organic down to brigade rather than attached from above. Its systems ride on the same truck and tracked hulls as everything else, so the antenna is what identifies them.",
    composition: [
      "Brigade EW company, protecting the formation and jamming tactical links",
      "District EW brigades with long-range jamming and direction-finding systems",
      "Counter-drone jamming, now pushed down to battalion and below",
    ],
    equipment: ["krasukha-4", "r-330zh-zhitel", "rb-531b-infauna", "borisoglebsk-2"],
    doctrineNote:
      "Its purpose is to break the link between the enemy's sensors and his guns — the same link the Russian system depends on for itself. That symmetry is why EW units are both high-value targets and heavily protected.",
    sort: 17,
  },

  {
    slug: "nbc-troops",
    parent: "special-troops",
    kind: "branch",
    name: "NBC Protection Troops",
    aka: "Voyska radiatsionnoy, khimicheskoy i biologicheskoy zashchity (RKhBZ)",
    category: null,
    echelon: null,
    icon: "nbc",
    strength: "An NBC protection company per brigade; regiments at district level",
    commander: null,
    summary:
      "Detection, decontamination and smoke. The arm also owns the heavy flamethrower systems, which is why a TOS-1A appearing in a sector is an NBC-troops asset rather than an artillery one despite looking like a rocket launcher.",
    composition: [
      "Brigade NBC protection company: reconnaissance, decontamination and smoke platoons",
      "District NBC protection regiments",
      "Heavy flamethrower units with the TOS family",
    ],
    equipment: ["rkhm-6", "tos-1a", "rpo-a-shmel"],
    doctrineNote:
      "The arm exists because the force still plans to fight on a battlefield where nuclear and chemical weapons have been used. Its routine peacetime work is smoke and decontamination, but the structure is sized for the harder case.",
    sort: 19,
  },
];
