"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Circle, Heart, Brain, Briefcase, Timer } from "lucide-react";
import EmailCollection from "@/components/assessment/email-collection";
import AssessmentResults from "@/components/assessment/assessment-results";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useAssessmentPersistence } from "@/components/assessment/useAssessmentPersistence";
import { auth } from "@/lib/firebase";

type CategoryId = "level" | "coping" | "balance";

interface LocalizedQuestion {
  id: number;
  categoryId: CategoryId;
  question: { es: string; en: string };
  options: { text: { es: string; en: string }; score: number }[];
  icon: React.ReactNode;
}

const CATEGORY_LABELS: Record<CategoryId, { es: string; en: string }> = {
  level: { es: "Nivel de estrés", en: "Stress level" },
  coping: { es: "Afrontamiento", en: "Coping" },
  balance: { es: "Equilibrio", en: "Balance" },
};

const QUESTIONS: LocalizedQuestion[] = [
  {
    id: 1,
    categoryId: "level",
    question: {
      es: "¿Cómo calificarías tu nivel general de estrés?",
      en: "How would you rate your overall stress level?",
    },
    options: [
      { text: { es: "Extremadamente alto, abrumador cada día", en: "Extremely high, overwhelming every day" }, score: 0 },
      { text: { es: "Alto, frecuentemente estresado", en: "High, frequently stressed" }, score: 2 },
      { text: { es: "Moderado, manejable casi todos los días", en: "Moderate, manageable most days" }, score: 4 },
      { text: { es: "Bajo, rara vez me siento estresado", en: "Low, rarely stressed" }, score: 5 },
    ],
    icon: <Heart className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 2,
    categoryId: "level",
    question: {
      es: "¿Con qué frecuencia sientes ansiedad o preocupación constante?",
      en: "How often do you feel persistent anxiety or worry?",
    },
    options: [
      { text: { es: "Constantemente, varias veces al día", en: "Constantly, multiple times a day" }, score: 0 },
      { text: { es: "A diario", en: "Daily" }, score: 1 },
      { text: { es: "Algunas veces por semana", en: "A few times per week" }, score: 3 },
      { text: { es: "Rara vez o nunca", en: "Rarely or never" }, score: 5 },
    ],
    icon: <Brain className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 3,
    categoryId: "coping",
    question: {
      es: "¿Practicas técnicas de regulación (respiración, meditación, caminatas)?",
      en: "Do you practice regulation tools (breathwork, meditation, walks)?",
    },
    options: [
      { text: { es: "Nunca", en: "Never" }, score: 0 },
      { text: { es: "Solo en momentos de crisis", en: "Only during crisis moments" }, score: 1 },
      { text: { es: "Algunas veces por semana", en: "A few times per week" }, score: 3 },
      { text: { es: "Regularmente, práctica diaria", en: "Regularly, as a daily practice" }, score: 5 },
    ],
    icon: <Heart className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 4,
    categoryId: "coping",
    question: {
      es: "¿Cómo sueles reaccionar ante situaciones de alta presión?",
      en: "How do you typically respond to high-pressure situations?",
    },
    options: [
      { text: { es: "Me desbordo con facilidad", en: "I get overwhelmed easily" }, score: 0 },
      { text: { es: "A veces lo manejo bien, otras me cuesta", en: "Sometimes well, sometimes I struggle" }, score: 2 },
      { text: { es: "Generalmente lo afronto con calma", en: "Usually handle them calmly" }, score: 4 },
      { text: { es: "Mantengo claridad y estrategias saludables", en: "Stay clear-headed with healthy strategies" }, score: 5 },
    ],
    icon: <Brain className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 5,
    categoryId: "balance",
    question: {
      es: "¿Cuántas horas trabajas a la semana (incluyendo traslados)?",
      en: "How many hours do you work per week (including commuting)?",
    },
    options: [
      { text: { es: "Más de 60 horas", en: "Over 60 hours" }, score: 0 },
      { text: { es: "50–60 horas", en: "50–60 hours" }, score: 2 },
      { text: { es: "40–50 horas", en: "40–50 hours" }, score: 4 },
      { text: { es: "Menos de 40 horas", en: "Under 40 hours" }, score: 5 },
    ],
    icon: <Briefcase className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 6,
    categoryId: "balance",
    question: {
      es: "¿Con qué frecuencia reservas tiempo para hobbies o descanso real?",
      en: "How often do you protect time for hobbies or genuine rest?",
    },
    options: [
      { text: { es: "Nunca, no tengo tiempo", en: "Never, I have no time" }, score: 0 },
      { text: { es: "Una vez al mes", en: "Once a month" }, score: 1 },
      { text: { es: "Cada semana", en: "Every week" }, score: 3 },
      { text: { es: "Varias veces por semana", en: "Several times per week" }, score: 5 },
    ],
    icon: <Timer className="h-4 w-4 text-[#b42c3c]" />,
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

export default function StressAssessment() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const {
    user,
    savedToAccount,
    savingToAccount,
    saveForCurrentUser,
    saveGuest,
    resetPersistence,
  } = useAssessmentPersistence("stress", lang);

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
    if ((scores.level ?? 100) < 60) {
      recs.push(
        isEn
          ? "Consider professional support or daily decompression practices to release chronic tension."
          : "Considera apoyo profesional o prácticas diarias para descargar tensión acumulada."
      );
    }
    if ((scores.coping ?? 100) < 60) {
      recs.push(
        isEn
          ? "Add 5–10 minutes of slow breathing or meditation daily."
          : "Incorpora respiración diafragmática o meditación de 5–10 minutos diarios."
      );
    }
    if ((scores.balance ?? 100) < 60) {
      recs.push(
        isEn
          ? "Set clear work boundaries and block weekly recovery time."
          : "Define límites claros de horario y agenda tiempo semanal de recuperación."
      );
    }
    return recs;
  };

  const title = isEn ? "Stress Management" : "Manejo del estrés";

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
