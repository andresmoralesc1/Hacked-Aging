"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Circle, Activity, Heart, Brain, Users } from "lucide-react";
import EmailCollection from "@/components/assessment/email-collection";
import AssessmentResults from "@/components/assessment/assessment-results";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useAssessmentPersistence } from "@/components/assessment/useAssessmentPersistence";
import { auth } from "@/lib/firebase";

type CategoryId = "exercise" | "nutrition" | "sleep" | "social" | "stress";

interface LocalizedQuestion {
  id: number;
  categoryId: CategoryId;
  question: { es: string; en: string };
  options: { text: { es: string; en: string }; score: number }[];
  icon: React.ReactNode;
}

const CATEGORY_LABELS: Record<CategoryId, { es: string; en: string }> = {
  exercise: { es: "Ejercicio", en: "Exercise" },
  nutrition: { es: "Nutrición", en: "Nutrition" },
  sleep: { es: "Sueño", en: "Sleep" },
  social: { es: "Social", en: "Social" },
  stress: { es: "Estrés", en: "Stress" },
};

const QUESTIONS: LocalizedQuestion[] = [
  {
    id: 1,
    categoryId: "exercise",
    question: {
      es: "¿Con qué frecuencia realizas ejercicio aeróbico moderado (caminar, ciclismo, Zona 2)?",
      en: "How often do you perform moderate aerobic exercise (brisk walking, cycling, Zone 2)?",
    },
    options: [
      { text: { es: "Rara vez o nunca", en: "Rarely or never" }, score: 0 },
      { text: { es: "1–2 veces por semana", en: "1–2 times per week" }, score: 2 },
      { text: { es: "3–4 veces por semana", en: "3–4 times per week" }, score: 4 },
      { text: { es: "5 o más veces por semana", en: "5 or more times per week" }, score: 5 },
    ],
    icon: <Activity className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 2,
    categoryId: "exercise",
    question: {
      es: "¿Incluyes entrenamiento de fuerza en tu rutina?",
      en: "Do you include strength training in your weekly routine?",
    },
    options: [
      { text: { es: "Nunca", en: "Never" }, score: 0 },
      { text: { es: "Ocasionalmente (1–2 veces/mes)", en: "Occasionally (1–2 times/month)" }, score: 1 },
      { text: { es: "Regularmente (1–2 veces/semana)", en: "Regularly (1–2 times/week)" }, score: 3 },
      { text: { es: "Muy regularmente (3+ veces/semana)", en: "Very regularly (3+ times/week)" }, score: 5 },
    ],
    icon: <Activity className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 3,
    categoryId: "nutrition",
    question: {
      es: "¿Cómo describirías tu alimentación habitual?",
      en: "How would you describe your typical diet?",
    },
    options: [
      { text: { es: "Mayormente ultraprocesados", en: "Mostly ultra-processed foods" }, score: 0 },
      { text: { es: "Mixta, con algunas buenas elecciones", en: "Mixed, with some solid choices" }, score: 2 },
      { text: { es: "Principalmente alimentos reales", en: "Primarily whole, minimally processed foods" }, score: 4 },
      { text: { es: "Alimentos enteros, alta densidad nutricional", en: "Whole foods with high nutrient density" }, score: 5 },
    ],
    icon: <Heart className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 4,
    categoryId: "sleep",
    question: {
      es: "¿Cuántas horas de sueño reparador logras cada noche?",
      en: "How many hours of restorative sleep do you get each night?",
    },
    options: [
      { text: { es: "Menos de 6 horas", en: "Less than 6 hours" }, score: 0 },
      { text: { es: "6–7 horas", en: "6–7 hours" }, score: 2 },
      { text: { es: "7–8 horas", en: "7–8 hours" }, score: 4 },
      { text: { es: "8+ horas de forma constante", en: "8+ hours consistently" }, score: 5 },
    ],
    icon: <Brain className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 5,
    categoryId: "sleep",
    question: {
      es: "¿Qué tan constante es tu horario para dormir y despertar?",
      en: "How consistent is your bedtime and wake-up schedule?",
    },
    options: [
      { text: { es: "Muy irregular", en: "Very irregular" }, score: 0 },
      { text: { es: "Algo constante", en: "Somewhat consistent" }, score: 2 },
      { text: { es: "Casi siempre constante", en: "Mostly consistent" }, score: 4 },
      { text: { es: "Muy constante (misma hora diaria)", en: "Very consistent (same time daily)" }, score: 5 },
    ],
    icon: <Brain className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 6,
    categoryId: "social",
    question: {
      es: "¿Con qué frecuencia tienes interacciones sociales significativas?",
      en: "How often do you have meaningful social interactions?",
    },
    options: [
      { text: { es: "Rara vez", en: "Rarely" }, score: 0 },
      { text: { es: "Ocasionalmente", en: "Occasionally" }, score: 2 },
      { text: { es: "Regularmente", en: "Regularly" }, score: 4 },
      { text: { es: "A diario", en: "Daily" }, score: 5 },
    ],
    icon: <Users className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 7,
    categoryId: "stress",
    question: {
      es: "¿Cómo calificarías tu nivel de estrés actual?",
      en: "How would you rate your current stress level?",
    },
    options: [
      { text: { es: "Muy alto", en: "Very high" }, score: 0 },
      { text: { es: "Moderado", en: "Moderate" }, score: 2 },
      { text: { es: "Bajo", en: "Low" }, score: 4 },
      { text: { es: "Muy bajo", en: "Very low" }, score: 5 },
    ],
    icon: <Brain className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 8,
    categoryId: "stress",
    question: {
      es: "¿Practicas técnicas de manejo del estrés?",
      en: "Do you practice intentional stress-management techniques?",
    },
    options: [
      { text: { es: "Nunca", en: "Never" }, score: 0 },
      { text: { es: "Rara vez", en: "Rarely" }, score: 1 },
      { text: { es: "A veces", en: "Sometimes" }, score: 3 },
      { text: { es: "Regularmente", en: "Regularly" }, score: 5 },
    ],
    icon: <Brain className="h-4 w-4 text-[#b42c3c]" />,
  },
];

