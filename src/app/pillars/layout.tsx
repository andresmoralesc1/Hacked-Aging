import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Los 4 Pilares de Longevidad — Hacked Aging",
  description:
    "Entrenamiento de fuerza, salud metabólica, equilibrio hormonal y recuperación avanzada: la arquitectura de Medicina 3.0 para mayores de 40.",
  openGraph: {
    title: "Los 4 Pilares de Longevidad — Hacked Aging",
    description:
      "Descubre los cuatro pilares científicos para extender tu esperanza de vida saludable después de los 40.",
    url: "https://longevity.andresmorales.com.co/pillars",
  },
};

export default function PillarsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
