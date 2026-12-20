"use client";

import { useEffect, useState } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Bookmark,
  Briefcase,
  Compass,
  Database,
  FileCheck2,
  FlaskConical,
  Home,
  Menu,
  Route,
  Search,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react";
import { NegizLogo } from "@/components/shared/NegizLogo";
import { CommandSearch } from "@/components/layout/CommandSearch";
import { useProgressStore } from "@/store/progress-store";
import { useSimulationStore } from "@/store/simulation-store";
import { CONTENT_ITEMS } from "@/data/content";
import { DATA_CHALLENGES } from "@/data/datasets";
import { SAFIA_FOUNDER_SIMULATION } from "@/data/simulations/safia-founder";
import { cn } from "@/lib/utils";

const MAIN_NAV = [
  { href: "/", label: "Bosh sahifa", icon: Home },
  { href: "/indeksatsiya", label: "Indeksatsiya Qalqon", icon: ShieldCheck },
  { href: "/verify", label: "Hujjat tekshirish", icon: FileCheck2 },
  { href: "/library", label: "Kutubxona", icon: BookOpen },
  { href: "/cases", label: "Real keyslar", icon: Briefcase },
  { href: "/practice", label: "Amaliyot", icon: FlaskConical },
  { href: "/data-lab", label: "Open Data Lab", icon: Database },
  { href: "/results", label: "Natijalarim", icon: BarChart3 },
];

const SECONDARY_NAV = [
  { href: "/businesses", label: "Biznes yo‘nalishlari", icon: Compass },
  { href: "/learning-paths", label: "O‘quv yo‘llari", icon: Route },
  { href: "/saved", label: "Saqlanganlar", icon: Bookmark },
  { href: "/sources", label: "Manbalar reyestri", icon: FileCheck2 },
  { href: "/settings", label: "Sozlamalar", icon: Settings },
];

