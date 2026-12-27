"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Circle, Moon, Clock, Thermometer, Sun } from "lucide-react";
import EmailCollection from "@/components/assessment/email-collection";
import AssessmentResults from "@/components/assessment/assessment-results";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useAssessmentPersistence } from "@/components/assessment/useAssessmentPersistence";
import { auth } from "@/lib/firebase";

type CategoryId = "duration" | "consistency" | "quality" | "environment";

interface LocalizedQuestion {
  id: number;
  categoryId: CategoryId;
  question: { es: string; en: string };
  options: { text: { es: string; en: string }; score: number }[];
  icon: React.ReactNode;
}

const CATEGORY_LABELS: Record<CategoryId, { es: string; en: string }> = {
  duration: { es: "Duración", en: "Duration" },
  consistency: { es: "Consistencia", en: "Consistency" },
  quality: { es: "Calidad", en: "Quality" },
  environment: { es: "Ambiente", en: "Environment" },
};

const QUESTIONS: LocalizedQuestion[] = [
  {
    id: 1,
    categoryId: "duration",
    question: {
      es: "¿Cuántas horas duermes habitualmente por noche?",
      en: "How many hours do you typically sleep per night?",
    },
    // Aligned with Cappuccio et al. (PMID 20469800): U-shaped curve (>9h RR 1.30 vs <6h RR 1.12).
    options: [
      { text: { es: "Menos de 5 horas", en: "Less than 5 hours" }, score: 0 },
      { text: { es: "5–6 horas", en: "5–6 hours" }, score: 2 },
      { text: { es: "7–8 horas", en: "7–8 hours" }, score: 5 },
      { text: { es: "Más de 9 horas", en: "More than 9 hours" }, score: 1 },
    ],
    icon: <Moon className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 2,
    categoryId: "consistency",
    question: {
      es: "¿Qué tan constante es tu hora de dormir y despertar?",
      en: "How consistent is your bedtime and wake-up time?",
    },
    options: [
      { text: { es: "Muy irregular (varía 2+ horas)", en: "Very irregular (varies 2+ hours)" }, score: 0 },
      { text: { es: "Algo inconstante (1–2 horas)", en: "Somewhat inconsistent (1–2 hours)" }, score: 2 },
      { text: { es: "Casi constante (30–60 min)", en: "Mostly consistent (30–60 min)" }, score: 4 },
      { text: { es: "Muy constante (menos de 30 min)", en: "Very consistent (under 30 min)" }, score: 5 },
    ],
    icon: <Clock className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 3,
    categoryId: "quality",
    question: {
      es: "¿Cuánto tardas en quedarte dormido?",
      en: "How long does it usually take you to fall asleep?",
    },
    options: [
      { text: { es: "Más de 30 minutos", en: "More than 30 minutes" }, score: 0 },
      { text: { es: "20–30 minutos", en: "20–30 minutes" }, score: 2 },
      { text: { es: "10–20 minutos", en: "10–20 minutes" }, score: 4 },
      { text: { es: "Menos de 10 minutos", en: "Under 10 minutes" }, score: 5 },
    ],
    icon: <Moon className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 4,
    categoryId: "quality",
    question: {
      es: "¿Con qué frecuencia despiertas durante la noche?",
      en: "How often do you wake up during the night?",
    },
    options: [
      { text: { es: "Muchas veces y me cuesta volver a dormir", en: "Many times, hard to fall back asleep" }, score: 0 },
      { text: { es: "Varias veces por noche", en: "Several times per night" }, score: 2 },
      { text: { es: "Una o dos veces, vuelvo a dormir rápido", en: "Once or twice, fall back asleep fast" }, score: 4 },
      { text: { es: "Rara vez o nunca", en: "Rarely or never" }, score: 5 },
    ],
    icon: <Moon className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 5,
    categoryId: "environment",
    question: {
      es: "¿Cómo calificarías tu habitación para dormir?",
      en: "How would you rate your bedroom sleep environment?",
    },
    options: [
      { text: { es: "Ruidosa, luminosa o incómoda", en: "Noisy, bright, or uncomfortable" }, score: 0 },
      { text: { es: "Algo de ruido o luz", en: "Some noise or light leakage" }, score: 2 },
      { text: { es: "Tranquila, oscura y cómoda", en: "Quiet, dark, and comfortable" }, score: 4 },
      { text: { es: "Optimizada (oscuridad total, fresca y silenciosa)", en: "Optimized (pitch dark, cool, and quiet)" }, score: 5 },
    ],
    icon: <Thermometer className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 6,
    categoryId: "environment",
    question: {
      es: "¿Usas pantallas (móvil, TV, computadora) antes de dormir?",
      en: "Do you use screens (phone, TV, laptop) before bed?",
    },
    options: [
      { text: { es: "Sí, hasta el momento de cerrar los ojos", en: "Yes, right up until closing my eyes" }, score: 0 },
      { text: { es: "Sí, paro 15–30 min antes", en: "Yes, I stop 15–30 min before" }, score: 2 },
      { text: { es: "Rara vez, paro 30–60 min antes", en: "Rarely, I stop 30–60 min before" }, score: 4 },
      { text: { es: "Nunca, paro más de 1 hora antes", en: "Never, I stop over 1 hour before" }, score: 5 },
    ],
    icon: <Sun className="h-4 w-4 text-[#b42c3c]" />,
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

export default function SleepAssessment() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const {
    user,
    savedToAccount,
    savingToAccount,
    saveForCurrentUser,
    saveGuest,
    resetPersistence,
  } = useAssessmentPersistence("sleep", lang);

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
    if ((scores.duration ?? 100) < 60) {
      recs.push(
        isEn
          ? "Aim consistently for 7–8 hours of sleep; both very short (<6h) and prolonged (>9h) sleep associate with higher risk in cohort studies."
          : "Apunta a 7–8 horas constantes; tanto dormir <6 h como >9 h se asocia con mayor riesgo en estudios de cohorte."
      );
    }
    if ((scores.consistency ?? 100) < 60) {
      recs.push(
        isEn
          ? "Keep a fixed bedtime and wake-up time, even on weekends."
          : "Fija una misma hora para acostarte y levantarte, incluso fines de semana."
      );
    }
    if ((scores.quality ?? 100) < 60) {
      recs.push(
        isEn
          ? "Build a calming wind-down ritual to support deeper sleep."
          : "Crea un ritual nocturno relajante para mejorar tu sueño profundo."
      );
    }
    if ((scores.environment ?? 100) < 60) {
      recs.push(
        isEn
          ? "Keep your bedroom dark, cool (18–20°C / 65–68°F), and screen-free before bed."
          : "Mantén tu dormitorio oscuro, fresco (18–20°C) y sin pantallas antes de dormir."
      );
    }
    return recs;
  };

  const title = isEn ? "Sleep Quality" : "Calidad de sueño";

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
