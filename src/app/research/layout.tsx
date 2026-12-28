import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biblioteca Científica — Hacked Aging",
  description:
    "Explora estudios revisados por pares de PubMed sobre longevidad, biomarcadores, ejercicio y sueño, con búsqueda por PMID y marcadores.",
  openGraph: {
    title: "Biblioteca Científica — Hacked Aging",
    description:
      "Base de evidencia primaria en Medicina 3.0 con acceso directo a cada publicación en PubMed.",
    url: "https://longevity.andresmorales.com.co/research",
  },
};

export default function ResearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
