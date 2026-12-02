"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GraphPaper, STROKE, SvgText, VisualFrame, useDraw } from "./shared";

const W = 440;
const H = 380;
const OX = 220;
const OY = 205;
const S = 40;
const X = (x: number) => OX + x * S;
const Y = (y: number) => OY - y * S;

const A = { x: 3, y: -1 };
const B = { x: 1, y: -2 };
const C = { x: 1, y: 3 };
const OMEGA = { x: 1, y: 0.5 };
const M = { x: 2.25, y: 2.665 };
const Hpt = { x: 1, y: 2.665 };
const R = 2.5;

const solutions = [
  { p: { x: 3, y: 2 }, label: "3 + 2i" },
  { p: { x: 3, y: -1 }, label: "3 − i" },
  { p: { x: -1, y: 2 }, label: "−1 + 2i" },
  { p: { x: -1, y: -1 }, label: "−1 − i" },
];

const captions: Record<string, string> = {
  roots: "Les racines de (E) sont les affixes de A et B : 3 − i et 1 − 2i.",
  circle: "Le quotient vaut i/2 : ABC est rectangle en A, donc A est sur le cercle de diamètre [BC].",
  height: "H est le projeté de M sur (BC) : même abscisse que B et C, même ordonnée que M.",
  solutions: "S = 5 impose |x − 1| = 2 : deux droites verticales coupent le cercle en quatre points.",
};

function Point({
  p,
  label,
  color = STROKE.ink,
  dx = 8,
  dy = -9,
  delay = 0,
}: {
  p: { x: number; y: number };
  label: string;
  color?: string;
  dx?: number;
  dy?: number;
  delay?: number;
}) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.35 }}>
      <circle cx={X(p.x)} cy={Y(p.y)} r={4.5} fill={color} />
      <SvgText x={X(p.x) + dx} y={Y(p.y) + dy} color={color} size={11}>
        {label}
      </SvgText>
    </motion.g>
  );
}

function Axes() {
  return (
    <g>
      <line
        x1={X(-4.4)}
        y1={Y(0)}
        x2={X(5.2)}
        y2={Y(0)}
        stroke={STROKE.mute}
        strokeWidth="1.1"
        markerEnd="url(#complex-grid-arrow)"
      />
      <line
        x1={X(0)}
        y1={Y(-3.4)}
        x2={X(0)}
        y2={Y(4.4)}
        stroke={STROKE.mute}
        strokeWidth="1.1"
        markerEnd="url(#complex-grid-arrow)"
      />
      <SvgText x={X(5.1)} y={Y(0) + 18} color={STROKE.mute} size={10} anchor="end">
        Re
      </SvgText>
      <SvgText x={X(0) - 10} y={Y(4.3)} color={STROKE.mute} size={10} anchor="end">
        Im
      </SvgText>
      <SvgText x={X(0) - 8} y={Y(0) + 16} color={STROKE.mute} size={10} anchor="end">
        O
      </SvgText>
      {[-3, -2, -1, 1, 2, 3, 4].map((n) => (
        <g key={n}>
          <line x1={X(n)} y1={Y(0) - 3} x2={X(n)} y2={Y(0) + 3} stroke={STROKE.mute} strokeWidth="1" />
          <SvgText x={X(n)} y={Y(0) + 16} color={STROKE.mute} size={9} anchor="middle">
            {n}
          </SvgText>
        </g>
      ))}
      {[-2, -1, 1, 2, 3].map((n) => (
        <g key={n}>
          <line x1={X(0) - 3} y1={Y(n)} x2={X(0) + 3} y2={Y(n)} stroke={STROKE.mute} strokeWidth="1" />
          <SvgText x={X(0) - 8} y={Y(n) + 4} color={STROKE.mute} size={9} anchor="end">
            {n}
          </SvgText>
        </g>
      ))}
    </g>
  );
}

function RightAngleAtA() {
  const u = { x: -2 / Math.sqrt(5), y: -1 / Math.sqrt(5) };
  const v = { x: -2 / Math.sqrt(20), y: 4 / Math.sqrt(20) };
  const k = 0.38;
  const p1 = { x: A.x + u.x * k, y: A.y + u.y * k };
  const p2 = { x: p1.x + v.x * k, y: p1.y + v.y * k };
  const p3 = { x: A.x + v.x * k, y: A.y + v.y * k };
  return (
    <polyline
      points={`${X(p1.x)},${Y(p1.y)} ${X(p2.x)},${Y(p2.y)} ${X(p3.x)},${Y(p3.y)}`}
      fill="none"
      stroke={STROKE.accent}
      strokeWidth="1.4"
    />
  );
}

