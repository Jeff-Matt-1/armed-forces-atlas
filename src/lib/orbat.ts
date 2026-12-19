import type { EchelonCode, Formation } from "@/content/types";
import { childrenOf, descendantsOf, getFormation } from "@/lib/structure";

/**
 * Order-of-battle drills, over the brigade and everything beneath it.
 *
 * The ceiling is deliberate. Above a brigade the formations are too large to
 * hold as a picture, and the tree widens into arms of service rather than
 * units a reader will ever see on a map. Below it, every node is something
 * that exists on the ground.
 */
export const DRILL_ROOT = "motor-rifle-brigade";

/**
 * A brigade has sixteen children. Showing them all makes a wall rather than a
 * tree, and on a phone it pushes the symbols to tap on below the fold.
 */
const MAX_SIBLINGS = 4;
const OPTIONS = 4;

export type OrbatQuestion =
  | {
      kind: "missing-child";
      parent: Formation;
      /** The siblings on display, with the gap already cut out of them. */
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
 * The distractors are drawn from elsewhere in the tree rather than invented,
 * so every option is a unit that genuinely exists — the question is whether it
 * belongs *here*, which is the thing worth knowing.
 */
export function missingChildQuestion(
  parent: Formation,
  rng: () => number = Math.random,
): OrbatQuestion | null {
  const children = childrenOf(parent.slug).filter((c) => c.icon);
  if (children.length < 3) return null;

  const answer = shuffle(children, rng)[0]!;
  const siblings = shuffle(
    children.filter((c) => c.slug !== answer.slug),
    rng,
  ).slice(0, MAX_SIBLINGS);

  // Distractors must not be children of this parent -- one of those would be a
  // second correct answer -- and must not look like the answer or each other.
  const elsewhere = shuffle(
    drillPool().filter(
      (f) => f.icon && f.slug !== parent.slug && !children.some((c) => c.slug === f.slug),
    ),
    rng,
  );
  const sameSize = elsewhere.filter((f) => f.echelon === answer.echelon);
  const wrong = distinctByLook([...sameSize, ...elsewhere], [answer, ...siblings], OPTIONS - 1);
  if (wrong.length < OPTIONS - 1) return null;

  const shown = [...siblings];
  const gapIndex = Math.floor(rng() * (shown.length + 1));
  return {
    kind: "missing-child",
    parent,
    shown,
    gapIndex,
    answer,
    options: shuffle([answer, ...wrong], rng),
  };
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
 * read an amplifier is not simply stuck.
 */
export function buildOrbatDrill(length = 10, rng: () => number = Math.random): OrbatQuestion[] {
  const pool = drillPool();
  const parents = pool.filter((f) => childrenOf(f.slug).filter((c) => c.icon).length >= 3);

  const tree = parents
    .flatMap((p) => [missingChildQuestion(p, rng), missingChildQuestion(p, rng)])
    .filter((q): q is OrbatQuestion => q !== null);
  const symbols = shuffle(pool, rng)
    .slice(0, 12)
    .flatMap((f) => [nameUnitQuestion(f, rng), readEchelonQuestion(f, rng)])
    .filter((q): q is OrbatQuestion => q !== null);

  const wantTree = Math.ceil(length * 0.6);
  return shuffle(
    [
      ...shuffle(tree, rng).slice(0, wantTree),
      ...shuffle(symbols, rng).slice(0, length - wantTree),
    ],
    rng,
  ).slice(0, length);
}
