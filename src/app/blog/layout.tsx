import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resúmenes Científicos — Hacked Aging",
  description:
    "Resúmenes claros de estudios revisados por pares de PubMed sobre VO2max, fuerza muscular, sueño, HRV y longevidad después de los 40.",
  openGraph: {
    title: "Resúmenes Científicos — Hacked Aging",
    description:
      "Hallazgos revisados por pares traducidos a lecturas de 3 minutos con enlace directo a la fuente primaria.",
    url: "https://longevity.andresmorales.com.co/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
