"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Battery,
  BookOpen,
  Brain,
  Heart,
  Layers,
  Mail,
  Menu,
  Shield,
  Stethoscope,
  Users,
  Utensils,
  Wrench,
  X,
  Zap,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { HackedAgingLogo } from "@/components/brand/HackedAgingLogo";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

interface NavTileItem {
  href: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}

function MenuTile({
  href,
  label,
  description,
  icon,
  active,
  onClick,
}: NavTileItem & { active?: boolean; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group/nav-link flex items-start gap-3 rounded-xl px-3 py-2.5 outline-none transition-colors duration-100 ${
        active
          ? "bg-rose-50/90 text-[#9f1239]"
          : "hover:bg-[color:var(--primitive-surface-hover)]"
      } focus-visible:ring-2 focus-visible:ring-[#b42c3c]/35`}
    >
      <span
        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
          active
            ? "border-[#b42c3c]/25 bg-white text-[#9f1239]"
            : "border-stone-200/80 bg-[#fdfbf9] text-[#57534e] group-hover/nav-link:border-[#b42c3c]/25 group-hover/nav-link:text-[#9f1239]"
        }`}
      >
        {icon}
      </span>
      <span className="flex flex-col">
        <span className="text-[13.5px] font-medium leading-snug text-[#1c1917] group-hover/nav-link:text-[#9f1239] transition-colors">
          {label}
        </span>
        <span className="mt-0.5 text-[12px] leading-snug text-[#57534e]">
          {description}
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const { user, profile, isAdmin, authReady, logOut } = useAuth();
  const isEn = lang === "en";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>("explore");
  const [isScrolled, setIsScrolled] = useState(false);
  const [badgeValue, setBadgeValue] = useState("40+");
  const [menuValue, setMenuValue] = useState<string | null>(null);
  const pathname = usePathname();

  const exploreItems: NavTileItem[] = [
    {
      href: "/pillars",
      label: isEn ? "4 Pillars" : "4 Pilares",
      description: isEn
        ? "Strength, VO₂max, metabolism & sleep"
        : "Fuerza, VO₂max, metabolismo y sueño",
      icon: <Layers className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/protocols",
      label: isEn ? "Protocols" : "Protocolos",
      description: isEn
        ? "Practical Medicine 3.0 guides"
        : "Guías prácticas de Medicina 3.0",
      icon: <Shield className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/recovery",
      label: isEn ? "Recovery Lab" : "Recuperación",
      description: isEn
        ? "Sauna, HRV, red light & PEMF"
        : "Sauna, HRV, luz roja y PEMF",
      icon: <Zap className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/tools",
      label: isEn ? "Reference Lab" : "Herramientas",
      description: isEn
        ? "Evidence-graded categories"
        : "Categorías graduadas por evidencia",
      icon: <Wrench className="h-4 w-4 stroke-[1.75]" />,
    },
  ];

  const assessmentItems: NavTileItem[] = [
    {
      href: "/assessment",
      label: isEn ? "All assessments" : "Todas las evaluaciones",
      description: isEn
        ? "Pick where to start (3–5 min)"
        : "Elige por dónde empezar (3–5 min)",
      icon: <Activity className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/assessment/longevity",
      label: isEn ? "Longevity score" : "Longevidad",
      description: isEn ? "8 questions · 5 pillars" : "8 preguntas · 5 pilares",
      icon: <Heart className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/assessment/recovery",
      label: isEn ? "Recovery profile" : "Recuperación",
      description: isEn ? "7 questions · 4 areas" : "7 preguntas · 4 áreas",
      icon: <Battery className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/assessment/sleep",
      label: isEn ? "Sleep quality" : "Calidad de sueño",
      description: isEn ? "6 questions · 4 areas" : "6 preguntas · 4 áreas",
      icon: <Brain className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/assessment/nutrition",
      label: isEn ? "Nutrition profile" : "Nutrición",
      description: isEn ? "7 questions · 4 areas" : "7 preguntas · 4 áreas",
      icon: <Utensils className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/assessment/stress",
      label: isEn ? "Stress management" : "Estrés",
      description: isEn ? "6 questions · 3 areas" : "6 preguntas · 3 áreas",
      icon: <Zap className="h-4 w-4 stroke-[1.75]" />,
    },
  ];

  const aboutItems: NavTileItem[] = [
    {
      href: "/about",
      label: isEn ? "About & founder" : "Nosotros y fundador",
      description: isEn
        ? "Meet Andrés Morales & mission"
        : "Conoce a Andrés Morales y la misión",
      icon: <Users className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/partnership",
      label: isEn ? "Medical partner" : "Socio médico",
      description: isEn
        ? "Open remote MD collaboration role"
        : "Vacante remota para médico general",
      icon: <Stethoscope className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/blog",
      label: isEn ? "Study briefings" : "Resúmenes",
      description: isEn
        ? "3-minute PubMed study reads"
        : "Lecturas claras de estudios en 3 min",
      icon: <BookOpen className="h-4 w-4 stroke-[1.75]" />,
    },
    {
      href: "/contact",
      label: isEn ? "Contact" : "Contacto",
      description: isEn
        ? "Questions or applications"
        : "Dudas o postulaciones",
      icon: <Mail className="h-4 w-4 stroke-[1.75]" />,
    },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleBadgeUpdate = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (typeof custom.detail === "string") {
        setBadgeValue(custom.detail);
      }
    };
    window.addEventListener("hackedaging:badge", handleBadgeUpdate);
    return () => window.removeEventListener("hackedaging:badge", handleBadgeUpdate);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeDesktopMenu = () => setMenuValue(null);
  const closeMobileMenu = () => setIsMenuOpen(false);

  const isExploreActive =
    pathname.startsWith("/pillars") ||
    pathname.startsWith("/protocols") ||
    pathname.startsWith("/recovery") ||
    pathname.startsWith("/tools");
  const isAssessActive = pathname.startsWith("/assessment");
  const isAboutActive =
    pathname.startsWith("/about") ||
    pathname.startsWith("/partnership") ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/contact");

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "bg-[#fdfbf9]/95 border-b border-stone-200/80 backdrop-blur-md shadow-[0_4px_20px_rgba(28,25,23,0.04)]"
          : "bg-[#fdfbf9]/70 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none"
      }`}
    >
      <div className="mx-auto flex h-[76px] md:h-[88px] max-w-[1440px] items-center justify-between gap-3 md:gap-6 px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Zone 1: Razor-sharp vector SVG crimson logo + split wordmark */}
        <Link
          href="/"
          onClick={() => {
            closeDesktopMenu();
            closeMobileMenu();
          }}
          className="inline-flex items-center gap-2.5 sm:gap-3 text-[12px] sm:text-[14px] md:text-[15px] font-semibold tracking-[0.12em] sm:tracking-[0.16em] text-[#1c1917] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfbf9] rounded-sm"
          aria-label={isEn ? "Hacked Aging home" : "Hacked Aging inicio"}
        >
          <HackedAgingLogo
            className="h-9 w-9 sm:h-11 sm:w-11 md:h-12 md:w-12 shrink-0"
            title={isEn ? "Hacked Aging logo" : "Logo de Hacked Aging"}
          />
          <span className="inline-flex items-center gap-1.5 sm:gap-2">
            <span>HACKED</span>
            <span className="hidden min-[380px]:inline-flex min-w-[38px] sm:min-w-[44px] items-center justify-center rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] px-2 sm:px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold tracking-normal text-white tabular-nums transition-all duration-200">
              {badgeValue}
            </span>
            <span>AGING</span>
          </span>
        </Link>

        {/* Zone 2: Base UI Navigation Menu (Desktop) */}
        <div className="hidden lg:flex items-center justify-center">
          <NavigationMenu
            value={menuValue}
            onValueChange={setMenuValue}
            delayDuration={100}
            aria-label={isEn ? "Primary navigation" : "Navegación principal"}
          >
            <NavigationMenuList className="justify-center">
              <NavigationMenuItem value="explore">
                <NavigationMenuTrigger
                  className={isExploreActive ? "text-[#9f1239]" : undefined}
                >
                  {isEn ? "Explore" : "Explorar"}
                </NavigationMenuTrigger>
                <NavigationMenuContent width="w-[32rem]">
                  <div className="grid grid-cols-2 gap-1.5">
                    {exploreItems.map((item) => (
                      <MenuTile
                        key={item.href}
                        {...item}
                        active={pathname.startsWith(item.href)}
                        onClick={closeDesktopMenu}
                      />
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="assessments">
                <NavigationMenuTrigger
                  className={isAssessActive ? "text-[#9f1239]" : undefined}
                >
                  {isEn ? "Assessments" : "Evaluaciones"}
                </NavigationMenuTrigger>
                <NavigationMenuContent width="w-[34rem]">
                  <div className="grid grid-cols-2 gap-1.5">
                    {assessmentItems.map((item) => (
                      <MenuTile
                        key={item.href}
                        {...item}
                        active={pathname === item.href}
                        onClick={closeDesktopMenu}
                      />
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  active={pathname.startsWith("/research")}
                >
                  <Link href="/research">
                    {isEn ? "Science" : "Ciencia"}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem value="about">
                <NavigationMenuTrigger
                  className={isAboutActive ? "text-[#9f1239]" : undefined}
                >
                  {isEn ? "About" : "Nosotros"}
                </NavigationMenuTrigger>
                <NavigationMenuContent width="w-[24rem]">
                  <div className="flex flex-col gap-1">
                    {aboutItems.map((item) => (
                      <MenuTile
                        key={item.href}
                        {...item}
                        active={pathname.startsWith(item.href)}
                        onClick={closeDesktopMenu}
                      />
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Zone 3: Language toggle (ES | EN) + Account/Dashboard + primary crimson CTA (Desktop) */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={isEn ? "Language selector" : "Selector de idioma"}
            className="inline-flex items-center rounded-full border border-stone-300 bg-white/95 p-0.5 text-[11px] font-semibold tracking-[0.06em]"
          >
            <button
              type="button"
              onClick={() => setLang("es")}
              aria-pressed={lang === "es"}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                lang === "es"
                  ? "bg-[#1c1917] text-white"
                  : "text-[#57534e] hover:text-[#9f1239]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-[#1c1917] text-white"
                  : "text-[#57534e] hover:text-[#9f1239]"
              }`}
            >
              EN
            </button>
          </div>

          {authReady && user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsAccountOpen((prev) => !prev)}
                aria-expanded={isAccountOpen}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white py-1 pl-1.5 pr-3 text-[12.5px] font-medium text-[#1c1917] hover:border-[#b42c3c] transition-colors cursor-pointer"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-50 text-[11px] font-semibold text-[#9f1239] overflow-hidden">
                  {(profile?.displayName || user.displayName || user.email || "U")
                    .charAt(0)
                    .toUpperCase()}
                </span>
                <span className="max-w-[96px] truncate">
                  {profile?.displayName?.split(" ")[0] ||
                    user.displayName?.split(" ")[0] ||
                    (isEn ? "Account" : "Cuenta")}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#57534e]" />
              </button>

              {isAccountOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsAccountOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 z-50 w-56 rounded-2xl border border-stone-200 bg-white p-2 shadow-[0_18px_48px_-16px_rgba(28,25,23,0.18)]">
                    <div className="px-3 py-2 border-b border-stone-100 mb-1">
                      <p className="truncate text-[13px] font-medium text-[#1c1917]">
                        {profile?.displayName ||
                          user.displayName ||
                          (isEn ? "Member" : "Miembro")}
                      </p>
                      <p className="truncate text-[11.5px] text-[#78716c]">
                        {user.email}
                      </p>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setIsAccountOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#1c1917] hover:bg-rose-50/70 hover:text-[#9f1239] transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>{isEn ? "My Dashboard" : "Mi panel"}</span>
                    </Link>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setIsAccountOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#9f1239] hover:bg-rose-50 transition-colors"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        <span>{isEn ? "Admin Console" : "Panel Admin"}</span>
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        setIsAccountOpen(false);
                        await logOut();
                      }}
                      className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#57534e] hover:bg-stone-100 hover:text-[#1c1917] transition-colors cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>{isEn ? "Sign out" : "Cerrar sesión"}</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#1c1917] hover:border-[#b42c3c] hover:text-[#9f1239] transition-colors whitespace-nowrap"
            >
              <UserIcon className="h-3.5 w-3.5" />
              <span>{isEn ? "Sign in" : "Entrar"}</span>
            </Link>
          )}

          <Link
            href="/assessment"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] py-1.5 pl-4 pr-1.5 text-[12.5px] font-medium text-white whitespace-nowrap shrink-0 shadow-[0_8px_22px_rgba(180,44,60,0.24)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfbf9]"
          >
            <span>{isEn ? "Free test" : "Evaluar"}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1c1917] transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5 stroke-[2]" />
            </span>
          </Link>
        </div>

        {/* Tablet & Mobile controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={isEn ? "Language selector" : "Selector de idioma"}
            className="inline-flex items-center rounded-full border border-stone-300 bg-white p-0.5 text-[11px] font-semibold tracking-[0.06em]"
          >
            <button
              type="button"
              onClick={() => setLang("es")}
              aria-pressed={lang === "es"}
              className={`rounded-full px-2 py-1 min-h-[30px] transition-colors cursor-pointer ${
                lang === "es" ? "bg-[#1c1917] text-white" : "text-[#57534e]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-2 py-1 min-h-[30px] transition-colors cursor-pointer ${
                lang === "en" ? "bg-[#1c1917] text-white" : "text-[#57534e]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1c1917] transition-colors hover:bg-rose-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c] cursor-pointer"
            aria-label={
              isMenuOpen
                ? isEn
                  ? "Close menu"
                  : "Cerrar menú"
                : isEn
                  ? "Open menu"
                  : "Abrir menú"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5 stroke-[1.6]" />
            ) : (
              <Menu className="h-5 w-5 stroke-[1.6]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet full-height scrollable drawer */}
      {isMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#fdfbf9] border-t border-stone-200 max-h-[calc(100dvh-76px)] md:max-h-[calc(100dvh-88px)] overflow-y-auto overscroll-contain px-4 sm:px-6 pb-8 pt-3"
        >
          <nav
            className="flex flex-col divide-y divide-stone-200"
            role="navigation"
            aria-label={isEn ? "Mobile navigation" : "Navegación móvil"}
          >
            {/* Collapsible group: Explore */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenMobileGroup((prev) => (prev === "explore" ? null : "explore"))
                }
                aria-expanded={openMobileGroup === "explore"}
                className="flex w-full min-h-[52px] items-center justify-between text-[16px] font-medium text-[#1c1917] cursor-pointer"
              >
                <span>{isEn ? "Explore" : "Explorar"}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#57534e] transition-transform duration-200 ${
                    openMobileGroup === "explore" ? "rotate-180 text-[#9f1239]" : ""
                  }`}
                />
              </button>
              {openMobileGroup === "explore" && (
                <div className="pb-3 grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {exploreItems.map((item) => (
                    <MenuTile
                      key={item.href}
                      {...item}
                      active={pathname.startsWith(item.href)}
                      onClick={closeMobileMenu}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Collapsible group: Assessments */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenMobileGroup((prev) =>
                    prev === "assessments" ? null : "assessments"
                  )
                }
                aria-expanded={openMobileGroup === "assessments"}
                className="flex w-full min-h-[52px] items-center justify-between text-[16px] font-medium text-[#1c1917] cursor-pointer"
              >
                <span>{isEn ? "Assessments" : "Evaluaciones"}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#57534e] transition-transform duration-200 ${
                    openMobileGroup === "assessments" ? "rotate-180 text-[#9f1239]" : ""
                  }`}
                />
              </button>
              {openMobileGroup === "assessments" && (
                <div className="pb-3 grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {assessmentItems.map((item) => (
                    <MenuTile
                      key={item.href}
                      {...item}
                      active={pathname === item.href}
                      onClick={closeMobileMenu}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Direct link: Science */}
            <Link
              href="/research"
              onClick={closeMobileMenu}
              className={`flex min-h-[52px] items-center justify-between text-[16px] font-medium transition-colors ${
                pathname.startsWith("/research") ? "text-[#9f1239]" : "text-[#1c1917]"
              }`}
            >
              <span>{isEn ? "Science & PubMed" : "Ciencia y PubMed"}</span>
              <ArrowRight className="h-4 w-4 text-[#57534e]" />
            </Link>

            {/* Collapsible group: About */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenMobileGroup((prev) => (prev === "about" ? null : "about"))
                }
                aria-expanded={openMobileGroup === "about"}
                className="flex w-full min-h-[52px] items-center justify-between text-[16px] font-medium text-[#1c1917] cursor-pointer"
              >
                <span>{isEn ? "About & Community" : "Nosotros y comunidad"}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#57534e] transition-transform duration-200 ${
                    openMobileGroup === "about" ? "rotate-180 text-[#9f1239]" : ""
                  }`}
                />
              </button>
              {openMobileGroup === "about" && (
                <div className="pb-3 grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {aboutItems.map((item) => (
                    <MenuTile
                      key={item.href}
                      {...item}
                      active={pathname.startsWith(item.href)}
                      onClick={closeMobileMenu}
                    />
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="pt-5 space-y-2.5 border-t border-stone-200 mt-2">
            {authReady && user ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Link
                  href="/dashboard"
                  onClick={closeMobileMenu}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-4 text-[14px] font-medium text-[#1c1917]"
                >
                  <LayoutDashboard className="h-4 w-4 text-[#9f1239]" />
                  <span>{isEn ? "My Dashboard" : "Mi panel"}</span>
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={closeMobileMenu}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#b42c3c]/35 bg-rose-50 px-4 text-[14px] font-medium text-[#9f1239]"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>{isEn ? "Admin Console" : "Panel Admin"}</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={async () => {
                    closeMobileMenu();
                    await logOut();
                  }}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-stone-100 px-4 text-[13px] font-medium text-[#44403c] sm:col-span-2 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{isEn ? "Sign out" : "Cerrar sesión"}</span>
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={closeMobileMenu}
                className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-5 text-[14px] font-medium text-[#1c1917]"
              >
                <UserIcon className="h-4 w-4 text-[#9f1239]" />
                <span>{isEn ? "Sign in / Create account" : "Iniciar sesión / Crear cuenta"}</span>
              </Link>
            )}

            <Link
              href="/assessment"
              onClick={closeMobileMenu}
              className="flex w-full min-h-[50px] items-center justify-between rounded-full bg-gradient-to-r from-[#b42c3c] to-[#881337] py-2 pl-6 pr-2 text-[14px] font-medium text-white shadow-sm"
            >
              <span>{isEn ? "Start free assessment" : "Iniciar evaluación gratis"}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1c1917]">
                <ArrowRight className="h-4 w-4 stroke-[2]" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}