"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";

export const FILM_START_EVENT = "film:start";

export type FilmExercise = {
  id: string;
  number: number;
  title: string;
  stepCount: number;
};

type Phase = "idle" | "playing" | "paused" | "ended";

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

function PlayIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 2.2 10 6 3 9.8V2.2Z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="2.5" y="2" width="2.6" height="8" fill="currentColor" />
      <rect x="6.9" y="2" width="2.6" height="8" fill="currentColor" />
    </svg>
  );
}

/** Bouton d'entrée : un clic, puis la page se déroule seule. */
export function FilmStartButton({
  children = "Lancer le film",
  className,
  variant = "primary",
}: {
  children?: React.ReactNode;
  className?: string;
  variant?: "primary" | "ghost";
}) {
  return (
    <Button
      variant={variant}
      className={className}
      data-film-start="true"
      onClick={() => window.dispatchEvent(new Event(FILM_START_EVENT))}
    >
      <PlayIcon />
      {children}
    </Button>
  );
}

/**
 * Lecteur « film » : fait défiler toute la page et pilote les corrections.
 * Un clic sur Lancer le film, puis plus rien à faire — comme une vidéo.
 */
export function FilmPlayer({ exercises }: { exercises: FilmExercise[] }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [chapter, setChapter] = useState("");
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const phaseRef = useRef<Phase>("idle");
  const speedRef = useRef(1);
  const runRef = useRef(0);
  const doneUnits = useRef(0);
  const reduceMotion = useReducedMotion();

  const totalUnits = exercises.reduce((sum, ex) => sum + 3 + ex.stepCount + 2, 0);

  const setPhaseBoth = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const tick = useCallback(
    (label: string, units = 1) => {
      setChapter(label);
      doneUnits.current += units;
      setProgress(Math.min(100, Math.round((doneUnits.current / totalUnits) * 100)));
    },
    [totalUnits],
  );

  const scrollTo = useCallback(
    (selector: string, block: ScrollLogicalPosition = "start") => {
      const el = document.querySelector(selector);
      if (!el) return;
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block });
    },
    [reduceMotion],
  );

  const waitFor = useCallback(async (selector: string, token: number, timeout = 1800) => {
    const startedAt = Date.now();
    while (Date.now() - startedAt < timeout) {
      if (token !== runRef.current) return null;
      const el = document.querySelector(selector);
      if (el) return el;
      await wait(60);
    }
    return document.querySelector(selector);
  }, []);

  /** Attend `ms` en respectant pause, arrêt et vitesse. */
  const dwell = useCallback(async (ms: number, token: number): Promise<boolean> => {
    let elapsed = 0;
    while (elapsed < ms) {
      if (token !== runRef.current) return false;
      if (phaseRef.current === "paused") {
        await wait(150);
        continue;
      }
      if (phaseRef.current !== "playing") return false;
      const slice = Math.min(120, ms - elapsed);
      await wait(slice);
      elapsed += slice * speedRef.current;
    }
    return token === runRef.current;
  }, []);

  const start = useCallback(async () => {
    const token = ++runRef.current;
    doneUnits.current = 0;
    setProgress(0);
    setPhaseBoth("playing");

    // Repartir de la première étape de chaque exercice, sans faire défiler.
    document
      .querySelectorAll<HTMLButtonElement>("[data-film-reset]")
      .forEach((button) => button.click());
    await wait(200);

    for (const ex of exercises) {
      if (token !== runRef.current) return;

      setChapter(`Exercice ${ex.number} · Énoncé`);
      scrollTo(`#${ex.id}`);
      if (!(await dwell(5600, token))) return;
      tick(`Exercice ${ex.number} · Énoncé`);

      setChapter(`Exercice ${ex.number} · Copie de l'élève`);
      scrollTo(`#${ex.id}-copie`);
      if (!(await dwell(4600, token))) return;
      tick(`Exercice ${ex.number} · Copie de l'élève`);

      setChapter(`Exercice ${ex.number} · Diagnostic`);
      scrollTo(`#${ex.id}-diagnostic`);
      if (!(await dwell(4600, token))) return;
      tick(`Exercice ${ex.number} · Diagnostic`);

      setChapter(`Exercice ${ex.number} · Correction guidée`);
      scrollTo(`#${ex.id}-correction`);
      if (!(await dwell(1400, token))) return;

      for (let i = 0; i < ex.stepCount; i++) {
        if (token !== runRef.current) return;
        if (i > 0) {
          const next = document.querySelector<HTMLButtonElement>(
            `[data-film-next="${ex.id}"]`,
          );
          if (!next) break;
          next.click();
          if (!(await dwell(420, token))) return;
        }
        const stepEl = await waitFor(`[data-film-step="${ex.id}-${i}"]`, token);
        if (!stepEl) return;
        stepEl.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        setChapter(`Exercice ${ex.number} · Étape ${i + 1}/${ex.stepCount}`);
        if (!(await dwell(5400, token))) return;
        tick(`Exercice ${ex.number} · Étape ${i + 1}/${ex.stepCount}`);
      }

      setChapter(`Exercice ${ex.number} · Règles clés`);
      scrollTo(`#${ex.id}-regles`);
      if (!(await dwell(4200, token))) return;
      tick(`Exercice ${ex.number} · Règles clés`);

      setChapter(`Exercice ${ex.number} · Modèle de réponse`);
      scrollTo(`#${ex.id}-modele`);
      if (!(await dwell(5200, token))) return;
      tick(`Exercice ${ex.number} · Modèle de réponse`);

      setChapter(`Exercice ${ex.number} · À vous de jouer`);
      scrollTo(`#${ex.id}-pratique`);
      if (!(await dwell(3200, token))) return;
    }

    if (token !== runRef.current) return;
    setChapter("Correction terminée");
    setProgress(100);
    setPhaseBoth("ended");
  }, [dwell, exercises, reduceMotion, scrollTo, setPhaseBoth, tick, waitFor]);

  // Démarrage depuis le hero, l'en-tête ou le bouton flottant.
  useEffect(() => {
    const onStart = () => void start();
    window.addEventListener(FILM_START_EVENT, onStart);
    return () => window.removeEventListener(FILM_START_EVENT, onStart);
  }, [start]);

  // Toute interaction réelle met le film en pause : on ne se bat pas avec l'utilisateur.
  useEffect(() => {
    if (phase !== "playing") return;
    const pause = () => setPhaseBoth("paused");
    const onWheel = () => pause();
    const onTouch = () => pause();
    const onKey = () => pause();
    const onClick = (event: MouseEvent) => {
      if (!event.isTrusted) return; // clics automatiques du lecteur
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-film-player]")) return;
      if (target?.closest("[data-film-start]")) return;
      pause();
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [phase, setPhaseBoth]);

  function stop() {
    runRef.current += 1;
    setPhaseBoth("idle");
    setChapter("");
    setProgress(0);
    doneUnits.current = 0;
  }

  function toggle() {
    if (phase === "playing") {
      setPhaseBoth("paused");
    } else if (phase === "paused") {
      setPhaseBoth("playing");
    } else {
      void start();
    }
  }

  function cycleSpeed() {
    const speeds = [1, 1.25, 1.5, 0.75];
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    speedRef.current = next;
    setSpeed(next);
  }

  if (phase === "idle") {
    return (
      <div data-film-player="true" className="no-print fixed bottom-5 right-5 z-40">
        <Button onClick={() => void start()} className="shadow-float">
          <PlayIcon />
          Lecture film
        </Button>
      </div>
    );
  }

  const label =
    phase === "playing" ? "Pause" : phase === "paused" ? "Reprendre" : "Revoir le film";

  return (
    <div
      data-film-player="true"
      className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-3 sm:px-6 sm:pb-5"
      role="region"
      aria-label="Lecteur du film de correction"
    >
      <div className="pointer-events-auto w-full max-w-[760px] border border-ink bg-paper shadow-float">
        <div className="flex items-center gap-2 px-2 py-2 sm:gap-3 sm:px-3">
          <button
            type="button"
            onClick={toggle}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm bg-ink px-3 text-[14px] font-medium text-paper transition-colors hover:bg-accent sm:px-4"
          >
            {phase === "playing" ? <PauseIcon /> : <PlayIcon />}
            <span className="hidden sm:inline">{label}</span>
          </button>

          <div className="min-w-0 flex-1">
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
              {chapter || "Film de correction"}
            </p>
            <div
              className="mt-1.5 h-[3px] w-full bg-rule-soft"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label="Progression du film"
            >
              <div
                className="h-full bg-accent transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={cycleSpeed}
            className="min-h-11 shrink-0 rounded-sm px-2 font-mono text-[12px] text-mute transition-colors hover:text-ink"
            aria-label={`Vitesse de lecture : ${speed} fois`}
          >
            {speed}×
          </button>

          <button
            type="button"
            onClick={stop}
            className={cn(
              "min-h-11 shrink-0 rounded-sm px-2 font-mono text-[18px] leading-none text-mute transition-colors hover:text-accent",
            )}
            aria-label="Fermer le lecteur"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}