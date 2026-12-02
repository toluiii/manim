# Style — Correction guidée · Mathématiques (Bac 2022)

ANCESTOR:        la copie d'examen corrigée au stylo rouge — papier crème, encre, traits de
                 marge, annotations du professeur, barème dans la marge.
PALETTE:         paper #F6F3EC · ink #17140F · mute #6C6558 · rule #DAD4C5 · rule-soft #E9E5D9
                 accent (stylo rouge) #B2330B — used for: section numbers, primary buttons,
                 correction strokes, error marks. Nothing else.
                 severity: correct #2E6B47 · hint #2C5C8C · warning #9A6A15
                 (chaque couleur vient de la copie : encre verte du correcteur, stylo bleu de
                 l'élève, surligneur ambre.)
TYPE:            display = "Iowan Old Style", "Palatino Linotype", Georgia, serif (400)
                 body = system-ui, -apple-system, "Segoe UI", Roboto, sans (17px/1.65)
                 label = ui-monospace, SFMono-Regular, Menlo, monospace (11px, .14em, uppercase)
                 maths = KaTeX (Computer-Modern-like) — la voix mathématique, jamais décorative
SCALE:           64 / 34 / 22 / 17 / 11 — ratio ≥ 1,5 entre les niveaux
LAYOUT:          12 colonnes ; rail gauche (n° d'exercice + progression) · colonne de lecture
                 (cols 3-8, max 68ch) · panneau visuel collant (cols 9-12). Hairlines entre
                 les sections. Alignement à gauche, asymétrie assumée.
RADIUS:          2px. Rien d'autre.
SHADOW:          aucune sur les surfaces plates. Uniquement l'en-tête collant et les popovers.
SIGNATURE:       l'index numéroté de l'épreuve (tableau dense : exercice, thème, questions,
                 barème, difficulté) + les annotations « stylo rouge » dans la marge.
MOTION:          150–300 ms, ease-out ; reveals au scroll (Framer Motion) ; respect de
                 prefers-reduced-motion ; mode lecture auto avec pause.
BANNED:          gradients · emoji · texte centré · radius > 4px · glow · fausse fenêtre
                 navigateur/terminal · accent sur les titres · ombres décoratives.

REJECTED:        B — Swiss/engineering drawing (blanc/noir, chiffres géants) : trop brutaliste
                 pour un document scolaire ; C — Night spec-sheet (sombre, mono) : le mode
                 sombre cinématique dessert la lisibilité de longues corrections et l'ancêtre
                 « copie papier » est plus juste. Les deux restent distinguables à 3 mètres.

## Notes d'implémentation
- Jetons dans `app/globals.css` (Tailwind v4, `@theme inline`).
- Chiffres tabulaires sur l'index, les barèmes et les tableaux de variations.
- `::selection` encre/papier, focus visible vermillon, favicon « copie + coche », 404 assortie,
  styles d'impression (masquer les contrôles, tout révéler).