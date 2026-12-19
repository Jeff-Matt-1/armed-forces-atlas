import type { EchelonCode, Formation } from "@/content/types";
import { allFormations, childrenOf, descendantsOf, getFormation, pathTo } from "@/lib/structure";

/**
 * Order-of-battle drills, over the brigade and everything beneath it.
 *
 * The ceiling is deliberate. Above a brigade the formations are too large to
 * hold as a picture, and the tree widens into arms of service rather than
 * units a reader will ever see on a map. Below it, every node is something
 * that exists on the ground.
 */
export const DRILL_ROOT = "motor-rifle-brigade";

const OPTIONS = 4;

/** Smallest to largest, so one echelon can be compared with another. */
const LADDER: EchelonCode[] = [
  "squad",
  "platoon",
  "company",
  "battalion",
  "regiment",
  "brigade",
  "division",
  "corps",
  "army",
  "front",
];

const rank = (echelon: EchelonCode | null) => (echelon ? LADDER.indexOf(echelon) : -1);

export type OrbatQuestion =
  | {
      kind: "missing-child";
      parent: Formation;
      /**
       * Every other child, in the order the structure pages list them, so the
       * row on screen is the formation's real order of battle rather than a
       * sample of it. A brigade drawn as four of its sixteen sub-units is not
       * recognisably a brigade, and a reader cannot reason about a shape that
       * was picked at random.
       */
      shown: Formation[];
      /** Where in `shown` the missing unit belongs. */
      gapIndex: number;
      answer: Formation;
      options: Formation[];
    }
  | { kind: "name-unit"; subject: Formation; answer: Formation; options: Formation[] }
  | { kind: "read-echelon"; subject: Formation; answer: EchelonCode; options: EchelonCode[] };

