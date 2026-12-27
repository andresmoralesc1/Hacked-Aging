"use client";

import { useCallback, useRef, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { auth } from "@/lib/firebase";
import { saveUserAssessment, submitGuestLead } from "@/lib/db-service";
import type { AssessmentType } from "@/lib/db-types";
import type { Language } from "@/components/i18n/LanguageProvider";

export function useAssessmentPersistence(type: AssessmentType, lang: Language) {
  const { user, profile } = useAuth();
  const [savedToAccount, setSavedToAccount] = useState(false);
  const [savingToAccount, setSavingToAccount] = useState(false);
  const savedOnceRef = useRef(false);

  const saveForCurrentUser = useCallback(
    async (payload: {
      totalScore: number;
      categoryScoresById: Record<string, number>;
      answers: number[];
    }) => {
      const activeUser = auth.currentUser || user;
      if (!activeUser || savedOnceRef.current) return false;
      savedOnceRef.current = true;
      setSavingToAccount(true);
      try {
        await saveUserAssessment({
          user: activeUser,
          profileName: profile?.displayName,
          type,
          totalScore: payload.totalScore,
          categoryScores: payload.categoryScoresById,
          answers: payload.answers,
          lang,
        });
        setSavedToAccount(true);
        return true;
      } catch (err) {
        savedOnceRef.current = false;
        console.error("Failed to save assessment:", err);
        return false;
      } finally {
        setSavingToAccount(false);
      }
    },
    [user, profile, type, lang]
  );

  const saveGuest = useCallback(
    async (email: string, totalScore: number) => {
      await submitGuestLead({
        email,
        assessmentType: type,
        totalScore,
        lang,
      });
    },
    [type, lang]
  );

  const resetPersistence = useCallback(() => {
    savedOnceRef.current = false;
    setSavedToAccount(false);
    setSavingToAccount(false);
  }, []);

  return {
    user,
    savedToAccount,
    savingToAccount,
    saveForCurrentUser,
    saveGuest,
    resetPersistence,
  };
}