export function ComplexPlaneVisual({
  state,
  replayKey,
  onReplay,
}: {
  state: string;
  replayKey: number;
  onReplay: () => void;
}) {
  const draw = useDraw(replayKey);
  const showCircle = state === "circle" || state === "height" || state === "solutions";

  return (
    <VisualFrame
      label="Plan complexe · figure animée"
      caption={captions[state] ?? captions.roots}
      onReplay={onReplay}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Plan complexe avec les points A, B, C, le cercle de diamètre BC et les solutions"
        className="block h-auto w-full"
      >
        <GraphPaper id="complex-grid" width={W} height={H} />
        <Axes />
        <AnimatePresence mode="wait">
          <motion.g
            key={`${state}-${draw.key}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {state === "roots" && (
              <>
                <Point p={A} label="A : 3 − i" color={STROKE.accent} />
                <Point p={B} label="B : 1 − 2i" color={STROKE.accent} delay={0.15} />
                <SvgText x={X(-4.2)} y={Y(3.9)} color={STROKE.mute} size={11}>
                  Racines de (E)
                </SvgText>
              </>
            )}

            {showCircle && (
              <>
                <motion.circle
                  cx={X(OMEGA.x)}
                  cy={Y(OMEGA.y)}
                  r={R * S}
                  fill="none"
                  stroke={STROKE.ink}
                  strokeWidth="1.6"
                  initial={draw.initial}
                  animate={draw.animate}
                  transition={draw.transition}
                />
                <line
                  x1={X(B.x)}
                  y1={Y(B.y)}
                  x2={X(C.x)}
                  y2={Y(C.y)}
                  stroke={STROKE.mute}
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                {state !== "solutions" && (
                  <>
                    <Point p={A} label="A" color={STROKE.accent} />
                    <Point p={B} label="B" />
                    <Point p={C} label="C" />
                    <Point p={OMEGA} label="Ω" color={STROKE.hint} dx={8} dy={14} />
                  </>
                )}
              </>
            )}

            {state === "circle" && (
              <>
                <line x1={X(A.x)} y1={Y(A.y)} x2={X(B.x)} y2={Y(B.y)} stroke={STROKE.accent} strokeWidth="1.4" />
                <line x1={X(A.x)} y1={Y(A.y)} x2={X(C.x)} y2={Y(C.y)} stroke={STROKE.accent} strokeWidth="1.4" />
                <RightAngleAtA />
                <SvgText x={X(-4.2)} y={Y(3.9)} color={STROKE.accent} size={11}>
                  (AB) ⟂ (AC)
                </SvgText>
              </>
            )}

            {state === "height" && (
              <>
                <Point p={M} label="M" color={STROKE.accent} />
                <line
                  x1={X(M.x)}
                  y1={Y(M.y)}
                  x2={X(Hpt.x)}
                  y2={Y(Hpt.y)}
                  stroke={STROKE.accent}
                  strokeWidth="1.6"
                />
                <Point p={Hpt} label="H" color={STROKE.hint} dx={-20} dy={4} />
                <polyline
                  points={`${X(1.28)},${Y(Hpt.y)} ${X(1.28)},${Y(Hpt.y - 0.28)} ${X(1)},${Y(Hpt.y - 0.28)}`}
                  fill="none"
                  stroke={STROKE.hint}
                  strokeWidth="1.3"
                />
                <SvgText x={X(-4.2)} y={Y(3.9)} color={STROKE.hint} size={11}>
                  z_H = 1 + iy
                </SvgText>
              </>
            )}

            {state === "solutions" && (
              <>
                {[3, -1].map((x) => (
                  <line
                    key={x}
                    x1={X(x)}
                    y1={Y(-3.2)}
                    x2={X(x)}
                    y2={Y(4.1)}
                    stroke={STROKE.accent}
                    strokeWidth="1"
                    strokeDasharray="5 5"
                  />
                ))}
                {solutions.map((s, i) => (
                  <Point key={s.label} p={s.p} label={s.label} color={STROKE.accent} delay={i * 0.12} />
                ))}
                <SvgText x={X(-4.2)} y={Y(3.9)} color={STROKE.accent} size={11}>
                  |x − 1| = 2
                </SvgText>
              </>
            )}
          </motion.g>
        </AnimatePresence>
      </svg>
    </VisualFrame>
  );
}