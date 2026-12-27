"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  Download,
  Loader2,
  Mail,
  MessageSquare,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth } from "@/components/auth/AuthProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { GoogleSignInCard } from "@/components/auth/GoogleSignInCard";
import { useToast } from "@/components/ui/toast";
import { BOOTSTRAPPED_ADMIN_EMAIL } from "@/lib/firebase";
import {
  adminCreateUserProfile,
  adminDeleteContactMessage,
  adminDeleteLead,
  adminDeleteUser,
  adminListAssessments,
  adminListContactMessages,
  adminListLeads,
  adminListUsers,
  adminSetUserRole,
  adminSetUserStatus,
  adminUpdateContactMessage,
  adminUpdateLeadStatus,
  deleteAssessmentRecord,
} from "@/lib/db-service";
import { downloadCsvFile } from "@/lib/csv";
import {
  AGE_RANGE_LABELS,
  ASSESSMENT_LABELS,
  FOCUS_GOAL_LABELS,
  SCHEMA_LIMITS,
  formatTimestamp,
  getTodayIso,
  type AgeRange,
  type AssessmentRecord,
  type ContactMessageRecord,
  type ContactStatus,
  type FocusGoal,
  type LeadRecord,
  type LeadStatus,
  type UserProfile,
  type UserRole,
  type UserStatus,
} from "@/lib/db-types";

type AdminTab = "overview" | "users" | "assessments" | "inbox";

