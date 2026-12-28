"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { HackedAgingLogo } from "@/components/brand/HackedAgingLogo";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const FOOTER_CONTENT = {
  es: {
    ctaPrefix: "¿Listo para evaluar tus ",
    ctaAccent: "hábitos de longevidad?",
    ctaSub: "Empieza gratis con cuestionarios breves basados en Medicina 3.0.",
    ctaPrimary: "Evaluación gratuita",
    ctaSecondary: "Ver protocolos",
    brandDesc:
      "Educación en longevidad basada en evidencia para adultos mayores de 40. Traducimos estudios de Medicina 3.0 en protocolos diarios claros y verificables.",
    legalNote:
      "© 2026 Hacked Aging · Contenido educativo de longevidad; no constituye consejo médico. Consulta a tu médico antes de cambiar tus protocolos.",
    privacy: "Privacidad",
    terms: "Términos",
    columns: [
      {
        heading: "Evaluaciones",
        links: [
          { href: "/assessment", label: "Todas las evaluaciones" },
          { href: "/assessment/longevity", label: "Puntaje de longevidad" },
          { href: "/assessment/recovery", label: "Perfil de recuperación" },
          { href: "/assessment/sleep", label: "Calidad de sueño" },
          { href: "/assessment/nutrition", label: "Perfil nutricional" },
          { href: "/assessment/stress", label: "Resiliencia al estrés" },
        ],
      },
      {
        heading: "Hacked Aging",
        links: [
          { href: "/pillars", label: "Cuatro Pilares" },
          { href: "/protocols", label: "Protocolos" },
          { href: "/recovery", label: "Laboratorio de recuperación" },
          { href: "/research", label: "Biblioteca científica" },
          { href: "/tools", label: "Herramientas" },
        ],
      },
      {
        heading: "Comunidad",
        links: [
          { href: "/about", label: "Sobre Andrés Morales" },
          { href: "/partnership", label: "Vacante: Socio médico" },
          { href: "/blog", label: "Artículos y ciencia" },
          { href: "/contact", label: "Contacto" },
        ],
      },
    ],
  },
  en: {
    ctaPrefix: "Ready to assess your ",
    ctaAccent: "longevity habits?",
    ctaSub: "Start free with brief questionnaires grounded in Medicine 3.0.",
    ctaPrimary: "Free assessment",
    ctaSecondary: "View protocols",
    brandDesc:
      "Evidence-based longevity education for adults over 40. We translate Medicine 3.0 research into clear, verifiable daily protocols.",
    legalNote:
      "© 2026 Hacked Aging · Educational longevity content; not medical advice. Consult your physician before changing protocols.",
    privacy: "Privacy",
    terms: "Terms",
    columns: [
      {
        heading: "Assessments",
        links: [
          { href: "/assessment", label: "All assessments" },
          { href: "/assessment/longevity", label: "Longevity score" },
          { href: "/assessment/recovery", label: "Recovery profile" },
          { href: "/assessment/sleep", label: "Sleep quality" },
          { href: "/assessment/nutrition", label: "Nutrition profile" },
          { href: "/assessment/stress", label: "Stress resilience" },
        ],
      },
      {
        heading: "Hacked Aging",
        links: [
          { href: "/pillars", label: "Four Pillars" },
          { href: "/protocols", label: "Protocols" },
          { href: "/recovery", label: "Recovery Lab" },
          { href: "/research", label: "Science Library" },
          { href: "/tools", label: "Tools" },
        ],
      },
      {
        heading: "Community",
        links: [
          { href: "/about", label: "About Andrés Morales" },
          { href: "/partnership", label: "Open role: Medical Partner" },
          { href: "/blog", label: "Articles & science" },
          { href: "/contact", label: "Contact" },
        ],
      },
    ],
  },
} as const;

export default function Footer() {
  const { lang } = useLanguage();
  const t = FOOTER_CONTENT[lang];

  return (
    <footer className="relative z-20 bg-[#fdfbf9] border-t border-stone-200">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Warm clean pre-footer band */}
        <div className="flex flex-col gap-6 border-b border-stone-200 py-14 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-2">
            <h3
              className="text-[clamp(1.5rem,2.6vw,2.15rem)] font-light leading-[1.12] tracking-[-0.03em] text-[#1c1917]"
              style={{ textWrap: "balance" }}
            >
              {t.ctaPrefix}
              <span className="headline-brand-gradient font-normal">
                {t.ctaAccent}
              </span>
            </h3>
            <p className="text-[14px] font-normal text-[#57534e]">{t.ctaSub}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/assessment"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] py-2 pl-6 pr-2 text-[13px] font-medium text-white whitespace-nowrap shadow-[0_8px_22px_rgba(180,44,60,0.22)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{t.ctaPrimary}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1c1917] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5 stroke-[2]" />
              </span>
            </Link>

            <Link
              href="/protocols"
              className="inline-flex items-center rounded-full border border-stone-300 bg-white px-5 py-3 text-[13px] font-medium text-[#1c1917] whitespace-nowrap transition-colors hover:border-[#b42c3c] hover:text-[#9f1239]"
            >
              {t.ctaSecondary}
            </Link>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid gap-12 py-16 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 text-[15px] md:text-[16px] font-semibold tracking-[0.16em] text-[#1c1917]"
              aria-label={lang === "es" ? "Hacked Aging inicio" : "Hacked Aging home"}
            >
              <HackedAgingLogo
                className="h-10 w-auto md:h-12 shrink-0"
                title={lang === "es" ? "Logo de Hacked Aging" : "Hacked Aging logo"}
              />
              <span className="inline-flex items-center gap-2.5 leading-none">
                <span className="font-semibold text-[#1c1917]">HACKED</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 10 18"
                  className="h-[1em] w-[0.56em] shrink-0 text-[#b42c3c]"
                  fill="none"
                >
                  <path
                    d="M1.5 16L8.5 2"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-normal text-[#9f1239]">AGING</span>
              </span>
            </Link>

            <p className="max-w-sm text-[14px] font-normal leading-relaxed text-[#44403c]">
              {t.brandDesc}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-[13px] font-medium">
              <a
                href="mailto:hello@hackedaging.com"
                className="inline-flex items-center gap-1.5 text-[#9f1239] transition-colors hover:text-[#b42c3c] break-all sm:break-normal"
              >
                <Mail className="h-4 w-4 shrink-0 stroke-[1.75]" />
                hello@hackedaging.com
              </a>
              <a
                href="https://linkedin.com/in/andresmoralesc1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#1c1917] transition-colors hover:text-[#9f1239]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {t.columns.map((col) => (
              <div key={col.heading} className="space-y-4">
                <h4 className="text-[12px] font-semibold tracking-[0.04em] text-[#1c1917]">
                  {col.heading}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[14px] font-normal text-[#57534e] transition-colors hover:text-[#9f1239]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="flex flex-col gap-4 border-t border-stone-200 py-8 text-[12px] font-normal text-[#57534e] md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">{t.legalNote}</p>
          <div className="flex items-center gap-6 whitespace-nowrap shrink-0 font-medium">
            <Link href="/research" className="text-[#44403c] transition-colors hover:text-[#9f1239]">
              {lang === "es" ? "Fuentes" : "Sources"}
            </Link>
            <Link href="/privacy" className="text-[#44403c] transition-colors hover:text-[#9f1239]">
              {t.privacy}
            </Link>
            <Link href="/terms" className="text-[#44403c] transition-colors hover:text-[#9f1239]">
              {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}