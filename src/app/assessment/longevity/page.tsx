import type { Metadata } from "next";
import AssessmentPageShell from "@/components/assessment/assessment-page-shell";
import LongevityAssessment from "@/components/assessment/longevity-assessment";

export const metadata: Metadata = {
  title: "Evaluación de Longevidad | Hacked Aging",
  description:
    "Evalúa tus hábitos actuales y factores de estilo de vida que determinan tu edad biológica y esperanza de vida saludable.",
};

export default function LongevityAssessmentPage() {
  return (
    <AssessmentPageShell
      eyebrow={{
        es: "Medicina 3.0 · Evaluación Inicial",
        en: "Medicine 3.0 · Initial Assessment",
      }}
      title={{
        es: "Evaluación de Longevidad",
        en: "Longevity Assessment",
      }}
      description={{
        es: "Evalúa tus hábitos de salud actuales y los factores de estilo de vida que más impactan tu edad biológica.",
        en: "Review your current health habits and the lifestyle factors with the greatest impact on biological aging.",
      }}
    >
      <LongevityAssessment />
    </AssessmentPageShell>
  );
}
