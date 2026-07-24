"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { submitContactForm, type ContactFormState } from "@/app/actions/contact";
import { useToast } from "@/components/ui/toast";

const initialState: ContactFormState = { ok: null };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <motion.button
      type="submit"
      disabled={pending}
      whileHover={{ scale: pending ? 1 : 1.02 }}
      whileTap={{ scale: pending ? 1 : 0.98 }}
      className="w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-medium rounded-md shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed"
      aria-disabled={pending}
    >
      <span>{pending ? "Sending..." : "Send Message"}</span>
      <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
    </motion.button>
  );
}

export default function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { addToast } = useToast();

  useEffect(() => {
    if (state.ok === true) addToast("Message sent. We'll reply within 24 hours.", "success");
    if (state.ok === false && state.error) addToast(state.error, "error");
  }, [state, addToast]);

  const showEmailError = state.ok === false && state.error?.toLowerCase().includes("email");
  const showRequiredError = state.ok === false && state.error?.toLowerCase().includes("required");

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <form action={formAction} className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Full Name
          </label>
          <motion.input
            type="text"
            id="name"
            name="name"
            required
            autoComplete="name"
            autoCapitalize="words"
            whileFocus={{ scale: 1.01 }}
            className="w-full px-4 py-3 border border-input bg-background rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            aria-label="Full name"
            aria-required="true"
            aria-invalid={showRequiredError ? "true" : "false"}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email Address
          </label>
          <motion.input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect="off"
            whileFocus={{ scale: 1.01 }}
            className="w-full px-4 py-3 border border-input bg-background rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            aria-label="Email address"
            aria-required="true"
            aria-invalid={showEmailError || showRequiredError ? "true" : "false"}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            Your Message
          </label>
          <motion.textarea
            id="message"
            name="message"
            rows={4}
            required
            autoCapitalize="sentences"
            whileFocus={{ scale: 1.01 }}
            className="w-full px-4 py-3 border border-input bg-background rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            aria-label="Your message"
            aria-required="true"
            aria-invalid={showRequiredError ? "true" : "false"}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <SubmitButton />
        </motion.div>
      </form>
    </motion.div>
  );
}
