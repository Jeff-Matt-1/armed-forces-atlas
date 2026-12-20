// AUTO-AUTHORED CONTENT — open-source, public-source material only.
//
// The top of the tree: the Armed Forces, the services and independent arms
// that compose them, and the territorial commands that fight them.
import type { Formation } from "@/content/types";

export const topFormations: Formation[] = [
  {
    slug: "armed-forces",
    parent: null,
    kind: "echelon",
    name: "Armed Forces of the Russian Federation",
    aka: "Vooruzhonnye Sily (VS RF)",
    category: null,
    echelon: null,
    icon: "headquarters",
    strength: "About 1.5 million servicemen on the authorised establishment",
    commander:
      "The President as Supreme Commander-in-Chief, through the Chief of the General Staff",
    summary:
      "Everything the Ministry of Defence fields. It divides into three services, which are the Ground Forces, the Aerospace Forces and the Navy, and three independent arms that answer directly to the General Staff rather than to a service. Alongside them sits the rear and technical support structure that supplies the whole.",
    composition: [
      "Ministry of Defence — manning, procurement and budget",
      "General Staff — operational planning, intelligence and command in war",
      "Three services and three independent arms",
      "Five military districts, which hold operational command of the forces in their territory",
    ],
    equipment: [],
    doctrineNote:
      "Two chains run in parallel. A service raises, trains and equips its troops; a military district commands them in operations. Knowing which chain a formation is answering to tells you whether you are looking at an administrative fact or an operational one.",
    sort: 0,
  },

  {
    slug: "ground-forces",
    parent: "armed-forces",
    kind: "branch",
    name: "Ground Forces",
    aka: "Sukhoputnye voyska (SV)",
    category: null,
    echelon: null,
    icon: "combined-arms",
    strength: "Roughly 350,000 before 2022, expanded substantially since",
    commander: "General-Armii or General-Polkovnik as Commander-in-Chief",
    summary:
      "The largest service, and the one this block follows down to the squad. It is organised as arms of service rather than as a single infantry corps: motor rifle and tank troops manoeuvre, missile troops and artillery destroy, and a set of special troops make both possible. The Ground Forces train and equip these troops; the districts fight them.",
    composition: [
      "Combat arms: motor rifle troops, tank troops, missile troops and artillery, army air defence",
      "Special troops: reconnaissance, engineer, signal, electronic warfare, NBC protection",
      "Rear and technical support units at every echelon",
    ],
    equipment: ["t-90m", "bmp-3", "btr-82a", "2s19-msta-s"],
    doctrineNote:
      "Grau and Bartles describe the Ground Forces as an artillery army with a manoeuvre component. The order in which the arms are listed above is the order in which they matter: the motor rifle and tank troops exist to find and fix an enemy that the guns then destroy.",
    sort: 1,
  },

  {
    slug: "aerospace-forces",
    parent: "armed-forces",
    kind: "branch",
    name: "Aerospace Forces",
    aka: "Vozdushno-kosmicheskiye sily (VKS)",
    category: null,
    echelon: null,
    icon: "aviation",
    strength: "About 165,000",
    commander: "General-Polkovnik as Commander-in-Chief",
    summary:
      "Aircraft, strategic air defence and military space, merged into one service in 2015. Its combat aviation is grouped into air and air defence armies aligned with the military districts, so a district commander has air assets as well as ground ones.",
    composition: [
      "Air Force — fighter, strike, bomber, transport and army aviation",
      "Air and Missile Defence Troops — the S-300 and S-400 belt and the Moscow missile shield",
      "Space Forces — launch, satellite control and missile early warning",
    ],
    equipment: ["su-34", "su-35s", "mig-31", "tu-95ms", "s-400", "il-76"],
    doctrineNote:
      "Russian air power is used to reach what the guns cannot, not to win the battle on its own. That is why the strike aircraft outnumber the fighters, and why the heaviest aircraft are missile carriers that stay out of defended airspace.",
    sort: 2,
  },

  {
    slug: "navy",
    parent: "armed-forces",
    kind: "branch",
    name: "Navy",
    aka: "Voyenno-morskoy flot (VMF)",
    category: null,
    echelon: null,
    icon: "naval",
    strength: "About 150,000",
    commander: "Admiral as Commander-in-Chief",
    summary:
      "Four fleets and one flotilla: Northern, Pacific, Black Sea, Baltic and the Caspian Flotilla. Each is a joint command in its own right, with surface ships, submarines, aviation and ground troops of its own, which is why a naval infantry brigade is a naval formation rather than a Ground Forces one.",
    composition: [
      "Surface forces, submarine forces and naval aviation",
      "Coastal troops: naval infantry and coastal missile and artillery troops",
      "Northern Fleet, Pacific Fleet, Black Sea Fleet, Baltic Fleet, Caspian Flotilla",
    ],
    equipment: ["borei", "akula", "admiral-gorshkov", "steregushchiy", "bastion-p"],
    doctrineNote:
      "The fleets carry two things that matter beyond the sea: the survivable half of the nuclear deterrent in the ballistic missile submarines, and a land-attack cruise missile capability that even small corvettes now hold.",
    sort: 3,
  },

  {
    slug: "strategic-rocket-forces",
    parent: "armed-forces",
    kind: "branch",
    name: "Strategic Rocket Forces",
    aka: "Raketnye voyska strategicheskogo naznacheniya (RVSN)",
    category: null,
    echelon: null,
    icon: "missile",
    strength: "About 50,000",
    commander: "General-Polkovnik as Commander",
    summary:
      "The land-based half of the nuclear triad, and an independent arm rather than a service. It is the one part of the Armed Forces that a military district commander has no authority over: release runs from the President through the General Staff and nowhere else.",
    composition: [
      "Three missile armies, at Vladimir, Orenburg and Omsk",
      "Missile divisions under each army, silo-based or road-mobile",
      "Missile regiments as the firing units",
    ],
    equipment: ["topol-m"],
    doctrineNote:
      "Everything about its structure follows from survivability. Road-mobile regiments disperse into forest positions on warning, and the silo fields sit deep inland, so counting launchers at a garrison tells you very little about what is deployed.",
    sort: 4,
  },

  {
    slug: "airborne-forces",
    parent: "armed-forces",
    kind: "branch",
    name: "Airborne Troops",
    aka: "Vozdushno-desantnye voyska (VDV)",
    category: null,
    echelon: null,
    icon: "airborne",
    strength: "About 60,000",
    commander: "General-Polkovnik as Commander",
    summary:
      "An independent arm held as the General Staff's own reserve, not a part of the Ground Forces. It kept the division and regiment structure through the reforms that converted the Ground Forces to brigades, and it is the only arm whose vehicles are built light enough to be dropped by parachute.",
    composition: [
      "Airborne and air assault divisions, each of three manoeuvre regiments",
      "Separate air assault brigades",
      "An artillery brigade, a signal brigade and specialist regiments under the headquarters",
    ],
    equipment: ["bmd-4m", "bmd-2", "btr-mdm-rakushka", "2s9-nona-s", "2s25-sprut-sd"],
    doctrineNote:
      "Since 2022 the VDV has been used overwhelmingly as assault infantry rather than as a parachute force. The structure still assumes the airborne role, which is why its vehicles are thin-skinned and its artillery is light, and that mismatch is the first thing to note when you find a VDV unit in a ground fight.",
    sort: 5,
  },

  {
    slug: "unmanned-systems-forces",
    parent: "armed-forces",
    kind: "branch",
    name: "Unmanned Systems Troops",
    aka: "Voyska bespilotnykh sistem (VBS)",
    category: null,
    echelon: null,
    icon: "uav",
    strength: "Being raised; recruitment targets run into the tens of thousands",
    commander: "General-Polkovnik as Commander",
    summary:
      "The newest arm, announced in November 2025 and still being formed. It was created to pull drone units out of the improvised arrangements each formation had built for itself and give them one set of standards, one career path and one procurement chain.",
    composition: [
      "Separate unmanned systems brigades under the military districts",
      "Unmanned systems regiments at army level and battalions below that",
      "The Rubicon centre, which develops tactics and trains crews",
    ],
    equipment: ["lancet", "orlan-10", "forpost"],
    doctrineNote:
      "Its existence is the clearest admission that the reconnaissance-fires loop has moved from vehicles and radars to small airframes. Treat a drone unit's arrival in a sector the way you would treat an artillery reconnaissance battery: it is the sensor half of a strike.",
    sort: 6,
  },

  {
    slug: "mto",
    parent: "armed-forces",
    kind: "branch",
    name: "Material-Technical Support",
    aka: "Materialno-tekhnicheskoye obespecheniye (MTO)",
    category: null,
    echelon: null,
    icon: "logistics",
    strength: "Not published; present at every echelon from army to battalion",
    commander: "A Deputy Minister of Defence, with a deputy commander for MTO at each echelon",
    summary:
      "Supply, transport, maintenance, fuel and medical support, gathered under one deputy minister in 2010. It is not a service, but it owns a chain of brigades and battalions that reaches from the central depots down to the platoon that carries a battalion's ammunition.",
    composition: [
      "MTO brigades at combined arms army level",
      "MTO battalions and repair companies in each manoeuvre brigade",
      "Railway troops, pipeline troops and road-commandant units",
    ],
    equipment: ["kamaz-5350", "ural-4320", "kamaz-63501", "linza"],
    doctrineNote:
      "Russian formations carry limited organic lift and lean heavily on rail, so the distance from a railhead is a real limit on how far a grouping can fight. Counting fuel and ammunition vehicles is one of the few ways to estimate that reach from the outside.",
    sort: 7,
  },

  {
    slug: "military-district",
    parent: "armed-forces",
    count: 5,
    kind: "echelon",
    name: "Military District",
    aka: "Voyennyy okrug (VO)",
    category: "obyedineniye",
    echelon: "front",
    icon: "headquarters",
    strength: "Several armies, typically 100,000 or more",
    commander: "General-Polkovnik",
    summary:
      "The territorial joint command, and the level at which the Armed Forces are actually commanded. There are five — Moscow, Leningrad, Southern, Central and Eastern — after the Western district was split back into Moscow and Leningrad in 2024. A district commands the ground, air and, where relevant, naval forces in its area; it does not command the Strategic Rocket Forces.",
    composition: [
      "Combined arms armies and army corps",
      "An air and air defence army from the Aerospace Forces",
      "District-level artillery, air defence, engineer, NBC, signal and unmanned systems brigades",
    ],
    equipment: [],
    doctrineNote:
      "In war a district headquarters becomes the staff of a front. The wartime groupings used in Ukraine — Sever, Zapad, Yug, Tsentr, Vostok and Dnepr — are formed on district headquarters and draw units across district boundaries, which is why a unit's district says where it was raised and not where it is fighting.",
    sort: 8,
  },
];
