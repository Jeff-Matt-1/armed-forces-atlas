import type { ReactNode } from "react";

import type { EchelonCode, UnitIcon } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * A unit symbol in the APP-6 idiom: a frame saying whose it is, an icon inside
 * saying what arm it belongs to, and an amplifier above saying how big it is.
 *
 * The frame is the hostile diamond throughout, because everything in this atlas
 * is drawn from the other side's order of battle. That is also the shape the
 * reader will meet on any map of this material, so learning it here is not
 * wasted.
 *
 * Drawn rather than photographed: a symbol is a glyph with a definition, so
 * there is nothing to credit and nothing to cache. It also means a formation
 * card costs no image bytes, which matters for a trainer that works offline.
 */

const CX = 50;
const CY = 62;

/**
 * Half the diagonal, the same across and down: the hostile frame is a square
 * standing on a corner, not a flattened lozenge. It used to be 88 wide by 64
 * tall, which read as a squashed diamond and left far less headroom above the
 * icon than beside it.
 */
const HALF = 38;

/** The inscribed box the icons are drawn in. */
const L = 30;
const R = 70;
const T = CY - 14;
const B = CY + 14;

/**
 * APP-6 weapon geometry, converted rather than re-guessed.
 *
 * The weapon icons are specified against a frame of another size from the
 * inscribed box above, and they are deliberately taller than it: a grenade
 * launcher squashed into L..R by T..B stops being the symbol. These map the
 * standard's own coordinates — a diamond of half-diagonal 72 about (100, 100)
 * — onto this file's frame, so the proportions survive the move.
 */
const wx = (x: number) => CX + ((x - 100) * HALF) / 72;
const wy = (y: number) => CY + ((y - 100) * HALF) / 72;

/**
 * As much of a copy behind as a copy behind can be seen: three edges, left
 * vertex up over the top to the bottom one. The fourth, from the bottom
 * vertex back to the left one, is the only edge of an offset copy that falls
 * inside the front symbol, where a card behind a card shows nothing. Drawing
 * it put a stray diagonal straight through the arm icon.
 *
 * The other three cost nothing. Stepping by equal amounts right and up moves
 * a copy along a line of slope minus one, which is the direction the frame's
 * own upper-left and lower-right edges run in, so those two edges of a copy
 * lie on the front symbol's edges extended rather than crossing anything, and
 * the upper-right edge is wholly outside it.
 */
const BEHIND = `M${CX - HALF} ${CY} L${CX} ${CY - HALF} L${CX + HALF} ${CY} L${CX} ${CY + HALF}`;

/*
  How far each copy behind the front one sits: to the right, and the same
  distance up again.

  The two are equal on purpose. The frame is a square diamond, so its upper
  edges run at forty-five degrees, and a copy that moves right at least as
  fast as it rises can never cross above the front symbol's own upper edge.
  That is what keeps the whole band above the frame free for the echelon
  amplifier, which would otherwise be drawn straight through the copies.
  The symbol therefore grows wider as the count rises, but never taller.
*/
const STACK_STEP = 10;
/**
 * Three drawn at most.
 *
 * Past three the eye stops counting shapes and reads "several", which is the
 * wrong answer when the real number is five. The name carries the figure.
 */
const STACK_MAX = 3;

const DOTS: Partial<Record<EchelonCode, number>> = { squad: 1, platoon: 3 };
const BARS: Partial<Record<EchelonCode, number>> = { company: 1, battalion: 2, regiment: 3 };
const CROSSES: Partial<Record<EchelonCode, number>> = {
  brigade: 1,
  division: 2,
  corps: 3,
  army: 4,
  front: 5,
};

