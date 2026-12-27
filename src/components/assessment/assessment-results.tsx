"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle,
  TrendingUp,
  AlertCircle,
  Trophy,
  Target,
  Sparkles,
  LayoutDashboard,
  Loader2,
  BookmarkCheck,
} from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useAuth } from "@/components/auth/AuthProvider";

interface AssessmentResultsProps {
  title: string;
  totalScore: number;
  categoryScores: { [key: string]: number };
  recommendations: string[];
  onRetake: () => void;
  onSaveToAccount?: () => Promise<void> | void;
  savedToAccount?: boolean;
  savingToAccount?: boolean;
  gradient?: string;
}

const getScoreLevel = (score: number, isEn: boolean) => {
  if (score >= 80) {
    return { label: isEn ? "Excellent" : "Excelente", color: "text-[#9f1239]", icon: Trophy };
  }
  if (score >= 60) {
    return { label: isEn ? "Good" : "Bueno", color: "text-[#b42c3c]", icon: Target };
  }
  if (score >= 40) {
    return { label: isEn ? "Fair" : "Regular", color: "text-[#9a3412]", icon: TrendingUp };
  }
  return {
    label: isEn ? "Needs attention" : "Requiere atención",
    color: "text-[#881337]",
    icon: AlertCircle,
  };
};

const getScoreMessage = (score: number, isEn: boolean) => {
  if (score >= 80) {
    return isEn
      ? "Outstanding. You are on a strong trajectory toward healthy longevity."
      : "Sobresaliente. Vas por excelente camino hacia una longevidad óptima.";
  }
  if (score >= 60) {
    return isEn
      ? "Solid foundation. A few targeted adjustments will take you to the next level."
      : "Buen avance. Unos pocos ajustes estratégicos te llevarán al siguiente nivel.";
  }
  if (score >= 40) {
    return isEn
      ? "You have useful habits in place, with clear room to strengthen your longevity routine."
      : "Tienes buenas bases, pero hay margen claro para fortalecer tus hábitos de longevidad.";
  }
  return isEn
    ? "High opportunity for gains. Small consistent daily changes add up fast."
    : "Gran oportunidad de mejora. Pequeños cambios diarios generan un impacto enorme.";
};

