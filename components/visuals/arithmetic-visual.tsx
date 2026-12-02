"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GraphPaper, STROKE, SvgText, VisualFrame } from "./shared";

const W = 440;
const H = 380;

const captions: Record<string, string> = {
  line: "Les solutions de 3x − 4y = 7 forment un réseau : x = 1 + 4k, y = 3k − 1.",
  divisors: "dₙ divise 3aₙ − 4bₙ = 7 : il ne reste que deux candidats, 1 et 7.",
  residues: "Modulo 7, un seul reste annule (n+1)² : n ≡ 6. C'est lui qui décide du PGCD.",
};

const residues = [1, 4, 2, 2, 4, 1, 0];

function LineScene() {
  const OX = 96;
  const OY = 260;
  const S = 30;
  const X = (x: number) => OX + x * S;
  const Y = (y: number) => OY - y * S;
  const solutions = [
    { x: -3, y: -4, k: "k = −1" },
    { x: 1, y: -1, k: "k = 0" },
    { x: 5, y: 2, k: "k = 1" },
    { x: 9, y: 5, k: "k = 2" },
  ];
  return (
    <g>
      <line x1={X(-3.2)} y1={Y(0)} x2={X(10)} y2={Y(0)} stroke={STROKE.mute} strokeWidth="1.1" />
      <line x1={X(0)} y1={Y(-4)} x2={X(0)} y2={Y(5.4)} stroke={STROKE.mute} strokeWidth="1.1" />
      {Array.from({ length: 13 }, (_, i) => i - 3).map((x) =>
        Array.from({ length: 9 }, (_, j) => j - 3).map((y) => (
          <circle key={`${x}-${y}`} cx={X(x)} cy={Y(y)} r={1.4} fill={STROKE.rule} />
        )),
      )}
      <motion.line
        x1={X(-3)}
        y1={Y(-4)}
        x2={X(9)}
        y2={Y(5)}
        stroke={STROKE.ink}
        strokeWidth="1.8"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      {solutions.map((s, i) => (
        <motion.g
          key={s.k}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 + i * 0.15, duration: 0.3 }}
        >
          <circle cx={X(s.x)} cy={Y(s.y)} r={5} fill={STROKE.accent} />
          <SvgText x={X(s.x) + 8} y={Y(s.y) - 8} color={STROKE.accent} size={10}>
            {s.k}
          </SvgText>
        </motion.g>
      ))}
      <SvgText x={X(9.6)} y={Y(0) + 18} color={STROKE.mute} size={10} anchor="end">
        x
      </SvgText>
      <SvgText x={X(0) - 10} y={Y(5.2)} color={STROKE.mute} size={10} anchor="end">
        y
      </SvgText>
      <SvgText x={X(-3.1)} y={Y(4.9)} color={STROKE.ink} size={11}>
        3x − 4y = 7
      </SvgText>
    </g>
  );
}

function DivisorsScene() {
  return (
    <g>
      <SvgText x={W / 2} y={62} color={STROKE.mute} size={12} anchor="middle">
        3aₙ − 4bₙ = 7
      </SvgText>
      <motion.path
        d={`M ${W / 2} 78 L ${W / 2} 112`}
        stroke={STROKE.mute}
        strokeWidth="1.3"
        markerEnd="url(#arith-grid-arrow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5 }}
      />
      <SvgText x={W / 2} y={138} color={STROKE.ink} size={13} anchor="middle">
        dₙ divise 7
      </SvgText>
      <motion.text
        x={W / 2}
        y={238}
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="92"
        fill={STROKE.accent}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        7
      </motion.text>
      {[
        { x: 78, label: "dₙ = 1", sub: "sinon" },
        { x: 268, label: "dₙ = 7", sub: "si n ≡ 6 [7]" },
      ].map((box, i) => (
        <motion.g
          key={box.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 + i * 0.2 }}
        >
          <rect
            x={box.x}
            y={272}
            width={124}
            height={58}
            fill="none"
            stroke={i === 1 ? STROKE.accent : STROKE.rule}
            strokeWidth={i === 1 ? 1.6 : 1}
          />
          <SvgText
            x={box.x + 62}
            y={296}
            color={i === 1 ? STROKE.accent : STROKE.ink}
            size={14}
            anchor="middle"
          >
            {box.label}
          </SvgText>
          <SvgText x={box.x + 62} y={316} color={STROKE.mute} size={10} anchor="middle">
            {box.sub}
          </SvgText>
        </motion.g>
      ))}
    </g>
  );
}

