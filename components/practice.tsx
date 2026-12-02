"use client";

import { useEffect, useState } from "react";
import type { PracticeKind } from "@/content/exam";
import { generatePractice, practiceLabels, type PracticeQuestion } from "@/content/practice";
import { MathBlock, MathText } from "@/components/math";
import { Button, Label } from "@/components/ui";

export function Practice({ kind }: { kind: PracticeKind }) {
  const [question, setQuestion] = useState<PracticeQuestion | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Génération côté client uniquement (Math.random) : on passe par un timer
    // pour éviter un setState synchrone dans l'effet et tout écart d'hydratation.
    const id = window.setTimeout(() => setQuestion(generatePractice(kind)), 0);
    return () => window.clearTimeout(id);
  }, [kind]);

  function regenerate() {
    if (loading) return;
    setLoading(true);
    setShowAnswer(false);
    // La génération est locale et instantanée ; le court état "loading" évite
    // les doubles clics et donne un retour visuel honnête.
    window.setTimeout(() => {
      setQuestion(generatePractice(kind));
      setLoading(false);
    }, 180);
  }

  return (
    <div className="border border-rule bg-paper-deep/40">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-5 py-3">
        <Label className="text-hint">À vous · {practiceLabels[kind]}</Label>
        <Button variant="quiet" onClick={regenerate} disabled={loading || !question} className="min-h-9 px-2 text-[13px]">
          {loading ? "Génération…" : "Nouvelle question"}
        </Button>
      </div>

      <div className="px-5 py-6">
        {!question ? (
          <div className="space-y-3" aria-busy="true" aria-label="Préparation d'une question">
            <div className="h-4 w-3/4 animate-pulse rounded-sm bg-rule-soft" />
            <div className="h-10 w-full animate-pulse rounded-sm bg-rule-soft" />
          </div>
        ) : (
          <>
            <p className="max-w-[62ch] text-[16px] leading-relaxed text-ink-soft">
              <MathText text={question.prompt} />
            </p>
            <MathBlock tex={question.questionLatex} className="mt-5 overflow-x-auto text-[19px]" />

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => setShowAnswer((v) => !v)}
                aria-expanded={showAnswer}
                aria-controls={`practice-answer-${kind}`}
                className="min-h-10 px-4 text-[14px]"
              >
                {showAnswer ? "Masquer la correction" : "Voir la correction"}
              </Button>
              <span className="text-[13px] text-mute">Essayez d&apos;abord sur papier.</span>
            </div>

            {showAnswer && (
              <div
                id={`practice-answer-${kind}`}
                className="mt-5 border-l-2 border-correct bg-correct/5 px-4 py-4"
              >
                <Label className="text-correct">Corrigé</Label>
                <MathBlock tex={question.answerLatex} className="mt-3 overflow-x-auto text-[18px]" />
                <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-ink-soft">
                  <MathText text={question.explanation} />
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}