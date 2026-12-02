"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { exercises } from "@/content/exam";
import { FILM_START_EVENT } from "@/components/film-mode";

export function Header() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  return (
    <header className="no-print sticky top-0 z-50 border-b border-rule bg-paper">
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />
      <div className="mx-auto flex max-w-[1280px] items-center gap-6 px-4 py-3 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="Copie corrigée — retour en haut"
        >
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M6 8h10M6 12.5h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            <path
              d="m7 18 3.2 3L19 12.5"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display text-[19px] tracking-[-0.01em]">Copie corrigée</span>
        </Link>

        <nav aria-label="Exercices" className="ml-auto">
          <ul className="flex items-center gap-1 overflow-x-auto">
            {exercises.map((exercise) => (
              <li key={exercise.id}>
                <Link
                  href={`#${exercise.id}`}
                  className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-sm px-3 text-[14px] text-mute transition-colors hover:bg-paper-deep hover:text-ink"
                >
                  <span className="font-mono text-[11px] text-accent">
                    {String(exercise.number).padStart(2, "0")}
                  </span>
                  <span className="hidden md:inline">{exercise.topic}</span>
                  <span className="md:hidden">Ex. {exercise.number}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          data-film-start="true"
          onClick={() => window.dispatchEvent(new Event(FILM_START_EVENT))}
          className="hidden min-h-11 shrink-0 items-center gap-2 rounded-sm border border-rule px-3 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-paper-deep sm:inline-flex"
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M3 2.2 10 6 3 9.8V2.2Z" fill="currentColor" />
          </svg>
          Film
        </button>

        <span className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-mute lg:block">
          Session 2022
        </span>
      </div>
    </header>
  );
}