# Copie corrigée — Math Exam Correction, interactive

An interactive, video-style correction of the **Tunisian Baccalauréat de Mathématiques**
(Sciences de l'informatique, session principale 2022), built as a scrollytelling web
experience: exam question → student answer → error diagnosis → step-by-step correction
with synchronized animated visuals → key rules → model answer → generated practice.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (design tokens in `app/globals.css`)
- **Framer Motion** — step reveals, SVG animation, scroll progress, autoplay
- **KaTeX** — all mathematical notation (HTML + MathML for screen readers)
- **SVG** — complex plane, integer lattice, sequence plots, function graphs

## Film mode (hands-free)

One click on **“Lancer le film”** and the whole page plays like a video: it scrolls
through every statement, student copy, diagnosis, correction step (with the animated
figure), key rules and model answer, then moves to the next exercise — no further
interaction needed. The floating player offers pause/resume, 0.75×–1.5× speed, a
progress bar and stop. Any manual scroll, click or key press pauses the film so the
viewer stays in control.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Content model

All content lives in `content/exam.ts` as structured data (subject → exercises →
questions, student annotations, diagnosis, hints, steps, concepts, final answer).
`content/practice.ts` generates new practice questions per exercise type
(`complex-roots`, `diophantine`, `sequence`, `exp-function`).

To add another exam, add an `Exercise` object: the interface, navigation, visuals
(by exercise id) and practice generators are reusable.

## Sources

- `devoir.pdf` — the official exam subject (4 pages, scanned).
- `correction.pdf` — the official correction.
- Extracted text and rendered pages are in `assets/source/` (OCR via RapidOCR).
- The student copies in the UI are **reconstituted examples** of common mistakes,
  because the provided exam paper was blank. They are labelled as such in the UI.

## Design

`docs/STYLE.md` documents the visual direction: **Paper & Ink** — the graded exam
paper as ancestor, cream paper, ink serif, vermilion red-pen accent, hairline rules,
asymmetric layout, and a numbered exam index as the signature element.

The vibecoder skills used to build this project are in `skills/` (UX, accessibility,
responsive, frontend craft, distinctive visual style).

## Accessibility & craft

- Semantic landmarks, one `h1`, logical headings, skip link, visible focus.
- `prefers-reduced-motion` respected (CSS + Framer Motion).
- 44px touch targets, mobile-first layout, no horizontal overflow.
- KaTeX MathML output for screen readers; SVG figures have text alternatives.
- Print stylesheet: hides controls and navigation for a clean handout of the revealed steps.
- Custom 404 and favicon.