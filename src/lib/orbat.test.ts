import { describe, expect, test } from "bun:test";

import { DRILL_ROOT, buildOrbatDrill, drillPool, missingChildQuestion } from "@/lib/orbat";
import { childrenOf, descendantsOf, getFormation } from "@/lib/structure";

/**
 * A fixed generator, so a failure here is a fault in the drill rather than an
 * unlucky shuffle. The questions are generated many times over to cover the
 * branches a single draw would miss.
 */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const look = (f: { icon: string | null; echelon: string | null }) => `${f.icon}/${f.echelon}`;

describe("order of battle drill", () => {
  test("the pool is the brigade and everything below it, and nothing above", () => {
    const pool = drillPool();
    const below = new Set([DRILL_ROOT, ...descendantsOf(DRILL_ROOT).map((f) => f.slug)]);
    expect(pool.map((f) => f.slug).filter((s) => !below.has(s))).toEqual([]);
    expect(pool.length).toBeGreaterThan(20);
  });

  test("a tree question has exactly one option that belongs to the parent", () => {
    const parents = drillPool().filter((f) => childrenOf(f.slug).filter((c) => c.icon).length >= 3);
    expect(parents.length).toBeGreaterThan(0);

    for (const parent of parents) {
      const kids = new Set(childrenOf(parent.slug).map((c) => c.slug));
      for (let seed = 1; seed <= 40; seed++) {
        const q = missingChildQuestion(parent, seeded(seed));
        expect(q).not.toBeNull();
        if (q?.kind !== "missing-child") continue;

        const belong = q.options.filter((o) => kids.has(o.slug));
        expect({ parent: parent.slug, seed, belong: belong.map((o) => o.slug) }).toEqual({
          parent: parent.slug,
          seed,
          belong: [q.answer.slug],
        });
      }
    }
  });

  test("no two options in a tree question are drawn the same", () => {
    // Two units with the same icon and the same size are the same picture, so
    // offering both would leave the question with no single answer.
    const parents = drillPool().filter((f) => childrenOf(f.slug).filter((c) => c.icon).length >= 3);
    for (const parent of parents) {
      for (let seed = 1; seed <= 40; seed++) {
        const q = missingChildQuestion(parent, seeded(seed));
        if (q?.kind !== "missing-child") continue;
        const looks = q.options.map(look);
        expect(new Set(looks).size).toBe(looks.length);
        // The answer must not be drawn like a sibling already on display.
        expect(q.shown.map(look)).not.toContain(look(q.answer));
      }
    }
  });

  test("the gap sits inside the row of siblings", () => {
    const parent = getFormation(DRILL_ROOT)!;
    for (let seed = 1; seed <= 40; seed++) {
      const q = missingChildQuestion(parent, seeded(seed));
      if (q?.kind !== "missing-child") continue;
      expect(q.gapIndex).toBeGreaterThanOrEqual(0);
      expect(q.gapIndex).toBeLessThanOrEqual(q.shown.length);
      expect(q.shown.map((s) => s.slug)).not.toContain(q.answer.slug);
    }
  });

  test("a round is the length asked for, and every question is answerable", () => {
    for (let seed = 1; seed <= 25; seed++) {
      const round = buildOrbatDrill(10, seeded(seed));
      expect(round.length).toBe(10);
      for (const q of round) {
        if (q.kind === "read-echelon") {
          expect(q.options).toContain(q.answer);
          expect(new Set(q.options).size).toBe(4);
        } else {
          expect(q.options.map((o) => o.slug)).toContain(q.answer.slug);
          expect(new Set(q.options.map((o) => o.slug)).size).toBe(4);
          expect(new Set(q.options.map(look)).size).toBe(4);
        }
      }
    }
  });

  test("a round leans on the tree questions rather than the symbol ones", () => {
    const round = buildOrbatDrill(10, seeded(7));
    const tree = round.filter((q) => q.kind === "missing-child");
    expect(tree.length).toBeGreaterThanOrEqual(5);
  });
});
