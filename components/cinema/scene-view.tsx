"use client";

import Link from "next/link";
import { memo, useEffect, useState } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import type { Exercise } from "@/content/exam";
import { generatePractice, practiceLabels, type PracticeQuestion } from "@/content/practice";
import { MathBlock, MathText } from "@/components/math";
import { ComplexPlaneVisual } from "@/components/visuals/complex-plane";
import { ArithmeticVisual } from "@/components/visuals/arithmetic-visual";
import { SequenceVisual } from "@/components/visuals/sequence-visual";
import { FunctionVisual } from "@/components/visuals/function-visual";
import type { Scene } from "./scenes";

const visualMap: Record<
  string,
  React.ComponentType<{ state: string; replayKey: number; onReplay: () => void }>
> = {
  "exercice-1": ComplexPlaneVisual,
  "exercice-2": ArithmeticVisual,
  "exercice-3": SequenceVisual,
  "exercice-4": FunctionVisual,
};

const label = "font-mono text-[10px] uppercase tracking-[0.24em] text-screen-mute";
const display = "font-display leading-[1.04] tracking-[-0.02em] text-screen-ink";

function ScreenMark({ mark }: { mark: "correct" | "incorrect" | "incomplete" }) {
  const map = {
    correct: ["Correct", "text-screen-correct border-screen-correct/40"],
    incorrect: ["À corriger", "text-screen-accent border-screen-accent/40"],
    incomplete: ["Incomplet", "text-screen-warning border-screen-warning/40"],
  } as const;
  const [text, classes] = map[mark];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${classes}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {text}
    </span>
  );
}

function CinemaFigure({
  exerciseId,
  state,
  replayKey,
}: {
  exerciseId: string;
  state: string;
  replayKey: number;
}) {
  const Visual = visualMap[exerciseId];
  const reduceMotion = useReducedMotion();
  if (!Visual) return null;
  return (
    <div
      className="cinema-visual min-w-0 [&_figure]:border-0 [&_figure]:bg-transparent [&_figure>div:first-child]:hidden [&_figcaption]:hidden [&_svg]:mx-auto [&_svg]:h-[28vh] [&_svg]:max-h-[560px] [&_svg]:w-full sm:[&_svg]:h-[38vh] lg:[&_svg]:h-[58vh]"
      aria-label="Figure animée"
    >
      <MotionConfig skipAnimations={Boolean(reduceMotion)}>
        <Visual state={state} replayKey={replayKey} onReplay={() => {}} />
      </MotionConfig>
    </div>
  );
}

