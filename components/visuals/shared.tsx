"use client";

import { useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const STROKE = {
  ink: "var(--ink)",
  mute: "var(--mute)",
  rule: "var(--rule)",
  accent: "var(--accent)",
  correct: "var(--correct)",
  hint: "var(--hint)",
  warning: "var(--warning)",
} as const;

export function useDraw(replayKey: number) {
  const reduce = useReducedMotion();
  return {
    key: replayKey,
    initial: reduce ? { pathLength: 1 } : { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: reduce ? 0 : 1.1, ease: "easeOut" as const },
  };
}

export function GraphPaper({ id, width, height }: { id: string; width: number; height: number }) {
  return (
    <>
      <defs>
        <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse">
          <path
            d="M 22 0 L 0 0 0 22"
            fill="none"
            stroke="var(--rule-soft)"
            strokeWidth="1"
          />
        </pattern>
        <marker
          id={`${id}-arrow`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--mute)" />
        </marker>
      </defs>
      <rect width={width} height={height} fill={`url(#${id})`} />
    </>
  );
}

export function VisualFrame({
  label,
  caption,
  onReplay,
  children,
}: {
  label: string;
  caption: string;
  onReplay: () => void;
  children: ReactNode;
}) {
  return (
    <figure className="border border-rule bg-paper">
      <div className="flex items-center justify-between gap-3 border-b border-rule px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">{label}</span>
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-sm px-2 font-mono text-[10px] uppercase tracking-[0.12em] text-mute transition-colors hover:text-accent"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M10.5 6a4.5 4.5 0 1 1-1.3-3.2M10.5 1v2.5H8"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Rejouer
        </button>
      </div>
      {children}
      <figcaption className="border-t border-rule-soft px-3 py-2.5 text-[13px] leading-relaxed text-mute">
        {caption}
      </figcaption>
    </figure>
  );
}

export function SvgText({
  x,
  y,
  children,
  color = "var(--ink)",
  size = 11,
  anchor = "start",
  italic = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  italic?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={color}
      fontSize={size}
      textAnchor={anchor}
      fontFamily={italic ? "var(--font-display)" : "var(--font-mono)"}
      fontStyle={italic ? "italic" : "normal"}
    >
      {children}
    </text>
  );
}