import { AnchorButton, Label } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-[640px] flex-col justify-center px-6 py-20">
      <Label>Erreur 404</Label>
      <h1 className="mt-4 font-display text-[clamp(36px,6vw,56px)] leading-tight">Cette page n&apos;est pas dans le sujet.</h1>
      <p className="mt-4 max-w-[48ch] text-[17px] leading-relaxed text-mute">
        Le lien est peut-être incomplet, ou la page a été déplacée. Rien n&apos;est perdu : reprenez la
        correction depuis l&apos;index de l&apos;épreuve.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <AnchorButton href="/lecture">Retour à la correction</AnchorButton>
        <AnchorButton href="/lecture#exercice-1" variant="ghost">
          Voir l&apos;index
        </AnchorButton>
      </div>
    </main>
  );
}