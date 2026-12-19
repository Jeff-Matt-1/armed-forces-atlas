import { branchFormations } from "@/content/structure/branches";
import { groundFormations } from "@/content/structure/ground";
import { otherFormations } from "@/content/structure/other";
import { topFormations } from "@/content/structure/top";
import type { Formation } from "@/content/types";

export type { Formation } from "@/content/types";

/**
 * The force-structure tree, in one list.
 *
 * Flat rather than nested so that a node can be looked up by slug in one step
 * and so that the Estonian table can key off the same slugs the English data
 * uses, exactly as the recognition content does. The shape is recovered from
 * `parent`; `src/lib/structure.ts` does that and nothing else reads the raw
 * array.
 */
export const formations: Formation[] = [
  ...topFormations,
  ...branchFormations,
  ...groundFormations,
  ...otherFormations,
];

/** The node everything else hangs from. */
export const ROOT_SLUG = "armed-forces";