export default function AssessmentResults({
  title,
  totalScore,
  categoryScores,
  recommendations,
  onRetake,
  onSaveToAccount,
  savedToAccount = false,
  savingToAccount = false,
  gradient = "from-[#b42c3c] to-[#881337]",
}: AssessmentResultsProps) {
  const { lang } = useLanguage();
  const { user, signInWithGoogle, signingIn } = useAuth();
  const isEn = lang === "en";
  const scoreLevel = getScoreLevel(totalScore, isEn);
  const ScoreIcon = scoreLevel.icon;

  return (
    <div className="max-w-5xl mx-auto px-0 sm:px-4 pt-2 pb-12 space-y-6 sm:space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <Card className="overflow-hidden border border-stone-200 bg-white shadow-sm">
          <div className={`h-1.5 bg-gradient-to-r ${gradient}`} />
          <CardHeader className="text-center pb-6">
            <div className="mx-auto mb-4">
              <div
                className={`w-32 h-32 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
              >
                <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-semibold text-[#1c1917] tabular-nums">
                      {totalScore}
                    </div>
                    <div className="text-xs text-[#57534e]">
                      {isEn ? "out of 100" : "de 100"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <CardTitle className="text-3xl font-light tracking-[-0.02em] text-[#1c1917] mb-1">
              {isEn ? `Results: ${title}` : `Resultados: ${title}`}
            </CardTitle>
            <div className={`flex items-center justify-center gap-2 ${scoreLevel.color} mb-1`}>
              <ScoreIcon className="h-5 w-5" />
              <span className="text-lg font-semibold">{scoreLevel.label}</span>
            </div>
            <CardDescription className="text-base text-[#57534e] max-w-2xl mx-auto">
              {getScoreMessage(totalScore, isEn)}
            </CardDescription>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {savedToAccount && user ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-medium text-emerald-800">
                  <BookmarkCheck className="h-4 w-4" />
                  {isEn ? "Saved to your dashboard" : "Guardado en tu panel personal"}
                </div>
              ) : savingToAccount ? (
                <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-4 py-1.5 text-xs font-medium text-[#57534e]">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isEn ? "Saving to dashboard..." : "Guardando en tu panel..."}
                </div>
              ) : null}

              {!user && onSaveToAccount && (
                <Button
                  type="button"
                  size="sm"
                  disabled={signingIn}
                  onClick={async () => {
                    const signedIn = await signInWithGoogle();
                    if (signedIn) {
                      await onSaveToAccount();
                    }
                  }}
                  className="rounded-full bg-[#1c1917] text-white hover:bg-[#9f1239] cursor-pointer"
                >
                  {signingIn ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                  )}
                  {isEn
                    ? "Sign in with Google to track progress"
                    : "Inicia con Google para guardar progreso"}
                </Button>
              )}

              {user && (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1c1917] px-5 py-2 text-xs font-medium text-white hover:bg-[#9f1239] transition-colors"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  {isEn ? "Open my dashboard" : "Ir a mi panel"}
                </Link>
              )}
            </div>
          </CardHeader>
        </Card>
      </motion.div>

      <Card className="border border-stone-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl font-medium text-[#1c1917]">
            <Sparkles className="h-5 w-5 text-[#b42c3c]" />
            {isEn ? "Breakdown by area" : "Desglose por área"}
          </CardTitle>
          <CardDescription className="text-[#57534e]">
            {isEn
              ? "How each dimension of your assessment scored"
              : "Así se comportó cada dimensión de tu evaluación"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(categoryScores).map(([category, score]) => {
              const categoryLevel = getScoreLevel(score, isEn);
              return (
                <Card key={category} className="border border-stone-200 bg-[#fdfbf9]">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="font-medium text-[#1c1917]">{category}</span>
                      <span className={`text-base font-semibold tabular-nums ${categoryLevel.color}`}>
                        {score}%
                      </span>
                    </div>
                    <Progress value={score} className="h-2.5" />
                    <p className="text-xs text-[#57534e] mt-2">{categoryLevel.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {recommendations.length > 0 && (
        <Card className="border border-stone-200 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl font-medium text-[#1c1917]">
              <Target className="h-5 w-5 text-[#b42c3c]" />
              {isEn ? "Personalized recommendations" : "Recomendaciones personalizadas"}
            </CardTitle>
            <CardDescription className="text-[#57534e]">
              {isEn
                ? "Concrete steps to strengthen your score"
                : "Pasos concretos para mejorar tu puntaje"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {recommendations.map((rec, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-rose-50/50 border border-stone-200"
                >
                  <CheckCircle className="h-5 w-5 text-[#b42c3c] mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-[#44403c]">{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link href="/protocols" className="block">
          <Card className="h-full border border-stone-200 bg-white hover:border-[#b42c3c]/50 hover:shadow-md transition-all cursor-pointer">
            <CardContent className="p-6 text-center space-y-2">
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center mx-auto mb-2`}
              >
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold text-[#1c1917]">
                {isEn ? "Browse protocols" : "Ver protocolos"}
              </h3>
              <p className="text-sm text-[#57534e]">
                {isEn
                  ? "Explore evidence-based protocols to improve your habits"
                  : "Explora protocolos basados en ciencia para mejorar tus métricas"}
              </p>
            </CardContent>
          </Card>
        </Link>

        <Button
          variant="outline"
          onClick={onRetake}
          className="h-auto p-6 rounded-xl border-stone-200 bg-white hover:border-[#b42c3c]/50 hover:bg-rose-50/40 flex flex-col gap-2 cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto">
            <TrendingUp className="h-5 w-5 text-[#44403c]" />
          </div>
          <span className="font-semibold text-base text-[#1c1917]">
            {isEn ? "Retake assessment" : "Repetir evaluación"}
          </span>
          <span className="text-sm font-normal text-[#57534e]">
            {isEn
              ? "Track how your habits evolve over time"
              : "Haz seguimiento de tu progreso en el tiempo"}
          </span>
        </Button>
      </div>
    </div>
  );
}
