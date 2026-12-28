import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Evaluaciones de Longevidad — Hacked Aging",
  description:
    "Evalúa tus 5 pilares de salud después de los 40: longevidad, sueño, nutrición, recuperación y estrés. Resultados inmediatos basados en Medicina 3.0.",
  openGraph: {
    title: "Evaluaciones de Longevidad — Hacked Aging",
    description:
      "Mide tus hábitos en 5 dimensiones clave y obtén un plan priorizado basado en evidencia científica.",
    url: "https://longevity.andresmorales.com.co/assessment",
  },
};

export default function AssessmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
