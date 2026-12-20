import { Link } from "@tanstack/react-router";
import type { ReactElement } from "react";

import { UnitSymbol } from "@/components/UnitSymbol";
import { useLocale } from "@/i18n/LocaleProvider";
import type { StringKey } from "@/i18n/strings";
import { childrenOf, getFormation, withCount, type Formation } from "@/lib/structure";
import { cn } from "@/lib/utils";

/**
 * The whole branch below a node, as one indented outline.
 *
 * Rendered flat with indent rails rather than as nested lists. Nested lists
 * push the deepest rows — the squad, which is the point of the thing — off the
 * right of a phone screen, and a squad indented seven times is unreadable
 * however neat the markup is.
 */

function echelonKey(formation: Formation): StringKey | null {
  return formation.echelon ? (`echelon.${formation.echelon}` as StringKey) : null;
}

function Row({ formation, depth }: { formation: Formation; depth: number }) {
  const { t } = useLocale();
  const echelon = echelonKey(formation);
  return (
    /*
      min-w-0 because a grid item's automatic minimum size is its min-content
      width, and the name below is "truncate", which is white-space: nowrap.
      Without it the row refused to shrink past the full width of the longest
      name: on a 375 px screen every row was 501 px wide and the page scrolled
      sideways, with the echelon label and the end of each name off-screen.
      The ellipsis can only do its job once the row is allowed to be narrow.
    */
    <li className="min-w-0 bg-card">
      <Link
        to="/structure/$node"
        params={{ node: formation.slug }}
        className="flex items-stretch gap-3 py-2.5 pr-4 pl-4 transition-colors hover:bg-secondary"
      >
        {depth > 0 && (
          // One rail per level. A bare padding step of a dozen pixels is too
          // subtle to read: a brigade beside a division looks subordinate to
          // the regiment above it, which is the one thing this page must not
          // suggest. The rails make the level countable at a glance.
          <span className="flex shrink-0" aria-hidden="true">
            {Array.from({ length: depth }, (_, level) => (
              <span key={level} className="w-2.5 border-l border-border sm:w-3.5" />
            ))}
          </span>
        )}
        <UnitSymbol
          icon={formation.icon}
          echelon={formation.echelon}
          size={34}
          count={formation.count}
          label={withCount(formation)}
          className={cn(
            "shrink-0 self-center",
            formation.kind === "branch" && "text-muted-foreground",
          )}
        />
        <span className="min-w-0 flex-1 self-center">
          <span className="designation block truncate text-sm font-semibold">
            {withCount(formation)}
          </span>
          {formation.aka && (
            <span className="block truncate text-xs text-muted-foreground">{formation.aka}</span>
          )}
        </span>
        {echelon && (
          <span className="plate-label hidden shrink-0 self-center sm:inline">{t(echelon)}</span>
        )}
      </Link>
    </li>
  );
}

function branch(slug: string, depth: number): ReactElement[] {
  const rows: ReactElement[] = [];
  for (const child of childrenOf(slug)) {
    rows.push(<Row key={child.slug} formation={child} depth={depth} />);
    rows.push(...branch(child.slug, depth + 1));
  }
  return rows;
}

export function StructureTree({
  root,
  includeRoot = true,
}: {
  root: string;
  includeRoot?: boolean;
}) {
  const node = getFormation(root);
  if (!node) return null;
  return (
    <ul className="grid gap-px bg-border">
      {includeRoot && <Row formation={node} depth={0} />}
      {branch(root, includeRoot ? 1 : 0)}
    </ul>
  );
}
