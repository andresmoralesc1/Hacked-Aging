"use server";

export type ContactFormState = {
  ok: boolean | null;
  errorCode?: "required" | "invalid_email";
};

export async function submitContactForm(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get("name")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";

  if (!name || !email || !message) {
    return { ok: false, errorCode: "required" };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, errorCode: "invalid_email" };
  }

  console.log("[contact] new submission", { name, email, messageLength: message.length });

  return { ok: true };
}
