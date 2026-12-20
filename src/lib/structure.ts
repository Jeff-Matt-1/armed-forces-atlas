import { ROOT_SLUG, formations as rawFormations } from "@/content/structure";
import { localiseFormation } from "@/content/translations";
import type { Formation } from "@/content/types";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";

export type { Formation };
export { ROOT_SLUG };

const sorted: Formation[] = [...rawFormations].sort((a, b) => a.sort - b.sort);

/**
 * Live binding, for the same reason `src/lib/content.ts` uses one: switching
 * language has to reach every reader without each of them knowing that
 * translation exists.
 */
export let allFormations: Formation[] = sorted;

let currentLocale: Locale = DEFAULT_LOCALE;

export function setStructureLocale(locale: Locale): void {
  if (locale === currentLocale) return;
  currentLocale = locale;
  allFormations = sorted.map((f) => localiseFormation(f, locale));
}

export function getFormation(slug: string): Formation | undefined {
  return allFormations.find((f) => f.slug === slug);
}

/** A node's children, in declared order. */
export function childrenOf(slug: string): Formation[] {
  return allFormations.filter((f) => f.parent === slug);
}

/**
 * Children split by the question they answer. A level of a force has two kinds
 * of content — the formations beneath it and the arms that serve in it — and
 * listing them together is what makes most published orbats unreadable.
 */
/**
 * A unit's name with the number of them the parent holds.
 *
 * The stacked symbol says "more than one" at a glance, which is the thing a
 * single symbol got wrong. It cannot say five: three shapes is as many as the
 * eye reads without counting, so the figure itself goes on the name.
 */
export function withCount(formation: Formation): string {
  return formation.count && formation.count > 1
    ? `${formation.name} \u00d7${formation.count}`
    : formation.name;
}

export function groupedChildren(slug: string): {
  echelons: Formation[];
  branches: Formation[];
  concepts: Formation[];
} {
  const children = childrenOf(slug);
  return {
    echelons: children.filter((f) => f.kind === "echelon"),
    branches: children.filter((f) => f.kind === "branch"),
    concepts: children.filter((f) => f.kind === "concept"),
  };
}

/**
 * The chain from the root down to and including this node.
 *
 * Walks upwards and reverses. The visited set is not defensive tidiness: a
 * parent cycle introduced by a typo would otherwise hang the render rather
 * than fail a test, and a hanging page is far harder to diagnose.
 */
export function pathTo(slug: string): Formation[] {
  const chain: Formation[] = [];
  const seen = new Set<string>();
  let current = getFormation(slug);
  while (current && !seen.has(current.slug)) {
    seen.add(current.slug);
    chain.push(current);
    current = current.parent ? getFormation(current.parent) : undefined;
  }
  return chain.reverse();
}

/** Every node beneath this one, depth first, excluding the node itself. */
export function descendantsOf(slug: string): Formation[] {
  const out: Formation[] = [];
  const walk = (parent: string) => {
    for (const child of childrenOf(parent)) {
      out.push(child);
      walk(child.slug);
    }
  };
  walk(slug);
  return out;
}

/** How deep a node sits, with the root at zero. */
export function depthOf(slug: string): number {
  return Math.max(0, pathTo(slug).length - 1);
}
