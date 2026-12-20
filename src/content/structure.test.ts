import { describe, expect, test } from "bun:test";

import { items } from "@/content/russia";
import { ROOT_SLUG, formations } from "@/content/structure";
import { etTranslations } from "@/content/et";
import { localiseFormation } from "@/content/translations";
import { childrenOf, descendantsOf, getFormation, pathTo } from "@/lib/structure";

const slugs = new Set(formations.map((f) => f.slug));
const itemSlugs = new Set(items.map((i) => i.slug));

describe("force structure tree", () => {
  test("a count is only there when there is more than one of something", () => {
    // count is optional and absent means one, so a count of one is noise that
    // would draw a "stack" of a single symbol and append a pointless x1.
    const offenders = formations
      .filter((f) => f.count !== undefined && (!Number.isInteger(f.count) || f.count < 2))
      .map((f) => `${f.slug}: ${f.count}`);
    expect(offenders).toEqual([]);
  });

  test("only a sub-unit carries a count, since a count is of the parent's", () => {
    const offenders = formations
      .filter((f) => f.count !== undefined && (f.parent === null || f.kind !== "echelon"))
      .map((f) => f.slug);
    expect(offenders).toEqual([]);
  });

  test("the formations known to come in threes say so", () => {
    // Spot checks against the parents' own composition lines, so that losing
    // a count silently is a failure rather than a quietly wrong chart.
    for (const slug of ["motor-rifle-company", "motor-rifle-platoon", "tank-company"]) {
      expect(getFormation(slug)?.count).toBe(3);
    }
    expect(getFormation("sp-howitzer-battalion")?.count).toBe(2);
    expect(getFormation("mortar-battery")?.count).toBeUndefined();
  });

  test("slugs are unique", () => {
    const seen = new Set<string>();
    const duplicates = formations.filter((f) =>
      seen.has(f.slug) ? true : (seen.add(f.slug), false),
    );
    expect(duplicates.map((f) => f.slug)).toEqual([]);
  });

  /**
   * A node whose parent does not exist renders nowhere: it is reachable by URL
   * and invisible in the tree, which is the same silent failure an item
   * pointing at no block used to be.
   */
  test("every parent exists", () => {
    const orphans = formations.filter((f) => f.parent !== null && !slugs.has(f.parent));
    expect(orphans.map((f) => `${f.slug} -> ${f.parent}`)).toEqual([]);
  });

  test("exactly one node has no parent, and it is the declared root", () => {
    const roots = formations.filter((f) => f.parent === null);
    expect(roots.map((f) => f.slug)).toEqual([ROOT_SLUG]);
  });

  /**
   * pathTo walks upwards and would loop forever on a cycle. It guards itself
   * with a visited set, so a cycle would not hang the page — it would silently
   * truncate a breadcrumb instead. This is what actually catches it.
   */
  test("no node is its own ancestor", () => {
    const cyclic: string[] = [];
    for (const formation of formations) {
      const seen = new Set<string>();
      let current: string | null = formation.slug;
      while (current) {
        if (seen.has(current)) {
          cyclic.push(formation.slug);
          break;
        }
        seen.add(current);
        current = getFormation(current)?.parent ?? null;
      }
    }
    expect(cyclic).toEqual([]);
  });

  test("every node is reachable from the root", () => {
    const reachable = new Set([ROOT_SLUG, ...descendantsOf(ROOT_SLUG).map((f) => f.slug)]);
    const stranded = formations.filter((f) => !reachable.has(f.slug));
    expect(stranded.map((f) => f.slug)).toEqual([]);
  });

  /** A card links to its equipment, so a stale slug is a dead link. */
  test("every equipment reference names a real entry", () => {
    const dangling: string[] = [];
    for (const formation of formations) {
      for (const slug of formation.equipment) {
        if (!itemSlugs.has(slug)) dangling.push(`${formation.slug} -> ${slug}`);
      }
    }
    expect(dangling).toEqual([]);
  });

  test("every node carries a summary and a doctrinal note", () => {
    const bare = formations.filter((f) => !f.summary.trim() || !f.doctrineNote?.trim());
    expect(bare.map((f) => f.slug)).toEqual([]);
  });

  /**
   * A leaf with nothing in its composition is a dead end: the page shows a
   * name, a symbol and no answer to "what is in it". Nodes with children are
   * exempt, because their children are the answer.
   */
  test("a node with no children says what it contains", () => {
    const empty = formations.filter(
      (f) => childrenOf(f.slug).length === 0 && f.composition.length === 0,
    );
    expect(empty.map((f) => f.slug)).toEqual([]);
  });

  test("the ground chain reaches a squad", () => {
    const chain = pathTo("motor-rifle-squad").map((f) => f.slug);
    expect(chain[0]).toBe(ROOT_SLUG);
    expect(chain.at(-1)).toBe("motor-rifle-squad");
    expect(chain).toContain("motor-rifle-brigade");
    expect(chain).toContain("motor-rifle-battalion");
  });

  test("an echelon that draws a symbol names both its icon and its size", () => {
    const half = formations.filter((f) => f.kind === "echelon" && f.echelon && !f.icon);
    expect(half.map((f) => f.slug)).toEqual([]);
  });
});

describe("force structure translation", () => {
  test("every node is translated", () => {
    const missing = formations.filter((f) => !etTranslations.formations[f.slug]);
    expect(missing.map((f) => f.slug)).toEqual([]);
  });

  test("no translation key points at a node that does not exist", () => {
    expect(Object.keys(etTranslations.formations).filter((k) => !slugs.has(k))).toEqual([]);
  });

  test("localising to English returns the source untouched", () => {
    const formation = formations[0]!;
    expect(localiseFormation(formation, "en")).toBe(formation);
  });

  /**
   * The Russian transliteration is not translated — it is the same word in
   * both languages — so it must survive localisation rather than fall away.
   */
  test("a translated node keeps its transliteration, symbol and equipment", () => {
    const source = formations.find((f) => f.slug === "motor-rifle-squad")!;
    const et = localiseFormation(source, "et");
    expect(et.aka).toBe(source.aka);
    expect(et.icon).toBe(source.icon);
    expect(et.echelon).toBe(source.echelon);
    expect(et.equipment).toEqual(source.equipment);
    expect(et.name).not.toBe(source.name);
  });

  /** The standing rule for Estonian study text: no comma before "ja". */
  test("no Estonian line puts a comma before ja", () => {
    const offenders: string[] = [];
    for (const [slug, t] of Object.entries(etTranslations.formations)) {
      const lines = [
        t.name,
        t.summary,
        t.doctrineNote,
        t.strength,
        t.commander,
        ...(t.composition ?? []),
      ];
      for (const line of lines) {
        if (line && /,\s+ja\s/.test(line)) offenders.push(`${slug}: ${line.slice(0, 60)}`);
      }
    }
    expect(offenders).toEqual([]);
  });
});
