"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Linkedin,
  ExternalLink,
  Cpu,
  Sparkles,
  Users,
  Lightbulb,
  Briefcase,
  GraduationCap,
  Stethoscope,
  Clock,
  Video,
  DollarSign,
  Search,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function AboutContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const focusAreas = isEn
    ? [
        "AI & Automation",
        "Product Engineering",
        "Editorial Workflows",
        "Medicine 3.0 Science",
        "Content Strategy",
        "Growth & Analytics",
      ]
    : [
        "IA y Automatización",
        "Ingeniería de Producto",
        "Flujo Editorial",
        "Ciencia Medicina 3.0",
        "Estrategia de Contenido",
        "Crecimiento y Analítica",
      ];

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917]">
      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="text-center mb-16 mt-6">
          <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239] mb-4">
            {isEn ? "Meet the founder" : "Conoce al fundador"}
          </p>
          <h1 className="text-4xl md:text-5xl font-light tracking-[-0.03em] text-[#1c1917] mb-4">
            {isEn ? "The founder behind " : "El fundador detrás de "}
            <span className="headline-brand-gradient font-normal">Hacked Aging</span>
          </h1>
          <p className="text-lg md:text-xl text-[#57534e] max-w-3xl mx-auto mb-6">
            {isEn
              ? "AI-powered longevity science, translated for everyone"
              : "Ciencia de longevidad impulsada por IA, traducida para todos"}
          </p>
          <div className="w-20 h-0.5 bg-[#b42c3c] mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <Card className="border-stone-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl font-medium text-[#1c1917] flex items-center gap-2.5">
                <Lightbulb className="h-6 w-6 text-[#b42c3c]" />
                {isEn ? "Our story" : "Nuestra historia"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-[#44403c] leading-relaxed">
              {isEn ? (
                <>
                  <p>
                    <strong className="text-[#1c1917]">
                      Hacked Aging was founded by Andrés Morales
                    </strong>
                    , an AI and automation specialist who spent years building intelligent systems
                    and data pipelines for companies while watching the longevity science revolution
                    stay out of reach for most people.
                  </p>
                  <p>
                    Breakthrough work from Peter Attia, David Sinclair, and the Medicine 3.0
                    movement was being published at record speed, yet the practical translation —
                    what to actually do on Monday morning — stayed buried in dense papers and
                    expensive paywalls.
                  </p>
                  <p>
                    Hacked Aging exists to close that gap. Andrés built the platform, automation,
                    and editorial workflow end to end. The next step is bringing on a licensed{" "}
                    <strong className="text-[#1c1917]">medical partner</strong> as our clinical
                    voice on camera — see the open role below.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong className="text-[#1c1917]">
                      Hacked Aging fue fundado por Andrés Morales
                    </strong>
                    , especialista en IA y automatización que pasó años construyendo sistemas
                    inteligentes y flujos de datos para empresas mientras veía cómo la revolución de
                    la ciencia de la longevidad permanecía fuera del alcance de la mayoría.
                  </p>
                  <p>
                    Los estudios innovadores de Peter Attia, David Sinclair y el movimiento de
                    Medicina 3.0 se publicaban a velocidad récord, pero la traducción práctica —qué
                    hacer realmente el lunes por la mañana— quedaba enterrada en artículos densos y
                    tras muros de pago exclusivos.
                  </p>
                  <p>
                    Hacked Aging existe para cerrar esa brecha. Andrés construyó la plataforma, la
                    automatización y el flujo editorial de principio a fin. El siguiente paso es
                    sumar un <strong className="text-[#1c1917]">socio médico</strong> con licencia
                    como voz clínica frente a cámara —conoce la vacante abierta abajo.
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
          <Card className="border-stone-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardHeader className="bg-gradient-to-br from-rose-50/70 to-[#fdfbf9] pb-6 rounded-t-xl">
              <div className="flex justify-center mb-6">
                <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-rose-200 shadow-md">
                  <Image
                    src="/images/andres-morales.jpeg"
                    alt={
                      isEn
                        ? "Andrés Morales - Founder of Hacked Aging"
                        : "Andrés Morales - Fundador de Hacked Aging"
                    }
                    fill
                    className="object-cover object-top"
                    sizes="128px"
                    priority
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-rose-100 rounded-xl">
                  <Cpu className="h-6 w-6 text-[#b42c3c]" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-medium text-[#1c1917]">
                    Andrés Morales
                  </CardTitle>
                  <p className="text-sm text-[#9f1239] font-medium">
                    {isEn
                      ? "Founder & AI / Automation Lead"
                      : "Fundador y Líder de IA / Automatización"}
                  </p>
                </div>
              </div>

              <a
                href="https://linkedin.com/in/andresmoralesc1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  isEn
                    ? "Connect with Andrés Morales on LinkedIn"
                    : "Conectar con Andrés Morales en LinkedIn"
                }
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-2.5 bg-[#1c1917] hover:bg-[#9f1239] text-white rounded-full transition-colors duration-200 text-sm font-medium mt-4 w-fit"
              >
                <Linkedin className="h-4 w-4" />
                <span>{isEn ? "Connect on LinkedIn" : "Conectar en LinkedIn"}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
            </CardHeader>

            <CardContent className="pt-6 space-y-6">
              <div>
                <h4 className="font-semibold text-base mb-2 flex items-center gap-2 text-[#1c1917]">
                  <Users className="h-4 w-4 text-[#b42c3c]" />
                  {isEn ? "Profile" : "Perfil"}
                </h4>
                <p className="text-sm text-[#44403c] leading-relaxed">
                  {isEn
                    ? "AI and automation specialist with a builder mindset. Leads the entire Hacked Aging ecosystem — scientific curation, scripts, video editing, platform, and growth — committed to bringing Medicine 3.0 to every adult over 40."
                    : "Especialista en IA y automatización con mentalidad de constructor. Dirige todo el ecosistema de Hacked Aging —curaduría científica, guiones, edición de video, plataforma y crecimiento— con el compromiso de acercar la Medicina 3.0 a cualquier adulto mayor de 40 años."}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-2.5 text-[#1c1917]">
                  {isEn ? "Focus areas:" : "Áreas de enfoque:"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {focusAreas.map((area) => (
                    <Badge
                      key={area}
                      variant="outline"
                      className="border-stone-200 bg-rose-50/50 text-[#44403c]"
                    >
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-1.5 flex items-center gap-2 text-[#1c1917]">
                  <Briefcase className="h-4 w-4 text-[#9f1239]" />
                  {isEn ? "Role at Hacked Aging" : "Rol en Hacked Aging"}
                </h4>
                <p className="text-sm text-[#44403c]">
                  <strong className="text-[#1c1917]">{isEn ? "Founder" : "Fundador"}</strong> —{" "}
                  {isEn
                    ? "product, automation, content operations, partnerships, and growth."
                    : "producto, automatización, operaciones de contenido, alianzas y crecimiento."}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-1.5 flex items-center gap-2 text-[#1c1917]">
                  <Sparkles className="h-4 w-4 text-[#b42c3c]" />
                  {isEn ? "Mission" : "Misión"}
                </h4>
                <p className="text-sm text-[#44403c]">
                  {isEn
                    ? "Translate peer-reviewed longevity science into clear daily protocols for adults over 40, without paywalls or technical barriers."
                    : "Traducir ciencia revisada por pares sobre longevidad en protocolos diarios claros para mayores de 40 años, sin muros de pago ni barreras técnicas."}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-stone-200 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
            <CardHeader className="pb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-rose-100 rounded-xl">
                  <Stethoscope className="h-6 w-6 text-[#9f1239]" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl font-medium text-[#1c1917]">
                    {isEn ? "Open role" : "Vacante abierta"}
                  </CardTitle>
                  <p className="text-sm text-[#9f1239] font-medium">
                    {isEn
                      ? "Medical partner & on-camera clinical voice"
                      : "Socio médico y voz clínica en cámara"}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#9f1239]">
                  {isEn ? "Open" : "Abierta"}
                </span>
              </div>
              <p className="text-sm text-[#44403c] leading-relaxed">
                {isEn
                  ? "We are looking for a licensed physician (MD or equivalent) to serve as Hacked Aging's clinical voice on camera. Prior longevity experience is not required — we provide full scientific curation."
                  : "Buscamos un médico general con licencia (MD o equivalente) para ser la voz médica de Hacked Aging frente a cámara. No se requiere experiencia previa en longevidad; te acompañamos con la curaduría científica."}
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-3 text-sm text-[#44403c]">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#b42c3c] flex-shrink-0" />
                  <span>{isEn ? "30 min – 1 hr / week" : "30 min – 1 hr / semana"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4 text-[#b42c3c] flex-shrink-0" />
                  <span>{isEn ? "6 reels + 1 long video" : "6 reels + 1 video largo"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[#b42c3c] flex-shrink-0" />
                  <span>{isEn ? "MD / Physician" : "MD / Médico general"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-[#b42c3c] flex-shrink-0" />
                  <span>{isEn ? "$0 upfront cost" : "$0 inversión inicial"}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200">
                <h4 className="font-semibold text-sm mb-3 text-[#1c1917]">
                  {isEn ? "Why this role exists:" : "Por qué existe este rol:"}
                </h4>
                <ul className="space-y-2 text-sm text-[#44403c]">
                  {(isEn
                    ? [
                        "Translate research into clear, trustworthy clinical guidance.",
                        "Bring real medical credibility to the community.",
                        "Deepen longevity medicine fluency using our curated library.",
                        "Equity participation and revenue share as the platform scales.",
                      ]
                    : [
                        "Traducir la investigación en guía clínica clara y confiable.",
                        "Aportar credibilidad médica real a la comunidad.",
                        "Aprender medicina de longevidad con nuestra biblioteca curada.",
                        "Participación societaria y reparto de ingresos al escalar.",
                      ]
                  ).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Sparkles className="h-4 w-4 mt-0.5 text-[#b42c3c] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/partnership" className="flex-1">
                  <Button className="w-full rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white hover:opacity-95">
                    {isEn ? "View full description" : "Ver descripción completa"}
                  </Button>
                </Link>
                <Link href="/contact" className="flex-1">
                  <Button variant="outline" className="w-full rounded-full border-stone-300 text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239]">
                    <Search className="h-4 w-4 mr-2" />
                    {isEn ? "Apply now" : "Postularme"}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-rose-50/80 to-white border-stone-200">
            <CardContent className="pt-8 pb-8 space-y-4">
              <h3 className="text-2xl font-medium text-[#1c1917]">
                {isEn
                  ? "Ready to optimize your longevity?"
                  : "¿Listo para optimizar tu longevidad?"}
              </h3>
              <p className="text-[#57534e] max-w-md mx-auto">
                {isEn
                  ? "Start with our free assessment and discover which habits deserve priority based on published evidence."
                  : "Empieza con nuestra evaluación gratuita y descubre qué hábitos conviene priorizar según la evidencia publicada."}
              </p>
              <div className="pt-2">
                <Link href="/assessment">
                  <Button size="lg" className="rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-8 text-white hover:opacity-95">
                    {isEn ? "Take free assessment" : "Hacer evaluación gratis"}
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
