"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Video,
  Mail,
  Newspaper,
  DollarSign,
  CheckCircle2,
  Stethoscope,
  Wrench,
  Calendar,
  Send,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function PartnershipContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const handledItems = isEn
    ? [
        "Study curation and scientific monitoring.",
        "Scriptwriting for reels and long-form videos.",
        "Weekly shoot-ready delivery by email.",
        "Full video editing and post-production.",
        "Publishing and editorial calendar.",
        "Web platform, growth, and analytics.",
        "Partnerships and monetization.",
        "All tooling and operational expenses.",
      ]
    : [
        "Curaduría de estudios y monitoreo científico.",
        "Redacción de guiones para reels y videos largos.",
        "Entrega semanal lista para grabar por correo.",
        "Edición de video y postproducción completa.",
        "Publicación y calendario editorial.",
        "Plataforma web, crecimiento y analítica.",
        "Alianzas y monetización.",
        "Todas las herramientas y costos operativos.",
      ];

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917]">
      <div className="container mx-auto px-4 py-24 md:py-28">
        <div className="max-w-4xl mx-auto mb-14 mt-4">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239] mb-4">
            {isEn
              ? "Open role · Remote · Part-time"
              : "Vacante abierta · Remoto · Tiempo parcial"}
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[-0.03em] text-[#1c1917] mb-4">
            {isEn ? "Medical partner & " : "Socio médico y "}
            <span className="headline-brand-gradient font-normal">
              {isEn ? "on-camera clinical voice" : "voz clínica en cámara"}
            </span>
          </h1>
          <p className="text-lg text-[#44403c] mb-2">
            <strong>Hacked Aging</strong> —{" "}
            {isEn
              ? "Longevity science translated for everyone"
              : "Ciencia de longevidad traducida para todos"}
          </p>
          <p className="text-sm text-[#57534e] mb-8">
            {isEn
              ? "Remote (Global) · Part-time collaborator · Equity & revenue share"
              : "Remoto (Global) · Colaborador parcial · Participación societaria y reparto de ingresos"}
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/contact">
              <Button size="lg" className="rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white px-7 hover:opacity-95">
                <Send className="h-4 w-4 mr-2" />
                {isEn ? "Apply now" : "Postularme ahora"}
              </Button>
            </Link>
            <a
              href={
                isEn
                  ? "mailto:hello@hackedaging.com?subject=Medical%20Partner%20Application"
                  : "mailto:hello@hackedaging.com?subject=Postulacion%20Socio%20Medico"
              }
            >
              <Button size="lg" variant="outline" className="rounded-full border-stone-300 text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239]">
                <Mail className="h-4 w-4 mr-2" />
                hello@hackedaging.com
              </Button>
            </a>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <h2 className="text-2xl font-medium mb-6 text-[#1c1917]">
            {isEn ? "Role snapshot" : "Resumen del rol"}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="border-stone-200 bg-white">
              <CardContent className="pt-6">
                <Clock className="h-6 w-6 mb-3 text-[#b42c3c]" />
                <div className="text-2xl font-semibold mb-1 tabular-nums">30–60 min</div>
                <p className="text-sm text-[#57534e]">{isEn ? "per week" : "por semana"}</p>
              </CardContent>
            </Card>
            <Card className="border-stone-200 bg-white">
              <CardContent className="pt-6">
                <Video className="h-6 w-6 mb-3 text-[#b42c3c]" />
                <div className="text-2xl font-semibold mb-1 tabular-nums">6 reels</div>
                <p className="text-sm text-[#57534e]">
                  {isEn ? "+ 1 long video weekly" : "+ 1 video largo semanal"}
                </p>
              </CardContent>
            </Card>
            <Card className="border-stone-200 bg-white">
              <CardContent className="pt-6">
                <GraduationCap className="h-6 w-6 mb-3 text-[#b42c3c]" />
                <div className="text-2xl font-semibold mb-1">
                  {isEn ? "MD / Physician" : "MD / Médico"}
                </div>
                <p className="text-sm text-[#57534e]">
                  {isEn ? "any specialty" : "cualquier especialidad"}
                </p>
              </CardContent>
            </Card>
            <Card className="border-stone-200 bg-rose-50/60">
              <CardContent className="pt-6">
                <DollarSign className="h-6 w-6 mb-3 text-[#9f1239]" />
                <div className="text-2xl font-semibold mb-1 tabular-nums">$0</div>
                <p className="text-sm text-[#57534e]">
                  {isEn ? "no upfront investment" : "sin inversión inicial"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          <Card className="border-stone-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl font-medium text-[#1c1917]">
                {isEn ? "About the position" : "Sobre la posición"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-[#44403c] leading-relaxed">
              {isEn ? (
                <>
                  <p>
                    Hacked Aging is a longevity platform that translates Medicine 3.0 science into
                    actionable daily protocols for adults over 40.
                  </p>
                  <p>
                    We are seeking a <strong className="text-[#1c1917]">licensed physician</strong>{" "}
                    to serve as our clinical voice on camera. No prior longevity background is
                    required — we support you with full scientific curation. All you need is an
                    active license, comfort on camera, and genuine interest in preventive medicine.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Hacked Aging es una plataforma de longevidad que traduce la ciencia de Medicina
                    3.0 en protocolos diarios accionables para adultos mayores de 40 años.
                  </p>
                  <p>
                    Buscamos un{" "}
                    <strong className="text-[#1c1917]">médico general con licencia</strong> que sea
                    la voz clínica frente a cámara. No necesitas experiencia previa en longevidad;
                    te acompañamos con toda la curaduría. Solo necesitas licencia vigente, soltura
                    ante la cámara e interés genuino en medicina preventiva.
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="border-stone-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl font-medium text-[#1c1917]">
                <Stethoscope className="h-5 w-5 text-[#b42c3c]" />
                {isEn ? "Weekly workflow" : "Flujo de trabajo semanal"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-[#44403c] leading-relaxed">
                {isEn ? (
                  <>
                    Your commitment is <strong>30 minutes to 1 hour per week</strong>. Everything
                    revolves around a simple loop: read the curated brief and record.
                  </>
                ) : (
                  <>
                    Tu compromiso es de <strong>30 minutos a 1 hora por semana</strong>. Todo gira
                    en torno a un proceso simple: leer el material curado y grabar.
                  </>
                )}
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="flex flex-col items-center text-center p-4 bg-rose-50/50 border border-stone-200 rounded-xl">
                  <Newspaper className="h-7 w-7 text-[#b42c3c] mb-2" />
                  <h4 className="font-semibold text-sm mb-1">{isEn ? "1. Read" : "1. Leer"}</h4>
                  <p className="text-xs text-[#57534e]">
                    {isEn
                      ? "Receive curated scientific briefs."
                      : "Recibes resúmenes científicos curados."}
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-rose-50/50 border border-stone-200 rounded-xl">
                  <Mail className="h-7 w-7 text-[#b42c3c] mb-2" />
                  <h4 className="font-semibold text-sm mb-1">{isEn ? "2. Review" : "2. Revisar"}</h4>
                  <p className="text-xs text-[#57534e]">
                    {isEn
                      ? "Ready-to-shoot scripts hit your inbox."
                      : "Guiones listos llegan a tu correo."}
                  </p>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-rose-50/50 border border-stone-200 rounded-xl">
                  <Video className="h-7 w-7 text-[#b42c3c] mb-2" />
                  <h4 className="font-semibold text-sm mb-1">{isEn ? "3. Record" : "3. Grabar"}</h4>
                  <p className="text-xs text-[#57534e]">
                    {isEn
                      ? "6 reels + 1 long video each week."
                      : "6 reels + 1 video largo cada semana."}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 text-sm text-[#44403c] pt-4 border-t border-stone-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-[#b42c3c] flex-shrink-0" />
                  <span>
                    {isEn ? (
                      <>Record <strong>6 short reels</strong> weekly from prepared scripts.</>
                    ) : (
                      <>Grabar <strong>6 reels cortos</strong> por semana con guiones preparados.</>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-[#b42c3c] flex-shrink-0" />
                  <span>
                    {isEn ? (
                      <>Record <strong>1 video (3–5 minutes)</strong> each week.</>
                    ) : (
                      <>Grabar <strong>1 video de 3–5 minutos</strong> semanal.</>
                    )}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-[#b42c3c] flex-shrink-0" />
                  <span>
                    {isEn
                      ? "Light clinical review of the findings shared."
                      : "Validación clínica ligera de los hallazgos compartidos."}
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-stone-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl font-medium text-[#1c1917]">
                <Wrench className="h-5 w-5 text-[#9f1239]" />
                {isEn ? "What we handle" : "Lo que nosotros gestionamos"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid sm:grid-cols-2 gap-3 text-sm text-[#44403c]">
                {handledItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-[#b42c3c] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="grid sm:grid-cols-2 gap-4">
            <Card className="border-stone-200 bg-white">
              <CardContent className="pt-6 space-y-2">
                <DollarSign className="h-6 w-6 text-[#b42c3c]" />
                <h4 className="font-semibold text-[#1c1917]">
                  {isEn ? "Revenue share" : "Reparto de ingresos"}
                </h4>
                <p className="text-sm text-[#57534e]">
                  {isEn
                    ? "Percentage of platform revenue once monetization milestones are reached."
                    : "Porcentaje de ingresos de la plataforma al alcanzar metas de monetización."}
                </p>
              </CardContent>
            </Card>
            <Card className="border-stone-200 bg-white">
              <CardContent className="pt-6 space-y-2">
                <Sparkles className="h-6 w-6 text-[#b42c3c]" />
                <h4 className="font-semibold text-[#1c1917]">
                  {isEn ? "Equity ownership" : "Participación societaria"}
                </h4>
                <p className="text-sm text-[#57534e]">
                  {isEn
                    ? "Founding medical partner equity as we scale together."
                    : "Equity como socio médico fundador mientras escalamos juntos."}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-stone-200 bg-gradient-to-br from-rose-50/80 to-white">
            <CardContent className="pt-8 pb-8 text-center space-y-4">
              <Calendar className="h-10 w-10 mx-auto text-[#b42c3c]" />
              <h3 className="text-2xl font-medium text-[#1c1917]">
                {isEn ? "Ready to apply?" : "¿Listo para postularte?"}
              </h3>
              <p className="text-[#57534e] max-w-xl mx-auto text-sm">
                {isEn
                  ? "Send us a short note with your medical background and why preventive longevity medicine interests you."
                  : "Envíanos una nota breve con tu formación médica y por qué te interesa la medicina de longevidad."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <Link href="/contact">
                  <Button size="lg" className="rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white px-7 hover:opacity-95">
                    <Send className="h-4 w-4 mr-2" />
                    {isEn ? "Send application" : "Enviar postulación"}
                  </Button>
                </Link>
                <a
                  href={
                    isEn
                      ? "mailto:hello@hackedaging.com?subject=Medical%20Partner%20Application"
                      : "mailto:hello@hackedaging.com?subject=Postulacion%20Socio%20Medico"
                  }
                >
                  <Button size="lg" variant="outline" className="rounded-full border-stone-300 text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239]">
                    <Mail className="h-4 w-4 mr-2" />
                    {isEn ? "Write via email" : "Escribir por correo"}
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