const MOBILE_BOTTOM_NAV = [
  { href: "/", label: "Asosiy", icon: Home },
  { href: "/indeksatsiya", label: "Qalqon", icon: ShieldCheck },
  { href: "/verify", label: "Tekshir", icon: FileCheck2 },
  { href: "/data-lab", label: "Ma’lumot", icon: Database },
  { href: "/results", label: "Natija", icon: BarChart3 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hydrated = useHydrated();

  const isDemoPersona = useProgressStore((s) => s.preferences.isDemoPersona);
  const setDemoPersona = useProgressStore((s) => s.setDemoPersona);
  const bookmarkCount = useProgressStore((s) => s.bookmarks.length);
  const completedContentCount = useProgressStore((s) => s.completedContentIds.length);
  const completedChallengesCount = useProgressStore((s) => s.completedChallenges.length);
  const simDecisionsCount = useSimulationStore(
    (s) => s.attempts[SAFIA_FOUNDER_SIMULATION.id]?.decisions.length ?? 0
  );

  useEffect(() => {
    useProgressStore.persist.rehydrate();
    useSimulationStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const totalUnits =
    CONTENT_ITEMS.length + SAFIA_FOUNDER_SIMULATION.steps.length + DATA_CHALLENGES.length;
  const doneUnits = hydrated
    ? completedContentCount + simDecisionsCount + completedChallengesCount
    : 0;
  const progressPercent = Math.min(100, Math.round((doneUnits / totalUnits) * 100));

  return (
    <div className="min-h-screen bg-[#F4F6F4] text-[#161D1A]">
      {/* Desktop Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#E1E7E3] bg-white lg:flex">
        <div className="flex h-[68px] items-center justify-between border-b border-[#E1E7E3] px-5">
          <Link href="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15805D] rounded-lg">
            <NegizLogo />
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Asosiy navigatsiya">
          <div className="space-y-0.5">
            {MAIN_NAV.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-colors",
                    active
                      ? "bg-[#DCF5E8]/80 text-[#103D32] font-semibold"
                      : "text-[#5E6C66] hover:bg-[#F4F6F4] hover:text-[#161D1A]"
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#15805D]"
                    />
                  )}
                  <Icon
                    className={cn(
                      "h-[17px] w-[17px] shrink-0",
                      active ? "text-[#15805D]" : "text-[#7A8781]"
                    )}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="my-4 border-t border-[#E1E7E3]" />

          <div className="space-y-0.5">
            <p className="px-3 pb-1.5 text-[11px] font-medium text-[#7A8781]">
              Bo‘limlar
            </p>
            {SECONDARY_NAV.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors",
                    active
                      ? "bg-[#DCF5E8]/80 text-[#103D32] font-semibold"
                      : "text-[#5E6C66] hover:bg-[#F4F6F4] hover:text-[#161D1A]"
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-[#15805D]"
                    />
                  )}
                  <span className="flex items-center gap-3">
                    <Icon
                      className={cn(
                        "h-[16px] w-[16px] shrink-0",
                        active ? "text-[#15805D]" : "text-[#7A8781]"
                      )}
                    />
                    <span>{item.label}</span>
                  </span>
                  {hydrated && item.href === "/saved" && bookmarkCount > 0 ? (
                    <span className="rounded-md bg-[#E1E7E3] px-1.5 py-0.5 text-[11px] font-semibold text-[#161D1A] tabular-nums">
                      {bookmarkCount}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Live Learning Progress Footer */}
        <div className="border-t border-[#E1E7E3] p-3.5">
          <Link
            href="/results"
            className="block rounded-xl bg-[#F4F6F4] p-3.5 transition-colors hover:bg-[#EDF1ED]"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#103D32]">O‘quv progressi</span>
              <span className="font-bold text-[#15805D] tabular-nums">
                {progressPercent}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DDE4DF]">
              <div
                className="h-full rounded-full bg-[#15805D] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] leading-snug text-[#5E6C66] tabular-nums">
              {doneUnits} / {totalUnits} ta dars va mashq. Ro‘yxatdan o‘tish shart emas.
            </p>
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0B2B23]/35 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="flex h-full w-[276px] flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-[64px] items-center justify-between border-b border-[#E1E7E3] px-4">
              <NegizLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-[#5E6C66] hover:bg-[#F4F6F4]"
                aria-label="Menyuni yopish"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
              {[...MAIN_NAV, ...SECONDARY_NAV].map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
                      active
                        ? "bg-[#DCF5E8] text-[#103D32] font-semibold"
                        : "text-[#5E6C66] hover:bg-[#F4F6F4] hover:text-[#161D1A]"
                    )}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-[248px]">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-20 flex h-[64px] items-center justify-between gap-3 border-b border-[#E1E7E3] bg-[#FFFFFF]/90 px-4 backdrop-blur-md sm:px-6 lg:h-[68px]">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-[#E1E7E3] p-2 text-[#161D1A] hover:bg-[#F4F6F4]"
              aria-label="Menyuni ochish"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/" className="sm:block">
              <NegizLogo size="sm" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex flex-1 max-w-lg items-center gap-2.5 rounded-xl border border-[#E1E7E3] bg-[#F4F6F4]/80 px-3.5 py-2 text-left text-[13.5px] text-[#5E6C66] transition-colors hover:border-[#B7CFC3] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15805D]"
          >
            <Search className="h-4 w-4 shrink-0 text-[#7A8781]" />
            <span className="truncate">Bilim, keys yoki muammoni qidiring...</span>
            <kbd className="ml-auto hidden rounded-md border border-[#DDE4DF] bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#5E6C66] sm:inline-block">
              Ctrl K
            </kbd>
          </button>

          <div className="flex items-center gap-2">
            <span className="hidden rounded-lg bg-[#EDF1ED] px-2.5 py-1 text-xs font-semibold text-[#103D32] sm:inline-flex">
              UZ
            </span>
            <Link
              href="/settings"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E1E7E3] bg-white text-xs font-bold text-[#103D32] transition-colors hover:border-[#15805D] hover:bg-[#DCF5E8]/60"
              title="Profil va sozlamalar"
            >
              {hydrated && isDemoPersona ? "DM" : "N"}
            </Link>
          </div>
        </header>

        {/* Demo Persona Notice */}
        {hydrated && isDemoPersona && (
          <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[#FCD34D] bg-[#FFFBEB] px-4 py-2 text-xs text-[#92400E] sm:px-6">
            <span>
              <strong>Demo profil yoqilgan:</strong> Hozir ko‘rsatilayotgan progress namoyish uchun namuna ma’lumotlardir.
            </span>
            <button
              type="button"
              onClick={() => setDemoPersona(false)}
              className="rounded-lg border border-[#D97706]/40 bg-white px-2.5 py-1 font-medium text-[#92400E] hover:bg-[#FEF3C7]"
            >
              Demo rejimdan chiqish
            </button>
          </div>
        )}

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 pb-24 sm:px-7 sm:py-8 lg:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        className="no-print fixed inset-x-0 bottom-0 z-20 flex h-16 items-center justify-around border-t border-[#E1E7E3] bg-white/95 px-1 backdrop-blur-sm lg:hidden"
        aria-label="Mobil navigatsiya"
      >
        {MOBILE_BOTTOM_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-[10px] font-medium",
                active ? "text-[#15805D] font-semibold" : "text-[#5E6C66]"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
