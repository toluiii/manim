"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GraphPaper, STROKE, SvgText, VisualFrame } from "./shared";

const W = 440;
const H = 380;
const LEFT = 46;
const RIGHT = 426;
const TOP = 24;
const BOTTOM = 330;
const X_MIN = -2.4;
const X_MAX = 0.9;
const Y_MIN = -1.2;
const Y_MAX = 4.6;

const X = (x: number) => LEFT + ((x - X_MIN) / (X_MAX - X_MIN)) * (RIGHT - LEFT);
const Y = (y: number) => BOTTOM - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * (BOTTOM - TOP);

const g = (x: number) => 2 * Math.exp(x) - 1;
const f = (x: number) => 2 * Math.exp(x) * (Math.exp(x) - 1);
const LN2 = Math.LN2;
const ALPHA = Math.log((2 - Math.SQRT2) / 2);
const A = { x: ALPHA, y: 1 - Math.SQRT2 };
const B = { x: Math.log((2 + Math.SQRT2) / 2), y: 1 + Math.SQRT2 };

const captions: Record<string, string> = {
  g: "g(−ln 2) = 0 et g est croissante : négative avant −ln 2, positive après.",
  f: "f(x) → 0 en −∞ : l'axe des abscisses est asymptote. En +∞, la branche s'envole.",
  variations: "f' = 2e^x g : f décroît jusqu'à −ln 2, puis croît. Le minimum vaut −1/2.",
  intersections: "f(x) = g(x) donne 2X² − 4X + 1 = 0 avec X = e^x : deux points A et B.",
  area: "f ≤ 0 sur [−ln 2 ; 0] : l'aire est l'opposé de l'intégrale, soit 1/4.",
};

function samplePath(fn: (x: number) => number, from = X_MIN, to = X_MAX, step = 0.02): string {
  let d = "";
  for (let x = from; x <= to + 1e-9; x += step) {
    d += `${d ? "L" : "M"}${X(x).toFixed(1)},${Y(fn(x)).toFixed(1)} `;
  }
  return d;
}

function regionPath(from: number, to: number): string {
  let d = `M${X(from).toFixed(1)},${Y(0).toFixed(1)} `;
  for (let x = from; x <= to + 1e-9; x += 0.02) {
    d += `L${X(x).toFixed(1)},${Y(f(x)).toFixed(1)} `;
  }
  d += `L${X(to).toFixed(1)},${Y(0).toFixed(1)} Z`;
  return d;
}

function Axes() {
  return (
    <g>
      <line x1={LEFT} y1={Y(0)} x2={RIGHT} y2={Y(0)} stroke={STROKE.mute} strokeWidth="1.1" />
      <line x1={X(0)} y1={BOTTOM} x2={X(0)} y2={TOP} stroke={STROKE.mute} strokeWidth="1.1" />
      {[-2, -1].map((t) => (
        <g key={t}>
          <line x1={X(t)} y1={Y(0) - 3} x2={X(t)} y2={Y(0) + 3} stroke={STROKE.mute} strokeWidth="1" />
          <SvgText x={X(t)} y={Y(0) + 16} color={STROKE.mute} size={9} anchor="middle">
            {t}
          </SvgText>
        </g>
      ))}
      <line x1={X(-LN2)} y1={Y(0) - 3} x2={X(-LN2)} y2={Y(0) + 3} stroke={STROKE.mute} strokeWidth="1" />
      <SvgText x={X(-LN2)} y={Y(0) + 16} color={STROKE.mute} size={9} anchor="middle">
        −ln 2
      </SvgText>
      <SvgText x={X(0) + 6} y={Y(0) + 16} color={STROKE.mute} size={9}>
        0
      </SvgText>
      {[-1, 1, 2, 3, 4].map((t) => (
        <g key={t}>
          <line x1={X(0) - 3} y1={Y(t)} x2={X(0) + 3} y2={Y(t)} stroke={STROKE.mute} strokeWidth="1" />
          <SvgText x={X(0) - 7} y={Y(t) + 4} color={STROKE.mute} size={9} anchor="end">
            {t}
          </SvgText>
        </g>
      ))}
      <SvgText x={RIGHT - 4} y={Y(0) + 18} color={STROKE.mute} size={10} anchor="end">
        x
      </SvgText>
      <SvgText x={X(0) - 8} y={TOP + 10} color={STROKE.mute} size={10} anchor="end">
        y
      </SvgText>
    </g>
  );
}

function Curve({
  fn,
  color,
  delay = 0,
  width = 1.9,
}: {
  fn: (x: number) => number;
  color: string;
  delay?: number;
  width?: number;
}) {
  return (
    <motion.path
      d={samplePath(fn)}
      fill="none"
      stroke={color}
      strokeWidth={width}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.1, ease: "easeOut", delay }}
    />
  );
}

function Point({
  x,
  y,
  label,
  color = STROKE.accent,
  dx = 8,
  dy = -9,
  delay = 0,
}: {
  x: number;
  y: number;
  label: string;
  color?: string;
  dx?: number;
  dy?: number;
  delay?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.35 }}>
      <circle cx={X(x)} cy={Y(y)} r={4.5} fill={color} />
      <SvgText x={X(x) + dx} y={Y(y) + dy} color={color} size={11}>
        {label}
      </SvgText>
    </motion.g>
  );
}

