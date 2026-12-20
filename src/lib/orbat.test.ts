import { describe, expect, test } from "bun:test";

import {
  DRILL_ROOT,
  buildOrbatDrill,
  drillParents,
  drillPool,
  membershipParents,
  missingChildQuestion,
  oddOneOutQuestion,
  outsidersOf,
} from "@/lib/orbat";
import { childrenOf, descendantsOf, pathTo } from "@/lib/structure";

const look = (f: { icon: string | null; echelon: string | null }) => `${f.icon}/${f.echelon}`;

const LADDER = [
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

/** Every tree question the drill can put, one per child of every usable parent. */
function everyTreeQuestion() {
  return drillParents().flatMap((p) =>
    childrenOf(p.slug)
      .map((c) => missingChildQuestion(p, Math.random, c.slug))
      .filter((q) => q?.kind === "missing-child")
      .map((q) => ({
        parent: p,
        q: q as Extract<NonNullable<typeof q>, { kind: "missing-child" }>,
      })),
  );
}

/** Every membership question the drill can put, one per outsider of every usable parent. */
function everyMembershipQuestion() {
  return membershipParents().flatMap((p) =>
    outsidersOf(p)
      .map((f) => oddOneOutQuestion(p, Math.random, f.slug))
      .filter((q) => q?.kind === "odd-one-out")
      .map((q) => ({
        parent: p,
        q: q as Extract<NonNullable<typeof q>, { kind: "odd-one-out" }>,
      })),
  );
}

describe("order of battle drill", () => {
  test("the pool is the brigade and everything below it, and nothing above", () => {
    const below = new Set([DRILL_ROOT, ...descendantsOf(DRILL_ROOT).map((f) => f.slug)]);
    expect(
      drillPool()
        .map((f) => f.slug)
        .filter((s) => !below.has(s)),
    ).toEqual([]);
  });

  test("the drill can put a tree question at all", () => {
    expect(drillParents().length).toBeGreaterThan(0);
    expect(everyTreeQuestion().length).toBeGreaterThan(8);
  });

  test("no wrong answer is a unit that sits inside the formation", () => {
    // Not merely absent from the row: absent from the formation. A tank
    // company is two levels inside a motor rifle brigade, so it is never a
    // thing the brigade is missing.
    for (const { parent, q } of everyTreeQuestion()) {
      const inside = new Set([parent.slug, ...descendantsOf(parent.slug).map((f) => f.slug)]);
      const offenders = q.options.filter((o) => o.slug !== q.answer.slug && inside.has(o.slug));
      expect({
        parent: parent.slug,
        hidden: q.answer.slug,
        offenders: offenders.map((o) => o.slug),
      }).toEqual({ parent: parent.slug, hidden: q.answer.slug, offenders: [] });
    }
  });

  test("exactly one option belongs directly under the parent", () => {
    for (const { parent, q } of everyTreeQuestion()) {
      const kids = new Set(childrenOf(parent.slug).map((c) => c.slug));
      expect(q.options.filter((o) => kids.has(o.slug)).map((o) => o.slug)).toEqual([q.answer.slug]);
    }
  });

  test("no wrong answer is as large as the formation it is offered to", () => {
    for (const { parent, q } of everyTreeQuestion()) {
      for (const o of q.options) {
        expect(LADDER.indexOf(o.echelon!)).toBeLessThan(LADDER.indexOf(parent.echelon!));
      }
    }
  });

  test("the wrong answers are not all the same arm", () => {
    // Three parachute units beside one of something else answers itself.
    for (const { q } of everyTreeQuestion()) {
      const wrongArms = q.options.filter((o) => o.slug !== q.answer.slug).map((o) => o.icon);
      expect(new Set(wrongArms).size).toBe(wrongArms.length);
    }
  });

  test("no two options are drawn the same", () => {
    for (const { q } of everyTreeQuestion()) {
      const looks = q.options.map(look);
      expect(new Set(looks).size).toBe(looks.length);
      expect(q.shown.map(look)).not.toContain(look(q.answer));
    }
  });

  test("the row is the whole formation, in the order the structure pages use", () => {
    // A brigade drawn as a handful of its sub-units is not a brigade, and a
    // reader cannot reason about a shape that was sampled at random.
    for (const { parent, q } of everyTreeQuestion()) {
      const all = childrenOf(parent.slug).filter((c) => c.icon);
      const rebuilt = [...q.shown];
      rebuilt.splice(q.gapIndex, 0, q.answer);
      expect(rebuilt.map((f) => f.slug)).toEqual(all.map((f) => f.slug));
    }
  });

  test("the brigade carries the membership question the tree question cannot", () => {
    // The whole reason this kind exists: outside the brigade only six units
    // are smaller than it and five are parachute, so three wrong answers of
    // distinct arms cannot be found and the tree question rightly gives up.
    expect(drillParents().map((p) => p.slug)).not.toContain(DRILL_ROOT);
    expect(membershipParents().map((p) => p.slug)).toContain(DRILL_ROOT);
  });

  test("exactly one membership option is foreign to the formation", () => {
    for (const { parent, q } of everyMembershipQuestion()) {
      const inside = new Set([
        parent.slug,
        ...descendantsOf(parent.slug).map((f) => f.slug),
        ...pathTo(parent.slug).map((f) => f.slug),
      ]);
      const foreign = q.options.filter((o) => !inside.has(o.slug));
      expect(foreign.map((o) => o.slug)).toEqual([q.answer.slug]);
    }
  });

  test("the three that belong are the formation's own sub-units", () => {
    for (const { parent, q } of everyMembershipQuestion()) {
      const kids = new Set(childrenOf(parent.slug).map((c) => c.slug));
      expect(q.inside.length).toBe(3);
      expect(q.inside.filter((f) => !kids.has(f.slug))).toEqual([]);
    }
  });

  test("no membership answer can be had from the amplifier alone", () => {
    // A unit larger than the formation would be the odd one out on size, with
    // no need to know which arms the formation fields.
    for (const { parent, q } of everyMembershipQuestion()) {
      for (const o of q.options) {
        expect(LADDER.indexOf(o.echelon!)).toBeLessThan(LADDER.indexOf(parent.echelon!));
      }
    }
  });

  test("no two membership options are drawn the same", () => {
    for (const { q } of everyMembershipQuestion()) {
      const looks = q.options.map(look);
      expect(new Set(looks).size).toBe(looks.length);
    }
  });

  test("the outsider is shown where it really sits", () => {
    for (const { q } of everyMembershipQuestion()) {
      expect(q.home?.slug ?? null).toBe(q.answer.parent);
    }
  });

  test("a round is the length asked for, and every question is answerable", () => {
    for (let i = 0; i < 25; i++) {
      const round = buildOrbatDrill(10);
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

  test("a round leans on the structure questions rather than the symbol ones", () => {
    for (let i = 0; i < 25; i++) {
      const round = buildOrbatDrill(10);
      const structure = round.filter((q) => q.kind === "missing-child" || q.kind === "odd-one-out");
      expect(structure.length).toBeGreaterThanOrEqual(7);
      // The brigade is the root of the block and the one level that cannot
      // carry a tree question, so every round has to reach it somehow.
      expect(round.some((q) => q.kind === "odd-one-out" && q.parent.slug === DRILL_ROOT)).toBe(
        true,
      );
    }
  });
});
