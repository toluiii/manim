import type { Metadata } from "next";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Version lecture — Copie corrigée",
  description:
    "La version lecture de la correction du baccalauréat de mathématiques 2022 : énoncés, copies commentées, étapes détaillées, règles clés et entraînement.",
};

export default function LectureLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}