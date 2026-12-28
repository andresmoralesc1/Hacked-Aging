"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Battery,
  Brain,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  Heart,
  Loader2,
  Minus,
  Plus,
  Printer,
  Settings2,
  ShieldCheck,
  Target,
  Trash2,
  TrendingUp,
  Utensils,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "@/components/auth/AuthProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { GoogleSignInCard } from "@/components/auth/GoogleSignInCard";
import { useToast } from "@/components/ui/toast";
import {
  BiomarkersPanel,
  type BiomarkerInput,
} from "@/components/dashboard/BiomarkersPanel";
import { CheckinsPanel } from "@/components/dashboard/CheckinsPanel";
import { AssessmentProgressCard } from "@/components/dashboard/AssessmentProgressCard";
import { OnboardingModal } from "@/components/dashboard/OnboardingModal";
import { buildActionPlan, type ActionPlanItem } from "@/components/dashboard/action-plan";
import {
  createBiomarkerLog,
  createUserGoal,
  createWeeklyCheckin,
  deleteAssessmentRecord,
  deleteBiomarkerLog,
  deleteUserGoal,
  deleteWeeklyCheckin,
  getUserAssessments,
  getUserBiomarkers,
  getUserCheckins,
  getUserGoals,
  updateOwnProfile,
  updateUserGoal,
} from "@/lib/db-service";
import {
  AGE_RANGE_LABELS,
  ASSESSMENT_LABELS,
  CATEGORY_ID_LABELS,
  FOCUS_GOAL_LABELS,
  PILLAR_LABELS,
  SCHEMA_LIMITS,
  formatTimestamp,
  getTodayIso,
  type AgeRange,
  type AssessmentRecord,
  type AssessmentType,
  type BiomarkerLogRecord,
  type FocusGoal,
  type PillarId,
  type UserGoalRecord,
  type WeeklyCheckinRecord,
} from "@/lib/db-types";

type DashboardTab = "overview" | "biomarkers" | "checkins" | "goals";

const ASSESSMENT_SHORTCUTS: {
  type: AssessmentType;
  href: string;
  icon: React.ReactNode;
}[] = [
  { type: "longevity", href: "/assessment/longevity", icon: <Heart className="h-4 w-4" /> },
  { type: "recovery", href: "/assessment/recovery", icon: <Battery className="h-4 w-4" /> },
  { type: "sleep", href: "/assessment/sleep", icon: <Brain className="h-4 w-4" /> },
  { type: "nutrition", href: "/assessment/nutrition", icon: <Utensils className="h-4 w-4" /> },
  { type: "stress", href: "/assessment/stress", icon: <Zap className="h-4 w-4" /> },
];

