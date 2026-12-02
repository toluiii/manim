"use client";

import Link from "next/link";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Exercise } from "@/content/exam";
import { MathText } from "@/components/math";
import { cn } from "@/lib/cn";
import { SceneView } from "./scene-view";
import {
  buildScenes,
  chapterMarks,
  formatMinutes,
  formatTime,
  sceneLabel,
  sceneShortLabel,
  sceneSubtitle,
  totalDuration,
} from "./scenes";

const SubtitleLine = memo(function SubtitleLine({ text }: { text: string }) {
  return (
    <p className="line-clamp-2 max-w-[min(94vw,1080px)] bg-black/78 px-4 py-2 text-center text-[clamp(13px,1.35vw,17px)] leading-relaxed text-white [text-shadow:0_1px_2px_#000]">
      <MathText text={text} />
    </p>
  );
});

function PlayIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 2.2 10 6 3 9.8V2.2Z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="2.5" y="2" width="2.6" height="8" fill="currentColor" />
      <rect x="6.9" y="2" width="2.6" height="8" fill="currentColor" />
    </svg>
  );
}

function SkipIcon({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      {direction === "next" ? (
        <>
          <path d="M3 2.5 9 7l-6 4.5V2.5Z" fill="currentColor" />
          <rect x="10" y="2.5" width="1.6" height="9" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M11 2.5 5 7l6 4.5V2.5Z" fill="currentColor" />
          <rect x="2.4" y="2.5" width="1.6" height="9" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function ReplayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M11.5 7a4.5 4.5 0 1 1-1.3-3.2M11.5 1.5V4H9"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FullscreenIcon({ active }: { active: boolean }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {active ? (
        <path
          d="M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function CinemaPlayer({ exercises }: { exercises: Exercise[] }) {
  const scenes = useMemo(() => buildScenes(exercises), [exercises]);
  const marks = useMemo(() => chapterMarks(scenes), [scenes]);
  const starts = useMemo(() => {
    const values = [0];
    for (const scene of scenes) values.push(values[values.length - 1] + scene.duration);
    return values;
  }, [scenes]);
  const total = totalDuration(scenes);
  const totalRef = useRef(total);

  const [time, setTime] = useState(0);
  const timeRef = useRef(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [replayKey, setReplayKey] = useState(0);
  const [captions, setCaptions] = useState(true);
  const [chromeVisible, setChromeVisible] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const hideTimer = useRef<number | undefined>(undefined);
  const reduceMotion = useReducedMotion();

  const index = useMemo(() => {
    let low = 0;
    let high = scenes.length - 1;
    let found = 0;
    while (low <= high) {
      const middle = Math.floor((low + high) / 2);
      if (starts[middle] <= time) {
        found = middle;
        low = middle + 1;
      } else {
        high = middle - 1;
      }
    }
    return found;
  }, [scenes.length, starts, time]);

  const scene = scenes[index];
  const elapsed = Math.max(0, time - starts[index]);
  const currentTotal = Math.min(time, total);
  const progress = total > 0 ? Math.min(100, (currentTotal / total) * 100) : 100;
  const subtitle = sceneSubtitle(scene);
  const durationLabel = formatMinutes(total);

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(scenes.length - 1, next));
      timeRef.current = starts[clamped];
      setTime(starts[clamped]);
      setReplayKey((key) => key + 1);
    },
    [scenes.length, starts, setReplayKey, setTime],
  );

  const replay = useCallback(() => {
    timeRef.current = 0;
    setTime(0);
    setPlaying(true);
    setReplayKey((key) => key + 1);
  }, [setPlaying, setReplayKey, setTime]);

  const replayScene = useCallback(() => {
    timeRef.current = starts[index];
    setTime(starts[index]);
    setPlaying(true);
    setReplayKey((key) => key + 1);
  }, [index, setPlaying, setReplayKey, setTime, starts]);

  const extendScene = useCallback(() => {
    timeRef.current = starts[index];
    setTime(starts[index]);
  }, [index, setTime, starts]);

  const toggle = useCallback(() => {
    if (timeRef.current >= totalRef.current) {
      replay();
      return;
    }
    setPlaying((value) => !value);
  }, [replay, setPlaying]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await containerRef.current?.requestFullscreen();
      }
    } catch {
      // Le plein écran peut être refusé : le film reste utilisable.
    }
  }, []);

  // Horloge calée sur le temps réel : les scènes sont des plans, pas des sections.
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    let lastPaint = last;
    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.25);
      last = now;
      const next = Math.min(total, timeRef.current + delta * speed);
      timeRef.current = next;
      if (next >= total) {
        setTime(next);
        setPlaying(false);
        return;
      }
      // 20 Hz suffisent pour l'horloge ; les animations, elles, restent en rAF.
      if (now - lastPaint >= 50) {
        setTime(next);
        lastPaint = now;
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [playing, speed, total]);

  // Clavier : lecture, plans, replay, sous-titres et plein écran.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      const interactive = target?.closest("button, a, [role='slider']");
      if (event.code === "Space" && !interactive) {
        event.preventDefault();
        toggle();
      } else if (event.code === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.code === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key.toLowerCase() === "r") {
        event.preventDefault();
        replayScene();
      } else if (event.key.toLowerCase() === "c") {
        event.preventDefault();
        setCaptions((value) => !value);
      } else if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        void toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, index, replayScene, toggle, toggleFullscreen]);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // Les commandes s'effacent pendant la lecture, comme sur un écran de cinéma.
  useEffect(() => {
    if (!playing) {
      const id = window.setTimeout(() => setChromeVisible(true), 0);
      return () => window.clearTimeout(id);
    }
    const arm = () => {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = window.setTimeout(() => setChromeVisible(false), 2800);
    };
    const onActivity = () => {
      setChromeVisible(true);
      arm();
    };
    arm();
    window.addEventListener("mousemove", onActivity);
    window.addEventListener("keydown", onActivity);
    window.addEventListener("touchstart", onActivity, { passive: true });
    return () => {
      window.clearTimeout(hideTimer.current);
      window.removeEventListener("mousemove", onActivity);
      window.removeEventListener("keydown", onActivity);
      window.removeEventListener("touchstart", onActivity);
    };
  }, [index, playing]);

  function seek(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const next = ratio * total;
    timeRef.current = next;
    setTime(next);
    setReplayKey((key) => key + 1);
  }

  function cycleSpeed() {
    const speeds = [1, 1.25, 1.5, 0.75];
    setSpeed((value) => speeds[(speeds.indexOf(value) + 1) % speeds.length]);
  }

  const chromeClass = chromeVisible ? "opacity-100" : "pointer-events-none opacity-0";

  return (
    <main
      id="contenu"
      ref={containerRef}
      className={cn(
        "fixed inset-0 z-[100] overflow-hidden bg-screen text-screen-ink",
        !chromeVisible && playing && "cursor-none",
      )}
      aria-label="Film de correction"
    >
      {/* Halo de salle et grain : le film n'est pas une page qui défile. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,0,0.52)_100%)]"
      />
      <div aria-hidden="true" className="cinema-grain pointer-events-none absolute inset-0" />

      <div className="cinema-stage absolute inset-0 px-5 pb-44 pt-20 sm:px-10 lg:px-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={scene.id}
            className="mx-auto h-full max-w-[1500px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
          >
            <SceneView
              scene={scene}
              replayKey={replayKey}
              playing={playing}
              elapsed={scene.kind === "practice" ? Math.floor(elapsed * 5) / 5 : 0}
              durationLabel={durationLabel}
              onToggle={toggle}
              onReplay={replay}
              onExtendScene={extendScene}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Sous-titres. */}
      {captions && subtitle && (
        <div className="cinema-subtitle pointer-events-none absolute inset-x-0 bottom-24 z-20 flex justify-center px-4 sm:bottom-[104px]">
          <SubtitleLine text={subtitle} />
        </div>
      )}

      {/* Barre haute. */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 z-30 flex items-center gap-4 border-b border-screen-rule bg-screen/95 px-5 py-3 backdrop-blur-sm transition-opacity duration-300 sm:px-10 lg:px-16",
          chromeClass,
        )}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-screen-ink">
          Copie corrigée
        </span>
        <span className="hidden truncate font-mono text-[10px] uppercase tracking-[0.16em] text-screen-mute sm:block">
          {sceneShortLabel(scene)}
        </span>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-screen-mute lg:block">
            {durationLabel} · 4 exercices
          </span>
          <Link
            href="/lecture"
            className="inline-flex min-h-11 items-center rounded-sm border border-screen-rule px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-screen-mute transition-colors hover:border-screen-ink hover:text-screen-ink"
          >
            <span className="hidden sm:inline">Version&nbsp;</span>lecture
          </Link>
        </div>
      </div>

      {/* Commandes et timeline. */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 z-30 border-t border-screen-rule bg-screen/95 px-5 pb-4 pt-2 backdrop-blur-sm transition-opacity duration-300 sm:px-10 lg:px-16",
          chromeClass,
        )}
      >
        <div
          className="group relative cursor-pointer py-2"
          onClick={seek}
          onKeyDown={(event) => {
            if (event.code === "ArrowRight" || event.code === "ArrowLeft") {
              event.preventDefault();
              event.stopPropagation();
              goTo(index + (event.code === "ArrowRight" ? 1 : -1));
            } else if (event.key === "Home") {
              event.preventDefault();
              goTo(0);
            } else if (event.key === "End") {
              event.preventDefault();
              goTo(scenes.length - 1);
            }
          }}
          role="slider"
          aria-label="Progression du film"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          aria-valuetext={`${sceneLabel(scene)}, ${formatTime(currentTotal)}`}
          tabIndex={0}
        >
          <div className="relative h-[3px] w-full bg-screen-rule">
            <div
              className="absolute inset-y-0 left-0 bg-screen-accent"
              style={{ width: `${progress}%` }}
            />
            {marks.map((mark) => (
              <span
                key={mark.index}
                className="absolute top-1/2 h-2.5 w-px -translate-y-1/2 bg-screen-mute/70"
                style={{ left: `${(starts[mark.index] / total) * 100}%` }}
                title={mark.label}
              />
            ))}
            <span
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-screen-accent opacity-0 transition-opacity group-hover:opacity-100"
              style={{ left: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-1.5 flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={toggle}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm bg-screen-ink text-screen transition-colors hover:bg-screen-accent"
            aria-label={playing ? "Mettre en pause" : "Lire"}
          >
            {playing ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
          </button>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-screen-mute transition-colors hover:text-screen-ink"
            aria-label="Scène précédente"
          >
            <SkipIcon direction="prev" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-screen-mute transition-colors hover:text-screen-ink"
            aria-label="Scène suivante"
          >
            <SkipIcon direction="next" />
          </button>
          <button
            type="button"
            onClick={replayScene}
            className="hidden min-h-11 min-w-11 items-center justify-center rounded-sm text-screen-mute transition-colors hover:text-screen-ink sm:inline-flex"
            aria-label="Rejouer la scène"
            title="Rejouer la scène (R)"
          >
            <ReplayIcon />
          </button>

          <span className="ml-1 hidden font-mono text-[11px] tabular-nums text-screen-mute min-[420px]:inline">
            {formatTime(currentTotal)} / {formatTime(total)}
          </span>
          <p className="ml-3 hidden truncate font-mono text-[10px] uppercase tracking-[0.16em] text-screen-mute lg:block">
            {sceneLabel(scene)}
          </p>

          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={cycleSpeed}
              className="min-h-11 min-w-11 rounded-sm px-2 font-mono text-[12px] text-screen-mute transition-colors hover:text-screen-ink"
              aria-label={`Vitesse : ${speed} fois`}
              title="Vitesse de lecture"
            >
              {speed}×
            </button>
            <button
              type="button"
              onClick={() => setCaptions((value) => !value)}
              className={cn(
                "min-h-11 min-w-11 rounded-sm px-2 font-mono text-[11px] transition-colors hover:text-screen-ink",
                captions ? "text-screen-ink" : "text-screen-mute line-through",
              )}
              aria-label={captions ? "Masquer les sous-titres" : "Afficher les sous-titres"}
              aria-pressed={captions}
              title="Sous-titres (C)"
            >
              CC
            </button>
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-screen-mute transition-colors hover:text-screen-ink"
              aria-label={fullscreen ? "Quitter le plein écran" : "Passer en plein écran"}
              title="Plein écran (F)"
            >
              <FullscreenIcon active={fullscreen} />
            </button>
          </div>
        </div>
      </div>

      {/* Repère discret quand les commandes sont masquées. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 bottom-0 z-40 h-[2px] bg-screen-rule transition-opacity duration-300",
          chromeVisible ? "opacity-0" : "opacity-100",
        )}
      >
        <div className="h-full bg-screen-accent" style={{ width: `${progress}%` }} />
      </div>

      <p className="sr-only" aria-live="polite">
        {sceneLabel(scene)}
      </p>
    </main>
  );
}