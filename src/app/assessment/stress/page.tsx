import type { Metadata } from "next";
import AssessmentPageShell from "@/components/assessment/assessment-page-shell";
import StressAssessment from "@/components/assessment/stress-assessment";

export const metadata: Metadata = {
  title: "Evaluación de Manejo del Estrés | Hacked Aging",
  description:
    "Evalúa tus niveles de estrés crónico y descubre estrategias prácticas para regular tu sistema nervioso.",
};

export default function StressAssessmentPage() {
  return (
    <AssessmentPageShell
      eyebrow={{
        es: "Medicina 3.0 · Sistema Nervioso",
        en: "Medicine 3.0 · Nervous System",
      }}
      title={{
        es: "Evaluación de Manejo del Estrés",
        en: "Stress Management Assessment",
      }}
      description={{
        es: "Evalúa tus niveles de estrés y descubre estrategias efectivas para mejorar tu resiliencia y regulación diaria.",
        en: "Assess your current stress load and identify practical habits to support daily resilience.",
      }}
    >
      <StressAssessment />
    </AssessmentPageShell>
  );
}
