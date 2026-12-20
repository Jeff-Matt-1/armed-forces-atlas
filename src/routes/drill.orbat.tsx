import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { DrillSkeleton, EmptyState } from "@/components/QuizRunner";
import { OrbatDrill } from "@/components/OrbatDrill";
import { useShuffled } from "@/hooks/useShuffled";
import { useLocale } from "@/i18n/LocaleProvider";
import { buildOrbatDrill } from "@/lib/orbat";

export const Route = createFileRoute("/drill/orbat")({
  head: () => ({
    meta: [
      { title: "Order of Battle Drill — Russian Brigade Structure" },
      {
        name: "description",
        content:
          "Fill the gap in a Russian unit's order of battle, pick out the unit that does not belong in it, and read the unit symbols: which arm the icon shows and which size the amplifier above it means.",
      },
      { property: "og:title", content: "Order of Battle Drill — Russian Brigade Structure" },
      {
        property: "og:description",
        content:
          "An order of battle with one sub-unit missing, and a formation with one unit that is not in it.",
      },
    ],
  }),
  component: OrbatDrillPage,
});

function OrbatDrillPage() {
  const { t } = useLocale();
  const [seed, setSeed] = useState(0);
  const { items: questions, built } = useShuffled(() => buildOrbatDrill(10), [seed]);

  if (!built) return <DrillSkeleton />;
  if (questions.length === 0) {
    return <EmptyState title={t("quiz.notForBlock")} body={t("quiz.notForBlockBody")} />;
  }

  return (
    <div className="px-4 py-8 sm:px-6">
      <div className="mx-auto mb-6 w-full max-w-3xl">
        <Link
          to="/structure"
          className="text-[11px] tracking-widest text-muted-foreground uppercase hover:text-primary"
        >
          &larr; {t("orbat.back")}
        </Link>
        <h1 className="mt-2 text-2xl font-bold">{t("orbat.title")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("orbat.lead")}</p>
      </div>
      <OrbatDrill
        key={seed}
        questions={questions}
        onRestart={() => setSeed((value) => value + 1)}
      />
    </div>
  );
}