export default function AdminPage() {
  const { lang } = useLanguage();
  const { user, isAdmin, authReady } = useAuth();
  const { addToast } = useToast();
  const isEn = lang === "en";

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Create User modal state
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<UserRole>("user");
  const [newLang, setNewLang] = useState<"es" | "en">("es");
  const [newAgeRange, setNewAgeRange] = useState<AgeRange>("40-49");
  const [newFocusGoal, setNewFocusGoal] = useState<FocusGoal>("longevity");
  const [creatingUser, setCreatingUser] = useState(false);

  // Admin note editing state
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const loadAll = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    try {
      const [u, a, l, m] = await Promise.all([
        adminListUsers(150),
        adminListAssessments(200),
        adminListLeads(150),
        adminListContactMessages(150),
      ]);
      setUsers(u);
      setAssessments(a);
      setLeads(l);
      setMessages(m);
      const drafts: Record<string, string> = {};
      m.forEach((msg) => {
        drafts[msg.id] = msg.adminNote || "";
      });
      setNoteDrafts(drafts);
    } catch (err) {
      console.error("Admin load error:", err);
      addToast(
        isEn
          ? "Failed to fetch admin data. Check permissions."
          : "No pudimos cargar los datos de administración.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin, addToast, isEn]);

  useEffect(() => {
    if (!authReady || !user || !isAdmin) return;
    let active = true;
    Promise.all([
      adminListUsers(150),
      adminListAssessments(200),
      adminListLeads(150),
      adminListContactMessages(150),
    ])
      .then(([u, a, l, m]) => {
        if (!active) return;
        setUsers(u);
        setAssessments(a);
        setLeads(l);
        setMessages(m);
        const drafts: Record<string, string> = {};
        m.forEach((msg) => {
          drafts[msg.id] = msg.adminNote || "";
        });
        setNoteDrafts(drafts);
      })
      .catch((err) => {
        console.error("Admin load error:", err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authReady, user, isAdmin]);

  const byTypeChartData = useMemo(() => {
    const types = ["longevity", "recovery", "sleep", "nutrition", "stress"] as const;
    return types.map((t) => {
      const subset = assessments.filter((a) => a.type === t);
      const avg =
        subset.length > 0
          ? Math.round(subset.reduce((s, x) => s + x.totalScore, 0) / subset.length)
          : 0;
      return {
        name: ASSESSMENT_LABELS[t][lang],
        count: subset.length,
        avgScore: avg,
      };
    });
  }, [assessments, lang]);

  const newMessagesCount = messages.filter((m) => m.status === "new").length;
  const newLeadsCount = leads.filter((l) => l.status === "new").length;

  const filteredUsers = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    );
  }, [users, searchTerm]);

  const filteredAssessments = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return assessments;
    return assessments.filter(
      (a) =>
        a.userName.toLowerCase().includes(q) ||
        a.userEmail.toLowerCase().includes(q) ||
        a.type.toLowerCase().includes(q)
    );
  }, [assessments, searchTerm]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setCreatingUser(true);
    try {
      await adminCreateUserProfile({
        adminUid: user.uid,
        displayName: newName,
        email: newEmail,
        role: newRole,
        preferredLang: newLang,
        ageRange: newAgeRange,
        focusGoal: newFocusGoal,
      });
      setNewName("");
      setNewEmail("");
      setNewRole("user");
      setShowCreateUser(false);
      addToast(
        isEn ? "User profile created." : "Perfil de usuario creado.",
        "success"
      );
      await loadAll();
    } catch {
      addToast(
        isEn
          ? "Could not create user. Check name and email."
          : "No pudimos crear el usuario. Revisa nombre y correo.",
        "error"
      );
    } finally {
      setCreatingUser(false);
    }
  };

  const handleToggleRole = async (target: UserProfile) => {
    if (!user) return;
    if (target.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) {
      addToast(
        isEn
          ? "Primary owner admin cannot be demoted."
          : "No se puede quitar el rol al administrador propietario.",
        "info"
      );
      return;
    }
    const nextRole: UserRole = target.role === "admin" ? "user" : "admin";
    try {
      await adminSetUserRole({
        targetUser: target,
        newRole: nextRole,
        adminUid: user.uid,
      });
      setUsers((prev) =>
        prev.map((u) => (u.uid === target.uid ? { ...u, role: nextRole } : u))
      );
      addToast(
        isEn
          ? `Role updated to ${nextRole}.`
          : `Rol actualizado a ${nextRole}.`,
        "success"
      );
    } catch {
      addToast(
        isEn ? "Could not update role." : "No pudimos actualizar el rol.",
        "error"
      );
    }
  };

  const handleToggleStatus = async (target: UserProfile) => {
    const nextStatus: UserStatus =
      target.status === "suspended" ? "active" : "suspended";
    try {
      await adminSetUserStatus(target.uid, nextStatus);
      setUsers((prev) =>
        prev.map((u) => (u.uid === target.uid ? { ...u, status: nextStatus } : u))
      );
      addToast(isEn ? "Status updated." : "Estado actualizado.", "success");
    } catch {
      addToast(
        isEn ? "Could not update status." : "Error al cambiar estado.",
        "error"
      );
    }
  };

  const handleDeleteUser = async (target: UserProfile) => {
    if (target.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) return;
    try {
      await adminDeleteUser(target);
      setUsers((prev) => prev.filter((u) => u.uid !== target.uid));
      addToast(isEn ? "User removed." : "Usuario eliminado.", "info");
    } catch {
      addToast(
        isEn ? "Could not delete user." : "No pudimos eliminar el usuario.",
        "error"
      );
    }
  };

  const handleDeleteAssessment = async (id: string) => {
    try {
      await deleteAssessmentRecord(id);
      setAssessments((prev) => prev.filter((a) => a.id !== id));
      addToast(isEn ? "Assessment removed." : "Evaluación eliminada.", "info");
    } catch {
      addToast(isEn ? "Delete failed." : "No se pudo eliminar.", "error");
    }
  };

  const handleUpdateLeadStatus = async (id: string, status: LeadStatus) => {
    try {
      await adminUpdateLeadStatus(id, status);
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    } catch {
      addToast(isEn ? "Update failed." : "Error al actualizar.", "error");
    }
  };

  const handleDeleteLead = async (id: string) => {
    try {
      await adminDeleteLead(id);
      setLeads((prev) => prev.filter((l) => l.id !== id));
    } catch {
      addToast(isEn ? "Delete failed." : "Error al eliminar.", "error");
    }
  };

  const handleUpdateMessageStatus = async (
    id: string,
    status: ContactStatus
  ) => {
    try {
      await adminUpdateContactMessage(id, { status });
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status } : m))
      );
    } catch {
      addToast(isEn ? "Update failed." : "Error al actualizar.", "error");
    }
  };

  const handleSaveMessageNote = async (id: string) => {
    try {
      await adminUpdateContactMessage(id, { adminNote: noteDrafts[id] || "" });
      setMessages((prev) =>
        prev.map((m) =>
          m.id === id ? { ...m, adminNote: noteDrafts[id] || "" } : m
        )
      );
      addToast(isEn ? "Note saved." : "Nota guardada.", "success");
    } catch {
      addToast(isEn ? "Could not save note." : "Error al guardar nota.", "error");
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await adminDeleteContactMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
    } catch {
      addToast(isEn ? "Delete failed." : "Error al eliminar.", "error");
    }
  };

  if (!authReady) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center pt-24">
        <Loader2 className="h-7 w-7 animate-spin text-[#b42c3c]" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="min-h-[82vh] bg-[#fdfbf9] px-4 sm:px-6 pt-28 md:pt-36 pb-20">
        <GoogleSignInCard
          titleEs="Acceso de administración"
          titleEn="Administrator sign in"
          subtitleEs="Inicia sesión con tu cuenta autorizada de administrador para gestionar usuarios, evaluaciones y mensajes."
          subtitleEn="Sign in with an authorized administrator account to manage users, assessments, and inbox messages."
        />
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="min-h-[75vh] bg-[#fdfbf9] px-4 pt-32 pb-20">
        <div className="mx-auto max-w-md rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-[#9f1239]">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-light text-[#1c1917]">
            {isEn ? "Restricted area" : "Acceso restringido"}
          </h1>
          <p className="mt-2 text-sm text-[#57534e]">
            {isEn
              ? "Your account does not have administrator permissions."
              : "Tu cuenta no cuenta con permisos de administración."}
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-[#1c1917] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#9f1239] transition-colors"
          >
            {isEn ? "Go to my dashboard" : "Ir a mi panel"}
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdfbf9] px-4 sm:px-6 md:px-10 lg:px-14 pt-24 md:pt-28 pb-20">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* Header */}
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-stone-200 pb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#9f1239]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {isEn ? "Admin Console" : "Consola de administración"}
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-light tracking-[-0.03em] text-[#1c1917]">
              {isEn ? "Platform overview & RBAC" : "Control de usuarios y operaciones"}
            </h1>
            <p className="mt-1 text-sm text-[#57534e]">
              {user.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadAll()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              {isEn ? "Refresh" : "Actualizar"}
            </button>
            <button
              type="button"
              onClick={() => setShowCreateUser(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-5 py-2 text-xs font-medium text-white shadow-sm hover:opacity-95 cursor-pointer"
            >
              <UserPlus className="h-4 w-4" />
              {isEn ? "Create user" : "Crear usuario"}
            </button>
          </div>
        </header>

        {/* KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#57534e]">
              <span>{isEn ? "Users" : "Usuarios"}</span>
              <Users className="h-4 w-4 text-[#b42c3c]" />
            </div>
            <p className="mt-2 text-3xl font-medium text-[#1c1917] tabular-nums">
              {loading ? "—" : users.length}
            </p>
            <p className="mt-1 text-[11px] text-[#78716c]">
              {users.filter((u) => u.role === "admin").length}{" "}
              {isEn ? "admins" : "admins"}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#57534e]">
              <span>{isEn ? "Assessments" : "Evaluaciones"}</span>
              <Activity className="h-4 w-4 text-[#b42c3c]" />
            </div>
            <p className="mt-2 text-3xl font-medium text-[#1c1917] tabular-nums">
              {loading ? "—" : assessments.length}
            </p>
            <p className="mt-1 text-[11px] text-[#78716c]">
              {assessments.length > 0
                ? `${Math.round(
                    assessments.reduce((s, a) => s + a.totalScore, 0) /
                      assessments.length
                  )}% ${isEn ? "avg" : "prom."}`
                : "—"}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#57534e]">
              <span>{isEn ? "Guest leads" : "Leads"}</span>
              <Mail className="h-4 w-4 text-[#b42c3c]" />
            </div>
            <p className="mt-2 text-3xl font-medium text-[#1c1917] tabular-nums">
              {loading ? "—" : leads.length}
            </p>
            <p className="mt-1 text-[11px] text-[#9f1239]">
              {newLeadsCount} {isEn ? "new" : "nuevos"}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex items-center justify-between text-xs text-[#57534e]">
              <span>{isEn ? "Contact inbox" : "Mensajes"}</span>
              <MessageSquare className="h-4 w-4 text-[#b42c3c]" />
            </div>
            <p className="mt-2 text-3xl font-medium text-[#1c1917] tabular-nums">
              {loading ? "—" : messages.length}
            </p>
            <p className="mt-1 text-[11px] text-[#9f1239]">
              {newMessagesCount} {isEn ? "unread" : "sin leer"}
            </p>
          </div>
        </section>

        {/* Navigation Tabs + Search */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "overview", es: "Resumen", en: "Overview" },
                { id: "users", es: "Usuarios", en: "Users" },
                { id: "assessments", es: "Evaluaciones", en: "Assessments" },
                {
                  id: "inbox",
                  es: `Buzón (${newLeadsCount + newMessagesCount})`,
                  en: `Inbox (${newLeadsCount + newMessagesCount})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-[#1c1917] text-white"
                    : "border border-stone-200 bg-white text-[#44403c] hover:border-[#b42c3c]"
                }`}
              >
                {tab[lang]}
              </button>
            ))}
          </div>

          {(activeTab === "users" || activeTab === "assessments") && (
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716c]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={isEn ? "Search name or email..." : "Buscar nombre o correo..."}
                className="w-full rounded-full border border-stone-300 bg-white py-2 pl-9 pr-4 text-xs text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-stone-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-base font-medium text-[#1c1917]">
                <BarChart3 className="h-4 w-4 text-[#b42c3c]" />
                {isEn ? "Volume by assessment type" : "Volumen por tipo de evaluación"}
              </h2>
              <div className="mt-5 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byTypeChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#57534e" }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#57534e" }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        borderColor: "#e7e5e4",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="count" fill="#b42c3c" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-base font-medium text-[#1c1917]">
                <Activity className="h-4 w-4 text-[#b42c3c]" />
                {isEn ? "Average score by assessment" : "Puntaje promedio por evaluación"}
              </h2>
              <div className="mt-5 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byTypeChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#57534e" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#57534e" }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "12px",
                        borderColor: "#e7e5e4",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="avgScore" fill="#881337" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === "users" && (
          <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
            <div className="mb-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
              <div className="rounded-xl border border-stone-200 bg-rose-50/40 px-4 py-3 text-xs text-[#44403c] flex-1">
                {isEn
                  ? "Members can create their own account automatically by signing in with Google on /login. Use 'Create user' to pre-register a member record; promoting an existing user to Admin grants immediate console access."
                  : "Los usuarios crean su cuenta automáticamente al iniciar sesión con Google en /login. Usa 'Crear usuario' para pre-registrar perfiles; al promover un usuario existente a Admin recibe acceso real inmediato."}
              </div>
              <button
                type="button"
                onClick={() =>
                  downloadCsvFile(
                    `hacked-aging-users-${getTodayIso()}.csv`,
                    ["uid", "displayName", "email", "role", "status", "lang", "ageRange", "focusGoal"],
                    filteredUsers.map((u) => [
                      u.uid,
                      u.displayName,
                      u.email,
                      u.role,
                      u.status,
                      u.preferredLang,
                      u.ageRange ?? "",
                      u.focusGoal ?? "",
                    ])
                  )
                }
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                {isEn ? "Export CSV" : "Exportar CSV"}
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 text-xs text-[#78716c]">
                  <tr>
                    <th className="py-2.5 pr-4 font-medium">{isEn ? "User" : "Usuario"}</th>
                    <th className="py-2.5 px-3 font-medium">{isEn ? "Role" : "Rol"}</th>
                    <th className="py-2.5 px-3 font-medium">{isEn ? "Status" : "Estado"}</th>
                    <th className="py-2.5 px-3 font-medium">{isEn ? "Created" : "Alta"}</th>
                    <th className="py-2.5 pl-3 text-right font-medium">{isEn ? "Actions" : "Acciones"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredUsers.map((u) => {
                    const isOwner =
                      u.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL;
                    return (
                      <tr key={u.uid}>
                        <td className="py-3 pr-4">
                          <p className="font-medium text-[#1c1917]">{u.displayName}</p>
                          <p className="text-xs text-[#78716c]">{u.email}</p>
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              u.role === "admin"
                                ? "bg-rose-100 text-[#9f1239]"
                                : "bg-stone-100 text-[#44403c]"
                            }`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                              u.status === "active"
                                ? "bg-emerald-50 text-emerald-700"
                                : u.status === "invited"
                                  ? "bg-amber-50 text-amber-800"
                                  : "bg-stone-200 text-stone-700"
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-xs text-[#57534e]">
                          {formatTimestamp(u.createdAt, lang)}
                        </td>
                        <td className="py-3 pl-3">
                          <div className="flex items-center justify-end gap-1.5">
                            {!isOwner && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleToggleRole(u)}
                                  className="rounded-full border border-stone-200 px-2.5 py-1 text-[11px] font-medium text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
                                >
                                  {u.role === "admin"
                                    ? isEn
                                      ? "Demote"
                                      : "Quitar admin"
                                    : isEn
                                      ? "Make admin"
                                      : "Hacer admin"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleStatus(u)}
                                  className="rounded-full border border-stone-200 px-2.5 py-1 text-[11px] font-medium text-[#44403c] hover:border-[#b42c3c] cursor-pointer"
                                >
                                  {u.status === "suspended"
                                    ? isEn
                                      ? "Activate"
                                      : "Activar"
                                    : isEn
                                      ? "Suspend"
                                      : "Suspender"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteUser(u)}
                                  className="p-1.5 text-[#78716c] hover:text-[#9f1239] cursor-pointer"
                                  aria-label="Delete user"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </>
                            )}
                            {isOwner && (
                              <span className="text-[11px] text-[#78716c]">
                                {isEn ? "Primary owner" : "Propietario"}
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-8 text-center text-sm text-[#78716c]"
                      >
                        {isEn ? "No matching users." : "Sin usuarios coincidentes."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ASSESSMENTS TAB */}
        {activeTab === "assessments" && (
          <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  downloadCsvFile(
                    `hacked-aging-assessments-${getTodayIso()}.csv`,
                    ["id", "userName", "userEmail", "type", "totalScore", "lang", "createdAt"],
                    filteredAssessments.map((a) => [
                      a.id,
                      a.userName,
                      a.userEmail,
                      a.type,
                      a.totalScore,
                      a.lang,
                      a.createdAt?.toDate?.()?.toISOString() ?? "",
                    ])
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                {isEn ? "Export CSV" : "Exportar CSV"}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-200 text-xs text-[#78716c]">
                  <tr>
                    <th className="py-2.5 pr-4 font-medium">{isEn ? "Member" : "Usuario"}</th>
                    <th className="py-2.5 px-3 font-medium">{isEn ? "Type" : "Tipo"}</th>
                    <th className="py-2.5 px-3 font-medium">{isEn ? "Score" : "Puntaje"}</th>
                    <th className="py-2.5 px-3 font-medium">{isEn ? "Lang" : "Idioma"}</th>
                    <th className="py-2.5 px-3 font-medium">{isEn ? "Date" : "Fecha"}</th>
                    <th className="py-2.5 pl-3 text-right font-medium">{isEn ? "Delete" : "Eliminar"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredAssessments.map((a) => (
                    <tr key={a.id}>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[#1c1917]">{a.userName}</p>
                        <p className="text-xs text-[#78716c]">{a.userEmail}</p>
                      </td>
                      <td className="py-3 px-3 text-xs font-medium text-[#44403c]">
                        {ASSESSMENT_LABELS[a.type][lang]}
                      </td>
                      <td className="py-3 px-3">
                        <span className="inline-flex rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-[#9f1239] tabular-nums">
                          {a.totalScore}%
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs uppercase text-[#57534e]">
                        {a.lang}
                      </td>
                      <td className="py-3 px-3 text-xs text-[#57534e]">
                        {formatTimestamp(a.createdAt, lang)}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteAssessment(a.id)}
                          className="p-1.5 text-[#78716c] hover:text-[#9f1239] cursor-pointer"
                          aria-label="Delete assessment"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredAssessments.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-8 text-center text-sm text-[#78716c]"
                      >
                        {isEn
                          ? "No assessments submitted yet."
                          : "Aún no hay evaluaciones registradas."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* INBOX TAB (LEADS + CONTACT MESSAGES) */}
        {activeTab === "inbox" && (
          <div className="space-y-6">
            {/* Contact Messages */}
            <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4">
              <h2 className="text-lg font-medium text-[#1c1917]">
                {isEn ? "Contact messages" : "Mensajes de contacto"}
              </h2>
              {messages.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#78716c]">
                  {isEn ? "No messages yet." : "Sin mensajes por ahora."}
                </p>
              ) : (
                <div className="space-y-3">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-xl border border-stone-200 bg-[#fdfbf9] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-medium text-[#1c1917]">{m.name}</p>
                          <p className="text-xs text-[#78716c]">
                            {m.email} · {formatTimestamp(m.createdAt, lang)} ·{" "}
                            <span className="uppercase">{m.lang}</span>
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={m.status}
                            onChange={(e) =>
                              handleUpdateMessageStatus(
                                m.id,
                                e.target.value as ContactStatus
                              )
                            }
                            className="rounded-full border border-stone-300 bg-white px-3 py-1 text-xs text-[#1c1917]"
                          >
                            <option value="new">new</option>
                            <option value="replied">replied</option>
                            <option value="archived">archived</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => handleDeleteMessage(m.id)}
                            className="p-1 text-[#78716c] hover:text-[#9f1239] cursor-pointer"
                            aria-label="Delete message"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-[#44403c] whitespace-pre-wrap">
                        {m.message}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={noteDrafts[m.id] ?? ""}
                          maxLength={SCHEMA_LIMITS.maxAdminNote}
                          onChange={(e) =>
                            setNoteDrafts((prev) => ({
                              ...prev,
                              [m.id]: e.target.value,
                            }))
                          }
                          placeholder={
                            isEn ? "Internal admin note..." : "Nota interna..."
                          }
                          className="flex-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-[#1c1917]"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveMessageNote(m.id)}
                          className="rounded-lg bg-[#1c1917] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#9f1239] cursor-pointer"
                        >
                          {isEn ? "Save note" : "Guardar nota"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Guest Leads */}
            <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-medium text-[#1c1917]">
                  {isEn ? "Guest assessment leads" : "Leads de evaluaciones"}
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    downloadCsvFile(
                      `hacked-aging-leads-${getTodayIso()}.csv`,
                      ["id", "email", "assessmentType", "totalScore", "lang", "status", "createdAt"],
                      leads.map((l) => [
                        l.id,
                        l.email,
                        l.assessmentType,
                        l.totalScore,
                        l.lang,
                        l.status,
                        l.createdAt?.toDate?.()?.toISOString() ?? "",
                      ])
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-medium text-[#1c1917] hover:border-[#b42c3c] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  {isEn ? "Export CSV" : "Exportar CSV"}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-200 text-xs text-[#78716c]">
                    <tr>
                      <th className="py-2 pr-4 font-medium">{isEn ? "Email" : "Correo"}</th>
                      <th className="py-2 px-3 font-medium">{isEn ? "Assessment" : "Test"}</th>
                      <th className="py-2 px-3 font-medium">{isEn ? "Score" : "Puntaje"}</th>
                      <th className="py-2 px-3 font-medium">{isEn ? "Status" : "Estado"}</th>
                      <th className="py-2 pl-3 text-right font-medium">{isEn ? "Delete" : "Eliminar"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {leads.map((l) => (
                      <tr key={l.id}>
                        <td className="py-2.5 pr-4 text-[#1c1917]">{l.email}</td>
                        <td className="py-2.5 px-3 text-xs text-[#57534e]">
                          {ASSESSMENT_LABELS[l.assessmentType][lang]}
                        </td>
                        <td className="py-2.5 px-3 text-xs font-semibold text-[#9f1239] tabular-nums">
                          {l.totalScore}%
                        </td>
                        <td className="py-2.5 px-3">
                          <select
                            value={l.status}
                            onChange={(e) =>
                              handleUpdateLeadStatus(
                                l.id,
                                e.target.value as LeadStatus
                              )
                            }
                            className="rounded-full border border-stone-300 bg-white px-2.5 py-1 text-xs text-[#1c1917]"
                          >
                            <option value="new">new</option>
                            <option value="contacted">contacted</option>
                            <option value="converted">converted</option>
                          </select>
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteLead(l.id)}
                            className="p-1 text-[#78716c] hover:text-[#9f1239] cursor-pointer"
                            aria-label="Delete lead"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {leads.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="py-6 text-center text-sm text-[#78716c]"
                        >
                          {isEn ? "No guest leads yet." : "Aún no hay leads."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create User Modal */}
      {showCreateUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-medium text-[#1c1917]">
                {isEn ? "Create user profile" : "Crear perfil de usuario"}
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateUser(false)}
                className="rounded-full p-1.5 text-[#57534e] hover:bg-stone-100 cursor-pointer"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#44403c] mb-1">
                  {isEn ? "Full name" : "Nombre completo"}
                </label>
                <input
                  type="text"
                  required
                  maxLength={SCHEMA_LIMITS.maxDisplayName}
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#44403c] mb-1">
                  {isEn ? "Email address" : "Correo electrónico"}
                </label>
                <input
                  type="email"
                  required
                  maxLength={SCHEMA_LIMITS.maxEmail}
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-[#1c1917] focus:border-[#b42c3c] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#44403c] mb-1">
                    {isEn ? "Role" : "Rol"}
                  </label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as UserRole)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-[#1c1917]"
                  >
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#44403c] mb-1">
                    {isEn ? "Language" : "Idioma"}
                  </label>
                  <select
                    value={newLang}
                    onChange={(e) => setNewLang(e.target.value as "es" | "en")}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-[#1c1917]"
                  >
                    <option value="es">ES</option>
                    <option value="en">EN</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#44403c] mb-1">
                    {isEn ? "Age range" : "Edad"}
                  </label>
                  <select
                    value={newAgeRange}
                    onChange={(e) => setNewAgeRange(e.target.value as AgeRange)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-[#1c1917]"
                  >
                    {(Object.keys(AGE_RANGE_LABELS) as AgeRange[]).map((k) => (
                      <option key={k} value={k}>
                        {AGE_RANGE_LABELS[k]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#44403c] mb-1">
                    {isEn ? "Focus" : "Enfoque"}
                  </label>
                  <select
                    value={newFocusGoal}
                    onChange={(e) => setNewFocusGoal(e.target.value as FocusGoal)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-[#1c1917]"
                  >
                    {(Object.keys(FOCUS_GOAL_LABELS) as FocusGoal[]).map((k) => (
                      <option key={k} value={k}>
                        {FOCUS_GOAL_LABELS[k][lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={creatingUser}
                className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-5 py-2.5 text-sm font-medium text-white cursor-pointer"
              >
                {creatingUser && <Loader2 className="h-4 w-4 animate-spin" />}
                {isEn ? "Save user record" : "Guardar usuario"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