function ResiduesScene() {
  const startX = 24;
  const labelW = 104;
  const cellW = 43;
  const rowY = [86, 148];
  return (
    <g>
      <SvgText x={startX} y={52} color={STROKE.mute} size={11}>
        Restes modulo 7
      </SvgText>
      {[0, 1, 2, 3, 4, 5, 6].map((n) => (
        <g key={`col-${n}`}>
          {n === 6 && (
            <rect
              x={startX + labelW + n * cellW}
              y={rowY[0] - 26}
              width={cellW}
              height={108}
              fill={STROKE.accent}
              opacity={0.08}
            />
          )}
          <SvgText
            x={startX + labelW + n * cellW + cellW / 2}
            y={rowY[0]}
            color={n === 6 ? STROKE.accent : STROKE.ink}
            size={13}
            anchor="middle"
          >
            {n}
          </SvgText>
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 + n * 0.07 }}
          >
            <SvgText
              x={startX + labelW + n * cellW + cellW / 2}
              y={rowY[1]}
              color={n === 6 ? STROKE.accent : STROKE.ink}
              size={13}
              anchor="middle"
            >
              {residues[n]}
            </SvgText>
          </motion.g>
        </g>
      ))}
      <SvgText x={startX} y={rowY[0]} color={STROKE.mute} size={11}>
        n [7]
      </SvgText>
      <SvgText x={startX} y={rowY[1]} color={STROKE.mute} size={11}>
        (n+1)² [7]
      </SvgText>
      <line
        x1={startX}
        y1={rowY[0] + 16}
        x2={startX + labelW + 7 * cellW}
        y2={rowY[0] + 16}
        stroke={STROKE.rule}
        strokeWidth="1"
      />
      <line
        x1={startX}
        y1={rowY[1] + 18}
        x2={startX + labelW + 7 * cellW}
        y2={rowY[1] + 18}
        stroke={STROKE.rule}
        strokeWidth="1"
      />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
        <SvgText x={startX} y={230} color={STROKE.accent} size={12}>
          n ≡ 6 [7] ⇒ aₙ ≡ 0 et bₙ ≡ 0 [7]
        </SvgText>
        <SvgText x={startX} y={258} color={STROKE.ink} size={12}>
          donc dₙ = 7
        </SvgText>
        <SvgText x={startX} y={300} color={STROKE.mute} size={12}>
          pour les six autres restes : dₙ = 1
        </SvgText>
      </motion.g>
    </g>
  );
}

export function ArithmeticVisual({
  state,
  replayKey,
  onReplay,
}: {
  state: string;
  replayKey: number;
  onReplay: () => void;
}) {
  return (
    <VisualFrame label="Arithmétique · réseau et restes" caption={captions[state] ?? captions.line} onReplay={onReplay}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Réseau des solutions de l'équation diophantienne et tableau des restes modulo 7"
        className="block h-auto w-full"
      >
        <GraphPaper id="arith-grid" width={W} height={H} />
        <AnimatePresence mode="wait">
          <motion.g
            key={`${state}-${replayKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {state === "line" && <LineScene />}
            {state === "divisors" && <DivisorsScene />}
            {state === "residues" && <ResiduesScene />}
          </motion.g>
        </AnimatePresence>
      </svg>
    </VisualFrame>
  );
}