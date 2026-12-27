"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Heart, Brain, Utensils, Battery, Clock } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function AssessmentPage() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const assessments = [
    {
      id: "longevity",
      title: isEn ? "Longevity score" : "Puntaje de longevidad",
      description: isEn
        ? "Comprehensive review of the daily health habits and lifestyle factors linked to healthy aging."
        : "Evaluación integral de tus hábitos de salud y factores de estilo de vida clave para envejecer bien.",
      icon: <Activity className="h-7 w-7" />,
      duration: "5 min",
      questions: 8,
      categories: isEn
        ? ["Exercise", "Nutrition", "Sleep", "Social", "Stress"]
        : ["Ejercicio", "Nutrición", "Sueño", "Social", "Estrés"],
    },
    {
      id: "recovery",
      title: isEn ? "Recovery profile" : "Perfil de recuperación",
      description: isEn
        ? "Assess how effectively your body rebounds from daily physical and mental stress."
        : "Evalúa la capacidad de tu cuerpo para recuperarse del estrés físico y mental diario.",
      icon: <Battery className="h-7 w-7" />,
      duration: "4 min",
      questions: 7,
      categories: isEn
        ? ["Sleep quality", "Physical recovery", "Mental load", "Nutrition"]
        : ["Calidad de sueño", "Recuperación física", "Mente", "Nutrición"],
    },
    {
      id: "sleep",
      title: isEn ? "Sleep quality" : "Calidad de sueño",
      description: isEn
        ? "Focused look at your nightly patterns, consistency, and practical optimization opportunities."
        : "Análisis profundo de tus patrones nocturnos, consistencia y oportunidades de optimización.",
      icon: <Brain className="h-7 w-7" />,
      duration: "3 min",
      questions: 6,
      categories: isEn
        ? ["Duration", "Consistency", "Quality", "Environment"]
        : ["Duración", "Consistencia", "Calidad", "Ambiente"],
    },
    {
      id: "nutrition",
      title: isEn ? "Nutrition profile" : "Perfil nutricional",
      description: isEn
        ? "Review your eating habits and spot practical adjustments to support metabolic health."
        : "Revisa tus hábitos alimentarios y descubre ajustes prácticos para mejorar tu salud metabólica.",
      icon: <Utensils className="h-7 w-7" />,
      duration: "4 min",
      questions: 7,
      categories: isEn
        ? ["Diet quality", "Meal timing", "Hydration", "Supplements"]
        : ["Calidad de dieta", "Horarios", "Hidratación", "Suplementos"],
    },
    {
      id: "stress",
      title: isEn ? "Stress management" : "Manejo del estrés",
      description: isEn
        ? "Measure your current stress load and identify evidence-based strategies to protect resilience."
        : "Mide tu carga de estrés actual y recibe estrategias efectivas para proteger tu resiliencia.",
      icon: <Heart className="h-7 w-7" />,
      duration: "3 min",
      questions: 6,
      categories: isEn
        ? ["Stress level", "Coping", "Balance"]
        : ["Nivel de estrés", "Afrontamiento", "Equilibrio"],
    },
  ];

  const steps = isEn
    ? [
        {
          step: 1,
          title: "Pick an assessment",
          description: "Select the health pillar you want to check first.",
        },
        {
          step: 2,
          title: "Answer honestly",
          description: "Complete the short questionnaire in 3 to 5 minutes.",
        },
        {
          step: 3,
          title: "Review your results",
          description: "Get your habit score and clear next steps to discuss with your doctor.",
        },
      ]
    : [
        {
          step: 1,
          title: "Elige una evaluación",
          description: "Selecciona el pilar de salud que deseas diagnosticar primero.",
        },
        {
          step: 2,
          title: "Responde con honestidad",
          description: "Completa el cuestionario breve en 3 a 5 minutos.",
        },
        {
          step: 3,
          title: "Recibe tus resultados",
          description: "Obtén tu puntaje de hábitos y pasos concretos para conversar con tu médico.",
        },
      ];

  useEffect(() => {
    const routes = [
      "/assessment/longevity",
      "/assessment/recovery",
      "/assessment/sleep",
      "/assessment/nutrition",
      "/assessment/stress",
    ];
    routes.forEach((route) => {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = route;
      document.head.appendChild(link);
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917]">
      <div className="container mx-auto px-4 py-24 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14 mt-4"
        >
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239] mb-4">
            {isEn ? "Free self-check" : "Diagnóstico gratuito"}
          </p>
          <h1 className="text-4xl md:text-5xl font-light tracking-[-0.03em] mb-4">
            {isEn ? "Longevity " : "Evaluaciones de "}
            <span className="headline-brand-gradient font-normal">
              {isEn ? "assessments" : "longevidad"}
            </span>
          </h1>
          <p className="text-lg text-[#57534e] max-w-3xl mx-auto">
            {isEn
              ? "Choose an assessment to evaluate your habits and receive recommendations aligned with Medicine 3.0 evidence."
              : "Elige una evaluación para medir tus hábitos y recibir recomendaciones basadas en ciencia de Medicina 3.0."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-7xl mx-auto">
          {assessments.map((assessment, index) => (
            <motion.div
              key={assessment.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              whileHover={{ y: -4 }}
            >
              <Link href={`/assessment/${assessment.id}`} className="block h-full">
                <Card className="h-full flex flex-col border border-stone-200 bg-white hover:border-[#b42c3c]/50 hover:shadow-md transition-all duration-300 overflow-hidden group cursor-pointer">
                  <div className="h-1 bg-gradient-to-r from-[#b42c3c] to-[#881337]" />
                  <CardHeader className="pb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#b42c3c] to-[#881337] flex items-center justify-center text-white mb-4 shadow-sm">
                      {assessment.icon}
                    </div>
                    <CardTitle className="text-2xl font-medium text-[#1c1917] group-hover:text-[#9f1239] transition-colors">
                      {assessment.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-[#57534e] leading-relaxed">
                      {assessment.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col justify-between pt-0 space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-xs text-[#57534e] pb-3 border-b border-stone-200">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Clock className="h-3.5 w-3.5 text-[#b42c3c]" />
                          {assessment.duration}
                        </span>
                        <span>·</span>
                        <span className="font-medium tabular-nums">
                          {assessment.questions} {isEn ? "questions" : "preguntas"}
                        </span>
                      </div>
                      <p className="text-xs text-[#57534e]">
                        {assessment.categories.join(" · ")}
                      </p>
                    </div>
                    <Button className="w-full h-11 rounded-full font-medium bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white hover:opacity-95">
                      {isEn ? "Start assessment →" : "Iniciar evaluación →"}
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-light tracking-[-0.02em] mb-2">
              {isEn ? "How it works" : "Cómo funciona"}
            </h2>
            <p className="text-[#57534e]">
              {isEn ? "Simple, fast, and science-informed" : "Simple, rápido y respaldado por ciencia"}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((item) => (
              <Card key={item.step} className="border border-stone-200 bg-white">
                <CardContent className="p-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-rose-50 border border-[#b42c3c]/25 flex items-center justify-center mx-auto">
                    <span className="text-lg font-semibold text-[#9f1239] tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-medium text-[#1c1917]">{item.title}</h3>
                  <p className="text-sm text-[#57534e] leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
