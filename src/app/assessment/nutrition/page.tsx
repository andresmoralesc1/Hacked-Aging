import type { Metadata } from "next";
import AssessmentPageShell from "@/components/assessment/assessment-page-shell";
import NutritionAssessment from "@/components/assessment/nutrition-assessment";

export const metadata: Metadata = {
  title: "Evaluación de Perfil Nutricional | Hacked Aging",
  description:
    "Analiza tus hábitos alimentarios y recibe recomendaciones nutricionales enfocadas en longevidad y salud metabólica.",
};

export default function NutritionAssessmentPage() {
  return (
    <AssessmentPageShell
      eyebrow={{
        es: "Medicina 3.0 · Nutrición y Metabolismo",
        en: "Medicine 3.0 · Nutrition & Metabolism",
      }}
      title={{
        es: "Evaluación de Perfil Nutricional",
        en: "Nutrition Profile Assessment",
      }}
      description={{
        es: "Analiza tus hábitos diarios de alimentación y descubre recomendaciones personalizadas para tu salud metabólica.",
        en: "Evaluate your daily eating patterns and discover practical adjustments to support metabolic health.",
      }}
    >
      <NutritionAssessment />
    </AssessmentPageShell>
  );
}
