"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Printer } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { GoogleSignInCard } from "@/components/auth/GoogleSignInCard";
import {
  getUserAssessments,
  getUserBiomarkers,
  getUserCheckins,
} from "@/lib/db-service";
import {
  AGE_RANGE_LABELS,
  ASSESSMENT_LABELS,
  BIOMARKER_META,
  BIOMARKER_METRICS,
  FOCUS_GOAL_LABELS,
  formatIsoDate,
  formatTimestamp,
  getTodayIso,
  type AssessmentRecord,
  type BiomarkerLogRecord,
  type BiomarkerMetric,
  type WeeklyCheckinRecord,
} from "@/lib/db-types";

export default function DoctorReportPage() {
  const { lang } = useLanguage();
  const { user, profile, authReady } = useAuth();
  const isEn = lang === "en";

  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [biomarkers, setBiomarkers] = useState<BiomarkerLogRecord[]>([]);
  const [checkins, setCheckins] = useState<WeeklyCheckinRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authReady || !user) return;
    let active = true;
    Promise.all([
      getUserAssessments(user.uid, 30),
      getUserBiomarkers(user.uid, 120),
      getUserCheckins(user.uid, 16),
    ])
      .then(([a, b, c]) => {
        if (!active) return;
        setAssessments(a);
        setBiomarkers(b);
        setCheckins(c);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authReady, user]);

  const latestBiomarkers = useMemo(() => {
    const rows: {
      metric: BiomarkerMetric;
      latest: BiomarkerLogRecord;
      prev?: BiomarkerLogRecord;
      status: "ok" | "outside";
    }[] = [];
    for (const metric of BIOMARKER_METRICS) {
      const list = biomarkers.filter((b) => b.metric === metric);
      if (list.length === 0) continue;
      const latest = list[0];
      const meta = BIOMARKER_META[metric];
      const outside =
        (meta.direction === "lower" && latest.value > meta.refHigh) ||
        (meta.direction === "higher" && latest.value < meta.refLow) ||
        (meta.direction === "range" &&
          (latest.value < meta.refLow || latest.value > meta.refHigh));
      rows.push({
        metric,
        latest,
        prev: list[1],
        status: outside ? "outside" : "ok",
      });
    }
    return rows;
  }, [biomarkers]);

  const checkinAverages = useMemo(() => {
    if (checkins.length === 0) return null;
    const recent = checkins.slice(0, 8);
    const n = recent.length;
    return {
      weeks: n,
      zone2: Math.round(recent.reduce((s, c) => s + c.zone2Minutes, 0) / n),
      strength: Number((recent.reduce((s, c) => s + c.strengthSessions, 0) / n).toFixed(1)),
      sleep: Number((recent.reduce((s, c) => s + c.avgSleepHours, 0) / n).toFixed(1)),
      sauna: Number((recent.reduce((s, c) => s + c.saunaSessions, 0) / n).toFixed(1)),
    };
  }, [checkins]);

  if (!authReady) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center pt-24">
        <Loader2 className="h-7 w-7 animate-spin text-[#b42c3c]" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="min-h-[82vh] bg-[#fdfbf9] px-4 pt-28 pb-20">
        <GoogleSignInCard
          titleEs="Reporte imprimible para tu médico"
          titleEn="Printable summary for your clinician"
          subtitleEs="Inicia sesión para generar tu resumen de biomarcadores y hábitos en PDF."
          subtitleEn="Sign in to generate your printable PDF biomarker and habit summary."
        />
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdfbf9] print:bg-white px-4 sm:px-6 md:px-10 pt-24 md:pt-28 pb-20 print:pt-4 print:pb-4 print:px-0">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Action bar (hidden on print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#57534e] hover:text-[#1c1917]"
          >
            <ArrowLeft className="h-4 w-4" />
            {isEn ? "Back to dashboard" : "Volver al panel"}
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-5 py-2.5 text-xs font-medium text-white shadow-sm cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            {isEn ? "Print / Save as PDF" : "Imprimir / Guardar PDF"}
          </button>
        </div>

        {/* Report Paper */}
        <article className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-10 shadow-sm print:border-0 print:shadow-none print:rounded-none print:p-0 space-y-8">
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9f1239]">
                Hacked Aging · {isEn ? "Educational Health Summary" : "Resumen Educativo de Salud"}
              </p>
              <h1 className="mt-1 text-3xl font-light tracking-[-0.02em] text-[#1c1917]">
                {profile?.displayName || user.displayName || user.email}
              </h1>
              <p className="mt-1 text-xs text-[#57534e]">
                {user.email}
                {profile?.ageRange ? ` · ${AGE_RANGE_LABELS[profile.ageRange]} ${isEn ? "yrs" : "años"}` : ""}
                {profile?.focusGoal ? ` · ${FOCUS_GOAL_LABELS[profile.focusGoal][lang]}` : ""}
              </p>
            </div>
            <div className="text-xs text-[#57534e] sm:text-right">
              <p className="font-medium text-[#1c1917]">
                {isEn ? "Generated" : "Generado"}: {formatIsoDate(getTodayIso(), lang)}
              </p>
              <p>{isEn ? "Self-reported personal log" : "Registro personal autorreportado"}</p>
            </div>
          </header>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-[#b42c3c]" />
            </div>
          ) : (
            <>
              {/* Latest Biomarkers */}
              <section className="space-y-3">
                <h2 className="text-lg font-medium text-[#1c1917]">
                  {isEn ? "Latest biomarker readings" : "Últimos biomarcadores registrados"}
                </h2>
                {latestBiomarkers.length === 0 ? (
                  <p className="text-sm text-[#57534e]">
                    {isEn ? "No biomarker entries recorded yet." : "Aún no hay biomarcadores registrados."}
                  </p>
                ) : (
                  <table className="w-full text-left text-sm border-t border-stone-200">
                    <thead className="border-b border-stone-200 text-xs text-[#57534e]">
                      <tr>
                        <th className="py-2 pr-3 font-medium">{isEn ? "Marker" : "Marcador"}</th>
                        <th className="py-2 px-3 font-medium">{isEn ? "Latest" : "Último"}</th>
                        <th className="py-2 px-3 font-medium">{isEn ? "Previous" : "Anterior"}</th>
                        <th className="py-2 px-3 font-medium">{isEn ? "Educational ref." : "Ref. educativa"}</th>
                        <th className="py-2 pl-3 text-right font-medium">{isEn ? "Date" : "Fecha"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {latestBiomarkers.map(({ metric, latest, prev, status }) => {
                        const meta = BIOMARKER_META[metric];
                        return (
                          <tr key={metric}>
                            <td className="py-2.5 pr-3 font-medium text-[#1c1917]">
                              {meta.label[lang]}
                              {meta.pmid ? (
                                <span className="ml-1.5 text-[10px] text-[#78716c]">
                                  (PMID {meta.pmid})
                                </span>
                              ) : null}
                            </td>
                            <td className="py-2.5 px-3 font-semibold tabular-nums">
                              <span
                                className={
                                  status === "outside" ? "text-[#9f1239]" : "text-emerald-800"
                                }
                              >
                                {latest.value} {latest.unit}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-xs text-[#57534e] tabular-nums">
                              {prev ? `${prev.value} ${prev.unit}` : "—"}
                            </td>
                            <td className="py-2.5 px-3 text-xs text-[#57534e]">
                              {meta.refLow}–{meta.refHigh} {meta.unit}
                            </td>
                            <td className="py-2.5 pl-3 text-right text-xs text-[#57534e]">
                              {formatIsoDate(latest.recordedDate, lang)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </section>

              {/* Weekly Adherence Averages */}
              <section className="space-y-3">
                <h2 className="text-lg font-medium text-[#1c1917]">
                  {isEn ? "Weekly lifestyle averages" : "Promedios semanales de hábitos"}
                </h2>
                {!checkinAverages ? (
                  <p className="text-sm text-[#57534e]">
                    {isEn ? "No weekly check-ins logged yet." : "Aún no hay check-ins semanales."}
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-xl border border-stone-200 p-3.5">
                      <p className="text-[11px] text-[#57534e]">
                        {isEn ? "Zone 2 / wk" : "Zona 2 / sem"}
                      </p>
                      <p className="mt-1 text-xl font-medium text-[#1c1917] tabular-nums">
                        {checkinAverages.zone2} min
                      </p>
                    </div>
                    <div className="rounded-xl border border-stone-200 p-3.5">
                      <p className="text-[11px] text-[#57534e]">
                        {isEn ? "Strength / wk" : "Fuerza / sem"}
                      </p>
                      <p className="mt-1 text-xl font-medium text-[#1c1917] tabular-nums">
                        {checkinAverages.strength}×
                      </p>
                    </div>
                    <div className="rounded-xl border border-stone-200 p-3.5">
                      <p className="text-[11px] text-[#57534e]">
                        {isEn ? "Sleep / night" : "Sueño / noche"}
                      </p>
                      <p className="mt-1 text-xl font-medium text-[#1c1917] tabular-nums">
                        {checkinAverages.sleep} h
                      </p>
                    </div>
                    <div className="rounded-xl border border-stone-200 p-3.5">
                      <p className="text-[11px] text-[#57534e]">Sauna / {isEn ? "wk" : "sem"}</p>
                      <p className="mt-1 text-xl font-medium text-[#1c1917] tabular-nums">
                        {checkinAverages.sauna}×
                      </p>
                    </div>
                  </div>
                )}
              </section>

              {/* Recent Assessments */}
              <section className="space-y-3">
                <h2 className="text-lg font-medium text-[#1c1917]">
                  {isEn ? "Self-assessment history" : "Historial de autoevaluaciones"}
                </h2>
                {assessments.length === 0 ? (
                  <p className="text-sm text-[#57534e]">
                    {isEn ? "No completed assessments yet." : "Aún no hay evaluaciones completadas."}
                  </p>
                ) : (
                  <table className="w-full text-left text-sm border-t border-stone-200">
                    <thead className="border-b border-stone-200 text-xs text-[#57534e]">
                      <tr>
                        <th className="py-2 pr-3 font-medium">{isEn ? "Assessment" : "Evaluación"}</th>
                        <th className="py-2 px-3 font-medium">{isEn ? "Score" : "Puntaje"}</th>
                        <th className="py-2 pl-3 text-right font-medium">{isEn ? "Date" : "Fecha"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {assessments.slice(0, 10).map((a) => (
                        <tr key={a.id}>
                          <td className="py-2 pr-3 font-medium text-[#1c1917]">
                            {ASSESSMENT_LABELS[a.type][lang]}
                          </td>
                          <td className="py-2 px-3 tabular-nums font-semibold text-[#9f1239]">
                            {a.totalScore} / 100
                          </td>
                          <td className="py-2 pl-3 text-right text-xs text-[#57534e]">
                            {formatTimestamp(a.createdAt, lang)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>

              <footer className="border-t border-stone-200 pt-4 text-[11px] leading-relaxed text-[#78716c]">
                {isEn
                  ? "Disclaimer: This summary is compiled from self-reported personal entries for educational discussion with a licensed healthcare provider. It is not a medical diagnosis, prescription, or clinical laboratory report."
                  : "Aviso: Este resumen recopila registros personales autorreportados con fines educativos para comentar con tu médico. No constituye un diagnóstico, receta ni informe oficial de laboratorio."}
              </footer>
            </>
          )}
        </article>
      </div>
    </div>
  );
}
