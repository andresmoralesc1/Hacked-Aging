"use client";

import React, { useMemo, useState } from "react";
import { CalendarCheck2, Flame, Loader2, Plus, Trash2 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Language } from "@/components/i18n/LanguageProvider";
import {
  SCHEMA_LIMITS,
  formatIsoDate,
  getCurrentWeekStartIso,
  type WeeklyCheckinRecord,
} from "@/lib/db-types";

interface CheckinsPanelProps {
  lang: Language;
  checkins: WeeklyCheckinRecord[];
  onCreate: (input: {
    weekStart: string;
    zone2Minutes: number;
    strengthSessions: number;
    avgSleepHours: number;
    saunaSessions: number;
    energyRating: number;
    stressRating: number;
    note?: string;
  }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function CheckinsPanel({
  lang,
  checkins,
  onCreate,
  onDelete,
}: CheckinsPanelProps) {
  const isEn = lang === "en";
  const [weekStart, setWeekStart] = useState(getCurrentWeekStartIso);
  const [zone2Minutes, setZone2Minutes] = useState(120);
  const [strengthSessions, setStrengthSessions] = useState(3);
  const [avgSleepHours, setAvgSleepHours] = useState(7.5);
  const [saunaSessions, setSaunaSessions] = useState(2);
  const [energyRating, setEnergyRating] = useState(4);
  const [stressRating, setStressRating] = useState(2);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [chartMetric, setChartMetric] = useState<"zone2" | "strength" | "sleep" | "mood">("zone2");

  const chartData = useMemo(
    () =>
      [...checkins]
        .slice(0, 10)
        .reverse()
        .map((c) => ({
          week: formatIsoDate(c.weekStart, lang),
          zone2: c.zone2Minutes,
          strength: c.strengthSessions,
          sleep: c.avgSleepHours,
          energy: c.energyRating,
          stress: c.stressRating,
        })),
    [checkins, lang]
  );

  const streakWeeks = useMemo(() => {
    const unique = Array.from(new Set(checkins.map((c) => c.weekStart))).sort(
      (a, b) => b.localeCompare(a)
    );
    if (unique.length === 0) return 0;
    let streak = 1;
    for (let i = 1; i < unique.length; i++) {
      const prev = new Date(unique[i - 1] + "T00:00:00").getTime();
      const curr = new Date(unique[i] + "T00:00:00").getTime();
      const diffDays = Math.round((prev - curr) / (1000 * 60 * 60 * 24));
      if (diffDays <= 10) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  }, [checkins]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onCreate({
        weekStart,
        zone2Minutes,
        strengthSessions,
        avgSleepHours,
        saunaSessions,
        energyRating,
        stressRating,
        note: note.trim() || undefined,
      });
      setNote("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-base font-medium text-[#1c1917]">
                <CalendarCheck2 className="h-4 w-4 text-[#b42c3c]" />
                {isEn ? "Weekly protocol check-in" : "Check-in semanal"}
              </h2>
              <p className="text-xs text-[#57534e]">
                {isEn
                  ? "Track consistency across key longevity inputs"
                  : "Registra tu constancia en los pilares clave"}
              </p>
            </div>
            {streakWeeks > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-[#9f1239] whitespace-nowrap">
                <Flame className="h-3.5 w-3.5" />
                {streakWeeks} {isEn ? "wk" : "sem"}
              </span>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-[#44403c] mb-1">
              {isEn ? "Week starting (Monday)" : "Inicio de semana (lunes)"}
            </label>
            <input
              type="date"
              required
              value={weekStart}
              onChange={(e) => setWeekStart(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3 py-2 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? "Zone 2 (min)" : "Zona 2 (min)"}
              </label>
              <input
                type="number"
                min={0}
                max={SCHEMA_LIMITS.maxZone2Minutes}
                value={zone2Minutes}
                onChange={(e) => setZone2Minutes(Number(e.target.value))}
                className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3 py-2 text-sm text-[#1c1917] tabular-nums focus:border-[#b42c3c] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? "Strength (sessions)" : "Fuerza (sesiones)"}
              </label>
              <input
                type="number"
                min={0}
                max={SCHEMA_LIMITS.maxSessionsPerWeek}
                value={strengthSessions}
                onChange={(e) => setStrengthSessions(Number(e.target.value))}
                className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3 py-2 text-sm text-[#1c1917] tabular-nums focus:border-[#b42c3c] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? "Avg sleep (h)" : "Sueño prom. (h)"}
              </label>
              <input
                type="number"
                step={0.1}
                min={0}
                max={SCHEMA_LIMITS.maxSleepHours}
                value={avgSleepHours}
                onChange={(e) => setAvgSleepHours(Number(e.target.value))}
                className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3 py-2 text-sm text-[#1c1917] tabular-nums focus:border-[#b42c3c] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? "Sauna (sessions)" : "Sauna (sesiones)"}
              </label>
              <input
                type="number"
                min={0}
                max={SCHEMA_LIMITS.maxSessionsPerWeek}
                value={saunaSessions}
                onChange={(e) => setSaunaSessions(Number(e.target.value))}
                className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3 py-2 text-sm text-[#1c1917] tabular-nums focus:border-[#b42c3c] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? `Energy (${energyRating}/5)` : `Energía (${energyRating}/5)`}
              </label>
              <input
                type="range"
                min={1}
                max={5}
                value={energyRating}
                onChange={(e) => setEnergyRating(Number(e.target.value))}
                className="w-full accent-[#b42c3c]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#44403c] mb-1">
                {isEn ? `Stress (${stressRating}/5)` : `Estrés (${stressRating}/5)`}
              </label>
              <input
                type="range"
                min={1}
                max={5}
                value={stressRating}
                onChange={(e) => setStressRating(Number(e.target.value))}
                className="w-full accent-[#881337]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#44403c] mb-1">
              {isEn ? "Reflection (optional)" : "Nota breve (opcional)"}
            </label>
            <textarea
              rows={2}
              maxLength={SCHEMA_LIMITS.maxCheckinNote}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={
                isEn ? "What worked well this week?" : "¿Qué funcionó bien esta semana?"
              }
              className="w-full rounded-xl border border-stone-300 bg-[#fdfbf9] px-3 py-2 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-5 py-2.5 text-sm font-medium text-white cursor-pointer disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {isEn ? "Save weekly check-in" : "Guardar check-in semanal"}
          </button>
        </form>

        <div className="lg:col-span-7 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 flex flex-col">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-base font-medium text-[#1c1917]">
                {chartMetric === "zone2"
                  ? isEn
                    ? "Zone 2 minutes per week"
                    : "Minutos de Zona 2 por semana"
                  : chartMetric === "strength"
                    ? isEn
                      ? "Strength sessions per week"
                      : "Sesiones de fuerza por semana"
                    : chartMetric === "sleep"
                      ? isEn
                        ? "Average nightly sleep"
                        : "Promedio de sueño nocturno"
                      : isEn
                        ? "Energy vs. stress trend"
                        : "Tendencia de energía vs. estrés"}
              </h2>
              <p className="text-xs text-[#57534e]">
                {chartMetric === "zone2"
                  ? isEn
                    ? "Target reference: ~150+ min/week of steady aerobic work"
                    : "Referencia habitual: ~150+ min/semana de trabajo aeróbico suave"
                  : chartMetric === "strength"
                    ? isEn
                      ? "Target reference: 2–3+ progressive resistance sessions/week"
                      : "Referencia habitual: 2–3+ sesiones semanales de fuerza"
                    : chartMetric === "sleep"
                      ? isEn
                        ? "Observational sweet spot: 7–8.5 h per night"
                        : "Ventana observacional óptima: 7–8.5 h por noche"
                      : isEn
                        ? "Subjective weekly ratings (1–5 scale)"
                        : "Calificación subjetiva semanal (escala 1–5)"}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "zone2", label: isEn ? "Zone 2" : "Zona 2" },
                  { id: "strength", label: isEn ? "Strength" : "Fuerza" },
                  { id: "sleep", label: isEn ? "Sleep" : "Sueño" },
                  { id: "mood", label: isEn ? "Energy/Stress" : "Energía/Estrés" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setChartMetric(tab.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                    chartMetric === tab.id
                      ? "bg-[#1c1917] text-white"
                      : "border border-stone-200 bg-[#fdfbf9] text-[#57534e] hover:border-[#b42c3c]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {chartData.length === 0 ? (
            <div className="mt-6 flex h-64 items-center justify-center rounded-xl border border-dashed border-stone-200 bg-[#fdfbf9] px-6 text-center text-sm text-[#57534e]">
              {isEn
                ? "Log your first weekly check-in to start tracking consistency."
                : "Registra tu primer check-in semanal para seguir tu constancia."}
            </div>
          ) : (
            <div className="mt-5 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                {chartMetric === "zone2" ? (
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                    <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#78716c" }} />
                    <YAxis tick={{ fontSize: 11, fill: "#78716c" }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        borderColor: "#e7e5e4",
                        fontSize: "12px",
                      }}
                    />
                    <ReferenceLine
                      y={150}
                      stroke="#059669"
                      strokeDasharray="4 4"
                      label={{
                        value: "150m",
                        position: "insideTopRight",
                        fill: "#059669",
                        fontSize: 10,
                      }}
                    />
                    <Bar
                      dataKey="zone2"
                      name={isEn ? "Zone 2 (min)" : "Zona 2 (min)"}
                      fill="#b42c3c"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                ) : chartMetric === "strength" ? (
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                    <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#78716c" }} />
                    <YAxis allowDecimals={false} domain={[0, 7]} tick={{ fontSize: 11, fill: "#78716c" }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        borderColor: "#e7e5e4",
                        fontSize: "12px",
                      }}
                    />
                    <ReferenceLine
                      y={3}
                      stroke="#059669"
                      strokeDasharray="4 4"
                      label={{
                        value: "3×",
                        position: "insideTopRight",
                        fill: "#059669",
                        fontSize: 10,
                      }}
                    />
                    <Bar
                      dataKey="strength"
                      name={isEn ? "Strength (sessions)" : "Fuerza (sesiones)"}
                      fill="#9f1239"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                ) : chartMetric === "sleep" ? (
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                    <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#78716c" }} />
                    <YAxis domain={[4, 10]} tick={{ fontSize: 11, fill: "#78716c" }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        borderColor: "#e7e5e4",
                        fontSize: "12px",
                      }}
                    />
                    <ReferenceLine y={7} stroke="#059669" strokeDasharray="4 4" />
                    <ReferenceLine y={8.5} stroke="#059669" strokeDasharray="4 4" />
                    <Line
                      type="monotone"
                      dataKey="sleep"
                      name={isEn ? "Avg sleep (h)" : "Sueño prom. (h)"}
                      stroke="#881337"
                      strokeWidth={2.5}
                      dot={{ r: 3.5, fill: "#881337" }}
                    />
                  </LineChart>
                ) : (
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                    <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#78716c" }} />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 11, fill: "#78716c" }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        borderColor: "#e7e5e4",
                        fontSize: "12px",
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                    <Line
                      type="monotone"
                      dataKey="energy"
                      name={isEn ? "Energy" : "Energía"}
                      stroke="#059669"
                      strokeWidth={2.5}
                      dot={{ r: 3.5, fill: "#059669" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="stress"
                      name={isEn ? "Stress" : "Estrés"}
                      stroke="#b42c3c"
                      strokeWidth={2.5}
                      strokeDasharray="4 3"
                      dot={{ r: 3.5, fill: "#b42c3c" }}
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Check-in history */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
        <h3 className="text-base font-medium text-[#1c1917] mb-3">
          {isEn ? "Recent weekly check-ins" : "Check-ins recientes"}
        </h3>
        {checkins.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#57534e]">
            {isEn ? "No weekly logs yet." : "Aún no tienes registros semanales."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200 text-xs text-[#78716c]">
                <tr>
                  <th className="py-2 pr-3 font-medium">{isEn ? "Week" : "Semana"}</th>
                  <th className="py-2 px-3 font-medium">{isEn ? "Zone 2" : "Zona 2"}</th>
                  <th className="py-2 px-3 font-medium">{isEn ? "Strength" : "Fuerza"}</th>
                  <th className="py-2 px-3 font-medium">{isEn ? "Sleep" : "Sueño"}</th>
                  <th className="py-2 px-3 font-medium">Sauna</th>
                  <th className="py-2 px-3 font-medium">{isEn ? "Energy/Stress" : "Energía/Estrés"}</th>
                  <th className="py-2 pl-3 text-right font-medium">{isEn ? "Remove" : "Eliminar"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {checkins.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2.5 pr-3 font-medium text-[#1c1917] whitespace-nowrap">
                      {formatIsoDate(c.weekStart, lang)}
                    </td>
                    <td className="py-2.5 px-3 tabular-nums">{c.zone2Minutes} min</td>
                    <td className="py-2.5 px-3 tabular-nums">{c.strengthSessions}×</td>
                    <td className="py-2.5 px-3 tabular-nums">{c.avgSleepHours} h</td>
                    <td className="py-2.5 px-3 tabular-nums">{c.saunaSessions}×</td>
                    <td className="py-2.5 px-3 text-xs text-[#57534e] tabular-nums">
                      {c.energyRating}/5 · {c.stressRating}/5
                    </td>
                    <td className="py-2.5 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => void onDelete(c.id)}
                        className="p-1.5 text-[#78716c] hover:text-[#9f1239] cursor-pointer"
                        aria-label={isEn ? "Delete check-in" : "Eliminar check-in"}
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
      </div>
    </div>
  );
}
