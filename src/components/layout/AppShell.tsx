"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  CreditCard,
  Database,
  FileCheck2,
  LayoutDashboard,
  Menu,
  Plus,
  Presentation,
  ShieldCheck,
  X,
} from "lucide-react";
import { NegizLogo } from "@/components/shared/NegizLogo";
import { usePortfolioStore } from "@/store/portfolio-store";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { cn } from "@/lib/utils";

const MAIN_NAV = [
  { href: "/", label: "Boshqaruv paneli", icon: LayoutDashboard },
  { href: "/portfel", label: "Shartnomalar portfeli", icon: Briefcase },
  { href: "/indeksatsiya", label: "Indeksatsiya & Dalolatnoma", icon: ShieldCheck },
  { href: "/verify", label: "Hujjat tekshirish", icon: FileCheck2 },
  { href: "/tariflar", label: "Tariflar & B2B API", icon: CreditCard },
];

const MOBILE_NAV = [
  { href: "/", label: "Bosh", icon: LayoutDashboard },
  { href: "/portfel", label: "Portfel", icon: Briefcase },
  { href: "/indeksatsiya", label: "Dalolatnoma", icon: ShieldCheck },
  { href: "/verify", label: "Tekshir", icon: FileCheck2 },
  { href: "/tariflar", label: "Tarif", icon: CreditCard },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hydrated = useHydrated();
  const contractsCount = usePortfolioStore((s) => s.contracts.length);

  useEffect(() => {
    usePortfolioStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#0F1A38]">
      {/* Desktop Left Sidebar */}
      <aside className="no-print fixed inset-y-0 left-0 z-30 hidden w-[256px] flex-col border-r border-[#E2E8F0] bg-white lg:flex">
        <div className="flex h-[68px] items-center justify-between border-b border-[#E2E8F0] px-5">
          <Link
            href="/"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5BFF]"
          >
            <NegizLogo />
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Asosiy navigatsiya">
          <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            B2B Platforma
          </p>
          <div className="space-y-1">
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
                      ? "bg-[#EEF2FF] text-[#2D5BFF] font-semibold"
                      : "text-[#52607A] hover:bg-[#F1F5F9] hover:text-[#0F1A38]"
                  )}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#2D5BFF]"
                    />
                  )}
                  <Icon
                    className={cn(
                      "h-[17px] w-[17px] shrink-0",
                      active ? "text-[#2D5BFF]" : "text-[#64748B]"
                    )}
                  />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="my-5 border-t border-[#E2E8F0]" />

          <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            Shaffoflik & Hujjatlar
          </p>
          <div className="space-y-1">
            <Link
              href="/sources"
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors",
                isActive("/sources")
                  ? "bg-[#EEF2FF] text-[#2D5BFF] font-semibold"
                  : "text-[#52607A] hover:bg-[#F1F5F9] hover:text-[#0F1A38]"
              )}
            >
              <Database className="h-[16px] w-[16px] shrink-0" />
              <span>Ochiq ma’lumot manbalari</span>
            </Link>
            <a
              href="/taqdimot.html"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-[#52607A] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F1A38]"
            >
              <Presentation className="h-[16px] w-[16px] shrink-0" />
              <span>Taqdimot (7 slayd)</span>
            </a>
          </div>
        </nav>

        {/* Sidebar Footer: B2B Pro Status Card */}
        <div className="border-t border-[#E2E8F0] p-3.5">
          <div className="rounded-2xl bg-[#0F1A38] p-4 text-white">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#6E90FF]">IndexGuard Pro · B2B</span>
              <span className="rounded-full bg-[#2D5BFF]/25 px-2 py-0.5 text-[10px] font-semibold text-[#DBE6FF] tabular-nums">
                {hydrated ? `${contractsCount} ta` : "—"}
              </span>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[#CBD5E1]">
              Faol shartnomalar portfelini jonli <strong>cbu.uz</strong> va{" "}
              <strong>stat.uz</strong> bilan himoyalang.
            </p>
            <Link
              href="/tariflar"
              className="mt-3 block rounded-xl bg-[#2D5BFF] px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-[#1E47E0]"
            >
              Tarif va API ga o‘tish
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0F1A38]/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="flex h-full w-[280px] flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-[64px] items-center justify-between border-b border-[#E2E8F0] px-4">
              <NegizLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-[#52607A] hover:bg-[#F1F5F9]"
                aria-label="Menyuni yopish"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {MAIN_NAV.map((item) => {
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
                        ? "bg-[#EEF2FF] text-[#2D5BFF] font-semibold"
                        : "text-[#52607A] hover:bg-[#F1F5F9]"
                    )}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <div className="my-3 border-t border-[#E2E8F0]" />
              <Link
                href="/sources"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#52607A] hover:bg-[#F1F5F9]"
              >
                <Database className="h-[18px] w-[18px] shrink-0" />
                <span>Ochiq ma’lumot manbalari</span>
              </Link>
              <a
                href="/taqdimot.html"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#52607A] hover:bg-[#F1F5F9]"
              >
                <Presentation className="h-[18px] w-[18px] shrink-0" />
                <span>Taqdimot (7 slayd)</span>
              </a>
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-[256px]">
        <header className="no-print sticky top-0 z-20 flex h-[64px] items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:h-[68px]">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-[#E2E8F0] p-2 text-[#0F1A38] hover:bg-[#F1F5F9]"
              aria-label="Menyuni ochish"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link href="/">
              <NegizLogo size="sm" />
            </Link>
          </div>

          <div className="hidden items-center gap-2.5 lg:flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D1FAE5] bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#065F46]">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              JONLI: cbu.uz + siat.stat.uz
            </span>
            <span className="text-xs text-[#64748B]">
              B2B Shartnoma Indeksatsiya va Kriptografik Verifikatsiya
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/indeksatsiya"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2D5BFF] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#1E47E0]"
            >
              <Plus className="h-4 w-4" />
              <span>Yangi dalolatnoma</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-6 pb-24 sm:px-7 sm:py-8 lg:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        className="no-print fixed inset-x-0 bottom-0 z-20 flex h-16 items-center justify-around border-t border-[#E2E8F0] bg-white/95 px-1 backdrop-blur-sm lg:hidden"
        aria-label="Mobil navigatsiya"
      >
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-[10px] font-medium",
                active ? "text-[#2D5BFF] font-semibold" : "text-[#52607A]"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
