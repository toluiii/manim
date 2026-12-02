"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GraphPaper, STROKE, SvgText, VisualFrame } from "./shared";

const W = 440;
const H = 380;

const captions: Record<string, string> = {
  terms: "u₀ = u₁ = 1, puis u₂ = e⁻¹ ≈ 0,368 : la suite est positive et décroissante.",
  vn: "vₙ₊₁ − vₙ = −n : les différences s'additionnent, vₙ = −n(n−1)/2.",
  limit: "uₙ = e^(−n(n−1)/2) : les termes entrent dans toute bande [0 ; ε] et n'en sortent plus.",
};

const uValues = Array.from({ length: 7 }, (_, n) => Math.exp(-(n * (n - 1)) / 2));
const vValues = Array.from({ length: 7 }, (_, n) => -(n * (n - 1)) / 2);

function TermsScene() {
  const x = (n: number) => 60 + n * 56;
  const y = (u: number) => 290 - u * 230;
  return (
    <g>
      <line x1={60} y1={290} x2={420} y2={290} stroke={STROKE.mute} strokeWidth="1.1" />
      <line x1={60} y1={290} x2={60} y2={32} stroke={STROKE.mute} strokeWidth="1.1" />
      {[0, 0.5, 1].map((t) => (
        <g key={t}>
          <line x1={56} y1={y(t)} x2={64} y2={y(t)} stroke={STROKE.mute} strokeWidth="1" />
          <SvgText x={50} y={y(t) + 4} color={STROKE.mute} size={9} anchor="end">
            {t === 0.5 ? "0,5" : t}
          </SvgText>
        </g>
      ))}
      {uValues.map((u, n) => (
        <g key={n}>
          <motion.line
            x1={x(n)}
            y1={290}
            x2={x(n)}
            y2={y(u)}
            stroke={STROKE.rule}
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: n * 0.08, duration: 0.4 }}
          />
          <motion.circle
            cx={x(n)}
            cy={y(u)}
            r={4.5}
            fill={n === 0 ? STROKE.ink : STROKE.accent}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: n * 0.08, duration: 0.3 }}
          />
          <SvgText x={x(n)} y={308} color={STROKE.mute} size={9} anchor="middle">
            {n}
          </SvgText>
          {n <= 2 && (
            <SvgText x={x(n) + 7} y={y(u) - 8} color={STROKE.accent} size={10}>
              {n === 0 ? "u₀ = 1" : n === 1 ? "u₁ = 1" : "u₂ = e⁻¹"}
            </SvgText>
          )}
        </g>
      ))}
      <SvgText x={414} y={330} color={STROKE.mute} size={10} anchor="end">
        n
      </SvgText>
      <SvgText x={70} y={56} color={STROKE.ink} size={11}>
        0 &lt; e^(−n) ≤ 1 ⇒ uₙ₊₁ ≤ uₙ
      </SvgText>
    </g>
  );
}

function VnScene() {
  const x = (n: number) => 60 + n * 56;
  const y = (v: number) => 50 + -v * 16.5;
  const points = vValues.map((v, n) => `${x(n)},${y(v)}`).join(" ");
  return (
    <g>
      <line x1={60} y1={50} x2={420} y2={50} stroke={STROKE.mute} strokeWidth="1.1" />
      <line x1={60} y1={50} x2={60} y2={320} stroke={STROKE.mute} strokeWidth="1.1" />
      {[0, -5, -10, -15].map((t) => (
        <g key={t}>
          <line x1={56} y1={y(t)} x2={64} y2={y(t)} stroke={STROKE.mute} strokeWidth="1" />
          <SvgText x={50} y={y(t) + 4} color={STROKE.mute} size={9} anchor="end">
            {t}
          </SvgText>
        </g>
      ))}
      <motion.polyline
        points={points}
        fill="none"
        stroke={STROKE.ink}
        strokeWidth="1.7"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      {vValues.map((v, n) => (
        <g key={n}>
          <motion.circle
            cx={x(n)}
            cy={y(v)}
            r={4}
            fill={STROKE.accent}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 + n * 0.08 }}
          />
          <SvgText x={x(n)} y={338} color={STROKE.mute} size={9} anchor="middle">
            {n}
          </SvgText>
          {n >= 1 && n <= 5 && (
            <SvgText x={(x(n) + x(n - 1)) / 2} y={(y(v) + y(vValues[n - 1])) / 2 - 8} color={STROKE.hint} size={9} anchor="middle">
              −{n - 1}
            </SvgText>
          )}
        </g>
      ))}
      <SvgText x={414} y={356} color={STROKE.mute} size={10} anchor="end">
        n
      </SvgText>
      <SvgText x={72} y={84} color={STROKE.ink} size={11}>
        vₙ = −n(n−1)/2
      </SvgText>
    </g>
  );
}

function LimitScene() {
  const values = Array.from({ length: 11 }, (_, n) => Math.exp(-(n * (n - 1)) / 2));
  const x = (n: number) => 52 + n * 35;
  const y = (u: number) => 290 - u * 230;
  const epsilon = 0.12;
  return (
    <g>
      <rect x={52} y={y(epsilon)} width={388} height={290 - y(epsilon)} fill={STROKE.correct} opacity={0.08} />
      <line
        x1={52}
        y1={y(epsilon)}
        x2={440}
        y2={y(epsilon)}
        stroke={STROKE.correct}
        strokeWidth="1"
        strokeDasharray="5 5"
      />
      <SvgText x={434} y={y(epsilon) - 7} color={STROKE.correct} size={10} anchor="end">
        ε
      </SvgText>
      <line x1={52} y1={290} x2={440} y2={290} stroke={STROKE.mute} strokeWidth="1.1" />
      <line x1={52} y1={290} x2={52} y2={32} stroke={STROKE.mute} strokeWidth="1.1" />
      {values.map((u, n) => (
        <g key={n}>
          <motion.circle
            cx={x(n)}
            cy={y(u)}
            r={4}
            fill={u < epsilon ? STROKE.correct : STROKE.accent}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: n * 0.06, duration: 0.3 }}
          />
          {n % 2 === 0 && (
            <SvgText x={x(n)} y={308} color={STROKE.mute} size={9} anchor="middle">
              {n}
            </SvgText>
          )}
        </g>
      ))}
      <SvgText x={430} y={332} color={STROKE.mute} size={10} anchor="end">
        n
      </SvgText>
      <SvgText x={66} y={58} color={STROKE.ink} size={11}>
        uₙ = e^(−n(n−1)/2) → 0
      </SvgText>
      <SvgText x={66} y={80} color={STROKE.correct} size={10}>
        à partir d&apos;un certain rang, uₙ &lt; ε
      </SvgText>
    </g>
  );
}

export function SequenceVisual({
  state,
  replayKey,
  onReplay,
}: {
  state: string;
  replayKey: number;
  onReplay: () => void;
}) {
  return (
    <VisualFrame label="Suites · termes et limite" caption={captions[state] ?? captions.terms} onReplay={onReplay}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Représentation graphique des suites u_n et v_n"
        className="block h-auto w-full"
      >
        <GraphPaper id="seq-grid" width={W} height={H} />
        <AnimatePresence mode="wait">
          <motion.g
            key={`${state}-${replayKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {state === "terms" && <TermsScene />}
            {state === "vn" && <VnScene />}
            {state === "limit" && <LimitScene />}
          </motion.g>
        </AnimatePresence>
      </svg>
    </VisualFrame>
  );
}