export function FunctionVisual({
  state,
  replayKey,
  onReplay,
}: {
  state: string;
  replayKey: number;
  onReplay: () => void;
}) {
  return (
    <VisualFrame label="Repère · courbes de g et f" caption={captions[state] ?? captions.g} onReplay={onReplay}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Courbes des fonctions g(x) = 2e^x − 1 et f(x) = 2e^x(e^x − 1)"
        className="block h-auto w-full"
      >
        <GraphPaper id="fn-grid" width={W} height={H} />
        <defs>
          <clipPath id="fn-clip">
            <rect x={LEFT} y={TOP} width={RIGHT - LEFT} height={BOTTOM - TOP} />
          </clipPath>
        </defs>
        <Axes />
        <AnimatePresence mode="wait">
          <motion.g
            key={`${state}-${replayKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <g clipPath="url(#fn-clip)">
              {state === "g" && (
                <>
                  <Curve fn={g} color={STROKE.ink} />
                  <Point x={-LN2} y={0} label="g(−ln 2) = 0" color={STROKE.accent} dx={-12} dy={-12} />
                  <SvgText x={X(-2.25)} y={Y(2.7)} color={STROKE.mute} size={11}>
                    g &lt; 0
                  </SvgText>
                  <SvgText x={X(-0.2)} y={Y(3.4)} color={STROKE.correct} size={11}>
                    g &gt; 0
                  </SvgText>
                </>
              )}

              {state === "f" && (
                <>
                  <Curve fn={f} color={STROKE.accent} />
                  <line
                    x1={LEFT}
                    y1={Y(0)}
                    x2={RIGHT}
                    y2={Y(0)}
                    stroke={STROKE.hint}
                    strokeWidth="1.2"
                    strokeDasharray="6 5"
                  />
                  <SvgText x={X(-2.2)} y={Y(0.45)} color={STROKE.hint} size={11}>
                    asymptote y = 0
                  </SvgText>
                  <SvgText x={X(-0.5)} y={Y(4)} color={STROKE.accent} size={11}>
                    C_f
                  </SvgText>
                </>
              )}

              {state === "variations" && (
                <>
                  <Curve fn={g} color={STROKE.rule} width={1.2} />
                  <Curve fn={f} color={STROKE.accent} />
                  <line
                    x1={X(-LN2)}
                    y1={Y(0)}
                    x2={X(-LN2)}
                    y2={Y(-0.5)}
                    stroke={STROKE.mute}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <Point x={-LN2} y={-0.5} label="min : −1/2" color={STROKE.accent} dx={-8} dy={22} />
                  <SvgText x={X(-2.25)} y={Y(3.8)} color={STROKE.mute} size={11}>
                    f&apos; &lt; 0
                  </SvgText>
                  <SvgText x={X(0.1)} y={Y(3.8)} color={STROKE.correct} size={11}>
                    f&apos; &gt; 0
                  </SvgText>
                </>
              )}

              {state === "intersections" && (
                <>
                  <Curve fn={g} color={STROKE.ink} />
                  <Curve fn={f} color={STROKE.accent} delay={0.15} />
                  <Point x={A.x} y={A.y} label="A" color={STROKE.correct} dx={-18} dy={-8} delay={0.5} />
                  <Point x={B.x} y={B.y} label="B" color={STROKE.correct} dx={8} dy={-8} delay={0.65} />
                  <SvgText x={X(-2.25)} y={Y(4)} color={STROKE.ink} size={11}>
                    C_g
                  </SvgText>
                  <SvgText x={X(-0.7)} y={Y(3.4)} color={STROKE.accent} size={11}>
                    C_f
                  </SvgText>
                </>
              )}

              {state === "area" && (
                <>
                  <motion.path
                    d={regionPath(ALPHA, -LN2)}
                    fill={STROKE.hint}
                    opacity={0.16}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.16 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  />
                  <motion.path
                    d={regionPath(-LN2, 0)}
                    fill={STROKE.accent}
                    opacity={0.18}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.18 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  />
                  <Curve fn={f} color={STROKE.accent} />
                  <line
                    x1={X(ALPHA)}
                    y1={Y(0)}
                    x2={X(ALPHA)}
                    y2={Y(f(ALPHA))}
                    stroke={STROKE.hint}
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <SvgText x={X(ALPHA) - 4} y={Y(0) + 16} color={STROKE.hint} size={9} anchor="end">
                    α
                  </SvgText>
                  <SvgText x={X(-0.35)} y={Y(-0.22)} color={STROKE.accent} size={11} anchor="middle">
                    aire = 1/4
                  </SvgText>
                  <SvgText x={X(-0.97)} y={Y(-0.22)} color={STROKE.hint} size={10} anchor="middle">
                    I_α = I
                  </SvgText>
                </>
              )}
            </g>
          </motion.g>
        </AnimatePresence>
      </svg>
    </VisualFrame>
  );
}