"use client";

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import { BOOTSTRAPPED_ADMIN_EMAIL, db } from "@/lib/firebase";
import { handleFirestoreError, OperationType } from "@/lib/firestore-errors";
import {
  BIOMARKER_META,
  SCHEMA_LIMITS,
  type AgeRange,
  type AssessmentRecord,
  type AssessmentType,
  type BiomarkerLogRecord,
  type BiomarkerMetric,
  type ContactMessageRecord,
  type ContactStatus,
  type FocusGoal,
  type GoalStatus,
  type LeadRecord,
  type LeadStatus,
  type PillarId,
  type UserGoalRecord,
  type UserProfile,
  type UserRole,
  type UserStatus,
  type WeeklyCheckinRecord,
} from "@/lib/db-types";
import type { Language } from "@/components/i18n/LanguageProvider";

function makeDocId(prefix: string): string {
  const rand =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().replace(/-/g, "").slice(0, 16)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}_${Date.now()}_${rand}`.slice(0, SCHEMA_LIMITS.maxId);
}

function clampScore(val: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.max(0, Math.min(100, Math.round(val)));
}

function sanitizeCategoryScores(
  scores: Record<string, number>
): Record<string, number> {
  const clean: Record<string, number> = {};
  Object.entries(scores)
    .slice(0, SCHEMA_LIMITS.maxCategories)
    .forEach(([key, value]) => {
      const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);
      if (safeKey) {
        clean[safeKey] = clampScore(value);
      }
    });
  return clean;
}

function sanitizeEmail(email: string): string {
  return email.trim().toLowerCase().slice(0, SCHEMA_LIMITS.maxEmail);
}

// ── Auth / Profile Sync ──────────────────────────────────────────

export async function checkIsAdmin(user: User): Promise<boolean> {
  if (!user.emailVerified) return false;
  if (user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) return true;
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, "admins", user.uid));
    return snap.exists();
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function ensureUserProfile(
  user: User,
  preferredLang: Language
): Promise<UserProfile> {
  const path = `users/${user.uid}`;
  try {
    const ref = doc(db, "users", user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }

    const isOwnerAdmin =
      user.emailVerified &&
      user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;

    const email = sanitizeEmail(user.email || "");
    const displayName = (user.displayName || email.split("@")[0] || "Member")
      .trim()
      .slice(0, SCHEMA_LIMITS.maxDisplayName);

    const payload: Record<string, unknown> = {
      uid: user.uid,
      email,
      displayName,
      role: isOwnerAdmin ? "admin" : "user",
      preferredLang,
      status: "active",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (user.photoURL && user.photoURL.length <= SCHEMA_LIMITS.maxPhotoUrl) {
      payload.photoURL = user.photoURL;
    }

    await setDoc(ref, payload);
    const created = await getDoc(ref);
    return created.data() as UserProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateOwnProfile(
  uid: string,
  updates: {
    displayName?: string;
    preferredLang?: Language;
    ageRange?: AgeRange;
    focusGoal?: FocusGoal;
  }
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const payload: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };
    if (updates.displayName !== undefined) {
      const trimmed = updates.displayName
        .trim()
        .slice(0, SCHEMA_LIMITS.maxDisplayName);
      if (!trimmed) throw new Error("Display name required");
      payload.displayName = trimmed;
    }
    if (updates.preferredLang !== undefined) {
      payload.preferredLang = updates.preferredLang;
    }
    if (updates.ageRange !== undefined) {
      payload.ageRange = updates.ageRange;
    }
    if (updates.focusGoal !== undefined) {
      payload.focusGoal = updates.focusGoal;
    }
    await updateDoc(doc(db, "users", uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// ── Assessments ──────────────────────────────────────────────────

export async function saveUserAssessment(input: {
  user: User;
  profileName?: string;
  type: AssessmentType;
  totalScore: number;
  categoryScores: Record<string, number>;
  answers: number[];
  lang: Language;
}): Promise<string> {
  const id = makeDocId("asmt");
  const path = `assessments/${id}`;
  const safeAnswers = input.answers
    .slice(0, SCHEMA_LIMITS.maxAnswers)
    .map((n) => (Number.isFinite(n) ? n : 0));
  const safeEmail = sanitizeEmail(input.user.email || "");
  const safeName = (
    input.profileName ||
    input.user.displayName ||
    safeEmail.split("@")[0] ||
    "Member"
  )
    .trim()
    .slice(0, SCHEMA_LIMITS.maxDisplayName);

  try {
    await setDoc(doc(db, "assessments", id), {
      userId: input.user.uid,
      userEmail: safeEmail,
      userName: safeName,
      type: input.type,
      totalScore: clampScore(input.totalScore),
      categoryScores: sanitizeCategoryScores(input.categoryScores),
      answers: safeAnswers.length > 0 ? safeAnswers : [0],
      lang: input.lang,
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function getUserAssessments(
  uid: string,
  maxItems = 50
): Promise<AssessmentRecord[]> {
  const path = "assessments";
  try {
    const q = query(
      collection(db, path),
      where("userId", "==", uid),
      orderBy("createdAt", "desc"),
      limit(maxItems)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AssessmentRecord, "id">),
    }));
  } catch (error) {
    // Fallback without orderBy if composite index isn't ready yet
    try {
      const fallbackQ = query(
        collection(db, path),
        where("userId", "==", uid),
        limit(maxItems)
      );
      const snap = await getDocs(fallbackQ);
      return snap.docs
        .map((d) => ({
          id: d.id,
          ...(d.data() as Omit<AssessmentRecord, "id">),
        }))
        .sort(
          (a, b) =>
            (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
        );
    } catch (innerError) {
      handleFirestoreError(innerError || error, OperationType.LIST, path);
    }
  }
}

export async function deleteAssessmentRecord(id: string): Promise<void> {
  const path = `assessments/${id}`;
  try {
    await deleteDoc(doc(db, "assessments", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ── Weekly Habit Goals ───────────────────────────────────────────

export async function getUserGoals(
  uid: string,
  maxItems = 50
): Promise<UserGoalRecord[]> {
  const path = "goals";
  try {
    const q = query(
      collection(db, path),
      where("userId", "==", uid),
      limit(maxItems)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<UserGoalRecord, "id">),
      }))
      .sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
      );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createUserGoal(input: {
  userId: string;
  title: string;
  pillar: PillarId;
  targetPerWeek: number;
}): Promise<string> {
  const id = makeDocId("goal");
  const path = `goals/${id}`;
  const trimmedTitle = input.title.trim().slice(0, SCHEMA_LIMITS.maxGoalTitle);
  const target = Math.max(1, Math.min(7, Math.round(input.targetPerWeek)));
  if (!trimmedTitle) throw new Error("Goal title required");

  try {
    await setDoc(doc(db, "goals", id), {
      userId: input.userId,
      title: trimmedTitle,
      pillar: input.pillar,
      targetPerWeek: target,
      completedThisWeek: 0,
      status: "active",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateUserGoal(
  id: string,
  updates: {
    completedThisWeek?: number;
    status?: GoalStatus;
    title?: string;
    pillar?: PillarId;
    targetPerWeek?: number;
  }
): Promise<void> {
  const path = `goals/${id}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.title !== undefined) {
      payload.title = updates.title.trim().slice(0, SCHEMA_LIMITS.maxGoalTitle);
    }
    if (updates.pillar !== undefined) payload.pillar = updates.pillar;
    if (updates.targetPerWeek !== undefined) {
      payload.targetPerWeek = Math.max(
        1,
        Math.min(7, Math.round(updates.targetPerWeek))
      );
    }
    if (updates.completedThisWeek !== undefined) {
      payload.completedThisWeek = Math.max(
        0,
        Math.min(7, Math.round(updates.completedThisWeek))
      );
    }
    if (updates.status !== undefined) payload.status = updates.status;
    await updateDoc(doc(db, "goals", id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteUserGoal(id: string): Promise<void> {
  const path = `goals/${id}`;
  try {
    await deleteDoc(doc(db, "goals", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ── Biomarker Logs ───────────────────────────────────────────────

export async function getUserBiomarkers(
  uid: string,
  maxItems = 120
): Promise<BiomarkerLogRecord[]> {
  const path = "biomarkers";
  try {
    const q = query(
      collection(db, path),
      where("userId", "==", uid),
      limit(maxItems)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<BiomarkerLogRecord, "id">),
      }))
      .sort((a, b) => {
        if (b.recordedDate !== a.recordedDate) {
          return b.recordedDate.localeCompare(a.recordedDate);
        }
        return (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0);
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createBiomarkerLog(input: {
  userId: string;
  metric: BiomarkerMetric;
  value: number;
  recordedDate: string;
  note?: string;
}): Promise<string> {
  const id = makeDocId("bio");
  const path = `biomarkers/${id}`;
  const meta = BIOMARKER_META[input.metric];
  if (!Number.isFinite(input.value)) throw new Error("Invalid numeric value");
  const clampedValue = Math.max(
    0,
    Math.min(SCHEMA_LIMITS.maxBiomarkerValue, Number(input.value.toFixed(2)))
  );
  if (!SCHEMA_LIMITS.dateRegex.test(input.recordedDate)) {
    throw new Error("Invalid date format");
  }

  const payload: Record<string, unknown> = {
    userId: input.userId,
    metric: input.metric,
    value: clampedValue,
    unit: meta.unit.slice(0, SCHEMA_LIMITS.maxBiomarkerUnit),
    recordedDate: input.recordedDate,
    createdAt: serverTimestamp(),
  };
  const trimmedNote = input.note?.trim().slice(0, SCHEMA_LIMITS.maxBiomarkerNote);
  if (trimmedNote) {
    payload.note = trimmedNote;
  }

  try {
    await setDoc(doc(db, "biomarkers", id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteBiomarkerLog(id: string): Promise<void> {
  const path = `biomarkers/${id}`;
  try {
    await deleteDoc(doc(db, "biomarkers", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ── Weekly Protocol Check-ins ────────────────────────────────────

export async function getUserCheckins(
  uid: string,
  maxItems = 52
): Promise<WeeklyCheckinRecord[]> {
  const path = "checkins";
  try {
    const q = query(
      collection(db, path),
      where("userId", "==", uid),
      limit(maxItems)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<WeeklyCheckinRecord, "id">),
      }))
      .sort((a, b) => {
        if (b.weekStart !== a.weekStart) {
          return b.weekStart.localeCompare(a.weekStart);
        }
        return (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0);
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createWeeklyCheckin(input: {
  userId: string;
  weekStart: string;
  zone2Minutes: number;
  strengthSessions: number;
  avgSleepHours: number;
  saunaSessions: number;
  energyRating: number;
  stressRating: number;
  note?: string;
}): Promise<string> {
  const id = makeDocId("chk");
  const path = `checkins/${id}`;
  if (!SCHEMA_LIMITS.dateRegex.test(input.weekStart)) {
    throw new Error("Invalid week date format");
  }

  const clampInt = (n: number, min: number, max: number) =>
    Math.max(min, Math.min(max, Math.round(Number.isFinite(n) ? n : min)));
  const clampDec = (n: number, min: number, max: number) =>
    Math.max(min, Math.min(max, Number((Number.isFinite(n) ? n : min).toFixed(1))));

  const payload: Record<string, unknown> = {
    userId: input.userId,
    weekStart: input.weekStart,
    zone2Minutes: clampInt(input.zone2Minutes, 0, SCHEMA_LIMITS.maxZone2Minutes),
    strengthSessions: clampInt(input.strengthSessions, 0, SCHEMA_LIMITS.maxSessionsPerWeek),
    avgSleepHours: clampDec(input.avgSleepHours, 0, SCHEMA_LIMITS.maxSleepHours),
    saunaSessions: clampInt(input.saunaSessions, 0, SCHEMA_LIMITS.maxSessionsPerWeek),
    energyRating: clampInt(input.energyRating, 1, 5),
    stressRating: clampInt(input.stressRating, 1, 5),
    createdAt: serverTimestamp(),
  };
  const trimmedNote = input.note?.trim().slice(0, SCHEMA_LIMITS.maxCheckinNote);
  if (trimmedNote) {
    payload.note = trimmedNote;
  }

  try {
    await setDoc(doc(db, "checkins", id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteWeeklyCheckin(id: string): Promise<void> {
  const path = `checkins/${id}`;
  try {
    await deleteDoc(doc(db, "checkins", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ── Public Write-Only Captures (Leads & Contact) ─────────────────

export async function submitGuestLead(input: {
  email: string;
  assessmentType: AssessmentType;
  totalScore: number;
  lang: Language;
}): Promise<string> {
  const id = makeDocId("lead");
  const path = `leads/${id}`;
  const safeEmail = sanitizeEmail(input.email);
  if (!SCHEMA_LIMITS.emailRegex.test(safeEmail)) {
    throw new Error("Invalid email");
  }
  try {
    await setDoc(doc(db, "leads", id), {
      email: safeEmail,
      assessmentType: input.assessmentType,
      totalScore: clampScore(input.totalScore),
      lang: input.lang,
      status: "new",
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitContactInquiry(input: {
  name: string;
  email: string;
  message: string;
  lang: Language;
}): Promise<string> {
  const id = makeDocId("msg");
  const path = `contactMessages/${id}`;
  const safeName = input.name.trim().slice(0, SCHEMA_LIMITS.maxContactName);
  const safeEmail = sanitizeEmail(input.email);
  const safeMessage = input.message
    .trim()
    .slice(0, SCHEMA_LIMITS.maxContactMessage);
  if (!safeName || !safeMessage) {
    throw new Error("Required fields missing");
  }
  if (!SCHEMA_LIMITS.emailRegex.test(safeEmail)) {
    throw new Error("Invalid email");
  }
  try {
    await setDoc(doc(db, "contactMessages", id), {
      name: safeName,
      email: safeEmail,
      message: safeMessage,
      lang: input.lang,
      status: "new",
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ── Admin Operations (RBAC-Protected in firestore.rules) ─────────

export async function adminListUsers(maxItems = 150): Promise<UserProfile[]> {
  const path = "users";
  try {
    const q = query(collection(db, path), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as UserProfile)
      .sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
      );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminCreateUserProfile(input: {
  adminUid: string;
  displayName: string;
  email: string;
  role: UserRole;
  preferredLang: Language;
  ageRange?: AgeRange;
  focusGoal?: FocusGoal;
}): Promise<string> {
  const id = makeDocId("usr");
  const path = `users/${id}`;
  const safeEmail = sanitizeEmail(input.email);
  const safeName = input.displayName
    .trim()
    .slice(0, SCHEMA_LIMITS.maxDisplayName);
  if (!safeName || !SCHEMA_LIMITS.emailRegex.test(safeEmail)) {
    throw new Error("Invalid user data");
  }

  try {
    const payload: Record<string, unknown> = {
      uid: id,
      email: safeEmail,
      displayName: safeName,
      role: input.role,
      preferredLang: input.preferredLang,
      status: "invited",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (input.ageRange) payload.ageRange = input.ageRange;
    if (input.focusGoal) payload.focusGoal = input.focusGoal;

    await setDoc(doc(db, "users", id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminSetUserRole(input: {
  targetUser: UserProfile;
  newRole: UserRole;
  adminUid: string;
}): Promise<void> {
  const path = `users/${input.targetUser.uid}`;
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, "users", input.targetUser.uid), {
      role: input.newRole,
      updatedAt: serverTimestamp(),
    });
    if (input.newRole === "admin") {
      batch.set(doc(db, "admins", input.targetUser.uid), {
        uid: input.targetUser.uid,
        email: sanitizeEmail(input.targetUser.email),
        grantedBy: input.adminUid,
        createdAt: serverTimestamp(),
      });
    } else if (
      input.targetUser.email.toLowerCase() !== BOOTSTRAPPED_ADMIN_EMAIL
    ) {
      batch.delete(doc(db, "admins", input.targetUser.uid));
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function adminSetUserStatus(
  uid: string,
  status: UserStatus
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, "users", uid), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteUser(targetUser: UserProfile): Promise<void> {
  const path = `users/${targetUser.uid}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, "users", targetUser.uid));
    if (targetUser.role === "admin") {
      batch.delete(doc(db, "admins", targetUser.uid));
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminListAssessments(
  maxItems = 200
): Promise<AssessmentRecord[]> {
  const path = "assessments";
  try {
    const q = query(collection(db, path), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<AssessmentRecord, "id">),
      }))
      .sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
      );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminListLeads(maxItems = 150): Promise<LeadRecord[]> {
  const path = "leads";
  try {
    const q = query(collection(db, path), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<LeadRecord, "id">),
      }))
      .sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
      );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminUpdateLeadStatus(
  id: string,
  status: LeadStatus
): Promise<void> {
  const path = `leads/${id}`;
  try {
    await updateDoc(doc(db, "leads", id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteLead(id: string): Promise<void> {
  const path = `leads/${id}`;
  try {
    await deleteDoc(doc(db, "leads", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminListContactMessages(
  maxItems = 150
): Promise<ContactMessageRecord[]> {
  const path = "contactMessages";
  try {
    const q = query(collection(db, path), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<ContactMessageRecord, "id">),
      }))
      .sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0)
      );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminUpdateContactMessage(
  id: string,
  updates: { status?: ContactStatus; adminNote?: string }
): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    const payload: Record<string, unknown> = {};
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.adminNote !== undefined) {
      payload.adminNote = updates.adminNote
        .trim()
        .slice(0, SCHEMA_LIMITS.maxAdminNote);
    }
    await updateDoc(doc(db, "contactMessages", id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteContactMessage(id: string): Promise<void> {
  const path = `contactMessages/${id}`;
  try {
    await deleteDoc(doc(db, "contactMessages", id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