function CinemaPractice({
  ex,
  elapsed,
  playing,
  replayKey,
  onExtendScene,
}: {
  ex: Exercise;
  elapsed: number;
  playing: boolean;
  replayKey: number;
  onExtendScene: () => void;
}) {
  const [question, setQuestion] = useState<PracticeQuestion | null>(null);
  const [questionStart, setQuestionStart] = useState(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setQuestion(generatePractice(ex.practice));
      setQuestionStart(0);
      setRevealed(false);
    }, 0);
    return () => window.clearTimeout(id);
  }, [ex.practice, replayKey]);

  const showAnswer = revealed || (playing && elapsed - questionStart >= 6);

  function nextQuestion() {
    setQuestion(generatePractice(ex.practice));
    setQuestionStart(0);
    setRevealed(false);
    onExtendScene();
  }

  return (
    <div className="flex h-full min-h-0 flex-col justify-center">
      <p className={label}>À vous · {practiceLabels[ex.practice]}</p>
      {!question ? (
        <div className="mt-6 h-28 w-full max-w-[680px] animate-pulse bg-screen-soft" />
      ) : (
        <>
          <p className="mt-5 max-w-[62ch] text-[clamp(16px,1.8vw,22px)] leading-relaxed text-screen-ink/85">
            <MathText text={question.prompt} />
          </p>
          <MathBlock
            tex={question.questionLatex}
            className="mt-5 max-w-full overflow-x-auto border-l-2 border-screen-accent bg-screen-soft px-4 py-3 text-[clamp(18px,2.2vw,27px)]"
          />
          <div className="min-h-[92px]">
            {showAnswer ? (
              <div className="mt-5 border-l-2 border-screen-correct bg-screen-soft/70 px-4 py-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-screen-correct">
                  Corrigé
                </p>
                <MathBlock
                  tex={question.answerLatex}
                  className="mt-1.5 max-w-full overflow-x-auto text-[clamp(15px,1.8vw,21px)]"
                />
                <p className="mt-2 max-w-[64ch] text-[13px] leading-relaxed text-screen-mute">
                  <MathText text={question.explanation} />
                </p>
              </div>
            ) : (
              <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-screen-mute">
                Corrigé dans quelques instants…
              </p>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {!showAnswer && (
              <button
                type="button"
                onClick={() => {
                  setRevealed(true);
                  onExtendScene();
                }}
                className="min-h-11 rounded-sm border border-screen-rule px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-screen-ink transition-colors hover:border-screen-ink"
              >
                Voir le corrigé
              </button>
            )}
            <button
              type="button"
              onClick={nextQuestion}
              className="min-h-11 rounded-sm border border-screen-rule px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-screen-mute transition-colors hover:border-screen-ink hover:text-screen-ink"
            >
              Nouvelle question
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function SceneViewComponent({
  scene,
  replayKey,
  playing,
  elapsed,
  durationLabel,
  onToggle,
  onReplay,
  onExtendScene,
}: {
  scene: Scene;
  replayKey: number;
  playing: boolean;
  elapsed: number;
  durationLabel: string;
  onToggle: () => void;
  onReplay: () => void;
  onExtendScene: () => void;
}) {
  if (scene.kind === "title") {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className={label}>Baccalauréat 2022 · Sciences de l&apos;informatique</p>
        <h1 className={`mt-6 text-[clamp(54px,9.5vw,132px)] ${display}`}>Copie corrigée</h1>
        <p className="mt-4 font-display text-[clamp(21px,3vw,40px)] leading-tight text-screen-mute">
          Mathématiques · quatre exercices
        </p>
        <div className="mt-8 h-[3px] w-24 bg-screen-accent" />
        <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-screen-mute">
          Le sujet et le corrigé officiel, mis en scènes. Durée : {durationLabel}. Les commandes
          restent disponibles au clavier et à la souris.
        </p>
        <div className="mt-8 flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-screen-mute">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${playing ? "animate-pulse bg-screen-accent" : "bg-screen-mute"}`}
          />
          {playing ? "Lecture automatique" : "Film en pause"}
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm border border-screen-rule px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-screen-mute transition-colors hover:border-screen-ink hover:text-screen-ink"
        >
          {playing ? (
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <rect x="2.5" y="2" width="2.6" height="8" fill="currentColor" />
              <rect x="6.9" y="2" width="2.6" height="8" fill="currentColor" />
            </svg>
          ) : (
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M3 2.2 10 6 3 9.8V2.2Z" fill="currentColor" />
            </svg>
          )}
          {playing ? "Mettre en pause" : "Reprendre"}
        </button>
      </div>
    );
  }

  if (scene.kind === "chapter") {
    return (
      <div className="flex h-full flex-col justify-center">
        <p className={label}>Chapitre {scene.ex.number} / 4</p>
        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
          <span className="font-display text-[clamp(104px,19vw,236px)] leading-[0.78] text-screen-accent tabular-nums">
            {String(scene.ex.number).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h2 className={`text-[clamp(32px,4.8vw,66px)] ${display}`}>{scene.ex.title}</h2>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-screen-mute">
              {scene.ex.topic} · {scene.ex.points} points · {scene.ex.difficulty}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (scene.kind === "brief") {
    return (
      <div className="flex h-full flex-col justify-center">
        <p className={label}>Mise en situation · Exercice {scene.ex.number}</p>
        <h2 className={`mt-4 max-w-[20ch] text-[clamp(28px,3.8vw,52px)] ${display}`}>
          {scene.ex.title}
        </h2>
        <div className="mt-7 h-px w-20 bg-screen-accent" />
        <p className="mt-7 max-w-[72ch] text-[clamp(19px,2.4vw,32px)] leading-relaxed text-screen-ink/85">
          <MathText text={scene.ex.intro ?? ""} />
        </p>
      </div>
    );
  }

  if (scene.kind === "statement") {
    return (
      <div className="flex h-full min-h-0 flex-col justify-center">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className={label}>Énoncé · Exercice {scene.ex.number}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-screen-mute">
            {scene.page} / {scene.pages}
          </p>
        </div>
        <div className="mt-6 space-y-7">
          {scene.questions.map((question) => (
            <div
              key={question.id}
              className="grid grid-cols-[58px_minmax(0,1fr)] gap-4 border-t border-screen-rule pt-4 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-6"
            >
              <span className="font-mono text-[14px] text-screen-accent sm:text-[17px]">
                {question.label}
              </span>
              <div className="min-w-0 text-[clamp(18px,2.2vw,30px)] leading-relaxed text-screen-ink/90">
                {question.text && <MathText text={question.text} />}
                {question.latex && (
                  <MathBlock
                    tex={question.latex}
                    className="mt-2 max-w-full overflow-x-auto text-[clamp(19px,2.4vw,30px)]"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (scene.kind === "student") {
    return (
      <div className="flex h-full min-h-0 flex-col justify-center">
        <div className="flex flex-wrap items-center gap-3">
          <p className={label}>Copie de l&apos;élève · Exercice {scene.ex.number}</p>
          <ScreenMark mark={scene.ex.student.verdict} />
          <span className="text-[11px] text-screen-mute">{scene.ex.student.label}</span>
        </div>
        <MathBlock
          tex={scene.ex.student.answerLatex}
          className="mt-4 max-w-full overflow-x-auto border-l-2 border-screen-accent bg-screen-soft px-4 py-3 text-[clamp(16px,2vw,24px)]"
        />
        <div className="mt-5 grid gap-x-8 gap-y-4 md:grid-cols-2">
          {scene.ex.student.annotations.map((annotation) => (
            <div key={annotation.target} className="border-t border-screen-rule pt-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <ScreenMark mark={annotation.mark} />
                <span className="text-[13px] font-medium text-screen-ink">{annotation.target}</span>
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-screen-mute sm:text-[13px]">
                <MathText text={annotation.note} />
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (scene.kind === "diagnosis") {
    return (
      <div className="flex h-full min-h-0 flex-col justify-center">
        <p className={label}>Diagnostic · Exercice {scene.ex.number}</p>
        <p className="mt-4 max-w-[70ch] text-[clamp(17px,2vw,25px)] leading-relaxed text-screen-ink/90">
          <MathText text={scene.ex.diagnosis.summary} />
        </p>
        <div className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-3">
          {scene.ex.diagnosis.items.map((item, i) => (
            <div key={item.title} className="border-t border-screen-rule pt-3">
              <span className="font-mono text-[10px] text-screen-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1.5 font-display text-[clamp(18px,1.9vw,25px)] leading-snug text-screen-ink">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-screen-mute sm:text-[13px]">
                <MathText text={item.text} />
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-screen-correct sm:text-[13px]">
                <MathText text={item.fix} />
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (scene.kind === "step") {
    return (
      <div className="grid h-full min-h-0 items-center gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,1.05fr)] lg:gap-10">
        <div className="min-w-0">
          <p className={label}>
            Correction · Exercice {scene.ex.number} · Étape {scene.index + 1}/{scene.ex.steps.length}
          </p>
          <h2 className={`mt-3 text-[clamp(27px,3.4vw,48px)] ${display}`}>{scene.step.title}</h2>
          {scene.step.latex && (
            <MathBlock
              tex={scene.step.latex}
              className={`mt-5 max-w-full overflow-x-auto border-l-2 border-screen-accent bg-screen-soft px-4 py-3 ${
                scene.step.latex.length > 150
                  ? "text-[clamp(14px,1.55vw,21px)]"
                  : "text-[clamp(17px,2vw,28px)]"
              }`}
            />
          )}
          {scene.step.rule && (
            <p className="mt-4 max-w-[58ch] border-l-2 border-screen-hint/60 pl-3 text-[13px] leading-relaxed text-screen-hint sm:text-[14px]">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em]">Règle · </span>
              <MathText text={scene.step.rule} />
            </p>
          )}
        </div>
        <CinemaFigure exerciseId={scene.ex.id} state={scene.step.visual} replayKey={replayKey} />
      </div>
    );
  }

  if (scene.kind === "rules") {
    return (
      <div className="flex h-full min-h-0 flex-col justify-center">
        <p className={label}>Règles clés · Exercice {scene.ex.number}</p>
        <div className="mt-6 grid gap-x-9 gap-y-6 md:grid-cols-3">
          {scene.ex.concepts.map((concept) => (
            <div key={concept.title} className="border-t border-screen-rule pt-4">
              <h3 className="font-display text-[clamp(20px,2.2vw,29px)] leading-snug text-screen-ink">
                {concept.title}
              </h3>
              {concept.latex && (
                <MathBlock
                  tex={concept.latex}
                  className="mt-3 max-w-full overflow-x-auto text-[clamp(16px,1.75vw,22px)]"
                />
              )}
              <p className="mt-3 text-[13px] leading-relaxed text-screen-mute">
                <MathText text={concept.text} />
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (scene.kind === "final") {
    return (
      <div className="flex h-full min-h-0 flex-col justify-center">
        <div className="flex flex-wrap items-center gap-3">
          <p className={label}>Modèle de réponse · Exercice {scene.ex.number}</p>
          <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-screen-correct">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
            Corrigé type
          </span>
        </div>
        <div className="mt-5 space-y-2.5">
          {scene.ex.finalAnswer.lines.map((line, i) => (
            <MathBlock
              key={i}
              tex={line}
              className="max-w-full overflow-x-auto text-[clamp(17px,2vw,26px)]"
            />
          ))}
        </div>
        <p className="mt-6 max-w-[68ch] border-t border-screen-rule pt-4 text-[14px] leading-relaxed text-screen-mute">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-screen-accent">
            À retenir ·{" "}
          </span>
          <MathText text={scene.ex.finalAnswer.takeaway} />
        </p>
      </div>
    );
  }

  if (scene.kind === "practice") {
    return (
      <CinemaPractice
        ex={scene.ex}
        elapsed={elapsed}
        playing={playing}
        replayKey={replayKey}
        onExtendScene={onExtendScene}
      />
    );
  }

  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p className={label}>Fin du film</p>
      <h2 className={`mt-5 text-[clamp(46px,7.5vw,100px)] ${display}`}>À vous de jouer.</h2>
      <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-screen-mute">
        Reprenez une question, refaites-la sur papier, puis vérifiez avec le corrigé. La version
        lecture permet d&apos;avancer à votre rythme.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex min-h-13 items-center gap-2 rounded-sm bg-screen-accent px-7 py-3 text-[16px] font-medium text-screen transition-colors hover:bg-screen-ink"
        >
          Revoir le film
        </button>
        <Link
          href="/lecture"
          className="inline-flex min-h-13 items-center rounded-sm border border-screen-rule px-7 py-3 text-[16px] text-screen-ink transition-colors hover:border-screen-ink"
        >
          Version lecture
        </Link>
      </div>
    </div>
  );
}

export const SceneView = memo(SceneViewComponent);
