"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Exercise, Step } from "@/content/exam";
import { MathBlock, MathText, MarkBadge } from "@/components/math";
import { Button, Label } from "@/components/ui";
import { Practice } from "@/components/practice";
import { ComplexPlaneVisual } from "@/components/visuals/complex-plane";
import { ArithmeticVisual } from "@/components/visuals/arithmetic-visual";
import { SequenceVisual } from "@/components/visuals/sequence-visual";
import { FunctionVisual } from "@/components/visuals/function-visual";
import { cn } from "@/lib/cn";

type VisualProps = { state: string; replayKey: number; onReplay: () => void };

const visualMap: Record<string, React.ComponentType<VisualProps>> = {
  "exercice-1": ComplexPlaneVisual,
  "exercice-2": ArithmeticVisual,
  "exercice-3": SequenceVisual,
  "exercice-4": FunctionVisual,
};

function StepCard({
  step,
  index,
  active,
  filmId,
  registerRef,
}: {
  step: Step;
  index: number;
  active: boolean;
  filmId: string;
  registerRef: (el: HTMLElement | null) => void;
}) {
  return (
    <motion.article
      ref={registerRef}
      data-index={index}
      data-film-step={filmId}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
      className={cn(
        "scroll-mt-40 border-t py-7 pl-4 transition-colors duration-200 sm:pl-6",
        active ? "border-accent border-l-2" : "border-rule border-l-2 border-l-transparent",
      )}
      aria-current={active ? "step" : undefined}
    >
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[12px] text-accent">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="font-display text-[23px] leading-snug">{step.title}</h3>
      </div>
      {step.latex && (
        <MathBlock
          tex={step.latex}
          className="mt-4 overflow-x-auto border-l-2 border-rule-soft bg-paper-deep/40 px-4 py-3 text-[18px]"
        />
      )}
      <p className="mt-4 max-w-[64ch] text-[16px] leading-relaxed text-ink-soft">
        <MathText text={step.explanation} />
      </p>
      {step.rule && (
        <p className="mt-3 max-w-[64ch] border-l-2 border-hint/50 pl-3 text-[14px] leading-relaxed text-hint">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em]">Règle · </span>
          <MathText text={step.rule} />
        </p>
      )}
    </motion.article>
  );
}

