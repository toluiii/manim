import type { Exercise, Question, Step } from "@/content/exam";

export type Scene =
  | { kind: "title"; id: string; duration: number }
  | { kind: "chapter"; id: string; ex: Exercise; duration: number }
  | { kind: "brief"; id: string; ex: Exercise; duration: number }
  | {
      kind: "statement";
      id: string;
      ex: Exercise;
      page: number;
      pages: number;
      questions: Question[];
      duration: number;
    }
  | { kind: "student"; id: string; ex: Exercise; duration: number }
  | { kind: "diagnosis"; id: string; ex: Exercise; duration: number }
  | { kind: "step"; id: string; ex: Exercise; step: Step; index: number; duration: number }
  | { kind: "rules"; id: string; ex: Exercise; duration: number }
  | { kind: "final"; id: string; ex: Exercise; duration: number }
  | { kind: "practice"; id: string; ex: Exercise; duration: number }
  | { kind: "end"; id: string; duration: number };

function chunk<T>(items: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < items.length; i += size) result.push(items.slice(i, i + size));
  return result;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Durée de lecture indicative : le film reste regardable sans interaction. */
function readingTime(text: string, min: number, max: number, divisor = 30): number {
  return clamp(text.length / divisor, min, max);
}

function stepDuration(step: Step): number {
  return clamp(readingTime(step.explanation, 8, 16, 28) + (step.latex?.length ?? 0) / 180, 8, 18);
}

export function buildScenes(exercises: Exercise[]): Scene[] {
  const scenes: Scene[] = [{ kind: "title", id: "title", duration: 6 }];

  for (const ex of exercises) {
    scenes.push({ kind: "chapter", id: `${ex.id}-chapter`, ex, duration: 3.5 });

    if (ex.intro) {
      scenes.push({
        kind: "brief",
        id: `${ex.id}-brief`,
        ex,
        duration: readingTime(ex.intro, 7, 13, 30),
      });
    }

    const pages = chunk(ex.statement, 2);
    pages.forEach((questions, page) => {
      const length = questions.reduce(
        (sum, question) => sum + (question.text?.length ?? 0) + (question.latex?.length ?? 0),
        0,
      );
      scenes.push({
        kind: "statement",
        id: `${ex.id}-statement-${page}`,
        ex,
        page: page + 1,
        pages: pages.length,
        questions,
        duration: clamp(6 + length / 55, 8, 14),
      });
    });

    scenes.push({
      kind: "student",
      id: `${ex.id}-student`,
      ex,
      duration: clamp(9 + ex.student.annotations.length * 2.2, 13, 20),
    });
    scenes.push({
      kind: "diagnosis",
      id: `${ex.id}-diagnosis`,
      ex,
      duration: clamp(
        8 + ex.diagnosis.items.reduce((sum, item) => sum + item.text.length + item.fix.length, 0) / 70,
        12,
        20,
      ),
    });

    ex.steps.forEach((step, index) => {
      scenes.push({
        kind: "step",
        id: `${ex.id}-step-${index}`,
        ex,
        step,
        index,
        duration: stepDuration(step),
      });
    });

    scenes.push({
      kind: "rules",
      id: `${ex.id}-rules`,
      ex,
      duration: clamp(
        7 + ex.concepts.reduce((sum, concept) => sum + concept.text.length, 0) / 65,
        11,
        17,
      ),
    });
    scenes.push({
      kind: "final",
      id: `${ex.id}-final`,
      ex,
      duration: clamp(7 + ex.finalAnswer.lines.length * 1.5, 10, 16),
    });
    scenes.push({ kind: "practice", id: `${ex.id}-practice`, ex, duration: 18 });
  }

  scenes.push({ kind: "end", id: "end", duration: 0 });
  return scenes;
}

export function sceneLabel(scene: Scene): string {
  switch (scene.kind) {
    case "title":
      return "Ouverture";
    case "chapter":
      return `Chapitre ${scene.ex.number} · ${scene.ex.title}`;
    case "brief":
      return `Ex. ${scene.ex.number} · Mise en situation`;
    case "statement":
      return `Ex. ${scene.ex.number} · Énoncé (${scene.page}/${scene.pages})`;
    case "student":
      return `Ex. ${scene.ex.number} · Copie de l'élève`;
    case "diagnosis":
      return `Ex. ${scene.ex.number} · Diagnostic`;
    case "step":
      return `Ex. ${scene.ex.number} · Étape ${scene.index + 1}/${scene.ex.steps.length}`;
    case "rules":
      return `Ex. ${scene.ex.number} · Règles clés`;
    case "final":
      return `Ex. ${scene.ex.number} · Modèle de réponse`;
    case "practice":
      return `Ex. ${scene.ex.number} · Entraînement`;
    case "end":
      return "Fin";
  }
}

export function sceneShortLabel(scene: Scene): string {
  switch (scene.kind) {
    case "title":
      return "Ouverture";
    case "chapter":
      return `Chapitre ${scene.ex.number}`;
    case "brief":
      return "Mise en situation";
    case "statement":
      return `Énoncé ${scene.page}/${scene.pages}`;
    case "student":
      return "Copie";
    case "diagnosis":
      return "Diagnostic";
    case "step":
      return `Étape ${scene.index + 1}`;
    case "rules":
      return "Règles";
    case "final":
      return "Corrigé";
    case "practice":
      return "Entraînement";
    case "end":
      return "Fin";
  }
}

/** Sous-titres : le fil de narration, indépendant des commandes. */
export function sceneSubtitle(scene: Scene): string {
  switch (scene.kind) {
    case "title":
      return "Quatre exercices, une copie commentée, chaque étape expliquée et des figures animées.";
    case "chapter":
      return `Exercice ${scene.ex.number} : ${scene.ex.title}. ${scene.ex.topic}, ${scene.ex.points} points.`;
    case "brief":
      return scene.ex.intro ?? "";
    case "statement":
      return scene.questions
        .map((question) => `${question.label} ${question.text ?? ""}${question.latex ? ` $${question.latex}$` : ""}`)
        .join(" · ");
    case "student":
      return scene.ex.student.annotations
        .map((annotation) => `${annotation.target} : ${annotation.note}`)
        .join(" ");
    case "diagnosis":
      return scene.ex.diagnosis.summary;
    case "step":
      return scene.step.explanation;
    case "rules":
      return scene.ex.concepts.map((concept) => `${concept.title}. ${concept.text}`).join(" ");
    case "final":
      return scene.ex.finalAnswer.takeaway;
    case "practice":
      return "À vous de jouer. Le corrigé apparaît après quelques secondes ; vous pouvez aussi afficher une nouvelle question.";
    case "end":
      return "Fin du film. Reprenez une question sur papier, ou revoyez le film depuis le début.";
  }
}

export function totalDuration(scenes: Scene[]): number {
  return scenes.reduce((sum, scene) => sum + scene.duration, 0);
}

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function formatMinutes(seconds: number): string {
  return `${Math.max(1, Math.round(seconds / 60))} min`;
}

/** Index des chapitres pour les repères de la timeline. */
export function chapterMarks(scenes: Scene[]): Array<{ index: number; label: string }> {
  return scenes
    .map((scene, index) => ({ scene, index }))
    .filter(({ scene }) => scene.kind === "chapter")
    .map(({ scene, index }) => ({
      index,
      label: scene.kind === "chapter" ? `Ex. ${scene.ex.number}` : "",
    }));
}