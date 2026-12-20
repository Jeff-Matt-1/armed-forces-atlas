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
  | {
      kind: "odd-one-out";
      parent: Formation;
      /** Three units that really are directly under the parent. */
      inside: Formation[];
      /** The unit that is in no part of the formation, and where it does sit. */
      answer: Formation;
      home: Formation | null;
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
 * Every unit that is genuinely not in this formation.
 *
 * Not the formation itself, not anywhere beneath it, not in the chain above
 * it, and smaller than it. Absence from the row on screen is not enough: a
 * tank company and a mortar battery both sit inside a motor rifle brigade, two
 * levels down, so calling either of them foreign to the brigade would be a lie.
 * The whole subtree is therefore barred, not merely the direct children. The
 * size bar is there because nothing as large as the parent could sit under it
 * anyway, so offering one asks nothing.
 */
export function outsidersOf(parent: Formation): Formation[] {
  const inside = new Set([
    parent.slug,
    ...descendantsOf(parent.slug).map((f) => f.slug),
    ...pathTo(parent.slug).map((f) => f.slug),
  ]);
  return allFormations.filter(
    (f) => f.icon && f.echelon && !inside.has(f.slug) && rank(f.echelon) < rank(parent.echelon),
  );
}

/**
 * A formation's tree with one child removed, and four symbols to fill it.
 *
 * A wrong answer has to be a unit that is not in this formation at all, which
 * is what `outsidersOf` decides.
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

  const candidates = shuffle(outsidersOf(parent), rng);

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

/**
 * Every formation whose tree can carry an honest question.
 *
 * Asked of every child rather than of one draw: which child is hidden decides
 * which symbol the distractors may not reuse, so a formation that fails for
 * one of its sub-units can still be asked about the rest, and `buildOrbatDrill`
 * does exactly that.
 */
export function drillParents(): Formation[] {
  return drillPool().filter((p) =>
    childrenOf(p.slug).some((c) => missingChildQuestion(p, () => 0, c.slug) !== null),
  );
}

/**
 * A formation, and four symbols of which exactly one is not part of it.
 *
 * This is the brigade's question. A brigade cannot carry a tree question
 * honestly: outside its own subtree only six units are smaller than it and
 * five of those are parachute, so three wrong answers of distinct arms cannot
 * be found, and `missingChildQuestion` rightly gives up. Asked the other way
 * round a single outsider is enough, and the knowledge tested is the same one
 * — which arms a motor rifle brigade actually fields.
 *
 * The three insiders are its own direct sub-units, so "part of" has exactly
 * one reading. The outsider comes from `outsidersOf`, so it is foreign to the
 * whole subtree rather than merely to the three shown, and it is smaller than
 * the parent, so the amplifier alone never gives the answer away.
 */
export function oddOneOutQuestion(
  parent: Formation,
  rng: () => number = Math.random,
  outsider?: string,
): OrbatQuestion | null {
  const children = childrenOf(parent.slug).filter((c) => c.icon && c.echelon);
  if (children.length < OPTIONS - 1) return null;

  const pool = outsidersOf(parent);
  const foreign = outsider ? pool.find((f) => f.slug === outsider) : shuffle(pool, rng)[0];
  if (!foreign) return null;

  const inside = distinctByLook(shuffle(children, rng), [foreign], OPTIONS - 1);
  if (inside.length < OPTIONS - 1) return null;

  return {
    kind: "odd-one-out",
    parent,
    inside,
    answer: foreign,
    // Where it does sit, which is the thing worth saying once it is found.
    home: foreign.parent ? (getFormation(foreign.parent) ?? null) : null,
    options: shuffle([foreign, ...inside], rng),
  };
}

/** Every formation whose membership can be asked about, by the same rule. */
export function membershipParents(): Formation[] {
  return drillPool().filter((p) =>
    outsidersOf(p).some((f) => oddOneOutQuestion(p, () => 0, f.slug) !== null),
  );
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

/** Every tree question there is: one per child of every parent that can carry them. */
function everyTreeQuestion(rng: () => number): OrbatQuestion[] {
  return drillParents()
    .flatMap((p) => childrenOf(p.slug).map((c) => missingChildQuestion(p, rng, c.slug)))
    .filter((q): q is OrbatQuestion => q !== null);
}

/** Every membership question there is: one per outsider of every usable parent. */
function everyMembershipQuestion(rng: () => number): OrbatQuestion[] {
  return membershipParents()
    .flatMap((p) => outsidersOf(p).map((f) => oddOneOutQuestion(p, rng, f.slug)))
    .filter((q): q is OrbatQuestion => q !== null);
}

/**
 * A round of mixed questions: four parts tree, three parts membership, the
 * rest symbols.
 *
 * The structure questions carry the block, because they are the ones that
 * teach shape. The symbol questions are there so that a reader who cannot yet
 * read an amplifier is not simply stuck. Each family is drawn from every
 * question it can put rather than from two or three lucky draws.
 */
export function buildOrbatDrill(length = 10, rng: () => number = Math.random): OrbatQuestion[] {
  const tree = everyTreeQuestion(rng);
  const membership = everyMembershipQuestion(rng);
  const symbols = shuffle(drillPool(), rng)
    .slice(0, 14)
    .flatMap((f) => [nameUnitQuestion(f, rng), readEchelonQuestion(f, rng)])
    .filter((q): q is OrbatQuestion => q !== null);

  // One of the brigade's own questions always makes the round. It is the root
  // of the block and the one level that cannot carry a tree question, so
  // leaving it to chance would mean half of all rounds never mentioned it.
  const atRoot = (q: OrbatQuestion) => q.kind === "odd-one-out" && q.parent.slug === DRILL_ROOT;
  const wantMembership = Math.min(Math.round(length * 0.3), membership.length);
  const structure = [
    ...shuffle(tree, rng).slice(0, Math.min(Math.round(length * 0.4), tree.length)),
    ...[
      ...shuffle(membership.filter(atRoot), rng).slice(0, 1),
      ...shuffle(
        membership.filter((q) => !atRoot(q)),
        rng,
      ),
    ].slice(0, wantMembership),
  ];

  return shuffle(
    [...structure, ...shuffle(symbols, rng).slice(0, Math.max(0, length - structure.length))],
    rng,
  ).slice(0, length);
}
