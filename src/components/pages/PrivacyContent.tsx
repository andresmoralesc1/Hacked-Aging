"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function PrivacyContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <div className="min-h-screen bg-[#fdfbf9] text-[#1c1917] py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239] text-center mb-3">
          Legal
        </p>
        <h1 className="text-4xl md:text-5xl font-light tracking-[-0.03em] text-center mb-4">
          {isEn ? "Privacy Policy" : "Política de privacidad"}
        </h1>
        <p className="text-sm text-[#57534e] text-center mb-12">
          {isEn ? "Last updated: December 2026" : "Última actualización: diciembre de 2026"}
        </p>

        <div className="space-y-8 text-[#44403c] leading-relaxed bg-white border border-stone-200 rounded-2xl p-8 md:p-10 shadow-sm">
          {isEn ? (
            <>
              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Your privacy matters</h2>
                <p>
                  At Hacked Aging, we are committed to protecting the privacy and security of our
                  visitors. This policy explains what information we collect and how we use it.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Information we collect</h2>
                <p>
                  We may collect information when you visit the site, complete an assessment, or
                  submit a contact form:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Name and email address (for assessment results or inquiries).</li>
                  <li>Details you voluntarily submit through the contact form.</li>
                  <li>Basic usage metrics (browser type and visited pages) to improve the site.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">How we use your information</h2>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Provide and maintain our educational protocols and assessments.</li>
                  <li>Respond to your inquiries and offer support.</li>
                  <li>
                    Send educational updates if you opted in (you may unsubscribe at any time).
                  </li>
                  <li>Improve content clarity and site performance.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Data security</h2>
                <p>
                  We apply reasonable technical safeguards to protect personal information.
                  However, no method of Internet transmission is 100% infallible.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Contact</h2>
                <p>
                  If you have questions about this policy, email us at{" "}
                  <a
                    href="mailto:privacy@hackedaging.com"
                    className="text-[#9f1239] font-medium hover:underline"
                  >
                    privacy@hackedaging.com
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Tu privacidad es prioridad</h2>
                <p>
                  En Hacked Aging nos comprometemos a proteger la privacidad y seguridad de quienes
                  nos visitan. Esta política describe qué información recopilamos y cómo la
                  utilizamos.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Información que recopilamos</h2>
                <p>
                  Podemos recopilar datos cuando visitas el sitio, te suscribes al boletín o
                  completas un formulario de contacto:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>
                    Nombre y correo electrónico (para suscripciones o resultados de evaluaciones).
                  </li>
                  <li>Información que nos compartes voluntariamente en el formulario de contacto.</li>
                  <li>
                    Datos básicos de uso (tipo de navegador y páginas visitadas) para mejorar el
                    sitio.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Cómo usamos tu información</h2>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Ofrecer y mantener nuestros protocolos y evaluaciones.</li>
                  <li>Responder tus consultas y brindarte soporte.</li>
                  <li>
                    Enviar contenido educativo si aceptaste recibirlo (puedes darte de baja en
                    cualquier momento).
                  </li>
                  <li>Mejorar el rendimiento y la claridad del contenido.</li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Seguridad de los datos</h2>
                <p>
                  Aplicamos medidas técnicas razonables para resguardar tu información personal.
                  Sin embargo, ningún método de transmisión por Internet es 100% infalible.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-medium text-[#1c1917]">Contacto</h2>
                <p>
                  Si tienes preguntas sobre esta política, escríbenos a{" "}
                  <a
                    href="mailto:privacy@hackedaging.com"
                    className="text-[#9f1239] font-medium hover:underline"
                  >
                    privacy@hackedaging.com
                  </a>
                  .
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
