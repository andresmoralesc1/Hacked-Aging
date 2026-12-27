import type { Metadata } from "next";
import AssessmentPageShell from "@/components/assessment/assessment-page-shell";
import RecoveryAssessment from "@/components/assessment/recovery-assessment";

export const metadata: Metadata = {
  title: "Evaluación de Recuperación | Hacked Aging",
  description:
    "Evalúa la capacidad de tu cuerpo para recuperarse del estrés físico, metabólico y mental.",
};

export default function RecoveryAssessmentPage() {
  return (
    <AssessmentPageShell
      eyebrow={{
        es: "Medicina 3.0 · Recuperación",
        en: "Medicine 3.0 · Recovery",
      }}
      title={{
        es: "Evaluación de Recuperación",
        en: "Recovery Assessment",
      }}
      description={{
        es: "Mide la capacidad de tu organismo para recuperarse del entrenamiento, la fatiga y el estrés diario.",
        en: "Measure how effectively your body bounces back from training, fatigue, and daily stress.",
      }}
    >
      <RecoveryAssessment />
    </AssessmentPageShell>
  );
}
