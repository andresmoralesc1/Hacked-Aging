"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Loader2, CheckCircle2, Lock, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useAuth } from "@/components/auth/AuthProvider";
import { SCHEMA_LIMITS } from "@/lib/db-types";

interface EmailCollectionProps {
  onSubmit: (email: string) => Promise<void> | void;
  assessmentTitle: string;
  gradient?: string;
}

export default function EmailCollection({
  onSubmit,
  assessmentTitle,
  gradient = "from-[#b42c3c] to-[#881337]",
}: EmailCollectionProps) {
  const { lang } = useLanguage();
  const { signInWithGoogle, signingIn } = useAuth();
  const isEn = lang === "en";
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmed = email.trim();
    if (!SCHEMA_LIMITS.emailRegex.test(trimmed)) {
      setError(
        isEn
          ? "Please enter a valid email address."
          : "Por favor ingresa un correo electrónico válido."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(trimmed);
    } catch {
      setError(
        isEn
          ? "Could not save your submission right now. Please try again."
          : "No pudimos guardar tu registro ahora. Intenta de nuevo."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickGoogleSave = async () => {
    const signedInUser = await signInWithGoogle();
    if (signedInUser?.email) {
      await onSubmit(signedInUser.email);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-0 sm:px-4 pt-4 pb-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <Card className="overflow-hidden border border-stone-200 bg-white shadow-sm">
          <div className={`h-1.5 bg-gradient-to-r ${gradient}`} />
          <CardHeader className="text-center pt-8">
            <div
              className={`w-16 h-16 bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm`}
            >
              <CheckCircle2 className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-light tracking-[-0.02em] text-[#1c1917] mb-2">
              {isEn ? "Assessment complete" : "Evaluación completada"}
            </CardTitle>
            <CardDescription className="text-base text-[#57534e]">
              {isEn
                ? `Sign in to save your ${assessmentTitle} history, or enter your email to view your results.`
                : `Inicia sesión para guardar tu historial de ${assessmentTitle} o ingresa tu correo para ver tus resultados.`}
            </CardDescription>
          </CardHeader>
          <CardContent className="px-6 sm:px-8 pb-8 space-y-6">
            <Button
              type="button"
              variant="outline"
              onClick={handleQuickGoogleSave}
              disabled={signingIn || isSubmitting}
              className="w-full h-12 rounded-full border-stone-300 bg-[#fdfbf9] hover:border-[#b42c3c] hover:bg-rose-50/40 text-[#1c1917] font-medium cursor-pointer"
            >
              {signingIn ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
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
              )}
              {isEn
                ? "Continue with Google & save to dashboard"
                : "Continuar con Google y guardar en mi panel"}
            </Button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-stone-200" />
              <span className="mx-3 shrink text-xs uppercase tracking-wider text-[#78716c]">
                {isEn ? "or continue as guest" : "o continúa como invitado"}
              </span>
              <div className="flex-grow border-t border-stone-200" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-[#1c1917] mb-2 flex items-center gap-2"
                >
                  <Mail className="h-4 w-4 text-[#b42c3c]" />
                  {isEn ? "Email address" : "Correo electrónico"}
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  maxLength={SCHEMA_LIMITS.maxEmail}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isEn ? "you@example.com" : "tu@correo.com"}
                  autoComplete="email"
                  inputMode="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  className="w-full px-5 py-3.5 border border-stone-300 bg-white text-[#1c1917] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b42c3c]/30 focus:border-[#b42c3c] transition-all text-base"
                  required
                  disabled={isSubmitting}
                  aria-label={isEn ? "Email address" : "Correo electrónico"}
                  aria-required="true"
                  aria-invalid={error ? "true" : "false"}
                />
                {error && <p className="text-sm text-[#9f1239] mt-2">{error}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#57534e]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#b42c3c] flex-shrink-0" />
                  <span>{isEn ? "Instant results" : "Resultados al instante"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#b42c3c] flex-shrink-0" />
                  <span>{isEn ? "Tailored guidance" : "Guía personalizada"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-[#b42c3c] flex-shrink-0" />
                  <span>{isEn ? "100% private" : "100% privado"}</span>
                </div>
              </div>

              <Button
                type="submit"
                className={`w-full h-12 rounded-full text-base font-medium bg-gradient-to-r ${gradient} text-white hover:opacity-95 cursor-pointer`}
                disabled={isSubmitting || signingIn}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isEn ? "Saving results..." : "Guardando resultados..."}
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    {isEn ? "View my results" : "Ver mis resultados"}
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
