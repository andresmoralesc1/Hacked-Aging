"use client";

import { Loader2, ShieldCheck, TrendingUp, Target } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { HackedAgingLogo } from "@/components/brand/HackedAgingLogo";

interface GoogleSignInCardProps {
  titleEs?: string;
  titleEn?: string;
  subtitleEs?: string;
  subtitleEn?: string;
  onSuccess?: () => void;
}

export function GoogleSignInCard({
  titleEs = "Crea tu cuenta o inicia sesión",
  titleEn = "Create your account or sign in",
  subtitleEs = "Guarda tus evaluaciones, sigue tus hábitos semanales y mide tu evolución en un solo lugar.",
  subtitleEn = "Save your assessments, track weekly habits, and monitor your progress in one place.",
  onSuccess,
}: GoogleSignInCardProps) {
  const { lang } = useLanguage();
  const { signInWithGoogle, signingIn, authError } = useAuth();
  const isEn = lang === "en";

  const handleSignIn = async () => {
    const user = await signInWithGoogle();
    if (user && onSuccess) {
      onSuccess();
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-stone-200 bg-white p-8 sm:p-10 shadow-[0_12px_40px_rgba(28,25,23,0.06)]">
      <div className="mb-6 flex flex-col items-center text-center">
        <HackedAgingLogo
          className="h-14 w-14 mb-4"
          title={isEn ? "Hacked Aging logo" : "Logo de Hacked Aging"}
        />
        <h1 className="text-2xl sm:text-3xl font-light tracking-[-0.025em] text-[#1c1917]">
          {isEn ? titleEn : titleEs}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#57534e]">
          {isEn ? subtitleEn : subtitleEs}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSignIn}
        disabled={signingIn}
        className="flex w-full min-h-[52px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-6 py-3 text-sm font-medium text-white shadow-[0_8px_22px_rgba(180,44,60,0.22)] transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-65 cursor-pointer"
      >
        {signingIn ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84Z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
              />
            </svg>
          </span>
        )}
        <span>
          {signingIn
            ? isEn
              ? "Connecting..."
              : "Conectando..."
            : isEn
              ? "Continue with Google"
              : "Continuar con Google"}
        </span>
      </button>

      {authError && (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-[#9f1239]">
          {authError}
        </p>
      )}

      <div className="mt-7 space-y-3 border-t border-stone-200 pt-6 text-xs text-[#57534e]">
        <div className="flex items-start gap-2.5">
          <TrendingUp className="h-4 w-4 text-[#b42c3c] shrink-0 mt-0.5" />
          <span>
            {isEn
              ? "Automatic history across all 5 longevity assessments."
              : "Historial automático de tus 5 evaluaciones de longevidad."}
          </span>
        </div>
        <div className="flex items-start gap-2.5">
          <Target className="h-4 w-4 text-[#b42c3c] shrink-0 mt-0.5" />
          <span>
            {isEn
              ? "Personal weekly habit tracker tied to the 4 pillars."
              : "Seguimiento semanal de hábitos ligado a los 4 pilares."}
          </span>
        </div>
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 text-[#b42c3c] shrink-0 mt-0.5" />
          <span>
            {isEn
              ? "Your profile is created automatically on first sign-in and stays private."
              : "Tu cuenta se crea automáticamente al entrar por primera vez y tus datos son privados."}
          </span>
        </div>
      </div>
    </div>
  );
}
