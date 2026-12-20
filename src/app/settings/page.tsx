"use client";

import { useState } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { FlaskConical, ShieldCheck, Trash2 } from "lucide-react";
import { useProgressStore } from "@/store/progress-store";
import { useSimulationStore } from "@/store/simulation-store";

export default function SettingsPage() {
  const mounted = useHydrated();
  const [resetMessage, setResetMessage] = useState("");

  const preferences = useProgressStore((s) => s.preferences);
  const updatePreferences = useProgressStore((s) => s.updatePreferences);
  const setDemoPersona = useProgressStore((s) => s.setDemoPersona);
  const resetAllProgress = useProgressStore((s) => s.resetAllProgress);
  const clearAllSimulations = useSimulationStore((s) => s.clearAllSimulations);


  const handleReset = () => {
    resetAllProgress();
    clearAllSimulations();
    setResetMessage("Barcha lokal progress va simulyator natijalari tozalandi.");
    setTimeout(() => setResetMessage(""), 4000);
  };

  if (!mounted) {
    return (
      <div className="rounded-2xl border border-[#E4E9E5] bg-white p-8 text-sm text-[#68756F]">
        Yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#18201D]">
          Sozlamalar va maxfiylik
        </h1>
        <p className="mt-1 text-sm text-[#68756F]">
          Profil nomi, namoyish (demo) rejimi va lokal ma’lumotlarni boshqarish.
        </p>
      </div>

      {/* Profile */}
      <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6 space-y-3">
        <h2 className="font-display text-base font-semibold text-[#18201D]">
          Shaxsiy murojaat nomi
        </h2>
        <input
          type="text"
          value={preferences.learnerName}
          onChange={(e) => updatePreferences({ learnerName: e.target.value })}
          placeholder="Ismingiz (ixtiyoriy)"
          className="w-full max-w-sm rounded-xl border border-[#E4E9E5] bg-[#F6F7F5] px-3.5 py-2 text-sm text-[#18201D] focus:border-[#15805D] focus:bg-white focus:outline-none"
        />
        <p className="text-xs text-[#68756F]">
          Bu ism faqat brauzeringizdagi salomlashuv uchun saqlanadi.
        </p>
      </section>

      {/* Demo Persona Toggle */}
      <section className="rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] p-6 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#92400E]">
              <FlaskConical className="h-4 w-4" />
              <h2 className="font-display text-base font-semibold">
                Hakaton namoyish (Demo) profili
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#92400E]/90">
              Yoqilsa, Business DNA va Bosh sahifada namunaviy progress ko‘rsatiladi.
              Haqiqiy o‘quv progressingiz alohida saqlanib qoladi va demo rejimdan
              chiqqaningizda qaytadi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDemoPersona(!preferences.isDemoPersona)}
            className={`shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              preferences.isDemoPersona
                ? "bg-[#92400E] text-white"
                : "border border-[#D97706] bg-white text-[#92400E] hover:bg-[#FEF3C7]"
            }`}
          >
            {preferences.isDemoPersona ? "O‘chirish" : "Yoqish"}
          </button>
        </div>
      </section>

      {/* Privacy Notice */}
      <section className="rounded-2xl border border-[#E4E9E5] bg-white p-6 space-y-2.5">
        <div className="flex items-center gap-2 text-[#103D32]">
          <ShieldCheck className="h-5 w-5 text-[#15805D]" />
          <h2 className="font-display text-base font-semibold">Maxfiylik</h2>
        </div>
        <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#68756F]">
          <li>Ro‘yxatdan o‘tish, pasport, bank yoki STIR ma’lumotlari so‘ralmaydi.</li>
          <li>Moliyaviy kalkulyator qiymatlari faqat brauzeringizda hisoblanadi.</li>
          <li>O‘quv progressi va saqlangan materiallar lokal <code>localStorage</code> da turadi.</li>
          <li>Tashqi YouTube pleyerini ochganingizda YouTube’ga tarmoq so‘rovi yuboriladi.</li>
        </ul>
      </section>

      {/* Reset Progress */}
      <section className="rounded-2xl border border-[#FECACA] bg-white p-6 space-y-3">
        <h2 className="font-display text-base font-semibold text-[#DC462F]">
          Progressni tozalash
        </h2>
        <p className="text-xs text-[#68756F]">
          Demo oldidan yoki qaytadan boshlash uchun barcha saqlangan natijalar,
          belgilar va simulyatsiya tarixini tozalashingiz mumkin.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-xl bg-[#DC462F] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#B93824]"
        >
          <Trash2 className="h-4 w-4" />
          <span>Barcha progressni tozalash</span>
        </button>
        {resetMessage && (
          <p className="text-xs font-medium text-[#15805D]">{resetMessage}</p>
        )}
      </section>
    </div>
  );
}
