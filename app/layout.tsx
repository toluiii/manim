import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Copie corrigée — Le film",
  description:
    "La correction du baccalauréat de mathématiques 2022 en film interactif : énoncés, copies commentées, étapes animées, règles clés et entraînement. Section sciences de l'informatique.",
  applicationName: "Copie corrigée",
  keywords: ["bac", "mathématiques", "correction", "sciences de l'informatique", "Tunisie", "2022"],
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">
        <a href="#contenu" className="skip-link no-print">
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}