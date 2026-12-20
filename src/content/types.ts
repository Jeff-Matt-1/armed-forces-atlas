/**
 * Content model for the study material.
 *
 * Lives apart from the entry data so per-block item files can import the types
 * without a circular dependency on the module that aggregates them.
 */

export type Block = {
  slug: string;
  ordinal: number;
  title: string;
  subtitle: string | null;
  brief: string | null;
  doctrineNote: string | null;
  status: "ready" | "wip";
  /**
   * Items in this block form a meaningful sequence — rank seniority — so the
   * exam can ask ordering questions that the recognition types cannot cover.
   * Ranks carry no armament and only two placements, so without this its exam
   * would lean entirely on designation questions.
   */
  ordered?: boolean;
  /**
   * How this block's imagery should sit in its frame. Vehicle photographs are
   * landscape and fill the 16:9 slots, but rank insignia are tall portrait
   * shoulder boards — cropping those to fill would cut away the stars and
   * stripes that identify the rank.
   */
  imageFit?: "cover" | "contain";
};

export type Item = {
  slug: string;
  blockSlug: string;
  name: string;
  aka: string | null;
  imageUrl: string | null;
  /** Overrides the block's fit, for a photograph the block's crop would spoil. */
  imageFit?: "cover" | "contain";
  imageCredit: string | null;
  imagePage: string | null;
  armament: string | null;
  rangeText: string | null;
  /** 3–5 short "what to look at" points. Recognition before specification. */
  cues: string[];
  /** Where the thing actually sits in the force. One or more. */
  placements: string[];
  doctrineNote: string | null;
  crew: string | null;
  service: string | null;
  sort: number;
};

/**
 * Where a thing sits in the Russian classification of echelons. The words are
 * not interchangeable with the English ones: a Russian "unit" is a regiment or
 * a separate battalion, a brigade is a "formation", and anything from battalion
 * down is a "subunit" that cannot sustain itself alone.
 */
export type FormationCategory = "obyedineniye" | "soyedineniye" | "chast" | "podrazdeleniye";

/** The amplifier drawn above a unit symbol, which is what states its size. */
export type EchelonCode =
  | "squad"
  | "platoon"
  | "company"
  | "battalion"
  | "regiment"
  | "brigade"
  | "division"
  | "corps"
  | "army"
  | "front";

/** The icon drawn inside the symbol frame, which is what states its arm. */
/**
 * The credit an item carries when its picture is a drawing made for this app
 * rather than a photograph taken by someone else.
 *
 * Every other item links back to the page its photograph came from, and a test
 * enforces that. A drawing has no such page: the credit is the whole provenance.
 */
export const OWN_DRAWING_CREDIT = "Line drawing — Armed Forces Atlas";

export type UnitIcon =
  | "infantry"
  | "motor-rifle"
  | "armour"
  | "artillery"
  | "rocket-artillery"
  | "air-defence"
  | "recon"
  | "engineer"
  | "signal"
  | "ew"
  | "nbc"
  | "antitank"
  | "grenade-launcher"
  | "sniper"
  | "medical"
  | "maintenance"
  | "logistics"
  | "submarine"
  | "airborne"
  | "air-assault"
  | "aviation"
  | "naval"
  | "missile"
  | "uav"
  | "combined-arms"
  | "headquarters";

/**
 * A node of the force-structure tree.
 *
 * Children are found by their `parent`, so the tree is declared once and read
 * in both directions. `kind` splits a node's children into the two questions a
 * reader asks at every level: what is this made of, and what arms serve in it.
 * Mixing the two in one list is what makes most published orbats unreadable.
 */
export type Formation = {
  slug: string;
  parent: string | null;
  kind: "echelon" | "branch" | "concept";
  name: string;
  /** The Russian name in English transliteration, with its abbreviation. */
  aka: string | null;
  category: FormationCategory | null;
  echelon: EchelonCode | null;
  icon: UnitIcon | null;
  /** Personnel, as an order of magnitude rather than a table of organisation. */
  strength: string | null;
  /** The rank that normally holds the command. */
  commander: string | null;
  summary: string;
  /** What it contains that is not itself a node — roles, attached subunits. */
  composition: string[];
  /**
   * How many of this unit the parent holds, where it holds more than one.
   *
   * Absent means one. A battalion has three motor rifle companies, and one
   * symbol on a chart says the opposite of that, so the symbol is drawn as a
   * stack and the name carries the number.
   */
  count?: number;
  /** Slugs of recognition entries fielded here, which link back to their cards. */
  equipment: string[];
  doctrineNote: string | null;
  sort: number;
};
