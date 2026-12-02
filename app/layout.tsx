import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Correction guidée — Mathématiques · Bac 2022",
  description:
    "Correction interactive du baccalauréat de mathématiques, section sciences de l'informatique, session principale 2022 : énoncés, copies commentées, étapes animées, règles clés et entraînement.",
  applicationName: "Copie corrigée",
  keywords: ["bac", "mathématiques", "correction", "sciences de l'informatique", "Tunisie", "2022"],
};

export const viewport: Viewport = {
  themeColor: "#f6f3ec",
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
        <Header />
        {children}
      </body>
    </html>
  );
}