function Amplifier({ echelon }: { echelon: EchelonCode }) {
  const dots = DOTS[echelon];
  if (dots) {
    const step = 11;
    const start = CX - ((dots - 1) * step) / 2;
    return (
      <g fill="currentColor">
        {Array.from({ length: dots }, (_, i) => (
          <circle key={i} cx={start + i * step} cy={14} r={4} />
        ))}
      </g>
    );
  }

  const bars = BARS[echelon];
  if (bars) {
    const step = 10;
    const start = CX - ((bars - 1) * step) / 2;
    return (
      <g stroke="currentColor" strokeWidth={4} strokeLinecap="round">
        {Array.from({ length: bars }, (_, i) => (
          <line key={i} x1={start + i * step} y1={4} x2={start + i * step} y2={22} />
        ))}
      </g>
    );
  }

  const crosses = CROSSES[echelon];
  if (!crosses) return null;
  const step = 15;
  const start = CX - ((crosses - 1) * step) / 2;
  return (
    <g stroke="currentColor" strokeWidth={3.5} strokeLinecap="round">
      {Array.from({ length: crosses }, (_, i) => {
        const x = start + i * step;
        return (
          <g key={i}>
            <line x1={x - 5} y1={4} x2={x + 5} y2={22} />
            <line x1={x + 5} y1={4} x2={x - 5} y2={22} />
          </g>
        );
      })}
    </g>
  );
}

/**
 * The infantry cross, in a box of its own.
 *
 * Airborne and air assault put a modifier above the cross, and a diamond is
 * widest at its waist: a modifier drawn at full icon width breaks out through
 * the upper edges. Both therefore draw a shorter cross and keep the canopy or
 * the rotor inside the frame above it, which is how APP-6 and MIL-STD-2525
 * place them.
 */
function crossedLines(l: number, r: number, t: number, b: number) {
  return (
    <>
      <line x1={l} y1={t} x2={r} y2={b} />
      <line x1={r} y1={t} x2={l} y2={b} />
    </>
  );
}

const CROSSED_LINES = crossedLines(L, R, T, B);

const ARMOUR_OVAL = <rect x={L + 2} y={T + 4} width={R - L - 4} height={B - T - 8} rx={10} />;

