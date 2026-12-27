"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Circle, Utensils, Apple, Droplets, Pill } from "lucide-react";
import EmailCollection from "@/components/assessment/email-collection";
import AssessmentResults from "@/components/assessment/assessment-results";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useAssessmentPersistence } from "@/components/assessment/useAssessmentPersistence";
import { auth } from "@/lib/firebase";

type CategoryId = "dietQuality" | "eatingHabits" | "hydration" | "supplements";

interface LocalizedQuestion {
  id: number;
  categoryId: CategoryId;
  question: { es: string; en: string };
  options: { text: { es: string; en: string }; score: number }[];
  icon: React.ReactNode;
}

const CATEGORY_LABELS: Record<CategoryId, { es: string; en: string }> = {
  dietQuality: { es: "Calidad de dieta", en: "Diet quality" },
  eatingHabits: { es: "Hábitos al comer", en: "Eating habits" },
  hydration: { es: "Hidratación", en: "Hydration" },
  supplements: { es: "Suplementación", en: "Supplementation" },
};

const QUESTIONS: LocalizedQuestion[] = [
  {
    id: 1,
    categoryId: "dietQuality",
    question: {
      es: "¿Qué porcentaje de tu alimentación proviene de alimentos enteros y sin procesar?",
      en: "What share of your diet comes from whole, unprocessed foods?",
    },
    options: [
      { text: { es: "Menos del 25%", en: "Under 25%" }, score: 0 },
      { text: { es: "25–50%", en: "25–50%" }, score: 2 },
      { text: { es: "50–75%", en: "50–75%" }, score: 4 },
      { text: { es: "Más del 75%", en: "Over 75%" }, score: 5 },
    ],
    icon: <Apple className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 2,
    categoryId: "dietQuality",
    question: {
      es: "¿Cuántas porciones de verduras consumes cada día?",
      en: "How many servings of vegetables do you eat daily?",
    },
    options: [
      { text: { es: "0–1 porciones", en: "0–1 servings" }, score: 0 },
      { text: { es: "2–3 porciones", en: "2–3 servings" }, score: 2 },
      { text: { es: "4–5 porciones", en: "4–5 servings" }, score: 4 },
      { text: { es: "6 o más porciones", en: "6 or more servings" }, score: 5 },
    ],
    icon: <Apple className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 3,
    categoryId: "eatingHabits",
    question: {
      es: "¿Practicas alimentación consciente (sin prisas ni distracciones)?",
      en: "Do you eat mindfully (unhurried and without distractions)?",
    },
    options: [
      { text: { es: "Nunca, siempre como deprisa", en: "Never, I always rush meals" }, score: 0 },
      { text: { es: "Rara vez", en: "Rarely" }, score: 1 },
      { text: { es: "En cerca de la mitad de mis comidas", en: "About half of my meals" }, score: 3 },
      { text: { es: "En la mayoría de mis comidas", en: "Most of my meals" }, score: 5 },
    ],
    icon: <Utensils className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 4,
    categoryId: "eatingHabits",
    question: {
      es: "¿Qué tan regulares son tus horarios de comida?",
      en: "How regular are your daily meal times?",
    },
    options: [
      { text: { es: "Muy irregulares", en: "Very irregular" }, score: 0 },
      { text: { es: "Algo inconstantes", en: "Somewhat inconsistent" }, score: 2 },
      { text: { es: "Bastante constantes entre semana", en: "Fairly consistent on weekdays" }, score: 4 },
      { text: { es: "Muy constantes cada día", en: "Very consistent every day" }, score: 5 },
    ],
    icon: <Utensils className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 5,
    categoryId: "hydration",
    question: {
      es: "¿Cuánta agua bebes diariamente?",
      en: "How much water do you drink daily?",
    },
    options: [
      { text: { es: "Menos de 1 litro", en: "Less than 1 liter" }, score: 0 },
      { text: { es: "1 a 1.5 litros", en: "1 to 1.5 liters" }, score: 2 },
      { text: { es: "1.5 a 2 litros", en: "1.5 to 2 liters" }, score: 4 },
      { text: { es: "Más de 2 litros", en: "More than 2 liters" }, score: 5 },
    ],
    icon: <Droplets className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 6,
    categoryId: "dietQuality",
    question: {
      es: "¿Con qué frecuencia consumes azúcares añadidos o bebidas azucaradas?",
      en: "How often do you consume added sugars or sugary drinks?",
    },
    options: [
      { text: { es: "Varias veces al día", en: "Several times a day" }, score: 0 },
      { text: { es: "Una vez al día", en: "Once a day" }, score: 1 },
      { text: { es: "Algunas veces por semana", en: "A few times per week" }, score: 3 },
      { text: { es: "Rara vez o nunca", en: "Rarely or never" }, score: 5 },
    ],
    icon: <Apple className="h-4 w-4 text-[#b42c3c]" />,
  },
  {
    id: 7,
    categoryId: "supplements",
    question: {
      es: "¿Utilizas suplementos basados en evidencia según tus objetivos?",
      en: "Do you use evidence-backed supplements aligned with your goals?",
    },
    // Fixed scoring: not taking unnecessary supplements is neutral-good (4/5), not a 40% deficit.
    options: [
      { text: { es: "No tomo suplementos", en: "I don't take supplements" }, score: 4 },
      { text: { es: "Tomo suplementos sin guía", en: "I take supplements without guidance" }, score: 1 },
      { text: { es: "Algunos suplementos con respaldo", en: "A few evidence-backed basics" }, score: 4 },
      { text: { es: "Protocolo personalizado basado en análisis", en: "Lab-guided protocol reviewed by a clinician" }, score: 5 },
    ],
    icon: <Pill className="h-4 w-4 text-[#b42c3c]" />,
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

export default function NutritionAssessment() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const {
    user,
    savedToAccount,
    savingToAccount,
    saveForCurrentUser,
    saveGuest,
    resetPersistence,
  } = useAssessmentPersistence("nutrition", lang);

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
    if ((scores.dietQuality ?? 100) < 60) {
      recs.push(
        isEn
          ? "Prioritize whole foods and gradually cut back on added sugars."
          : "Prioriza alimentos reales y reduce progresivamente azúcares añadidos."
      );
    }
    if ((scores.eatingHabits ?? 100) < 60) {
      recs.push(
        isEn
          ? "Keep steady meal times and avoid screens while eating."
          : "Establece horarios consistentes y come sin pantallas ni prisas."
      );
    }
    if ((scores.hydration ?? 100) < 60) {
      recs.push(
        isEn
          ? "Increase daily water intake toward roughly 2 liters per day."
          : "Aumenta tu consumo de agua hasta al menos 2 litros al día."
      );
    }
    if ((scores.supplements ?? 100) < 60) {
      recs.push(
        isEn
          ? "Avoid unguided supplementation; review any deficits with your physician and lab work first."
          : "Evita suplementar sin guía; valida posibles déficits con tu médico y análisis de laboratorio."
      );
    }
    return recs;
  };

  const title = isEn ? "Nutrition Profile" : "Perfil nutricional";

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