export default function DashboardPage() {
  const { lang, setLang } = useLanguage();
  const { user, profile, isAdmin, authReady, refreshProfile } = useAuth();
  const { addToast } = useToast();
  const isEn = lang === "en";

  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [goals, setGoals] = useState<UserGoalRecord[]>([]);
  const [biomarkers, setBiomarkers] = useState<BiomarkerLogRecord[]>([]);
  const [checkins, setCheckins] = useState<WeeklyCheckinRecord[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [filterType, setFilterType] = useState<AssessmentType | "all">("all");

  // Profile editor state
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [onboardingDismissed, setOnboardingDismissed] = useState(false);
  const [editName, setEditName] = useState("");
  const [editAgeRange, setEditAgeRange] = useState<AgeRange>("40-49");
  const [editFocusGoal, setEditFocusGoal] = useState<FocusGoal>("longevity");
  const [savingProfile, setSavingProfile] = useState(false);

  // New goal form state
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [goalTitle, setGoalTitle] = useState("");
  const [goalPillar, setGoalPillar] = useState<PillarId>("cardio");
  const [goalTarget, setGoalTarget] = useState(3);
  const [creatingGoal, setCreatingGoal] = useState(false);

  const loadDashboard = useCallback(async () => {
    if (!user) return;
    try {
      const [userAssessments, userGoals, userBiomarkers, userCheckins] =
        await Promise.all([
          getUserAssessments(user.uid, 60),
          getUserGoals(user.uid, 40),
          getUserBiomarkers(user.uid, 120),
          getUserCheckins(user.uid, 52),
        ]);
      setAssessments(userAssessments);
      setGoals(userGoals);
      setBiomarkers(userBiomarkers);
      setCheckins(userCheckins);
    } catch (err) {
      console.error("Dashboard load error:", err);
      addToast(
        isEn
          ? "Could not load all dashboard records."
          : "No pudimos cargar todos tus registros.",
        "error"
      );
    } finally {
      setLoadingData(false);
    }
  }, [user, addToast, isEn]);

  useEffect(() => {
    if (!authReady || !user) return;
    let active = true;
    Promise.all([
      getUserAssessments(user.uid, 60),
      getUserGoals(user.uid, 40),
      getUserBiomarkers(user.uid, 120),
      getUserCheckins(user.uid, 52),
    ])
      .then(([userAssessments, userGoals, userBiomarkers, userCheckins]) => {
        if (!active) return;
        setAssessments(userAssessments);
        setGoals(userGoals);
        setBiomarkers(userBiomarkers);
        setCheckins(userCheckins);
      })
      .catch((err) => {
        console.error("Dashboard load error:", err);
      })
      .finally(() => {
        if (active) setLoadingData(false);
      });
    return () => {
      active = false;
    };
  }, [authReady, user]);

  const filteredAssessments = useMemo(
    () =>
      filterType === "all"
        ? assessments
        : assessments.filter((a) => a.type === filterType),
    [assessments, filterType]
  );

  const avgScore = useMemo(() => {
    if (assessments.length === 0) return null;
    const sum = assessments.reduce((acc, a) => acc + a.totalScore, 0);
    return Math.round(sum / assessments.length);
  }, [assessments]);

  const latestAssessment = assessments[0] ?? null;

  const progressChartData = useMemo(
    () =>
      [...assessments]
        .slice(0, 14)
        .reverse()
        .map((a, idx) => ({
          label: `${ASSESSMENT_LABELS[a.type][lang].slice(0, 3)} ${idx + 1}`,
          date: formatTimestamp(a.createdAt, lang),
          score: a.totalScore,
          type: ASSESSMENT_LABELS[a.type][lang],
        })),
    [assessments, lang]
  );

  const categoryChartData = useMemo(() => {
    if (!latestAssessment?.categoryScores) return [];
    return Object.entries(latestAssessment.categoryScores).map(([key, score]) => ({
      name: CATEGORY_ID_LABELS[key]?.[lang] ?? key,
      score,
    }));
  }, [latestAssessment, lang]);

  const actionPlan = useMemo(
    () => buildActionPlan({ profile, assessments, biomarkers, checkins, lang }),
    [profile, assessments, biomarkers, checkins, lang]
  );

  const completeness = useMemo(() => {
    const checks = [
      Boolean(profile?.ageRange),
      Boolean(profile?.focusGoal),
      assessments.length > 0,
      biomarkers.length > 0,
      checkins.length > 0,
      goals.length > 0,
    ];
    const done = checks.filter(Boolean).length;
    return { done, total: checks.length, pct: Math.round((done / checks.length) * 100) };
  }, [profile, assessments, biomarkers, checkins, goals]);

  const activeGoalsCount = goals.filter((g) => g.status === "active").length;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !editName.trim()) return;
    setSavingProfile(true);
    try {
      await updateOwnProfile(user.uid, {
        displayName: editName.trim(),
        preferredLang: lang,
        ageRange: editAgeRange,
        focusGoal: editFocusGoal,
      });
      await refreshProfile();
      setShowProfileForm(false);
      addToast(isEn ? "Profile updated." : "Perfil actualizado.", "success");
    } catch {
      addToast(
        isEn ? "Could not update profile." : "No pudimos actualizar tu perfil.",
        "error"
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !goalTitle.trim()) return;
    setCreatingGoal(true);
    try {
      await createUserGoal({
        userId: user.uid,
        title: goalTitle.trim(),
        pillar: goalPillar,
        targetPerWeek: goalTarget,
      });
      setGoalTitle("");
      setGoalTarget(3);
      setShowGoalForm(false);
      addToast(isEn ? "Weekly goal added." : "Meta semanal agregada.", "success");
      await loadDashboard();
    } catch {
      addToast(
        isEn ? "Could not create goal." : "No pudimos crear la meta.",
        "error"
      );
    } finally {
      setCreatingGoal(false);
    }
  };

  const handleAddActionGoal = async (item: ActionPlanItem) => {
    if (!user) return;
    try {
      await createUserGoal({
        userId: user.uid,
        title: item.suggestedGoalTitle,
        pillar: item.pillar,
        targetPerWeek: item.suggestedTargetPerWeek,
      });
      addToast(
        isEn ? "Added to your weekly goals." : "Agregado a tus metas semanales.",
        "success"
      );
      await loadDashboard();
    } catch {
      addToast(
        isEn ? "Could not add goal." : "No pudimos agregar la meta.",
        "error"
      );
    }
  };

  const handleAdjustGoal = async (goal: UserGoalRecord, delta: number) => {
    if (goal.status === "completed") return;
    const next = Math.max(0, Math.min(goal.targetPerWeek, goal.completedThisWeek + delta));
    if (next === goal.completedThisWeek) return;
    try {
      await updateUserGoal(goal.id, { completedThisWeek: next });
      setGoals((prev) =>
        prev.map((g) => (g.id === goal.id ? { ...g, completedThisWeek: next } : g))
      );
    } catch {
      addToast(isEn ? "Could not update goal." : "Error al actualizar meta.", "error");
    }
  };

  const handleCompleteGoal = async (goal: UserGoalRecord) => {
    if (goal.status === "completed") return;
    try {
      await updateUserGoal(goal.id, {
        status: "completed",
        completedThisWeek: goal.targetPerWeek,
      });
      setGoals((prev) =>
        prev.map((g) =>
          g.id === goal.id
            ? { ...g, status: "completed", completedThisWeek: goal.targetPerWeek }
            : g
        )
      );
      addToast(isEn ? "Goal marked completed." : "Meta completada.", "success");
    } catch {
      addToast(isEn ? "Could not complete goal." : "No pudimos completar la meta.", "error");
    }
  };

  const handleDeleteGoal = async (id: string) => {
    try {
      await deleteUserGoal(id);
      setGoals((prev) => prev.filter((g) => g.id !== id));
      addToast(isEn ? "Goal removed." : "Meta eliminada.", "info");
    } catch {
      addToast(isEn ? "Could not remove goal." : "Error al eliminar meta.", "error");
    }
  };

  const handleDeleteAssessment = async (id: string) => {
    try {
      await deleteAssessmentRecord(id);
      setAssessments((prev) => prev.filter((a) => a.id !== id));
      addToast(isEn ? "Record deleted." : "Evaluación eliminada.", "info");
    } catch {
      addToast(
        isEn ? "Could not delete record." : "No pudimos eliminar el registro.",
        "error"
      );
    }
  };

  const handleCreateBiomarker = async (input: BiomarkerInput) => {
    if (!user) return;
    try {
      await createBiomarkerLog({ userId: user.uid, ...input });
      addToast(isEn ? "Biomarker saved." : "Biomarcador guardado.", "success");
      await loadDashboard();
    } catch {
      addToast(
        isEn ? "Could not save biomarker." : "No pudimos guardar el biomarcador.",
        "error"
      );
    }
  };

  const handleImportBiomarkers = async (items: BiomarkerInput[]) => {
    if (!user || items.length === 0) return;
    const results = await Promise.allSettled(
      items.map((item) => createBiomarkerLog({ userId: user.uid, ...item }))
    );
    const saved = results.filter((r) => r.status === "fulfilled").length;
    const failed = results.length - saved;
    if (saved > 0) {
      addToast(
        isEn
          ? `Imported ${saved} biomarker entry(ies)${failed ? ` (${failed} failed)` : ""}.`
          : `Se importaron ${saved} biomarcador(es)${failed ? ` (${failed} fallaron)` : ""}.`,
        failed > 0 ? "info" : "success"
      );
      await loadDashboard();
    } else {
      addToast(
        isEn ? "Could not import CSV entries." : "No pudimos importar el CSV.",
        "error"
      );
    }
  };

  const handleCompleteOnboarding = async (data: {
    displayName: string;
    ageRange: AgeRange;
    focusGoal: FocusGoal;
  }) => {
    if (!user) return;
    try {
      await updateOwnProfile(user.uid, {
        displayName: data.displayName,
        preferredLang: lang,
        ageRange: data.ageRange,
        focusGoal: data.focusGoal,
      });
      await refreshProfile();
      setOnboardingDismissed(true);
      addToast(
        isEn ? "Profile ready! Action plan updated." : "Perfil listo. Plan de acción actualizado.",
        "success"
      );
    } catch {
      addToast(
        isEn ? "Could not save onboarding." : "No pudimos guardar tu perfil.",
        "error"
      );
    }
  };

  const handleDeleteBiomarker = async (id: string) => {
    try {
      await deleteBiomarkerLog(id);
      setBiomarkers((prev) => prev.filter((b) => b.id !== id));
      addToast(isEn ? "Entry removed." : "Registro eliminado.", "info");
    } catch {
      addToast(isEn ? "Delete failed." : "No se pudo eliminar.", "error");
    }
  };

  const handleCreateCheckin = async (input: {
    weekStart: string;
    zone2Minutes: number;
    strengthSessions: number;
    avgSleepHours: number;
    saunaSessions: number;
    energyRating: number;
    stressRating: number;
    note?: string;
  }) => {
    if (!user) return;
    try {
      await createWeeklyCheckin({ userId: user.uid, ...input });
      addToast(isEn ? "Check-in saved." : "Check-in guardado.", "success");
      await loadDashboard();
    } catch {
      addToast(
        isEn ? "Could not save check-in." : "No pudimos guardar el check-in.",
        "error"
      );
    }
  };

  const handleDeleteCheckin = async (id: string) => {
    try {
      await deleteWeeklyCheckin(id);
      setCheckins((prev) => prev.filter((c) => c.id !== id));
      addToast(isEn ? "Check-in removed." : "Check-in eliminado.", "info");
    } catch {
      addToast(isEn ? "Delete failed." : "No se pudo eliminar.", "error");
    }
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile: profile
        ? {
            displayName: profile.displayName,
            email: profile.email,
            preferredLang: profile.preferredLang,
            ageRange: profile.ageRange ?? null,
            focusGoal: profile.focusGoal ?? null,
          }
        : null,
      assessments: assessments.map((a) => ({
        id: a.id,
        type: a.type,
        totalScore: a.totalScore,
        categoryScores: a.categoryScores,
        lang: a.lang,
        date: a.createdAt?.toDate?.()?.toISOString() ?? null,
      })),
      biomarkers: biomarkers.map((b) => ({
        metric: b.metric,
        value: b.value,
        unit: b.unit,
        recordedDate: b.recordedDate,
        note: b.note ?? null,
      })),
      weeklyCheckins: checkins.map((c) => ({
        weekStart: c.weekStart,
        zone2Minutes: c.zone2Minutes,
        strengthSessions: c.strengthSessions,
        avgSleepHours: c.avgSleepHours,
        saunaSessions: c.saunaSessions,
        energyRating: c.energyRating,
        stressRating: c.stressRating,
        note: c.note ?? null,
      })),
      goals: goals.map((g) => ({
        title: g.title,
        pillar: g.pillar,
        targetPerWeek: g.targetPerWeek,
        completedThisWeek: g.completedThisWeek,
        status: g.status,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `hacked-aging-data-${getTodayIso()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    addToast(isEn ? "Data exported as JSON." : "Datos exportados en JSON.", "success");
  };

  if (!authReady) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center pt-24">
        <Loader2 className="h-7 w-7 animate-spin text-[#b42c3c]" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="min-h-[82vh] bg-[#fdfbf9] px-4 sm:px-6 pt-28 md:pt-36 pb-20">
        <GoogleSignInCard
          titleEs="Tu panel personal de longevidad"
          titleEn="Your personal longevity dashboard"
          subtitleEs="Inicia sesión o crea tu cuenta gratis con Google para guardar resultados, biomarcadores, check-ins y tu plan semanal."
          subtitleEn="Sign in or create your free Google account to store assessment history, biomarkers, check-ins, and your weekly plan."
        />
      </section>
    );
  }

  const tabs: { id: DashboardTab; label: string }[] = [
    { id: "overview", label: isEn ? "Overview" : "Resumen" },
    {
      id: "biomarkers",
      label: `${isEn ? "Biomarkers" : "Biomarcadores"} (${biomarkers.length})`,
    },
    {
      id: "checkins",
      label: `${isEn ? "Weekly check-in" : "Check-in semanal"} (${checkins.length})`,
    },
    {
      id: "goals",
      label: `${isEn ? "Goals & history" : "Metas e historial"} (${goals.length})`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdfbf9] px-4 sm:px-6 md:px-10 lg:px-14 pt-24 md:pt-28 pb-20">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Header */}
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-stone-200 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9f1239]">
              {isEn ? "Personal Dashboard" : "Panel personal"}
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-light tracking-[-0.03em] text-[#1c1917]">
              {isEn ? "Hello, " : "Hola, "}
              <span className="font-medium">
                {profile?.displayName || user.displayName || user.email?.split("@")[0]}
              </span>
            </h1>
            <p className="mt-1.5 text-sm text-[#57534e]">
              {profile?.focusGoal
                ? `${isEn ? "Focus:" : "Enfoque:"} ${FOCUS_GOAL_LABELS[profile.focusGoal][lang]}`
                : isEn
                  ? "Track your assessments, biomarkers, and weekly habits in one calm workspace."
                  : "Sigue tus evaluaciones, biomarcadores y hábitos semanales en un solo lugar."}
              {profile?.ageRange ? ` · ${AGE_RANGE_LABELS[profile.ageRange]} ${isEn ? "yrs" : "años"}` : ""}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#b42c3c]/35 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-[#9f1239] hover:bg-rose-100 transition-colors"
              >
                <ShieldCheck className="h-4 w-4" />
                {isEn ? "Admin" : "Admin"}
              </Link>
            )}
            <Link
              href="/dashboard/report"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-[#1c1917] hover:border-[#b42c3c] transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              {isEn ? "PDF report" : "Reporte PDF"}
            </Link>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-[#1c1917] hover:border-[#b42c3c] transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              {isEn ? "Export JSON" : "Exportar JSON"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowProfileForm((prev) => {
                  const next = !prev;
                  if (next) {
                    setEditName(
                      profile?.displayName ||
                        user.displayName ||
                        user.email?.split("@")[0] ||
                        ""
                    );
                    setEditAgeRange(profile?.ageRange || "40-49");
                    setEditFocusGoal(profile?.focusGoal || "longevity");
                  }
                  return next;
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-[#1c1917] hover:border-[#b42c3c] transition-colors cursor-pointer"
            >
              <Settings2 className="h-3.5 w-3.5" />
              {isEn ? "Edit profile" : "Editar perfil"}
            </button>
            <Link
              href="/assessment"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-4 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95"
            >
              <Plus className="h-4 w-4" />
              {isEn ? "New assessment" : "Nueva evaluación"}
            </Link>
          </div>
        </header>

        {/* Guided 2-step onboarding for new members */}
        {profile &&
          (!profile.ageRange || !profile.focusGoal) &&
          !onboardingDismissed && (
            <OnboardingModal
              lang={lang}
              initialName={
                profile.displayName ||
                user.displayName ||
                user.email?.split("@")[0] ||
                ""
              }
              initialAgeRange={profile.ageRange}
              initialFocusGoal={profile.focusGoal}
              onComplete={handleCompleteOnboarding}
              onDismiss={() => setOnboardingDismissed(true)}
            />
          )}

        {/* Editable Profile Form */}
        {showProfileForm && (
          <form
            onSubmit={handleSaveProfile}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium text-[#1c1917]">
                {isEn ? "Profile settings" : "Configuración de perfil"}
              </h2>
              <button
                type="button"
                onClick={() => setShowProfileForm(false)}
                className="text-xs text-[#57534e] hover:text-[#1c1917] cursor-pointer"
              >
                {isEn ? "Cancel" : "Cancelar"}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#44403c] mb-1">
                  {isEn ? "Display name" : "Nombre"}
                </label>
                <input
                  type="text"
                  value={editName}
                  maxLength={SCHEMA_LIMITS.maxDisplayName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403c] mb-1">
                  {isEn ? "Age range" : "Rango de edad"}
                </label>
                <select
                  value={editAgeRange}
                  onChange={(e) => setEditAgeRange(e.target.value as AgeRange)}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
                >
                  {(Object.keys(AGE_RANGE_LABELS) as AgeRange[]).map((key) => (
                    <option key={key} value={key}>
                      {AGE_RANGE_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403c] mb-1">
                  {isEn ? "Primary focus" : "Enfoque principal"}
                </label>
                <select
                  value={editFocusGoal}
                  onChange={(e) => setEditFocusGoal(e.target.value as FocusGoal)}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
                >
                  {(Object.keys(FOCUS_GOAL_LABELS) as FocusGoal[]).map((key) => (
                    <option key={key} value={key}>
                      {FOCUS_GOAL_LABELS[key][lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#44403c] mb-1">
                  {isEn ? "Language" : "Idioma"}
                </label>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as "es" | "en")}
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
                >
                  <option value="es">Español</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 rounded-full bg-[#1c1917] px-5 py-2 text-xs font-medium text-white hover:bg-[#9f1239] disabled:opacity-60 cursor-pointer"
              >
                {savingProfile && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {isEn ? "Save changes" : "Guardar cambios"}
              </button>
            </div>
          </form>
        )}

        {/* Navigation Tabs */}
        <nav
          aria-label={isEn ? "Dashboard sections" : "Secciones del panel"}
          className="flex flex-wrap gap-2"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#1c1917] text-white"
                  : "border border-stone-200 bg-white text-[#44403c] hover:border-[#b42c3c]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-7">
            {/* Profile Completeness */}
            {completeness.pct < 100 && (
              <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#1c1917]">
                      {isEn
                        ? "Baseline profile completeness"
                        : "Completitud de tu línea base"}
                    </span>
                    <span className="font-semibold text-[#9f1239] tabular-nums">
                      {completeness.done}/{completeness.total} ({completeness.pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#b42c3c] to-[#881337] transition-all duration-300"
                      style={{ width: `${completeness.pct}%` }}
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 text-xs shrink-0">
                  {biomarkers.length === 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("biomarkers")}
                      className="rounded-full border border-stone-300 px-3 py-1.5 font-medium text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
                    >
                      {isEn ? "+ Biomarker" : "+ Biomarcador"}
                    </button>
                  )}
                  {checkins.length === 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("checkins")}
                      className="rounded-full border border-stone-300 px-3 py-1.5 font-medium text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
                    >
                      {isEn ? "+ Check-in" : "+ Check-in"}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* KPI Cards */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-stone-200 bg-white p-5">
                <div className="flex items-center justify-between text-xs text-[#57534e]">
                  <span>{isEn ? "Assessments" : "Evaluaciones"}</span>
                  <Activity className="h-4 w-4 text-[#b42c3c]" />
                </div>
                <p className="mt-2 text-3xl font-medium text-[#1c1917] tabular-nums">
                  {loadingData ? "—" : assessments.length}
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-5">
                <div className="flex items-center justify-between text-xs text-[#57534e]">
                  <span>{isEn ? "Latest score" : "Último puntaje"}</span>
                  <TrendingUp className="h-4 w-4 text-[#b42c3c]" />
                </div>
                <p className="mt-2 text-3xl font-medium text-[#1c1917] tabular-nums">
                  {loadingData ? "—" : latestAssessment ? `${latestAssessment.totalScore}` : "—"}
                  {latestAssessment && (
                    <span className="ml-1 text-sm font-normal text-[#78716c]">/100</span>
                  )}
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-5">
                <div className="flex items-center justify-between text-xs text-[#57534e]">
                  <span>{isEn ? "Average score" : "Promedio general"}</span>
                  <BarChart3 className="h-4 w-4 text-[#b42c3c]" />
                </div>
                <p className="mt-2 text-3xl font-medium text-[#1c1917] tabular-nums">
                  {loadingData ? "—" : avgScore !== null ? `${avgScore}` : "—"}
                  {avgScore !== null && (
                    <span className="ml-1 text-sm font-normal text-[#78716c]">%</span>
                  )}
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-5">
                <div className="flex items-center justify-between text-xs text-[#57534e]">
                  <span>{isEn ? "Active habits" : "Metas activas"}</span>
                  <Target className="h-4 w-4 text-[#b42c3c]" />
                </div>
                <p className="mt-2 text-3xl font-medium text-[#1c1917] tabular-nums">
                  {loadingData ? "—" : activeGoalsCount}
                </p>
              </div>
            </section>

            {/* Deterministic Action Plan */}
            <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-medium text-[#1c1917]">
                  <Compass className="h-5 w-5 text-[#b42c3c]" />
                  {isEn ? "Recommended action plan" : "Plan de acción sugerido"}
                </h2>
                <p className="text-xs text-[#57534e]">
                  {isEn
                    ? "Rule-based guidance generated from your focus goal, latest assessment, biomarkers, and check-ins."
                    : "Prioridades calculadas a partir de tu enfoque, evaluaciones, biomarcadores y check-ins semanales."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {actionPlan.map((item) => {
                  const isExternal = item.href.startsWith("http");
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-[#fdfbf9] p-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9f1239]">
                            {PILLAR_LABELS[item.pillar][lang]}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              item.priority === "high"
                                ? "bg-rose-100 text-[#9f1239]"
                                : "bg-stone-200/80 text-[#44403c]"
                            }`}
                          >
                            {item.priority === "high"
                              ? isEn
                                ? "Priority"
                                : "Prioridad"
                              : isEn
                                ? "Foundation"
                                : "Base"}
                          </span>
                        </div>
                        <h3 className="text-sm font-medium text-[#1c1917]">{item.title}</h3>
                        <p className="text-xs leading-relaxed text-[#57534e]">{item.reason}</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-200/70">
                        {isExternal ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#9f1239] hover:underline"
                          >
                            {item.linkLabel}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#9f1239] hover:underline"
                          >
                            {item.linkLabel}
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => void handleAddActionGoal(item)}
                          className="inline-flex items-center gap-1 rounded-full border border-stone-300 bg-white px-3 py-1 text-[11px] font-medium text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                          {isEn ? "Add to goals" : "Agregar a metas"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Charts Row */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
                <h2 className="text-base font-medium text-[#1c1917]">
                  {isEn ? "Score progression" : "Evolución de puntajes"}
                </h2>
                <p className="mt-0.5 text-xs text-[#57534e]">
                  {isEn
                    ? "Your last 14 completed assessments"
                    : "Tus últimas 14 evaluaciones completadas"}
                </p>
                {progressChartData.length === 0 ? (
                  <div className="mt-6 flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-stone-200 bg-[#fdfbf9] px-6 text-center">
                    <p className="text-sm text-[#57534e]">
                      {isEn
                        ? "Complete your first assessment to unlock your progress chart."
                        : "Completa tu primera evaluación para ver tu gráfico de progreso."}
                    </p>
                    <Link
                      href="/assessment"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f1239] hover:underline"
                    >
                      {isEn ? "Take an assessment" : "Hacer una evaluación"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="mt-5 h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={progressChartData}>
                        <defs>
                          <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#b42c3c" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#b42c3c" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                        <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#78716c" }} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#78716c" }} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: "12px",
                            borderColor: "#e7e5e4",
                            fontSize: "12px",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="score"
                          stroke="#b42c3c"
                          strokeWidth={2.5}
                          fill="url(#scoreFill)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
                <h2 className="text-base font-medium text-[#1c1917]">
                  {isEn ? "Latest breakdown by area" : "Último desglose por área"}
                </h2>
                <p className="mt-0.5 text-xs text-[#57534e]">
                  {latestAssessment
                    ? `${ASSESSMENT_LABELS[latestAssessment.type][lang]} · ${formatTimestamp(
                        latestAssessment.createdAt,
                        lang
                      )}`
                    : isEn
                      ? "No completed assessment yet"
                      : "Aún sin evaluaciones completadas"}
                </p>
                {categoryChartData.length === 0 ? (
                  <div className="mt-6 flex h-56 items-center justify-center rounded-xl border border-dashed border-stone-200 bg-[#fdfbf9] text-sm text-[#57534e]">
                    {isEn ? "Breakdown will appear here." : "El desglose aparecerá aquí."}
                  </div>
                ) : (
                  <div className="mt-5 h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={categoryChartData} layout="vertical" margin={{ left: 12 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" horizontal={false} />
                        <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#78716c" }} />
                        <YAxis
                          type="category"
                          dataKey="name"
                          width={110}
                          tick={{ fontSize: 11, fill: "#44403c" }}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: "12px",
                            borderColor: "#e7e5e4",
                            fontSize: "12px",
                          }}
                        />
                        <Bar dataKey="score" fill="#9f1239" radius={[0, 6, 6, 0]} barSize={20} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </section>

            {/* Quick launch assessments */}
            <section>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#57534e]">
                {isEn ? "Quick start" : "Iniciar evaluación"}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {ASSESSMENT_SHORTCUTS.map((item) => (
                  <Link
                    key={item.type}
                    href={item.href}
                    className="group flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3.5 hover:border-[#b42c3c] transition-colors"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium text-[#1c1917] group-hover:text-[#9f1239]">
                      <span className="text-[#b42c3c]">{item.icon}</span>
                      {ASSESSMENT_LABELS[item.type][lang]}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#78716c] group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* BIOMARKERS TAB */}
        {activeTab === "biomarkers" && (
          <BiomarkersPanel
            lang={lang}
            biomarkers={biomarkers}
            onCreate={handleCreateBiomarker}
            onImportBatch={handleImportBiomarkers}
            onDelete={handleDeleteBiomarker}
          />
        )}

        {/* CHECK-INS TAB */}
        {activeTab === "checkins" && (
          <CheckinsPanel
            lang={lang}
            checkins={checkins}
            onCreate={handleCreateCheckin}
            onDelete={handleDeleteCheckin}
          />
        )}

        {/* GOALS & HISTORY TAB */}
        {activeTab === "goals" && (
          <div className="space-y-6">
            {/* Weekly Habit Goals */}
            <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-medium text-[#1c1917]">
                    {isEn ? "Weekly habit goals" : "Metas semanales de hábitos"}
                  </h2>
                  <p className="text-xs text-[#57534e]">
                    {isEn
                      ? "Simple repeatable protocols tied to your 4 pillars"
                      : "Protocolos repetibles ligados a tus 4 pilares"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGoalForm((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-[#fdfbf9] px-4 py-2 text-xs font-medium text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {isEn ? "Add goal" : "Agregar meta"}
                </button>
              </div>

              {showGoalForm && (
                <form
                  onSubmit={handleCreateGoal}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 rounded-xl border border-stone-200 bg-[#fdfbf9] p-4"
                >
                  <input
                    type="text"
                    placeholder={
                      isEn ? "e.g. 45 min Zone 2 walk" : "ej. 45 min caminata Zona 2"
                    }
                    value={goalTitle}
                    maxLength={SCHEMA_LIMITS.maxGoalTitle}
                    onChange={(e) => setGoalTitle(e.target.value)}
                    required
                    className="sm:col-span-5 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
                  />
                  <select
                    value={goalPillar}
                    onChange={(e) => setGoalPillar(e.target.value as PillarId)}
                    className="sm:col-span-3 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
                  >
                    {(Object.keys(PILLAR_LABELS) as PillarId[]).map((key) => (
                      <option key={key} value={key}>
                        {PILLAR_LABELS[key][lang]}
                      </option>
                    ))}
                  </select>
                  <select
                    value={goalTarget}
                    onChange={(e) => setGoalTarget(Number(e.target.value))}
                    className="sm:col-span-2 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                      <option key={n} value={n}>
                        {n}× / {isEn ? "wk" : "sem"}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    disabled={creatingGoal}
                    className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#b42c3c] to-[#881337] px-4 py-2.5 text-sm font-medium text-white cursor-pointer"
                  >
                    {creatingGoal && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    {isEn ? "Save" : "Guardar"}
                  </button>
                </form>
              )}

              {goals.length === 0 ? (
                <p className="rounded-xl border border-dashed border-stone-200 bg-[#fdfbf9] py-8 text-center text-sm text-[#57534e]">
                  {isEn
                    ? "No weekly goals yet. Add one simple habit like 3× strength sessions."
                    : "Aún no tienes metas semanales. Agrega un hábito simple como 3× fuerza."}
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {goals.map((goal) => {
                    const pct = Math.min(
                      100,
                      Math.round((goal.completedThisWeek / goal.targetPerWeek) * 100)
                    );
                    const done = goal.status === "completed";
                    return (
                      <div
                        key={goal.id}
                        className={`rounded-xl border p-4 transition-colors ${
                          done
                            ? "border-emerald-200 bg-emerald-50/40"
                            : "border-stone-200 bg-[#fdfbf9]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9f1239]">
                              {PILLAR_LABELS[goal.pillar][lang]}
                            </span>
                            <h3 className="mt-0.5 text-sm font-medium text-[#1c1917]">
                              {goal.title}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteGoal(goal.id)}
                            className="p-1 text-[#78716c] hover:text-[#9f1239] cursor-pointer"
                            aria-label={isEn ? "Delete goal" : "Eliminar meta"}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-stone-200">
                          <div
                            className={`h-full transition-all duration-300 ${
                              done ? "bg-emerald-600" : "bg-[#b42c3c]"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#57534e] tabular-nums">
                            {goal.completedThisWeek} / {goal.targetPerWeek}{" "}
                            {isEn ? "this week" : "esta semana"}
                          </span>

                          {done ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 className="h-4 w-4" />
                              {isEn ? "Completed" : "Completada"}
                            </span>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleAdjustGoal(goal, -1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
                                aria-label="Decrease"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleAdjustGoal(goal, 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
                                aria-label="Increase"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                              {goal.completedThisWeek >= goal.targetPerWeek && (
                                <button
                                  type="button"
                                  onClick={() => handleCompleteGoal(goal)}
                                  className="ml-1 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-medium text-white hover:bg-emerald-700 cursor-pointer"
                                >
                                  {isEn ? "Done" : "Cerrar"}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Assessment Score Comparison Over Time */}
            <AssessmentProgressCard lang={lang} assessments={assessments} />

            {/* Assessment History */}
            <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-medium text-[#1c1917]">
                    {isEn ? "Assessment history" : "Historial de evaluaciones"}
                  </h2>
                  <p className="text-xs text-[#57534e]">
                    {isEn
                      ? "Every score saved to your account"
                      : "Todos los resultados guardados en tu cuenta"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(["all", "longevity", "recovery", "sleep", "nutrition", "stress"] as const).map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFilterType(type)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          filterType === type
                            ? "bg-[#1c1917] text-white"
                            : "border border-stone-200 bg-[#fdfbf9] text-[#57534e] hover:border-[#b42c3c]"
                        }`}
                      >
                        {type === "all"
                          ? isEn
                            ? "All"
                            : "Todas"
                          : ASSESSMENT_LABELS[type][lang]}
                      </button>
                    )
                  )}
                </div>
              </div>

              {filteredAssessments.length === 0 ? (
                <p className="rounded-xl border border-dashed border-stone-200 bg-[#fdfbf9] py-8 text-center text-sm text-[#57534e]">
                  {isEn
                    ? "No assessments in this view yet."
                    : "Aún no hay evaluaciones en esta vista."}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-stone-200 text-xs text-[#78716c]">
                      <tr>
                        <th className="py-2.5 pr-4 font-medium">{isEn ? "Assessment" : "Evaluación"}</th>
                        <th className="py-2.5 px-4 font-medium">{isEn ? "Score" : "Puntaje"}</th>
                        <th className="py-2.5 px-4 font-medium">{isEn ? "Date" : "Fecha"}</th>
                        <th className="py-2.5 pl-4 text-right font-medium">{isEn ? "Actions" : "Acciones"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {filteredAssessments.map((item) => (
                        <tr key={item.id}>
                          <td className="py-3 pr-4 font-medium text-[#1c1917]">
                            {ASSESSMENT_LABELS[item.type][lang]}
                          </td>
                          <td className="py-3 px-4 tabular-nums">
                            <span className="inline-flex rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-[#9f1239]">
                              {item.totalScore} / 100
                            </span>
                          </td>
                          <td className="py-3 px-4 text-xs text-[#57534e]">
                            {formatTimestamp(item.createdAt, lang)}
                          </td>
                          <td className="py-3 pl-4 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteAssessment(item.id)}
                              className="p-1.5 text-[#78716c] hover:text-[#9f1239] cursor-pointer"
                              aria-label={isEn ? "Delete record" : "Eliminar registro"}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