function shuffle<T>(input: T[], rng: () => number = Math.random): T[] {
  const out = [...input];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Every node the drill may touch: the brigade itself and all beneath it. */
export function drillPool(): Formation[] {
  const root = getFormation(DRILL_ROOT);
  return root ? [root, ...descendantsOf(DRILL_ROOT)] : [];
}

/**
 * How a symbol reads on the page: its arm and its size, and nothing else.
 *
 * Two units that share both are drawn identically, so offering them as
 * alternative answers to the same symbol would make the question unanswerable.
 * Every builder below de-duplicates on this.
 */
function look(f: Formation): string {
  return `${f.icon ?? "-"}/${f.echelon ?? "-"}`;
}

function distinctByLook(candidates: Formation[], against: Formation[], want: number): Formation[] {
  const taken = new Set(against.map(look));
  const out: Formation[] = [];
  for (const c of candidates) {
    if (taken.has(look(c))) continue;
    taken.add(look(c));
    out.push(c);
    if (out.length === want) break;
  }
  return out;
}

/**
 * A formation's tree with one child removed, and four symbols to fill it.
 *
 * A wrong answer has to be a unit that is not in this formation at all. It is
 * not enough for it to be absent from the row on screen: a tank company and a
 * mortar battery are both inside a motor rifle brigade, two levels down, so
 * offering either as the wrong answer to "what is missing from this brigade"
 * asks the reader to call a unit foreign when it is not. Everything beneath
 * the parent is therefore barred, not merely its direct children.
 *
 * At most one wrong answer per arm, which stops the giveaway pattern of three
 * parachute units beside one of something else, where the odd one out can be
 * picked without reading anything.
 */
export function missingChildQuestion(
  parent: Formation,
  rng: () => number = Math.random,
  hide?: string,
): OrbatQuestion | null {
  const children = childrenOf(parent.slug).filter((c) => c.icon);
  if (children.length < 3) return null;

  const answer = hide ? children.find((c) => c.slug === hide) : shuffle(children, rng)[0];
  if (!answer) return null;
  const gapIndex = children.indexOf(answer);
  const shown = children.filter((c) => c.slug !== answer.slug);

  // Barred: the formation itself, everything inside it, and the chain above it.
  const inside = new Set([
    parent.slug,
    ...descendantsOf(parent.slug).map((f) => f.slug),
    ...pathTo(parent.slug).map((f) => f.slug),
  ]);
  const candidates = shuffle(
    allFormations.filter(
      (f) =>
        f.icon &&
        f.echelon &&
        !inside.has(f.slug) &&
        // A unit the size of the parent, or larger, could never be under it,
        // so offering one is not a question worth asking.
        rank(f.echelon) < rank(parent.echelon),
    ),
    rng,
  );

  const takenLooks = new Set([answer, ...shown].map(look));
  const takenArms = new Set<string>();
  const wrong: Formation[] = [];
  for (const c of candidates) {
    if (takenLooks.has(look(c)) || takenArms.has(c.icon!)) continue;
    takenLooks.add(look(c));
    takenArms.add(c.icon!);
    wrong.push(c);
    if (wrong.length === OPTIONS - 1) break;
  }
  if (wrong.length < OPTIONS - 1) return null;

  return {
    kind: "missing-child",
    parent,
    shown,
    gapIndex,
    answer,
    options: shuffle([answer, ...wrong], rng),
  };
}

/** Every formation whose tree can carry an honest question. */
export function drillParents(): Formation[] {
  return drillPool().filter((p) => missingChildQuestion(p, () => 0) !== null);
}

/** A symbol, and four units it might be. */
export function nameUnitQuestion(
  subject: Formation,
  rng: () => number = Math.random,
): OrbatQuestion | null {
  if (!subject.icon) return null;
  const wrong = distinctByLook(
    shuffle(
      drillPool().filter((f) => f.icon && f.slug !== subject.slug),
      rng,
    ),
    [subject],
    OPTIONS - 1,
  );
  if (wrong.length < OPTIONS - 1) return null;
  return {
    kind: "name-unit",
    subject,
    answer: subject,
    options: shuffle([subject, ...wrong], rng),
  };
}

/**
 * A symbol, and four sizes it might be.
 *
 * Reading the amplifier is a separate skill from reading the icon, and the one
 * people get wrong: the difference between a company and a battalion is one
 * bar, and nothing about the icon hints at it.
 */
export function readEchelonQuestion(
  subject: Formation,
  rng: () => number = Math.random,
): OrbatQuestion | null {
  if (!subject.echelon || !subject.icon) return null;
  const ladder: EchelonCode[] = ["squad", "platoon", "company", "battalion", "regiment", "brigade"];
  const wrong = shuffle(
    ladder.filter((e) => e !== subject.echelon),
    rng,
  ).slice(0, OPTIONS - 1);
  if (wrong.length < OPTIONS - 1) return null;
  return {
    kind: "read-echelon",
    subject,
    answer: subject.echelon,
    options: shuffle([subject.echelon, ...wrong], rng),
  };
}

/**
 * A round of mixed questions.
 *
 * The tree questions come first in the weighting because they are the ones
 * that teach shape; the symbol questions exist so that a reader who cannot yet
 * read an amplifier is not simply stuck. Every child of every usable parent
 * gets its own tree question, so the round is drawn from the whole order of
 * battle rather than from two or three lucky draws.
 */
export function buildOrbatDrill(length = 10, rng: () => number = Math.random): OrbatQuestion[] {
  const tree = drillParents()
    .flatMap((p) => childrenOf(p.slug).map((c) => missingChildQuestion(p, rng, c.slug)))
    .filter((q): q is OrbatQuestion => q !== null);
  const symbols = shuffle(drillPool(), rng)
    .slice(0, 14)
    .flatMap((f) => [nameUnitQuestion(f, rng), readEchelonQuestion(f, rng)])
    .filter((q): q is OrbatQuestion => q !== null);

  const wantTree = Math.min(Math.ceil(length * 0.6), tree.length);
  return shuffle(
    [
      ...shuffle(tree, rng).slice(0, wantTree),
      ...shuffle(symbols, rng).slice(0, length - wantTree),
    ],
    rng,
  ).slice(0, length);
}
