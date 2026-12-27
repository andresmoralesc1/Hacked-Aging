"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { GoogleSignInCard } from "@/components/auth/GoogleSignInCard";

export default function LoginPage() {
  const { user, authReady } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (authReady && user) {
      router.replace("/dashboard");
    }
  }, [authReady, user, router]);

  if (!authReady) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center pt-24">
        <Loader2 className="h-6 w-6 animate-spin text-[#b42c3c]" />
      </div>
    );
  }

  return (
    <section className="min-h-[80vh] bg-[#fdfbf9] px-4 sm:px-6 pt-28 md:pt-36 pb-20">
      <GoogleSignInCard onSuccess={() => router.replace("/dashboard")} />
    </section>
  );
}
