"use client";

import Link from "next/link";
import ContactForm from "@/components/forms/contact-form";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function ContactContent() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="min-h-screen py-24 md:py-32 bg-[#fdfbf9] text-[#1c1917]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14 mt-4">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#9f1239] mb-4">
              {isEn ? "Let's talk" : "Hablemos"}
            </p>
            <h1 className="text-4xl font-light tracking-[-0.03em] sm:text-5xl mb-5">
              {isEn ? "Get in " : "Ponte en "}
              <span className="headline-brand-gradient font-normal">
                {isEn ? "touch" : "contacto"}
              </span>
            </h1>
            <p className="text-lg text-[#57534e] max-w-2xl mx-auto">
              {isEn
                ? "Questions about longevity optimization or the open medical partner role? We typically reply within 24 business hours."
                : "¿Tienes dudas sobre optimización de longevidad o la vacante de socio médico? Normalmente respondemos en menos de 24 horas hábiles."}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 bg-white border border-stone-200 rounded-2xl p-8 md:p-10 shadow-sm">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-medium text-[#1c1917] mb-6">
                  {isEn ? "Contact details" : "Información de contacto"}
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-[#1c1917] mb-1.5">
                      {isEn ? "Email" : "Correo electrónico"}
                    </h3>
                    <p>
                      <a
                        href="mailto:hello@hackedaging.com"
                        className="text-[#9f1239] font-medium hover:underline"
                      >
                        hello@hackedaging.com
                      </a>
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1c1917] mb-2">
                      {isEn ? "Connect" : "Conecta"}
                    </h3>
                    <div className="flex flex-wrap gap-5 text-sm">
                      <a
                        href="https://linkedin.com/in/andresmoralesc1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#57534e] hover:text-[#9f1239] transition-colors"
                      >
                        LinkedIn
                      </a>
                      <Link
                        href="/research"
                        className="text-[#57534e] hover:text-[#9f1239] transition-colors"
                      >
                        {isEn ? "Scientific sources" : "Fuentes científicas"}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