export function ExerciseSection({ exercise }: { exercise: Exercise }) {
  const steps = exercise.steps;
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [openHints, setOpenHints] = useState<number[]>([]);
  const [hasRevealed, setHasRevealed] = useState(false);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const reduceMotion = useReducedMotion();

  const Visual = visualMap[exercise.id];
  const visualState = steps[Math.min(activeStep, steps.length - 1)]?.visual ?? steps[0].visual;

  const scrollToStep = useCallback(
    (i: number) => {
      const el = stepRefs.current[i];
      if (!el) return;
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    },
    [reduceMotion],
  );

  const revealNext = useCallback(() => {
    setHasRevealed(true);
    setVisibleCount((count) => Math.min(count + 1, steps.length));
  }, [steps.length]);

  // Scroll vers la nouvelle étape après révélation.
  useEffect(() => {
    if (hasRevealed && visibleCount > 1) scrollToStep(visibleCount - 1);
  }, [visibleCount, hasRevealed, scrollToStep]);

  // Lecture automatique façon vidéo. L'état effectif est dérivé :
  // arrivé à la dernière étape, la lecture s'arrête sans setState en cascade.
  const isPlaying = playing && visibleCount < steps.length;
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(revealNext, 5200);
    return () => window.clearTimeout(timer);
  }, [isPlaying, visibleCount, revealNext]);

  // Synchronisation du visuel avec l'étape visible.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveStep(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: 0 },
    );
    for (const el of stepRefs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [visibleCount]);

  function goToStep(i: number) {
    setHasRevealed(true);
    if (i < visibleCount) {
      scrollToStep(i);
      return;
    }
    // L'effet de révélation fera défiler jusqu'à la nouvelle dernière étape.
    setVisibleCount(i + 1);
  }

  function togglePlay() {
    if (isPlaying) {
      setPlaying(false);
      return;
    }
    if (visibleCount >= steps.length) replayAll();
    setPlaying(true);
  }

  function toggleHint(i: number) {
    setOpenHints((open) => (open.includes(i) ? open.filter((n) => n !== i) : [...open, i]));
  }

  function replayAll() {
    setPlaying(false);
    setHasRevealed(true);
    setVisibleCount(1);
    setActiveStep(0);
    setReplayKey((k) => k + 1);
    window.setTimeout(() => scrollToStep(0), 60);
  }

  // Remise à zéro silencieuse pour le mode film (sans défilement).
  function resetForFilm() {
    setPlaying(false);
    setHasRevealed(false);
    setVisibleCount(1);
    setActiveStep(0);
    setReplayKey((k) => k + 1);
  }

  return (
    <section id={exercise.id} className="scroll-mt-24 border-t border-rule" aria-labelledby={`${exercise.id}-title`}>
      <button
        type="button"
        data-film-reset={exercise.id}
        onClick={resetForFilm}
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      >
        Réinitialiser
      </button>
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Rail de marge : numéro, barème, navigation des étapes. */}
          <aside className="lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-baseline gap-4 lg:block">
                <span className="font-display text-[64px] leading-none text-accent tabular-nums">
                  {String(exercise.number).padStart(2, "0")}
                </span>
                <div className="lg:mt-4">
                  <Label>{exercise.topic}</Label>
                  <p className="mt-1 font-mono text-[12px] text-mute">
                    {exercise.points} points · {exercise.difficulty}
                  </p>
                </div>
              </div>
              <nav aria-label={`Étapes de l'exercice ${exercise.number}`} className="no-print mt-6 hidden lg:block">
                <Label>Correction</Label>
                <ol className="mt-3 space-y-1">
                  {steps.map((step, i) => (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => goToStep(i)}
                        className={cn(
                          "flex min-h-9 w-full items-center gap-2.5 rounded-sm px-2 text-left text-[13px] transition-colors",
                          i === activeStep ? "bg-paper-deep text-ink" : "text-mute hover:text-ink",
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full",
                            i < visibleCount ? "bg-accent" : "bg-rule",
                          )}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                        <span className="truncate">{step.title}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          {/* Colonne de lecture. */}
          <div className="min-w-0 lg:col-span-10">
            <header>
              <Label>Exercice {exercise.number}</Label>
              <h2
                id={`${exercise.id}-title`}
                className="mt-2 max-w-[20ch] font-display text-[clamp(30px,4vw,46px)] leading-[1.08] tracking-[-0.015em]"
              >
                {exercise.title}
              </h2>
              {exercise.intro && (
                <p className="mt-5 max-w-[68ch] text-[17px] leading-relaxed text-ink-soft">
                  <MathText text={exercise.intro} />
                </p>
              )}
            </header>

            {/* Énoncé. */}
            <div id={`${exercise.id}-enonce`} className="mt-10 scroll-mt-28 border-t border-rule pt-6">
              <Label>Énoncé</Label>
              <ol className="mt-4 divide-y divide-rule-soft">
                {exercise.statement.map((question) => (
                  <li key={question.id} className="grid gap-2 py-4 sm:grid-cols-[76px_1fr] sm:gap-4">
                    <span className="font-mono text-[12px] text-accent">{question.label}</span>
                    <div className="min-w-0">
                      {question.text && (
                        <p className="text-[16px] leading-relaxed text-ink-soft">
                          <MathText text={question.text} />
                        </p>
                      )}
                      {question.latex && (
                        <MathBlock tex={question.latex} className="mt-2 overflow-x-auto text-[18px]" />
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Copie de l'élève. */}
            <div id={`${exercise.id}-copie`} className="mt-10 scroll-mt-28 border-t border-rule pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Label>Copie de l&apos;élève</Label>
                <MarkBadge mark={exercise.student.verdict} />
              </div>
              <p className="mt-2 text-[13px] text-mute">{exercise.student.label}</p>
              <MathBlock
                tex={exercise.student.answerLatex}
                className="mt-4 overflow-x-auto border-l-2 border-accent bg-accent/5 px-4 py-4 text-[18px]"
              />
              <ul className="mt-5 space-y-4">
                {exercise.student.annotations.map((annotation) => (
                  <li key={annotation.target} className="grid gap-2 sm:grid-cols-[150px_1fr] sm:gap-4">
                    <div>
                      <MarkBadge mark={annotation.mark} />
                    </div>
                    <div>
                      <p className="font-medium text-[15px]">{annotation.target}</p>
                      <p className="mt-1 max-w-[60ch] text-[15px] leading-relaxed text-mute">
                        <MathText text={annotation.note} />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Diagnostic. */}
            <div id={`${exercise.id}-diagnostic`} className="mt-10 scroll-mt-28 border-t border-rule pt-6">
              <Label>Diagnostic</Label>
              <p className="mt-3 max-w-[66ch] text-[17px] leading-relaxed text-ink-soft">
                <MathText text={exercise.diagnosis.summary} />
              </p>
              <ol className="mt-5 divide-y divide-rule-soft border-y border-rule-soft">
                {exercise.diagnosis.items.map((item, i) => (
                  <li key={item.title} className="grid gap-2 py-5 sm:grid-cols-[40px_1fr] sm:gap-4">
                    <span className="font-mono text-[12px] text-mute">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-[20px]">{item.title}</h3>
                      <p className="mt-1.5 max-w-[62ch] text-[15px] leading-relaxed text-mute">
                        <MathText text={item.text} />
                      </p>
                      <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-correct">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em]">Correction · </span>
                        <MathText text={item.fix} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Indices. */}
            <div className="no-print mt-10 border-t border-rule pt-6">
              <Label className="text-hint">Indices avant le corrigé</Label>
              <div className="mt-4 flex flex-wrap gap-2">
                {exercise.hints.map((_, i) => (
                  <Button
                    key={i}
                    variant="ghost"
                    onClick={() => toggleHint(i)}
                    aria-expanded={openHints.includes(i)}
                    className="min-h-10 px-4 text-[14px]"
                  >
                    {openHints.includes(i) ? `Masquer l'indice ${i + 1}` : `Indice ${i + 1}`}
                  </Button>
                ))}
              </div>
              <AnimatePresence initial={false}>
                {openHints.map((i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="max-w-[64ch] overflow-hidden border-l-2 border-hint/60 pl-4 text-[15px] leading-relaxed text-hint"
                  >
                    <span className="mt-4 block">
                      <MathText text={exercise.hints[i]} />
                    </span>
                  </motion.p>
                ))}
              </AnimatePresence>
            </div>

            {/* Correction guidée. */}
            <div id={`${exercise.id}-correction`} className="mt-12 scroll-mt-28 border-t-2 border-ink pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <Label>Correction guidée</Label>
                  <p className="mt-1 font-mono text-[12px] text-mute">
                    Étape {Math.min(activeStep + 1, steps.length)} / {steps.length}
                  </p>
                </div>
                <div className="no-print flex flex-wrap items-center gap-2">
                  <Button
                    variant="ghost"
                    onClick={togglePlay}
                    aria-pressed={isPlaying}
                    className="min-h-10 px-4 text-[14px]"
                  >
                    {isPlaying ? "Pause" : "Lecture auto"}
                  </Button>
                  {visibleCount < steps.length ? (
                    <>
                      <Button
                        onClick={revealNext}
                        className="min-h-10 px-4 text-[14px]"
                        data-film-next={exercise.id}
                      >
                        Étape suivante
                      </Button>
                      <Button
                        variant="quiet"
                        onClick={() => {
                          setHasRevealed(true);
                          setVisibleCount(steps.length);
                        }}
                        className="min-h-10 px-2 text-[13px]"
                      >
                        Tout révéler
                      </Button>
                    </>
                  ) : (
                    <Button variant="ghost" onClick={replayAll} className="min-h-10 px-4 text-[14px]">
                      Revoir depuis le début
                    </Button>
                  )}
                </div>
              </div>

              <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1fr)_390px]">
                <div className="order-2 min-w-0 lg:order-1">
                  {steps.slice(0, visibleCount).map((step, i) => (
                    <StepCard
                      key={step.id}
                      step={step}
                      index={i}
                      active={i === activeStep}
                      filmId={`${exercise.id}-${i}`}
                      registerRef={(el) => {
                        stepRefs.current[i] = el;
                      }}
                    />
                  ))}
                  {visibleCount < steps.length && (
                    <div className="no-print border-t border-rule py-6 pl-4 sm:pl-6">
                      <Button onClick={revealNext} data-film-next={exercise.id}>
                        Étape suivante · {steps[visibleCount].title}
                      </Button>
                    </div>
                  )}
                </div>

                <div className="order-1 lg:order-2">
                  <div className="sticky top-[78px] z-20 max-h-[250px] overflow-hidden bg-paper sm:max-h-none lg:top-28">
                    <div className="[&_figcaption]:hidden sm:[&_figcaption]:block [&_svg]:h-[190px] [&_svg]:w-full sm:[&_svg]:h-auto">
                      {Visual ? (
                        <Visual
                          state={visualState}
                          replayKey={replayKey}
                          onReplay={() => setReplayKey((k) => k + 1)}
                        />
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Règles clés. */}
            <div id={`${exercise.id}-regles`} className="mt-12 scroll-mt-28 border-t border-rule pt-6">
              <Label>Règles clés</Label>
              <div className="mt-5 grid gap-0 md:grid-cols-3 md:divide-x md:divide-rule">
                {exercise.concepts.map((concept, i) => (
                  <div
                    key={concept.title}
                    className={cn(
                      "border-t border-rule-soft py-5 md:border-t-0 md:py-0",
                      i === 0 ? "md:pr-6" : i === exercise.concepts.length - 1 ? "md:pl-6" : "md:px-6",
                    )}
                  >
                    <h3 className="font-display text-[20px] leading-snug">{concept.title}</h3>
                    {concept.latex && (
                      <MathBlock tex={concept.latex} className="mt-3 overflow-x-auto text-[16px]" />
                    )}
                    <p className="mt-3 text-[14px] leading-relaxed text-mute">
                      <MathText text={concept.text} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modèle de réponse. */}
            <div
              id={`${exercise.id}-modele`}
              className="mt-12 scroll-mt-28 border-2 border-ink bg-ink px-5 py-7 text-paper sm:px-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/70">
                  Modèle de réponse
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8FD3AC]">
                  <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
                  Corrigé type
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {exercise.finalAnswer.lines.map((line, i) => (
                  <MathBlock key={i} tex={line} className="overflow-x-auto text-[18px]" />
                ))}
              </div>
              <p className="mt-5 max-w-[64ch] border-t border-paper/20 pt-4 text-[15px] leading-relaxed text-paper/80">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
                  À retenir ·{" "}
                </span>
                <MathText text={exercise.finalAnswer.takeaway} />
              </p>
            </div>

            {/* Entraînement. */}
            <div id={`${exercise.id}-pratique`} className="mt-10 scroll-mt-28">
              <Practice kind={exercise.practice} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}