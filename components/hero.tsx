import { AnchorButton, Label } from "@/components/ui";
import { FilmStartButton } from "@/components/film-mode";
import { exam, exercises } from "@/content/exam";

const howTo = [
  {
    n: "01",
    title: "Lire l'énoncé et la copie",
    text: "Chaque exercice commence par le sujet officiel, puis une copie type commentée : ce qui est juste, faux ou incomplet.",
  },
  {
    n: "02",
    title: "Révéler la correction",
    text: "Avancez étape par étape, au scroll ou avec « Étape suivante ». Le visuel de droite suit l'explication ; un indice est disponible avant chaque corrigé.",
  },
  {
    n: "03",
    title: "Rejouer, puis s'entraîner",
    text: "Relancez l'animation autant de fois que nécessaire, lisez la règle clé, puis générez une question du même type.",
  },
];

export function Hero() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
      <section className="grid gap-10 pb-14 pt-12 lg:grid-cols-12 lg:pb-20 lg:pt-20">
        <div className="lg:col-span-8">
          <Label>
            {exam.session} · {exam.section}
          </Label>
          <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(42px,6.4vw,72px)] font-normal leading-[1.04] tracking-[-0.02em]">
            La correction,
            <br />
            pas à pas.
          </h1>
          <p className="mt-6 max-w-[56ch] text-[18px] leading-relaxed text-ink-soft">
            Un devoir de mathématiques corrigé comme en classe : l&apos;énoncé, la copie de
            l&apos;élève, le diagnostic, chaque étape expliquée et des figures qui s&apos;animent au
            fil de la lecture. Pour comprendre <em className="font-display">pourquoi</em>, pas
            seulement recopier le résultat.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <FilmStartButton>Lancer le film</FilmStartButton>
            <AnchorButton href="#exercice-1" variant="ghost">
              Explorer par moi-même
            </AnchorButton>
            <AnchorButton href="#index" variant="ghost">
              Index de l&apos;épreuve
            </AnchorButton>
          </div>
          <p className="mt-4 max-w-[52ch] text-[14px] leading-relaxed text-mute">
            Un clic, puis plus rien à faire : la page défile toute seule, révèle chaque étape,
            anime les figures et passe à l&apos;exercice suivant. Mettez en pause quand vous voulez.
          </p>
        </div>

        <aside className="lg:col-span-4" aria-label="Fiche de l'épreuve">
          <div className="border-t-2 border-ink pt-4">
            <Label>Fiche de l&apos;épreuve</Label>
            <dl className="mt-4 divide-y divide-rule-soft text-[15px]">
              {[
                ["Matière", exam.subject],
                ["Section", exam.section],
                ["Session", "Principale 2022"],
                ["Durée", exam.duration],
                ["Coefficient", String(exam.coefficient)],
                ["Barème", `${exam.totalPoints} points`],
                ["Exercices", String(exercises.length)],
              ].map(([term, value]) => (
                <div key={term} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="text-mute">{term}</dt>
                  <dd className="text-right font-medium tabular">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-l-2 border-accent pl-3 text-[13px] leading-relaxed text-mute">
              {exam.note}
            </p>
          </div>
        </aside>
      </section>

      <section id="index" aria-labelledby="index-title" className="scroll-mt-28 border-t border-rule py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Label>Index</Label>
            <h2 id="index-title" className="mt-2 font-display text-[clamp(26px,3vw,36px)]">
              L&apos;épreuve en un coup d&apos;œil
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            4 exercices · 20 points
          </p>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <caption className="sr-only">
              Exercices de l&apos;épreuve : thème, difficulté, nombre de questions et barème.
            </caption>
            <thead>
              <tr className="border-b border-ink font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
                <th scope="col" className="py-3 pr-4 font-medium">N°</th>
                <th scope="col" className="py-3 pr-4 font-medium">Exercice</th>
                <th scope="col" className="py-3 pr-4 font-medium">Thème</th>
                <th scope="col" className="py-3 pr-4 font-medium">Difficulté</th>
                <th scope="col" className="py-3 pr-4 text-right font-medium">Questions</th>
                <th scope="col" className="py-3 text-right font-medium">Barème</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule-soft">
              {exercises.map((exercise) => (
                <tr key={exercise.id} className="group">
                  <td className="py-4 pr-4 align-top font-mono text-[13px] text-accent">
                    {String(exercise.number).padStart(2, "0")}
                  </td>
                  <td className="py-4 pr-4 align-top">
                    <a
                      href={`#${exercise.id}`}
                      className="font-display text-[20px] leading-snug underline-offset-4 group-hover:underline"
                    >
                      {exercise.title}
                    </a>
                  </td>
                  <td className="py-4 pr-4 align-top text-[15px] text-mute">{exercise.topic}</td>
                  <td className="py-4 pr-4 align-top text-[15px] text-mute">{exercise.difficulty}</td>
                  <td className="py-4 pr-4 text-right align-top text-[15px] tabular">
                    {exercise.statement.length}
                  </td>
                  <td className="py-4 text-right align-top text-[15px] font-medium tabular">
                    {exercise.points} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="Mode d'emploi" className="border-t border-rule py-12">
        <Label>Mode d&apos;emploi</Label>
        <ol className="mt-6 grid gap-0 lg:grid-cols-3 lg:divide-x lg:divide-rule">
          {howTo.map((item, index) => (
            <li
              key={item.n}
              className={`border-t border-rule-soft py-6 lg:border-t-0 lg:py-0 ${
                index === 0 ? "lg:pr-8" : index === howTo.length - 1 ? "lg:pl-8" : "lg:px-8"
              }`}
            >
              <span className="font-mono text-[12px] text-accent">{item.n}</span>
              <h3 className="mt-2 font-display text-[22px] leading-snug">{item.title}</h3>
              <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-mute">{item.text}</p>
            </li>
          ))}
            </ol>
      </section>
    </div>
  );
}