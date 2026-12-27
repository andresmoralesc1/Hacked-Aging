import type { Metadata } from "next";
import AssessmentPageShell from "@/components/assessment/assessment-page-shell";
import SleepAssessment from "@/components/assessment/sleep-assessment";

export const metadata: Metadata = {
  title: "Evaluación de Calidad del Sueño | Hacked Aging",
  description:
    "Analiza tus patrones de sueño, arquitectura circadiana y oportunidades prácticas de optimización nocturna.",
};

export default function SleepAssessmentPage() {
  return (
    <AssessmentPageShell
      eyebrow={{
        es: "Medicina 3.0 · Sueño y Ritmos",
        en: "Medicine 3.0 · Sleep & Rhythms",
      }}
      title={{
        es: "Evaluación de Calidad del Sueño",
        en: "Sleep Quality Assessment",
      }}
      description={{
        es: "Profundiza en tus patrones de descanso, recuperación nocturna y oportunidades reales de mejora.",
        en: "Examine your sleep patterns, nightly recovery, and practical opportunities to improve rest.",
      }}
    >
      <SleepAssessment />
    </AssessmentPageShell>
  );
}