function computeScoresById(answersList: number[]): Record<string, number> {
  const totals: Partial<Record<CategoryId, number>> = {};
  const maxTotals: Partial<Record<CategoryId, number>> = {};

  QUESTIONS.forEach((q, index) => {
    totals[q.categoryId] = (totals[q.categoryId] ?? 0) + (answersList[index] ?? 0);
    maxTotals[q.categoryId] = (maxTotals[q.categoryId] ?? 0) + 5;
  });

  const percentages: Record<string, number> = {};
  (Object.keys(totals) as CategoryId[]).forEach((id) => {
    percentages[id] = Math.round(((totals[id] ?? 0) / (maxTotals[id] ?? 1)) * 100);
  });
  return percentages;
}

function computeTotalScore(answersList: number[]): number {
  const maxPossible = QUESTIONS.length * 5;
  const totalScore = answersList.reduce((sum, score) => sum + score, 0);
  return Math.round((totalScore / maxPossible) * 100);
}

export default function LongevityAssessment() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const {
    user,
    savedToAccount,
    savingToAccount,
    saveForCurrentUser,
    saveGuest,
    resetPersistence,
  } = useAssessmentPersistence("longevity", lang);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showEmailCollection, setShowEmailCollection] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = React.useCallback(
    (score: number) => {
      const nextAnswers = [...answers, score];
      setAnswers(nextAnswers);

      if (currentQuestion < QUESTIONS.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
      } else if (user) {
        setShowResults(true);
        void saveForCurrentUser({
          totalScore: computeTotalScore(nextAnswers),
          categoryScoresById: computeScoresById(nextAnswers),
          answers: nextAnswers,
        });
      } else {
        setShowEmailCollection(true);
      }
    },
    [answers, currentQuestion, user, saveForCurrentUser]
  );

  const handleBack = React.useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
      setAnswers((prev) => prev.slice(0, -1));
    }
  }, [currentQuestion]);

  React.useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (showResults || showEmailCollection) return;

      if (e.key >= "1" && e.key <= "4") {
        const optionIndex = parseInt(e.key, 10) - 1;
        const question = QUESTIONS[currentQuestion];
        if (question.options[optionIndex]) {
          handleAnswer(question.options[optionIndex].score);
        }
      } else if (e.key === "Backspace" && currentQuestion > 0) {
        e.preventDefault();
        handleBack();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentQuestion, showResults, showEmailCollection, handleAnswer, handleBack]);

  const getRecommendations = (scores: Record<string, number>) => {
    const recommendations: string[] = [];

    if ((scores.exercise ?? 100) < 60) {
      recommendations.push(
        isEn
          ? "Start with the Zone 2 aerobic base guide and progressive resistance training."
          : "Empieza con el protocolo Base cardiovascular en Zona 2 y fuerza progresiva."
      );
    }
    if ((scores.nutrition ?? 100) < 60) {
      recommendations.push(
        isEn
          ? "Prioritize whole foods, adequate protein intake, and fewer ultra-processed items."
          : "Prioriza alimentos enteros, proteína suficiente y reducción de ultraprocesados."
      );
    }
    if ((scores.sleep ?? 100) < 60) {
      recommendations.push(
        isEn
          ? "Set a consistent bedtime and wake-up window to strengthen nightly recovery."
          : "Establece horarios fijos de sueño para mejorar tu recuperación nocturna."
      );
    }
    if ((scores.social ?? 100) < 60) {
      recommendations.push(
        isEn
          ? "Nurture weekly social connections; they support long-term cognitive and emotional health."
          : "Fortalece tus vínculos sociales semanales; protegen tu salud cognitiva."
      );
    }
    if ((scores.stress ?? 100) < 60) {
      recommendations.push(
        isEn
          ? "Build short daily breathing or nervous-system downshift breaks into your schedule."
          : "Incorpora pausas diarias de respiración o manejo del estrés."
      );
    }

    return recommendations;
  };

  const title = isEn ? "Longevity Score" : "Puntaje de longevidad";

  if (showEmailCollection) {
    return (
      <EmailCollection
        onSubmit={async (email) => {
          const totalScore = computeTotalScore(answers);
          const categoryScoresById = computeScoresById(answers);
          if (auth.currentUser) {
            await saveForCurrentUser({ totalScore, categoryScoresById, answers });
          } else {
            await saveGuest(email, totalScore);
          }
          setShowEmailCollection(false);
          setShowResults(true);
        }}
        assessmentTitle={title}
      />
    );
  }

  if (showResults) {
    const scoresById = computeScoresById(answers);
    const totalScore = computeTotalScore(answers);
    const localizedScores: { [key: string]: number } = {};
    (Object.keys(scoresById) as CategoryId[]).forEach((id) => {
      localizedScores[CATEGORY_LABELS[id][lang]] = scoresById[id] ?? 0;
    });

    return (
      <AssessmentResults
        title={title}
        totalScore={totalScore}
        categoryScores={localizedScores}
        recommendations={getRecommendations(scoresById)}
        savedToAccount={savedToAccount}
        savingToAccount={savingToAccount}
        onSaveToAccount={async () => {
          await saveForCurrentUser({
            totalScore,
            categoryScoresById: scoresById,
            answers,
          });
        }}
        onRetake={() => {
          setCurrentQuestion(0);
          setAnswers([]);
          setShowEmailCollection(false);
          setShowResults(false);
          resetPersistence();
        }}
      />
    );
  }

  const question = QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

  return (
    <div className="max-w-2xl mx-auto px-0 sm:px-4 pt-2 pb-12">
      <Card className="overflow-hidden border border-stone-200 bg-white shadow-sm">
        <div className="h-1 bg-gradient-to-r from-[#b42c3c] to-[#881337]" />
        <CardHeader>
          <div className="flex justify-between items-center mb-4 text-sm text-[#57534e]">
            <span>
              {isEn ? "Question " : "Pregunta "}
              <strong className="text-[#1c1917] tabular-nums">{currentQuestion + 1}</strong> /{" "}
              {QUESTIONS.length}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#9f1239]">
              {question.icon}
              {CATEGORY_LABELS[question.categoryId][lang]}
            </span>
          </div>
          <div className="mb-5">
            <div className="flex justify-between items-center mb-1.5 text-xs">
              <span className="text-[#57534e]">{isEn ? "Progress" : "Progreso"}</span>
              <span className="font-semibold text-[#9f1239] tabular-nums">
                {Math.round(progress)}%
              </span>
            </div>
            <Progress value={progress} className="h-2.5" />
          </div>
          <CardTitle className="text-2xl font-medium text-[#1c1917] leading-snug">
            {question.question[lang]}
          </CardTitle>
          <CardDescription className="text-xs text-[#57534e]">
            {isEn
              ? "Select an option or press keys 1 through 4"
              : "Selecciona una opción o usa las teclas 1 a 4"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Button
                  variant="outline"
                  className="w-full min-h-[52px] text-left justify-between h-auto p-3.5 sm:p-4 border-stone-200 hover:bg-rose-50/50 hover:border-[#b42c3c] transition-all group cursor-pointer"
                  onClick={() => handleAnswer(option.score)}
                >
                  <span className="flex items-center flex-1 text-[#1c1917] text-sm sm:text-base">
                    <Circle className="h-4 w-4 mr-3 text-[#b42c3c] flex-shrink-0" />
                    <span className="font-normal whitespace-normal leading-snug">{option.text[lang]}</span>
                  </span>
                  <span className="hidden sm:inline-block ml-3 px-2 py-0.5 bg-stone-100 text-[#57534e] text-xs font-medium rounded flex-shrink-0 tabular-nums">
                    {index + 1}
                  </span>
                </Button>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-[#57534e]">
            {currentQuestion > 0 ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="text-[#44403c] hover:text-[#9f1239] cursor-pointer"
              >
                {isEn ? "← Previous" : "← Anterior"}
              </Button>
            ) : (
              <span />
            )}
            <span className="hidden sm:inline">
              {isEn ? "Keyboard shortcuts enabled (1–4)" : "Atajos de teclado activos (1–4)"}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}