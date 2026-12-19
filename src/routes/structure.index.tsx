import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { StructureTree } from "@/components/StructureTree";
import { UnitSymbol } from "@/components/UnitSymbol";
import type { EchelonCode, UnitIcon } from "@/content/types";
import { useLocale } from "@/i18n/LocaleProvider";
import { ROOT_SLUG } from "@/lib/structure";

export const Route = createFileRoute("/structure/")({
  head: () => ({
    meta: [
      { title: "Russian Force Structure — Armed Forces Down to the Squad" },
      {
        name: "description",
        content:
          "The Russian Armed Forces from the top down: services and arms, military districts, combined arms armies, brigades, battalions, companies, platoons and squads, each with its unit symbol.",
      },
      { property: "og:title", content: "Russian Force Structure — Armed Forces Down to the Squad" },
      {
        property: "og:description",
        content: "What the force is made of, one echelon at a time, from 1.5 million men to eight.",
      },
    ],
  }),
  component: StructureIndex,
});

function LegendRow({
  icon,
  echelon,
  text,
}: {
  icon: UnitIcon;
  echelon: EchelonCode | null;
  text: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <UnitSymbol icon={icon} echelon={echelon} size={40} className="shrink-0" />
      <span className="pt-1 text-xs leading-relaxed text-muted-foreground">{text}</span>
    </li>
  );
}

function StructureIndex() {
  const { t } = useLocale();

  return (
    <div>
      <section className="border-b border-border bg-card">
        <div className="mx-auto w-full max-w-6xl px-4 py-10">
          <p className="plate-label">{t("structure.eyebrow")}</p>
          <h1 className="mt-3 text-3xl">{t("structure.title")}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("structure.intro")}
          </p>

          <div className="mt-8 max-w-3xl border-l-2 border-primary bg-background p-4">
            <p className="plate-label">{t("structure.legend")}</p>
            <ul className="mt-3 grid gap-3">
              <LegendRow icon="motor-rifle" echelon={null} text={t("structure.legendFrame")} />
              <LegendRow icon="armour" echelon={null} text={t("structure.legendIcon")} />
              <LegendRow icon="artillery" echelon="brigade" text={t("structure.legendEchelon")} />
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link to="/structure/$node" params={{ node: ROOT_SLUG }}>
                {t("structure.open")}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/drill/orbat">{t("orbat.cta")}</Link>
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{t("orbat.ctaHint")}</p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-10">
        <p className="plate-label">{t("structure.overviewHint")}</p>
        <div className="mt-4 border border-border">
          <StructureTree root={ROOT_SLUG} />
        </div>
      </section>
    </div>
  );
}
