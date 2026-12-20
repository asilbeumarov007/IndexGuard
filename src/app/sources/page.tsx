import { CheckCircle2, Database, ExternalLink, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";

const SOURCES = [
  {
    name: "O‘zbekiston Respublikasi Markaziy Banki — Jonli API",
    url: "https://cbu.uz/uz/arkhiv-kursov-valyut/json/",
    role: "USD, CNY, EUR, TRY, RUB valyutalarining bugungi rasmiy kurslari va kunlik farqi (Diff).",
    update: "Har ish kuni (10 daqiqalik server keshi + zaxira snapshot).",
  },
  {
    name: "O‘zbekiston Respublikasi Markaziy Banki — Arxiv API",
    url: "https://cbu.uz/uz/arkhiv-kursov-valyut/json/all/",
    role: "Har bir B2B shartnoma tuzilgan sanadagi rasmiy arxiv kursini avtomatik olish (/YYYY-MM-DD/).",
    update: "Tarixiy o‘zgarmas rasmiy arxiv.",
  },
  {
    name: "Statistika agentligi (SIAT) & Ochiq Ma’lumotlar Portali",
    url: "https://siat.stat.uz",
    role: "Yillik iste’mol narxlari indeksi (INI 9.8%), ishlab chiqaruvchilar narxlari indeksi (PPI 8.6%) va 10 ta hudud bo‘yicha o‘rtacha oylik ish haqi.",
    update: "Har oy / chorak rasmiy yangilanadi (data.egov.uz bilan sinxron).",
  },
];

export default function SourcesPage() {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-bold text-[#2D5BFF]">
          <Database className="h-3.5 w-3.5" />
          Ma’lumotlar Halolligi va Metodologiya
        </span>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1A38]">
          Ochiq ma’lumot manbalari va kriptografik himoya
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-[#52607A]">
          IndexGuard barcha hisob-kitoblarni hech qanday AI taxminisiz, faqat rasmiy davlat ochiq API
          va tasdiqlangan deterministik formulalar asosida bajaradi.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {SOURCES.map((s) => (
          <div
            key={s.name}
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5"
          >
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-semibold text-[#065F46]">
                <CheckCircle2 className="h-3 w-3" /> Rasmiy manba
              </span>
              <h2 className="mt-3 font-display text-base font-bold text-[#0F1A38]">{s.name}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[#52607A]">{s.role}</p>
              <p className="mt-2 text-[11px] font-medium text-[#64748B]">Yangilanish: {s.update}</p>
            </div>
            <a
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2D5BFF] hover:underline"
            >
              <span>Manbani ochish</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-[#0F1A38] p-6 text-white space-y-4">
        <div className="flex items-center gap-2 text-[#6E90FF]">
          <Lock className="h-5 w-5" />
          <h2 className="font-display text-lg font-bold text-white">
            Kriptografik yaxlitlik (HMAC-SHA256)
          </h2>
        </div>
        <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-3xl">
          Har bir yaratilgan Qo‘shimcha kelishuv serverda <code>POST /api/annex/sign</code> orqali
          maxfiy kalit bilan <strong>HMAC-SHA256</strong> algoritmida imzolanadi. Verifikatsiya
          havolasi (<code>/verify?d=...&amp;s=...</code>) tekshirilganda Node.js{" "}
          <code>timingSafeEqual</code> funksiyasi ishlaydi — agar shartnoma summasi, sana yoki kursning
          bitta belgisi o‘zgartirilsa, portal hujjatni darhol <strong>soxtalashtirilgan</strong> deb
          bloklaydi.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/indeksatsiya"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2D5BFF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E47E0]"
          >
            <ShieldCheck className="h-4 w-4" />
            Dalolatnoma yaratish
          </Link>
          <a
            href="/api/opendata/cbu"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Jonli API JSON ko‘rish
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
