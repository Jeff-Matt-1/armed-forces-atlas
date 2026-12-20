import { useState } from "react";

import { UnitSymbol } from "@/components/UnitSymbol";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/LocaleProvider";
import type { OrbatQuestion } from "@/lib/orbat";
import { withCount } from "@/lib/structure";
import { cn } from "@/lib/utils";

type Verdict = "right" | "wrong";

/** The dashed frame a missing unit leaves behind. */
function Gap({ state, size }: { state: Verdict | null; size: number }) {
  return (
    <svg
      viewBox="6 0 88 104"
      width={size}
      height={(size * 104) / 88}
      aria-hidden="true"
      className={cn(
        "shrink-0",
        state === "right" && "text-emerald-400",
        state === "wrong" && "text-red-400",
        !state && "text-muted-foreground",
      )}
    >
      <path
        d="M12 62 L50 24 L88 62 L50 100 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
        strokeDasharray="10 8"
      />
    </svg>
  );
}

function Slot({
  question,
  placed,
  verdict,
  size,
}: {
  question: Extract<OrbatQuestion, { kind: "missing-child" }>;
  placed: string | null;
  verdict: Verdict | null;
  size: number;
}) {
  const unit = placed ? question.options.find((o) => o.slug === placed) : undefined;
  if (!unit) return <Gap state={null} size={size} />;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 rounded-full",
        // The answer lands, then either stays lit or is taken away again.
        verdict === "right" && "afa-land shadow-[0_0_0_3px_rgba(52,211,153,0.5)]",
        verdict === "wrong" && "afa-reject shadow-[0_0_0_3px_rgba(254,205,211,0.85)]",
      )}
    >
      {/*
        The count only once the answer is right. A unit dropped into the wrong
        slot is not three of anything, and drawing it as a stack while it is
        being refused would be stating a fact about a formation it is not in.
      */}
      <UnitSymbol
        icon={unit.icon}
        echelon={unit.echelon}
        size={size}
        count={verdict === "right" ? unit.count : undefined}
        label={unit.name}
      />
    </span>
  );
}

