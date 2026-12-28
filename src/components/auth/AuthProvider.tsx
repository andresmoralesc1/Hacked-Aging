"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { User } from "firebase/auth";
import type { UserProfile } from "@/lib/db-types";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  authReady: boolean;
  signingIn: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<User | null>;
  logOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { lang } = useLanguage();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const syncUserState = useCallback(
    async (firebaseUser: User | null) => {
      if (!firebaseUser) {
        setUser(null);
        setProfile(null);
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      setUser(firebaseUser);
      try {
        const { checkIsAdmin, ensureUserProfile } = await import("@/lib/db-service");
        const [userProfile, adminFlag] = await Promise.all([
          ensureUserProfile(firebaseUser, lang),
          checkIsAdmin(firebaseUser),
        ]);
        setProfile(userProfile);
        setIsAdmin(adminFlag);
      } catch (err) {
        console.error("Failed to sync user profile:", err);
      } finally {
        setAuthReady(true);
      }
    },
    [lang]
  );

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    let idleId: number | undefined;
    let timerId: number | undefined;

    const bootstrapAuth = async () => {
      try {
        const [{ onAuthStateChanged }, { auth }] = await Promise.all([
          import("firebase/auth"),
          import("@/lib/firebase"),
        ]);
        if (!active) return;
        unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
          void syncUserState(firebaseUser);
        });
      } catch (err) {
        console.error("Failed to initialize Firebase Auth:", err);
        if (active) setAuthReady(true);
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      idleId = win.requestIdleCallback(() => void bootstrapAuth(), { timeout: 600 });
    } else {
      timerId = window.setTimeout(() => void bootstrapAuth(), 150);
    }

    return () => {
      active = false;
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) window.clearTimeout(timerId);
      unsubscribe?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      const [{ signInWithPopup }, { auth, googleProvider }] = await Promise.all([
        import("firebase/auth"),
        import("@/lib/firebase"),
      ]);
      const cred = await signInWithPopup(auth, googleProvider);
      await syncUserState(cred.user);
      return cred.user;
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "Authentication failed";
      if (!msg.includes("popup-closed-by-user")) {
        setAuthError(msg);
      }
      return null;
    } finally {
      setSigningIn(false);
    }
  }, [syncUserState]);

  const logOut = useCallback(async () => {
    const [{ signOut }, { auth }] = await Promise.all([
      import("firebase/auth"),
      import("@/lib/firebase"),
    ]);
    await signOut(auth);
    setUser(null);
    setProfile(null);
    setIsAdmin(false);
  }, []);

  const refreshProfile = useCallback(async () => {
    const { auth } = await import("@/lib/firebase");
    if (!auth.currentUser) return;
    await syncUserState(auth.currentUser);
  }, [syncUserState]);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAdmin,
        authReady,
        signingIn,
        authError,
        signInWithGoogle,
        logOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
