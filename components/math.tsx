import katex from "katex";
import { splitMath } from "@/lib/cn";

function render(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex, {
    displayMode,
    throwOnError: false,
    strict: false,
    output: "htmlAndMathml",
    trust: false,
  });
}

/** Formule en ligne ou en bloc, rendue par KaTeX (HTML + MathML pour les lecteurs d'écran). */
export function Math({ tex, display = false, className }: { tex: string; display?: boolean; className?: string }) {
  return (
    <span
      className={className}
      // KaTeX produit un HTML sûr (trust: false, pas de \html@...). 
      dangerouslySetInnerHTML={{ __html: render(tex, display) }}
    />
  );
}

/** Formule en bloc centrée dans sa colonne de lecture. */
export function MathBlock({ tex, className }: { tex: string; className?: string }) {
  return (
    <div
      className={className}
      // KaTeX produit un HTML sûr.
      dangerouslySetInnerHTML={{ __html: render(tex, true) }}
    />
  );
}

/** Texte français avec maths en ligne $...$. */
export function MathText({ text, className }: { text: string; className?: string }) {
  const parts = splitMath(text);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        part.type === "math" ? <Math key={i} tex={part.value} /> : <span key={i}>{part.value}</span>,
      )}
    </span>
  );
}

export function MarkBadge({ mark }: { mark: "correct" | "incorrect" | "incomplete" }) {
  const map = {
    correct: { label: "Correct", className: "text-correct border-correct/40 bg-correct/5" },
    incorrect: { label: "À corriger", className: "text-accent border-accent/40 bg-accent/5" },
    incomplete: { label: "Incomplet", className: "text-warning border-warning/40 bg-warning/5" },
  } as const;
  const item = map[mark];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] ${item.className}`}
    >
      <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      {item.label}
    </span>
  );
}