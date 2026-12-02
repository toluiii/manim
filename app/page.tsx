import { Hero } from "@/components/hero";
import { ExerciseSection } from "@/components/exercise-section";
import { AnchorButton } from "@/components/ui";
import { FilmPlayer } from "@/components/film-mode";
import { exam, exercises } from "@/content/exam";

export default function Home() {
  return (
    <main id="contenu">
      <Hero />
      {exercises.map((exercise) => (
        <ExerciseSection key={exercise.id} exercise={exercise} />
      ))}

      <FilmPlayer
        exercises={exercises.map((exercise) => ({
          id: exercise.id,
          number: exercise.number,
          title: exercise.title,
          stepCount: exercise.steps.length,
        }))}
      />

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[56ch]">
            <p className="font-display text-[24px]">Copie corrigée</p>
            <p className="mt-2 text-[14px] leading-relaxed text-mute">
              {exam.subject} · {exam.section} · {exam.session}. Sujet et corrigé officiel fournis ;
              les copies d&apos;élèves sont des exemples reconstitués pour l&apos;entraînement.
            </p>
          </div>
          <div className="no-print flex flex-wrap gap-3">
            <AnchorButton href="#exercice-4" variant="ghost">
              Dernier exercice
            </AnchorButton>
            <AnchorButton href="#contenu">Retour en haut</AnchorButton>
          </div>
        </div>
      </footer>
    </main>
  );
}