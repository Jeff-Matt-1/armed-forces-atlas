import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { UnitSymbol } from "@/components/UnitSymbol";
import { getItem, imageFitClass } from "@/lib/content";
import { useLocale } from "@/i18n/LocaleProvider";
import type { StringKey } from "@/i18n/strings";
import {
  descendantsOf,
  getFormation,
  groupedChildren,
  pathTo,
  withCount,
  type Formation,
} from "@/lib/structure";

export const Route = createFileRoute("/structure/$node")({
  loader: ({ params }) => {
    const formation = getFormation(params.node);
    if (!formation) throw notFound();
    return { slug: formation.slug, name: formation.name, summary: formation.summary };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Formation unavailable" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.name} — Russian Force Structure`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
      ],
    };
  },
  component: FormationDetail,
});

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-border py-3 first:border-t-0 first:pt-0">
      <p className="plate-label">{label}</p>
      <p className="mt-1 text-sm text-foreground/90">{value}</p>
    </div>
  );
}

function ChildList({ title, formations }: { title: string; formations: Formation[] }) {
  const { t } = useLocale();
  if (formations.length === 0) return null;
  return (
    <section className="mt-10">
      <p className="plate-label">{title}</p>
      <ul className="mt-4 grid gap-px bg-border sm:grid-cols-2">
        {formations.map((child) => (
          <li key={child.slug} className="bg-card">
            <Link
              to="/structure/$node"
              params={{ node: child.slug }}
              className="flex h-full items-start gap-4 p-4 transition-colors hover:bg-secondary"
            >
              <UnitSymbol
                icon={child.icon}
                echelon={child.echelon}
                size={46}
                count={child.count}
                label={withCount(child)}
                className="shrink-0"
              />
              <span className="min-w-0">
                <span className="designation block text-sm font-semibold">{withCount(child)}</span>
                {child.aka && (
                  <span className="mt-0.5 block text-xs text-muted-foreground">{child.aka}</span>
                )}
                {child.strength && (
                  <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">
                    {t("structure.strength")}: {child.strength}
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FormationDetail() {
  const { slug } = Route.useLoaderData();
  const { t } = useLocale();
  const formation = getFormation(slug)!;
  const chain = pathTo(slug);
  const ancestors = chain.slice(0, -1);
  const { echelons, branches, concepts } = groupedChildren(slug);
  const below = descendantsOf(slug).length;
  const equipment = formation.equipment.map((s) => getItem(s)).filter((i) => i !== undefined);

  return (
    <div>
      <section className="border-b border-border bg-card">
        <div className="mx-auto w-full max-w-6xl px-4 py-10">
          <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <Link to="/structure" className="underline underline-offset-4 hover:text-foreground">
              {t("structure.eyebrow")}
            </Link>
            {ancestors.map((node) => (
              <span key={node.slug} className="flex items-center gap-2">
                <span aria-hidden>›</span>
                <Link
                  to="/structure/$node"
                  params={{ node: node.slug }}
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  {node.name}
                </Link>
              </span>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
            <UnitSymbol
              icon={formation.icon}
              echelon={formation.echelon}
              size={110}
              label={`${t("structure.symbol")}: ${formation.name}`}
              className="shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl">{formation.name}</h1>
              {formation.aka && (
                <p className="designation mt-2 text-sm text-muted-foreground">{formation.aka}</p>
              )}
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/90">
                {formation.summary}
              </p>
            </div>
          </div>

          {formation.doctrineNote && (
            <div className="mt-8 max-w-3xl border-l-2 border-primary bg-background p-4">
              <p className="plate-label">{t("structure.doctrineNote")}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {formation.doctrineNote}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div>
            {formation.composition.length > 0 && (
              <>
                <p className="plate-label">{t("structure.composition")}</p>
                <ul className="mt-3 grid gap-2">
                  {formation.composition.map((line) => (
                    <li
                      key={line}
                      className="border-l-2 border-border pl-3 text-sm leading-relaxed text-foreground/90"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {equipment.length > 0 && (
              <>
                <p className="plate-label mt-10">{t("structure.equipment")}</p>
                <ul className="mt-3 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
                  {equipment.map((item) => (
                    <li key={item.slug} className="bg-card">
                      <Link
                        to="/learn/$block/$item"
                        params={{ block: item.blockSlug, item: item.slug }}
                        className="flex h-full flex-col transition-colors hover:bg-secondary"
                      >
                        {item.imageUrl && (
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            loading="lazy"
                            className={`aspect-[16/10] w-full bg-secondary ${imageFitClass(item.slug)}`}
                          />
                        )}
                        <span className="designation p-3 text-xs font-semibold">{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="lg:border-l lg:border-border lg:pl-8">
            {formation.category && (
              <Fact
                label={t("structure.classification")}
                value={t(`category.${formation.category}` as StringKey)}
              />
            )}
            {formation.echelon && (
              <Fact
                label={t("structure.symbol")}
                value={t(`echelon.${formation.echelon}` as StringKey)}
              />
            )}
            {formation.strength && (
              <Fact label={t("structure.strength")} value={formation.strength} />
            )}
            {formation.commander && (
              <Fact label={t("structure.commander")} value={formation.commander} />
            )}
            {formation.parent && (
              <Fact
                label={t("structure.partOf")}
                value={getFormation(formation.parent)?.name ?? formation.parent}
              />
            )}
            <Fact
              label={t("structure.below")}
              value={
                below > 0 ? t("structure.levels", { count: below }) : t("structure.noChildren")
              }
            />
          </aside>
        </div>

        <ChildList title={t("structure.subordinate")} formations={echelons} />
        <ChildList title={t("structure.branches")} formations={branches} />
        <ChildList title={t("structure.related")} formations={concepts} />

        <div className="mt-12">
          <Link
            to="/structure"
            className="text-sm underline underline-offset-4 hover:text-foreground"
          >
            {t("structure.backToTop")}
          </Link>
        </div>
      </section>
    </div>
  );
}