function Icon({ icon }: { icon: UnitIcon }): ReactNode {
  switch (icon) {
    case "infantry":
      return CROSSED_LINES;
    case "armour":
      return ARMOUR_OVAL;
    case "motor-rifle":
    case "combined-arms":
      return (
        <>
          {ARMOUR_OVAL}
          {CROSSED_LINES}
        </>
      );
    case "artillery":
      return <circle cx={CX} cy={CY} r={9} fill="currentColor" />;
    case "rocket-artillery":
      return (
        <>
          <circle cx={CX} cy={CY + 5} r={7.5} fill="currentColor" />
          <path d={`M${CX - 9} ${T + 9} L${CX} ${T + 2} L${CX + 9} ${T + 9}`} />
        </>
      );
    case "air-defence":
      return <path d={`M${L} ${B - 2} A ${(R - L) / 2} ${B - T} 0 0 1 ${R} ${B - 2}`} />;
    case "recon":
      return <line x1={L} y1={B} x2={R} y2={T} />;
    case "engineer":
      // An open-bottomed box, and nothing inside it: the centre stem this
      // used to carry is not part of the engineer symbol.
      return <path d={`M${L + 2} ${B} V ${T + 8} H ${R - 2} V ${B}`} />;
    /*
      One diagonal across the frame with a step in the middle: the lightning
      that stands for a radio link. What stood here was a pole with a pennant
      flying from it, which is a signal flag and says nothing about
      communications. These are the standard's own coordinates for the
      hostile frame, converted like the weapons above.
    */
    case "signal":
      return (
        <path
          d={`M${wx(57)} ${wy(70)} L${wx(100)} ${wy(110)} L${wx(100)} ${wy(90)} L${wx(143)} ${wy(130)}`}
        />
      );
    case "ew":
      return (
        <>
          <line x1={CX} y1={B} x2={CX} y2={T + 2} />
          <path d={`M${CX - 12} ${T + 14} A 14 14 0 0 1 ${CX - 12} ${B - 6}`} />
          <path d={`M${CX + 12} ${T + 14} A 14 14 0 0 0 ${CX + 12} ${B - 6}`} />
        </>
      );
    case "nbc":
      return (
        <>
          <path
            d={`M${CX} ${T} L${R - 4} ${CY - 7} L${R - 4} ${CY + 7} L${CX} ${B} L${L + 4} ${CY + 7} L${L + 4} ${CY - 7} Z`}
          />
          <circle cx={CX} cy={CY} r={3.5} fill="currentColor" />
        </>
      );
    // Geometry taken from the APP-6 files on Wikimedia Commons rather than
    // guessed: the anti-tank chevron spans the full icon box, the medical
    // cross fills it, and maintenance is a half-ring opening left on a shaft.
    case "antitank":
      return <path d={`M${L} ${B} L${CX} ${T} L${R} ${B}`} />;
    /*
      A weapon is a shaft with an arrowhead, pointing the way it fires. APP-6:
      "the use of the circle in the centre of the shaft indicates a grenade
      launcher system"; bars across the shaft below it give the weight class,
      one light, two medium, three heavy. The AGS-17 is a crew-served
      automatic launcher on a tripod, the Mk-19's opposite number, so it is
      the heavy one. The plain infantry cross this used to carry said only
      that the platoon had men in it.
    */
    case "grenade-launcher":
      return (
        <>
          <line x1={wx(100)} y1={wy(60)} x2={wx(100)} y2={wy(140)} />
          <path d={`M${wx(85)} ${wy(75)} L${wx(100)} ${wy(60)} L${wx(115)} ${wy(75)}`} />
          <circle cx={wx(100)} cy={wy(90)} r={(10 * HALF) / 72} />
          {[110, 120, 130].map((y) => (
            <line key={y} x1={wx(85)} y1={wy(y)} x2={wx(115)} y2={wy(y)} />
          ))}
        </>
      );
    // The sight picture rather than the rifle: a horizontal line broken in the
    // middle, with the vertical hair hanging below the break.
    case "sniper":
      return (
        <>
          <line x1={wx(60)} y1={wy(85)} x2={wx(90)} y2={wy(85)} />
          <line x1={wx(110)} y1={wy(85)} x2={wx(140)} y2={wy(85)} />
          <line x1={wx(100)} y1={wy(90)} x2={wx(100)} y2={wy(115)} />
        </>
      );
    case "medical":
      return (
        <>
          <line x1={L} y1={CY} x2={R} y2={CY} />
          <line x1={CX} y1={T} x2={CX} y2={B} />
        </>
      );
    case "maintenance":
      return (
        <>
          <path d={`M${L + 8} ${CY - 10} A 10 10 0 0 1 ${L + 8} ${CY + 10}`} />
          <line x1={L + 18} y1={CY} x2={R - 2} y2={CY} />
        </>
      );
    case "logistics":
      return (
        <>
          <rect x={L + 4} y={T + 3} width={R - L - 8} height={B - T - 6} />
          <line x1={L + 4} y1={CY} x2={R - 4} y2={CY} />
        </>
      );
    case "airborne":
      return (
        <>
          {crossedLines(L + 2, R - 2, T + 8, B)}
          <path d={`M${CX - 14} ${T + 6} A 14 9 0 0 1 ${CX + 14} ${T + 6}`} />
        </>
      );
    case "air-assault":
      return (
        <>
          {crossedLines(L + 2, R - 2, T + 8, B)}
          {/*
            The rotor is two semicircles on a bar. Drawn thinner than the icon
            it sits above: at the main stroke width the arcs close up against
            the bar and read as two solid blobs rather than blades.
          */}
          <g strokeWidth={2.4}>
            <line x1={CX - 14} y1={T + 4} x2={CX + 14} y2={T + 4} />
            <path d={`M${CX - 14} ${T + 4} A 7 7 0 0 1 ${CX} ${T + 4}`} />
            <path d={`M${CX} ${T + 4} A 7 7 0 0 1 ${CX + 14} ${T + 4}`} />
          </g>
        </>
      );
    case "aviation":
      return (
        <path
          d={`M${CX} ${T - 2} Q ${L - 10} ${CY} ${CX} ${B + 2} Q ${R + 10} ${CY} ${CX} ${T - 2} Z`}
        />
      );
    case "naval":
      return (
        <>
          <line x1={CX} y1={T + 2} x2={CX} y2={B} />
          <line x1={CX - 11} y1={T + 9} x2={CX + 11} y2={T + 9} />
          <path d={`M${CX - 14} ${CY + 4} A 14 14 0 0 0 ${CX + 14} ${CY + 4}`} />
        </>
      );
    case "submarine":
      return (
        <>
          <path d={`M${CX - 16} ${CY} A 16 7 0 0 0 ${CX + 16} ${CY}`} />
          <line x1={CX - 16} y1={CY} x2={CX + 16} y2={CY} />
          <path d={`M${CX - 4} ${CY} L${CX - 4} ${CY - 9} L${CX + 4} ${CY - 9} L${CX + 4} ${CY}`} />
        </>
      );
    case "missile":
      return (
        <>
          <line x1={CX} y1={B} x2={CX} y2={T + 6} />
          <path d={`M${CX - 9} ${T + 12} L${CX} ${T} L${CX + 9} ${T + 12}`} />
        </>
      );
    case "uav":
      return (
        <>
          <line x1={L + 2} y1={CY - 2} x2={R - 2} y2={CY - 2} />
          <line x1={CX} y1={T + 2} x2={CX} y2={B - 2} />
          <line x1={CX - 8} y1={B - 4} x2={CX + 8} y2={B - 4} />
        </>
      );
    case "headquarters":
      return (
        <>
          <line x1={L + 4} y1={B + 2} x2={L + 4} y2={T - 2} />
          <path d={`M${L + 4} ${T - 2} H ${R} V ${CY} H ${L + 4}`} />
        </>
      );
    default:
      return null;
  }
}

