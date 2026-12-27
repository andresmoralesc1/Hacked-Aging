"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Circle, Battery, Heart, Moon, Utensils } from "lucide-react";
import EmailCollection from "@/components/assessment/email-collection";
import AssessmentResults from "@/components/assessment/assessment-results";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useAssessmentPersistence } from "@/components/assessment/useAssessmentPersistence";
import { auth } from "@/lib/firebase";

type CategoryId = "sleep" | "physical" | "mental" | "nutrition";

interface LocalizedQuestion {
  id: number;
  categoryId: CategoryId;
  question: { es: string; en: string };
  options: { text: { es: string; en: string }; score: number }[];
  icon: React.ReactNode;
}

const CATEGORY_LABELS: Record<CategoryId, { es: string; en: string }> = {
  sleep: { es: "Calidad de sueño", en: "Sleep quality" },
  physical: { es: "Recuperación física", en: "Physical recovery" },
  mental: { es: "Recuperación mental", en: "Mental recovery" },
  nutrition: { es: "Nutrición", en: "Nutrition" },
};

const QUESTIONS: LocalizedQuestion[] = [
  {
    id: 1,
    categoryId: "sleep",
    question: {
      es: "¿Qué tan descansado te sientes al despertar?",
      en: "How rested do you feel when you wake up?",
    },
    options: [
      { text: { es: "Agotado, me cuesta mucho levantarme", en: "Exhausted, very hard to get up" }, score: 0 },
      { text: { es: "Algo cansado, necesito café de inmediato", en: "Somewhat tired, need coffee right away" }, score: 2 },
      { text: { es: "Bastante recuperado en 30 minutos", en: "Fairly refreshed within 30 minutes" }, score: 4 },
      { text: { es: "Con plena energía desde el primer minuto", en: "Fully energized right away" }, score: 5 },
    ],
    icon: <Moon className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 2,
    categoryId: "physical",
    question: {
      es: "¿Cuánto tardas en recuperarte tras un entrenamiento intenso?",
      en: "How long does it take to recover after an intense workout?",
    },
    options: [
      { text: { es: "3 o más días con molestia alta", en: "3+ days with high soreness" }, score: 0 },
      { text: { es: "2–3 días con molestia moderada", en: "2–3 days with moderate soreness" }, score: 2 },
      { text: { es: "1–2 días con molestia leve", en: "1–2 days with mild soreness" }, score: 4 },
      { text: { es: "Menos de 24 horas", en: "Under 24 hours" }, score: 5 },
    ],
    icon: <Battery className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 3,
    categoryId: "physical",
    question: {
      es: "¿Presentas dolor muscular o articular con frecuencia?",
      en: "How often do you experience muscle or joint aches?",
    },
    options: [
      { text: { es: "Sí, dolor crónico diario", en: "Yes, chronic daily pain" }, score: 0 },
      { text: { es: "Varias veces por semana", en: "Several times a week" }, score: 1 },
      { text: { es: "Ocasionalmente, molestia leve", en: "Occasionally, mild discomfort" }, score: 3 },
      { text: { es: "Rara vez o nunca", en: "Rarely or never" }, score: 5 },
    ],
    icon: <Battery className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 4,
    categoryId: "mental",
    question: {
      es: "¿Qué tan rápido te recuperas después de eventos estresantes?",
      en: "How quickly do you bounce back after stressful events?",
    },
    options: [
      { text: { es: "Me toma días o semanas", en: "It takes days or weeks" }, score: 0 },
      { text: { es: "1–2 días", en: "1–2 days" }, score: 2 },
      { text: { es: "Unas pocas horas", en: "A few hours" }, score: 4 },
      { text: { es: "Casi de inmediato", en: "Almost immediately" }, score: 5 },
    ],
    icon: <Heart className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 5,
    categoryId: "mental",
    question: {
      es: "¿Con qué frecuencia haces pausas mentales durante el día?",
      en: "How often do you take intentional mental breaks during the day?",
    },
    options: [
      { text: { es: "Nunca", en: "Never" }, score: 0 },
      { text: { es: "Rara vez, solo por obligación", en: "Rarely, only when forced" }, score: 1 },
      { text: { es: "A veces, pausas breves", en: "Sometimes, brief breaks" }, score: 3 },
      { text: { es: "Regularmente, programadas", en: "Regularly, scheduled into my day" }, score: 5 },
    ],
    icon: <Heart className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 6,
    categoryId: "nutrition",
    question: {
      es: "¿Priorizas el consumo de proteína tras entrenar?",
      en: "Do you prioritize protein intake after training?",
    },
    options: [
      { text: { es: "Nunca lo considero", en: "I never think about it" }, score: 0 },
      { text: { es: "A veces, de forma irregular", en: "Sometimes, inconsistently" }, score: 2 },
      { text: { es: "Casi siempre en pocas horas", en: "Most times within a few hours" }, score: 4 },
      { text: { es: "Siempre, dentro de 30–60 minutos", en: "Always, within 30–60 minutes" }, score: 5 },
    ],
    icon: <Utensils className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 7,
    // Fixed business logic bug: active recovery modalities belong to "physical", not "sleep".
    categoryId: "physical",
    question: {
      es: "¿Utilizas técnicas de recuperación activa (estiramiento, sauna, frío)?",
      en: "Do you use active recovery habits (stretching, sauna, cold exposure)?",
    },
    options: [
      { text: { es: "Nunca", en: "Never" }, score: 0 },
      { text: { es: "Solo cuando siento dolor", en: "Only when sore or in pain" }, score: 1 },
      { text: { es: "1–2 veces por semana", en: "1–2 times per week" }, score: 3 },
      { text: { es: "Regularmente en mi rutina", en: "Regularly in my routine" }, score: 5 },
    ],
    icon: <Battery className="h-4 w-4 text-[#b42c3c]" />,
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
  return Math.round(
    (answersList.reduce((sum, score) => sum + score, 0) / (QUESTIONS.length * 5)) * 100
  );
}

export default function RecoveryAssessment() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const {
    user,
    savedToAccount,
    savingToAccount,
    saveForCurrentUser,
    saveGuest,
    resetPersistence,
  } = useAssessmentPersistence("recovery", lang);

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
    const onKey = (e: KeyboardEvent) => {
      if (showResults || showEmailCollection) return;
      if (e.key >= "1" && e.key <= "4") {
        const option = QUESTIONS[currentQuestion].options[parseInt(e.key, 10) - 1];
        if (option) handleAnswer(option.score);
      } else if (e.key === "Backspace" && currentQuestion > 0) {
        e.preventDefault();
        handleBack();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentQuestion, showResults, showEmailCollection, handleAnswer, handleBack]);

  const getRecommendations = (scores: Record<string, number>) => {
    const recs: string[] = [];
    if ((scores.sleep ?? 100) < 60) {
      recs.push(
        isEn
          ? "Prioritize a steady bedtime schedule and a calming wind-down routine."
          : "Prioriza consistencia en tu horario nocturno y técnicas de relajación antes de dormir."
      );
    }
    if ((scores.physical ?? 100) < 60) {
      recs.push(
        isEn
          ? "Add active recovery days, mobility work, and rest spacing between hard sessions."
          : "Integra días de recuperación activa, movilidad y descanso entre sesiones intensas."
      );
    }
    if ((scores.mental ?? 100) < 60) {
      recs.push(
        isEn
          ? "Schedule short mental reset breaks during the workday to protect autonomic balance."
          : "Programa pausas breves durante el día para proteger tu sistema nervioso."
      );
    }
    if ((scores.nutrition ?? 100) < 60) {
      recs.push(
        isEn
          ? "Ensure adequate post-workout protein to support muscle repair."
          : "Asegura un aporte adecuado de proteína después del entrenamiento."
      );
    }
    return recs;
  };

  const title = isEn ? "Recovery Profile" : "Perfil de recuperación";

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
          <div className="flex justify-between items-center gap-2 mb-4 text-xs sm:text-sm text-[#57534e]">
            <span>
              {isEn
                ? `Question ${currentQuestion + 1} of ${QUESTIONS.length}`
                : `Pregunta ${currentQuestion + 1} de ${QUESTIONS.length}`}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#9f1239]">
              {question.icon}
              {CATEGORY_LABELS[question.categoryId][lang]}
            </span>
          </div>
          <Progress value={progress} className="h-2.5 mb-4" />
          <CardTitle className="text-lg sm:text-xl font-medium text-[#1c1917] leading-snug">
            {question.question[lang]}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <Button
                key={index}
                variant="outline"
                className="w-full min-h-[52px] text-left justify-between h-auto p-3.5 sm:p-4 border-stone-200 hover:bg-rose-50/50 hover:border-[#b42c3c] cursor-pointer"
                onClick={() => handleAnswer(option.score)}
              >
                <span className="flex items-center text-[#1c1917] text-sm sm:text-base">
                  <Circle className="h-4 w-4 mr-3 text-[#b42c3c] flex-shrink-0" />
                  <span className="font-normal whitespace-normal leading-snug">{option.text[lang]}</span>
                </span>
                <span className="hidden sm:inline-block ml-3 px-2 py-0.5 bg-stone-100 text-[#57534e] text-xs font-medium rounded flex-shrink-0 tabular-nums">
                  {index + 1}
                </span>
              </Button>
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
