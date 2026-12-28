"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Check, Loader2, Plus } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useToast } from "@/components/ui/toast";
import { createUserGoal } from "@/lib/db-service";
import type { PillarId } from "@/lib/db-types";

interface AddToGoalsButtonProps {
  title: string;
  pillar: PillarId;
  targetPerWeek: number;
  labelEs?: string;
  labelEn?: string;
  variant?: "outline" | "solid" | "subtle";
  size?: "sm" | "md";
  className?: string;
}

export function AddToGoalsButton({
  title,
  pillar,
  targetPerWeek,
  labelEs = "Agregar a metas",
  labelEn = "Add to goals",
  variant = "outline",
  size = "sm",
  className = "",
}: AddToGoalsButtonProps) {
  const { user, authReady } = useAuth();
  const { lang } = useLanguage();
  const { addToast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const isEn = lang === "en";

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleClick = async () => {
    if (!authReady) return;
    if (!user) {
      const next = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
      addToast(
        isEn
          ? "Sign in with Google to save weekly goals."
          : "Inicia sesión con Google para guardar metas semanales.",
        "info"
      );
      router.push(`/login${next}`);
      return;
    }
    if (saving || saved) return;

    setSaving(true);
    try {
      await createUserGoal({
        userId: user.uid,
        title,
        pillar,
        targetPerWeek,
      });
      setSaved(true);
      addToast(
        isEn ? "Added to your weekly goals." : "Agregado a tus metas semanales.",
        "success"
      );
    } catch {
      addToast(
        isEn ? "Could not save goal. Try again." : "No pudimos guardar la meta. Intenta de nuevo.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const sizeClasses =
    size === "sm"
      ? "px-3.5 py-2 text-xs min-h-[36px]"
      : "px-4 py-2.5 text-sm min-h-[42px]";

  const variantClasses = saved
    ? "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
    : variant === "solid"
      ? "bg-[#1c1917] text-white hover:bg-[#9f1239]"
      : variant === "subtle"
        ? "border border-stone-200 bg-[#fdfbf9] text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239]"
        : "border border-stone-300 bg-white text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239]";

  if (saved) {
    return (
      <Link
        href="/dashboard"
        className={`inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-colors whitespace-nowrap ${sizeClasses} ${variantClasses} ${className}`}
      >
        <Check className="h-3.5 w-3.5" />
        {isEn ? "Saved · View goals" : "Guardada · Ver metas"}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      disabled={saving}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap ${sizeClasses} ${variantClasses} ${className}`}
    >
      {saving ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Plus className="h-3.5 w-3.5" />
      )}
      {isEn ? labelEn : labelEs}
    </button>
  );
}