export function OrbatDrill({
  questions,
  onRestart,
}: {
  questions: OrbatQuestion[];
  onRestart: () => void;
}) {
  const { t } = useLocale();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [spent, setSpent] = useState<string[]>([]);

  const question = questions[index];
  if (!question) return null;
  const done = index >= questions.length - 1 && verdict === "right";

  const answerKey =
    question.kind === "read-echelon" ? question.answer : (question.answer as { slug: string }).slug;

  function choose(key: string) {
    if (verdict === "right" || spent.includes(key)) return;
    const right = key === answerKey;
    setPicked(key);
    setVerdict(right ? "right" : "wrong");
    if (right) {
      setScore((s) => s + (spent.length === 0 ? 1 : 0));
      return;
    }
    // A wrong answer shows itself in place, then withdraws.
    setSpent((s) => [...s, key]);
    window.setTimeout(() => {
      setPicked(null);
      setVerdict(null);
    }, 700);
  }

  function next() {
    setIndex((i) => i + 1);
    setPicked(null);
    setVerdict(null);
    setSpent([]);
  }

  // A full order of battle can run to ten sub-units. Drawing them at the size
  // a three-unit company uses would push the symbols to tap on off the screen.
  const dense = question.kind === "missing-child" && question.shown.length >= 7;
  const cellSize = dense ? 44 : 56;

  const prompt =
    question.kind === "missing-child"
      ? t("orbat.promptMissing")
      : question.kind === "odd-one-out"
        ? t("orbat.promptOutsider")
        : question.kind === "name-unit"
          ? t("orbat.promptName")
          : t("orbat.promptEchelon");

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex items-baseline justify-between text-[11px] tracking-widest text-muted-foreground uppercase">
        <span>
          {index + 1} / {questions.length}
        </span>
        <span>
          {t("orbat.score")} {score}
        </span>
      </div>

      <p className="mt-3 text-lg font-semibold">{prompt}</p>

      {question.kind === "missing-child" ? (
        <>
          <p className="mt-1 text-sm text-muted-foreground">{question.parent.name}</p>
          <div className="mt-4 border border-border bg-card p-4">
            <div className="flex justify-center">
              <UnitSymbol
                icon={question.parent.icon}
                echelon={question.parent.echelon}
                size={64}
                label={question.parent.name}
              />
            </div>
            <div className="mx-auto mt-2 h-5 w-px bg-border" />
            <div className="flex flex-wrap items-start justify-center gap-x-2 gap-y-4 border-t border-border pt-4">
              {Array.from({ length: question.shown.length + 1 }, (_, i) => {
                if (i === question.gapIndex) {
                  return (
                    <span key="gap" className="flex w-20 flex-col items-center gap-1">
                      <Slot question={question} placed={picked} verdict={verdict} size={cellSize} />
                      <span className="w-full text-center text-[10px] leading-tight [overflow-wrap:anywhere] text-muted-foreground">
                        {verdict === "right"
                          ? withCount(question.answer)
                          : /* keep the gap unnamed, or it answers itself */ "—"}
                      </span>
                    </span>
                  );
                }
                const child = question.shown[i > question.gapIndex ? i - 1 : i]!;
                return (
                  <span key={child.slug} className="flex w-20 flex-col items-center gap-1">
                    <UnitSymbol
                      icon={child.icon}
                      echelon={child.echelon}
                      size={cellSize}
                      count={child.count}
                      label={withCount(child)}
                      className="text-muted-foreground"
                    />
                    <span className="w-full text-center text-[10px] leading-tight [overflow-wrap:anywhere] text-muted-foreground">
                      {withCount(child)}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        </>
      ) : question.kind === "odd-one-out" ? (
        <>
          {/*
            No tree here on purpose. The question is about membership, not
            shape, and drawing sixteen sub-units of which three are then
            offered again below would only invite the reader to match pictures
            instead of recalling what the formation holds.
          */}
          <p className="mt-1 text-sm text-muted-foreground">{question.parent.name}</p>
          <div className="mt-4 flex justify-center border border-border bg-card p-6">
            <UnitSymbol
              icon={question.parent.icon}
              echelon={question.parent.echelon}
              size={88}
              label={question.parent.name}
            />
          </div>
        </>
      ) : (
        <div className="mt-4 flex justify-center border border-border bg-card p-6">
          <UnitSymbol
            icon={question.subject.icon}
            echelon={question.subject.echelon}
            size={104}
            label={t("orbat.promptName")}
          />
        </div>
      )}

      <div
        className={cn(
          "mt-5 grid gap-2",
          question.kind === "missing-child" && "grid-cols-4",
          question.kind === "odd-one-out" && "grid-cols-2 sm:grid-cols-4",
          (question.kind === "name-unit" || question.kind === "read-echelon") &&
            "grid-cols-1 sm:grid-cols-2",
        )}
      >
        {question.kind === "read-echelon"
          ? question.options.map((code) => (
              <OptionButton
                key={code}
                label={t(`echelon.${code}`)}
                state={buttonState(code, picked, verdict, spent, answerKey)}
                onClick={() => choose(code)}
              />
            ))
          : question.options.map((option) => (
              <OptionButton
                key={option.slug}
                label={question.kind === "missing-child" ? null : option.name}
                symbol={question.kind === "name-unit" ? undefined : option}
                state={buttonState(option.slug, picked, verdict, spent, answerKey)}
                onClick={() => choose(option.slug)}
              />
            ))}
      </div>

      {verdict === "right" && (
        <div className="mt-5 border-l-2 border-emerald-400 bg-card py-3 pl-4">
          <p className="text-sm font-semibold text-emerald-400">{t("orbat.right")}</p>
          {question.kind === "odd-one-out" && (
            <>
              <p className="mt-1 text-sm font-semibold">{question.answer.name}</p>
              {question.home && (
                <p className="text-[11px] tracking-widest text-muted-foreground uppercase">
                  {t("orbat.belongsTo")} {question.home.name}
                </p>
              )}
            </>
          )}
          {question.kind !== "read-echelon" && question.answer.summary && (
            <p className="mt-1 text-sm text-muted-foreground">{question.answer.summary}</p>
          )}
        </div>
      )}

      <div className="mt-5 flex gap-2">
        {verdict === "right" && !done && <Button onClick={next}>{t("orbat.next")}</Button>}
        {done && <Button onClick={onRestart}>{t("orbat.again")}</Button>}
      </div>
    </div>
  );
}

function buttonState(
  key: string,
  picked: string | null,
  verdict: Verdict | null,
  spent: string[],
  answerKey: string,
): "idle" | "right" | "wrong" | "done" {
  if (verdict === "right" && key === answerKey) return "right";
  if (verdict === "wrong" && key === picked) return "wrong";
  if (spent.includes(key)) return "done";
  return "idle";
}

function OptionButton({
  label,
  symbol,
  state,
  onClick,
}: {
  label: string | null;
  symbol?: { icon: string | null; echelon: string | null; name: string } | undefined;
  state: "idle" | "right" | "wrong" | "done";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state === "done" || state === "right"}
      className={cn(
        "flex min-h-14 items-center justify-center gap-2 border px-3 py-2 text-sm transition-colors",
        symbol && label && "flex-col gap-1",
        state === "idle" && "border-border bg-card hover:border-primary hover:bg-secondary",
        state === "right" && "border-emerald-400 bg-emerald-400/10 text-emerald-300",
        state === "wrong" && "afa-shake border-red-200 bg-red-950/80 text-red-200",
        state === "done" && "border-border bg-card/40 text-muted-foreground opacity-45",
      )}
    >
      {symbol && (
        <UnitSymbol
          icon={symbol.icon as never}
          echelon={symbol.echelon as never}
          size={46}
          label={symbol.name}
        />
      )}
      {label &&
        (symbol ? (
          <span className="text-center text-[11px] leading-tight [overflow-wrap:anywhere]">
            {label}
          </span>
        ) : (
          label
        ))}
    </button>
  );
}
