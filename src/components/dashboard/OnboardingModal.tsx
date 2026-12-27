"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, X } from "lucide-react";
import type { Language } from "@/components/i18n/LanguageProvider";
import {
  AGE_RANGE_LABELS,
  FOCUS_GOAL_LABELS,
  SCHEMA_LIMITS,
  type AgeRange,
  type FocusGoal,
} from "@/lib/db-types";

interface OnboardingModalProps {
  lang: Language;
  initialName: string;
  initialAgeRange?: AgeRange;
  initialFocusGoal?: FocusGoal;
  onComplete: (data: {
    displayName: string;
    ageRange: AgeRange;
    focusGoal: FocusGoal;
  }) => Promise<void>;
  onDismiss: () => void;
}

export function OnboardingModal({
  lang,
  initialName,
  initialAgeRange,
  initialFocusGoal,
  onComplete,
  onDismiss,
}: OnboardingModalProps) {
  const isEn = lang === "en";
  const [step, setStep] = useState<1 | 2>(1);
  const [displayName, setDisplayName] = useState(initialName);
  const [ageRange, setAgeRange] = useState<AgeRange>(initialAgeRange ?? "40-49");
  const [focusGoal, setFocusGoal] = useState<FocusGoal>(initialFocusGoal ?? "longevity");
  const [saving, setSaving] = useState(false);

  const handleFinish = async () => {
    setSaving(true);
    try {
      await onComplete({
        displayName: displayName.trim() || initialName || "Member",
        ageRange,
        focusGoal,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/70 via-white to-[#fdfbf9] p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9f1239]">
            {isEn ? `Quick setup · Step ${step} of 2` : `Configuración rápida · Paso ${step} de 2`}
          </p>
          <h2 className="mt-1 text-2xl font-light tracking-[-0.02em] text-[#1c1917]">
            {step === 1
              ? isEn
                ? "Personalize your profile"
                : "Personaliza tu perfil"
              : isEn
                ? "Choose your primary focus"
                : "Elige tu enfoque principal"}
          </h2>
          <p className="mt-1 text-sm text-[#57534e]">
            {step === 1
              ? isEn
                ? "This calibrates your action plan and baseline references."
                : "Esto calibra tu plan de acción y tus referencias base."
              : isEn
                ? "You can change this anytime from Edit profile."
                : "Puedes cambiarlo cuando quieras desde Editar perfil."}
          </p>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          className="rounded-full p-1.5 text-[#78716c] hover:bg-stone-100 hover:text-[#1c1917] cursor-pointer"
          aria-label={isEn ? "Skip setup" : "Omitir configuración"}
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Step progress dots */}
      <div className="flex gap-2">
        <span className="h-1.5 flex-1 rounded-full bg-[#b42c3c]" />
        <span
          className={`h-1.5 flex-1 rounded-full transition-colors ${
            step === 2 ? "bg-[#b42c3c]" : "bg-stone-200"
          }`}
        />
      </div>

      {step === 1 ? (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#44403c] mb-1">
              {isEn ? "Display name" : "Nombre"}
            </label>
            <input
              type="text"
              maxLength={SCHEMA_LIMITS.maxDisplayName}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full max-w-md rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#44403c] mb-2">
              {isEn ? "Age range" : "Rango de edad"}
            </label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(AGE_RANGE_LABELS) as AgeRange[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAgeRange(key)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    ageRange === key
                      ? "bg-[#1c1917] text-white"
                      : "border border-stone-300 bg-white text-[#44403c] hover:border-[#b42c3c]"
                  }`}
                >
                  {AGE_RANGE_LABELS[key]} {isEn ? "yrs" : "años"}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={onDismiss}
              className="text-xs font-medium text-[#78716c] hover:text-[#1c1917] cursor-pointer"
            >
              {isEn ? "Skip for now" : "Omitir por ahora"}
            </button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-full bg-[#1c1917] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#9f1239] cursor-pointer"
            >
              {isEn ? "Next" : "Siguiente"}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {(Object.keys(FOCUS_GOAL_LABELS) as FocusGoal[]).map((key) => {
              const selected = focusGoal === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFocusGoal(key)}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    selected
                      ? "border-[#b42c3c] bg-rose-50 text-[#9f1239]"
                      : "border-stone-200 bg-white text-[#1c1917] hover:border-[#b42c3c]/60"
                  }`}
                >
                  <span>{FOCUS_GOAL_LABELS[key][lang]}</span>
                  {selected && <Check className="h-4 w-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534e] hover:text-[#1c1917] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {isEn ? "Back" : "Atrás"}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleFinish()}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-6 py-2.5 text-xs font-medium text-white cursor-pointer disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {isEn ? "Save & open dashboard" : "Guardar y entrar al panel"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
