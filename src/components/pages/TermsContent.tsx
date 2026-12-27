"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function TermsContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917] py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239] text-center mb-3">
          Legal
        </p>
        <h1 className="text-4xl md:text-5xl font-light tracking-[-0.03em] text-center mb-4">
          {isEn ? "Terms of Service" : "Términos de servicio"}
        </h1>
        <p className="text-sm text-[#57534e] text-center mb-12">
          {isEn ? "Last updated: December 2026" : "Última actualización: diciembre de 2026"}
        </p>

        <div className="space-y-8 text-[#44403c] leading-relaxed bg-white border border-stone-200 rounded-2xl p-8 md:p-10 shadow-sm">
          {isEn ? (
            <>
              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Acceptance of terms</h2>
                <p>
                  Welcome to Hacked Aging. By accessing this website and its content, you agree to
                  be bound by these Terms of Service.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">License of use</h2>
                <p>
                  You may view and use Hacked Aging materials strictly for personal,
                  non-commercial purposes. You may not:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Modify or copy materials for commercial redistribution.</li>
                  <li>Attempt to reverse engineer platform software.</li>
                  <li>Remove copyright notices or proprietary attributions.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Medical disclaimer</h2>
                <p>
                  All Hacked Aging content is strictly educational and informational and does not
                  constitute diagnosis, treatment, or professional medical advice. Always consult
                  your physician before starting new exercise, nutrition, or supplement protocols.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Accuracy & external links</h2>
                <p>
                  We may update content at any time without prior notice. We are not responsible
                  for the content or policies of external websites linked from this platform.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Changes</h2>
                <p>
                  Hacked Aging may revise these terms periodically. Continued use of the site
                  indicates acceptance of the current version.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Aceptación de los términos</h2>
                <p>
                  Bienvenido a Hacked Aging. Al acceder a este sitio web y sus contenidos, aceptas
                  cumplir estos Términos de servicio.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Licencia de uso</h2>
                <p>
                  Se permite visualizar y utilizar los materiales de Hacked Aging únicamente con
                  fines personales y no comerciales. No está permitido:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Modificar o copiar los materiales con fines de redistribución comercial.</li>
                  <li>Intentar realizar ingeniería inversa del software de la plataforma.</li>
                  <li>Eliminar avisos de derechos de autor o atribuciones propias.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">
                  Descargo médico y de responsabilidad
                </h2>
                <p>
                  Los contenidos de Hacked Aging tienen carácter estrictamente educativo e
                  informativo y no constituyen diagnóstico, tratamiento ni consejo médico
                  profesional. Consulta siempre a tu médico antes de iniciar nuevos protocolos de
                  ejercicio, nutrición o suplementación.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Exactitud y enlaces externos</h2>
                <p>
                  Podemos actualizar el contenido en cualquier momento sin previo aviso. No somos
                  responsables por el contenido o las políticas de sitios externos enlazados desde
                  esta plataforma.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Modificaciones</h2>
                <p>
                  Hacked Aging puede revisar estos términos periódicamente. Al continuar utilizando
                  el sitio aceptas la versión vigente.
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