type Props = {
  icon: UnitIcon | null;
  echelon: EchelonCode | null;
  /** Rendered width in pixels. The glyph keeps its own proportions. */
  size?: number;
  label?: string;
  /** How many of this unit there are. Over one is drawn as a stack. */
  count?: number | undefined;
  className?: string;
};

export function UnitSymbol({ icon, echelon, size = 72, label, count, className }: Props) {
  if (!icon && !echelon) return null;
  const behind = Math.min(Math.trunc(count ?? 1), STACK_MAX) - 1;
  const width = 88 + Math.max(behind, 0) * STACK_STEP;
  return (
    <svg
      // The window is cropped to the frame's own width so a square diamond
      // still renders at the width the caller asks for, and widened by
      // however far the stack reaches so the copies are not clipped off.
      viewBox={`6 0 ${width} 104`}
      width={(size * width) / 88}
      height={(size * 104) / 88}
      role="img"
      aria-label={label ?? "Unit symbol"}
      className={cn("text-hostile", className)}
    >
      {label && <title>{label}</title>}
      {/*
        The copies behind, frame only. A second amplifier and a second icon
        peeking out from under the first would be noise at thirty-four pixels,
        and the front symbol has already said which unit this is: all the ones
        behind have to say is that there are more of it. Furthest back first,
        so each is overdrawn by the one in front of it.
      */}
      {Array.from({ length: Math.max(behind, 0) }, (_, i) => behind - i).map((n) => (
        <path
          key={n}
          d={BEHIND}
          transform={`translate(${n * STACK_STEP} ${-n * STACK_STEP})`}
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinejoin="round"
        />
      ))}
      {echelon && <Amplifier echelon={echelon} />}
      <path
        d={`M${CX - HALF} ${CY} L${CX} ${CY - HALF} L${CX + HALF} ${CY} L${CX} ${CY + HALF} Z`}
        fill="currentColor"
        fillOpacity={0.08}
        stroke="currentColor"
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {icon && (
        <g fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round">
          <Icon icon={icon} />
        </g>
      )}
    </svg>
  );
}
