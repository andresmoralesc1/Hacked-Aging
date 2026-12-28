"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { submitContactInquiry } from "@/lib/db-service";
import { SCHEMA_LIMITS } from "@/lib/db-types";

export default function ContactForm() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const { addToast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorField, setErrorField] = useState<"required" | "email" | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorField(null);

    // Honeypot: silently accept bot submissions without writing to Firestore
    if (website.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorField("required");
      addToast(
        isEn ? "All fields are required." : "Todos los campos son obligatorios.",
        "error"
      );
      return;
    }

    if (!SCHEMA_LIMITS.emailRegex.test(trimmedEmail)) {
      setErrorField("email");
      addToast(
        isEn
          ? "Please enter a valid email address."
          : "Ingresa un correo electrónico válido.",
        "error"
      );
      return;
    }

    setPending(true);
    try {
      await submitContactInquiry({
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
        lang,
      });
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      addToast(
        isEn
          ? "Message saved. We will reply within 24 business hours."
          : "Mensaje guardado. Te responderemos en menos de 24 horas hábiles.",
        "success"
      );
    } catch {
      addToast(
        isEn
          ? "Could not send message right now. Please try again."
          : "No pudimos enviar el mensaje ahora. Intenta nuevamente.",
        "error"
      );
    } finally {
      setPending(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-rose-50/40 p-8 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#b42c3c] to-[#881337] text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-medium text-[#1c1917]">
          {isEn ? "Message received" : "Mensaje recibido"}
        </h3>
        <p className="mt-2 text-sm text-[#57534e]">
          {isEn
            ? "Your inquiry is saved in our admin inbox. We usually reply within 24 business hours."
            : "Tu consulta quedó registrada en nuestro buzón. Normalmente respondemos en menos de 24 horas hábiles."}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 rounded-full border border-stone-300 bg-white px-5 py-2 text-sm font-medium text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239] transition-colors cursor-pointer"
        >
          {isEn ? "Send another message" : "Enviar otro mensaje"}
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.15, duration: 0.45 }}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            type="text"
            id="website"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[#1c1917] mb-1.5">
            {isEn ? "Full name" : "Nombre completo"}
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            maxLength={SCHEMA_LIMITS.maxContactName}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={pending}
            autoComplete="name"
            autoCapitalize="words"
            className="w-full px-4 py-3 border border-stone-300 bg-white text-[#1c1917] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b42c3c]/30 focus:border-[#b42c3c] transition-all"
            aria-label={isEn ? "Full name" : "Nombre completo"}
            aria-required="true"
            aria-invalid={errorField === "required" ? "true" : "false"}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#1c1917] mb-1.5">
            {isEn ? "Email address" : "Correo electrónico"}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            maxLength={SCHEMA_LIMITS.maxEmail}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={pending}
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect="off"
            className="w-full px-4 py-3 border border-stone-300 bg-white text-[#1c1917] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b42c3c]/30 focus:border-[#b42c3c] transition-all"
            aria-label={isEn ? "Email address" : "Correo electrónico"}
            aria-required="true"
            aria-invalid={errorField === "email" || errorField === "required" ? "true" : "false"}
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-[#1c1917] mb-1.5">
            {isEn ? "Your message" : "Tu mensaje"}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={message}
            maxLength={SCHEMA_LIMITS.maxContactMessage}
            onChange={(e) => setMessage(e.target.value)}
            required
            disabled={pending}
            autoCapitalize="sentences"
            className="w-full px-4 py-3 border border-stone-300 bg-white text-[#1c1917] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b42c3c]/30 focus:border-[#b42c3c] transition-all resize-none"
            aria-label={isEn ? "Your message" : "Tu mensaje"}
            aria-required="true"
            aria-invalid={errorField === "required" ? "true" : "false"}
          />
          <p className="mt-1 text-right text-[11px] text-[#78716c] tabular-nums">
            {message.length} / {SCHEMA_LIMITS.maxContactMessage}
          </p>
        </div>

        <motion.button
          type="submit"
          disabled={pending}
          whileHover={{ scale: pending ? 1 : 1.01 }}
          whileTap={{ scale: pending ? 1 : 0.98 }}
          className="w-full py-3 px-6 bg-gradient-to-r from-[#b42c3c] to-[#881337] text-white font-medium rounded-full shadow-sm hover:opacity-95 transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          aria-disabled={pending}
        >
          {pending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{isEn ? "Sending..." : "Enviando..."}</span>
            </>
          ) : (
            <>
              <span>{isEn ? "Send message" : "Enviar mensaje"}</span>
              <Send className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
}
