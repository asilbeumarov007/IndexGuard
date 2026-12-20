"use client";

import { useState } from "react";
import { CheckCircle2, Code2, Copy, Send } from "lucide-react";

const PLANS = [
  {
    id: "start",
    name: "Start",
    price: "0 so‘m",
    period: "/ oy",
    desc: "Yangi tadbirkorlar va bir martalik hisob-kitob uchun.",
    features: [
      "3 tagacha faol shartnoma",
      "Jonli cbu.uz & siat.stat.uz hisob",
      "Ochiq /verify tekshiruv portali",
    ],
    highlight: false,
  },
  {
    id: "pro",
    name: "Biznes Pro",
    price: "290 000 so‘m",
    period: "/ oy",
    desc: "Importchi, distribyutor va qurilish MChJ’lar uchun asosiy tarif.",
    features: [
      "Cheksiz shartnomalar portfeli",
      "HMAC-SHA256 imzoli PDF dalolatnomalar",
      "CFO CSV eksport (Excel / 1C)",
      "Shartnoma 4.3-yuridik band shabloni",
      "Telegram kurs alerti (pilot)",
    ],
    highlight: true,
  },
  {
    id: "enterprise",
    name: "Enterprise / API",
    price: "790 000 so‘m",
    period: "/ oy",
    desc: "Buxgalteriya autsorsing, 1C, Didox va Faktura.uz integratorlari uchun.",
    features: [
      "REST API kalit (/cbu, /sign, /verify)",
      "Shaxsiy HMAC imzo kaliti va domen",
      "SLA va texnik jamoa qo‘llab-quvvatlovi",
      "Ko‘p foydalanuvchili tashkilot kabineti",
    ],
    highlight: false,
  },
];

const CURL_SIGN = `curl -X POST https://index-guard-delta.vercel.app/api/annex/sign \\
  -H "Content-Type: application/json" \\
  -d '{
    "contractNumber": "SH-2025/402",
    "counterpartyName": "Tashkent Build Trade MChJ",
    "counterpartyStir": "305841920",
    "contractAmountUzs": 1000000000,
    "startDate": "2025-12-19",
    "baseMarginPct": 18,
    "currency": "CNY",
    "fxSharePct": 60,
    "localCpiSharePct": 40
  }'`;

export default function TariflarPage() {
  const [contractCount, setContractCount] = useState(12);
  const [avgAmountMln, setAvgAmountMln] = useState(400);
  const [copiedCurl, setCopiedCurl] = useState(false);

  // Lead form
  const [company, setCompany] = useState("");
  const [stir, setStir] = useState("");
  const [contact, setContact] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("Biznes Pro");
  const [submitted, setSubmitted] = useState(false);
  const [leadLoading, setLeadLoading] = useState(false);
  const [leadTgNote, setLeadTgNote] = useState<string | null>(null);

  // Conservative 3% average margin saved across portfolio per year
  const annualPortfolioUzs = contractCount * avgAmountMln * 1_000_000;
  const estAnnualSavedUzs = Math.round(annualPortfolioUzs * 0.03);
  const annualPlanCostUzs = 290_000 * 12;
  const roiMultiplier = Math.max(1, Math.round(estAnnualSavedUzs / annualPlanCostUzs));

  const copyCurl = async () => {
    await navigator.clipboard.writeText(CURL_SIGN);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 1800);
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !contact.trim()) return;
    setLeadLoading(true);
    setLeadTgNote(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: company.trim(),
          stir: stir.trim(),
          contact: contact.trim(),
          plan: selectedPlan,
        }),
      });
      const json = await res.json();
      setSubmitted(true);
      if (json.telegramSent) {
        setLeadTgNote(`Ariza @${json.botUsername} orqali jamoaga darhol yuborildi!`);
      } else if (json.needsStart) {
        setLeadTgNote(`Telegramda @${json.botUsername} botiga /start bosilsa, arizalar avtomatik tushadi.`);
      }
    } catch {
      setSubmitted(true);
      setLeadTgNote("Ariza qabul qilindi.");
    } finally {
      setLeadLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-bold text-[#2D5BFF]">
          B2B Monetizatsiya &amp; Integratsiya
        </span>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1A38]">
          Tariflar, ROI Kalkulyator va B2B API
        </h1>
        <p className="mt-1 text-sm text-[#52607A]">
          Bitta saqlangan import shartnomasi yillik obuna narxini 20–50 barobar qoplaydi
        </p>
      </div>

      {/* Interactive ROI Calculator */}
      <section className="rounded-2xl bg-[#0F1A38] p-6 sm:p-8 text-white">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-xl font-bold">
              Kompaniyangiz uchun yillik foyda (ROI) kalkulyatori
            </h2>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-[#CBD5E1]">Faol B2B shartnomalar soni (yiliga)</span>
                <span className="text-white tabular-nums">{contractCount} ta</span>
              </div>
              <input
                type="range"
                min={1}
                max={100}
                value={contractCount}
                onChange={(e) => setContractCount(Number(e.target.value))}
                className="w-full accent-[#2D5BFF]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-[#CBD5E1]">O‘rtacha shartnoma summasi</span>
                <span className="text-white tabular-nums">{avgAmountMln} mln so‘m</span>
              </div>
              <input
                type="range"
                min={50}
                max={2000}
                step={50}
                value={avgAmountMln}
                onChange={(e) => setAvgAmountMln(Number(e.target.value))}
                className="w-full accent-[#2D5BFF]"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#283E7A] bg-[#192954] p-5 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[#94A3C4]">Saqlanishi mumkin (3% konservativ):</span>
                <strong className="text-xl font-extrabold text-[#10B981] tabular-nums">
                  {Math.round(estAnnualSavedUzs / 1_000_000)} mln so‘m
                </strong>
              </div>
              <div className="flex items-baseline justify-between text-xs">
                <span className="text-[#94A3C4]">Biznes Pro yillik narxi:</span>
                <span className="font-semibold text-white tabular-nums">3,48 mln so‘m</span>
              </div>
              <div className="border-t border-[#283E7A] pt-3 flex items-center justify-between">
                <span className="text-sm font-bold text-white">Kutilayotgan ROI:</span>
                <span className="rounded-xl bg-[#2D5BFF] px-3.5 py-1 text-lg font-extrabold text-white tabular-nums">
                  {roiMultiplier}x
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="grid gap-5 md:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`flex flex-col justify-between rounded-2xl p-6 ${
              plan.highlight
                ? "border-2 border-[#2D5BFF] bg-white shadow-sm"
                : "border border-[#E2E8F0] bg-white"
            }`}
          >
            <div>
              {plan.highlight && (
                <span className="inline-block rounded-full bg-[#2D5BFF] px-3 py-0.5 text-[10px] font-bold uppercase text-white mb-2">
                  Eng ko‘p tanlanadi
                </span>
              )}
              <h3 className="font-display text-lg font-bold text-[#0F1A38]">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-display text-3xl font-extrabold text-[#0F1A38] tabular-nums">
                  {plan.price}
                </span>
                <span className="text-xs text-[#64748B]">{plan.period}</span>
              </div>
              <p className="mt-2 text-xs text-[#52607A]">{plan.desc}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#0F1A38]">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10966B] mt-0.5" />
                    <span className="text-xs sm:text-[13px]">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedPlan(plan.name);
                document.getElementById("pilot-form")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`mt-6 w-full rounded-xl py-2.5 text-sm font-semibold transition ${
                plan.highlight
                  ? "bg-[#2D5BFF] text-white hover:bg-[#1E47E0]"
                  : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F1A38] hover:bg-[#EEF2FF]"
              }`}
            >
              {plan.name} uchun ariza qoldirish
            </button>
          </div>
        ))}
      </section>

      {/* Developer API Block */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Code2 className="h-5 w-5 text-[#2D5BFF]" />
            <h2 className="font-display text-lg font-bold text-[#0F1A38]">
              1C / Didox / ERP integratsiyasi uchun REST API
            </h2>
          </div>
          <button
            type="button"
            onClick={copyCurl}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#0F1A38] hover:bg-[#F1F5F9]"
          >
            <Copy className="h-3.5 w-3.5" />
            <span>{copiedCurl ? "Nusxalandi!" : "curl nusxalash"}</span>
          </button>
        </div>

        <pre className="overflow-x-auto rounded-xl bg-[#0F1A38] p-4 text-xs leading-relaxed text-[#E2E8F0] font-mono">
          {CURL_SIGN}
        </pre>

        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3">
            <code className="font-bold text-[#2D5BFF]">GET /api/opendata/cbu</code>
            <p className="mt-1 text-[#52607A]">Jonli va arxiv CBU kurslari + stat.uz INI.</p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3">
            <code className="font-bold text-[#2D5BFF]">POST /api/annex/sign</code>
            <p className="mt-1 text-[#52607A]">Hisoblash va HMAC-SHA256 imzolash.</p>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3">
            <code className="font-bold text-[#2D5BFF]">GET /api/annex/verify</code>
            <p className="mt-1 text-[#52607A]">Mustaqil kriptografik tekshiruv.</p>
          </div>
        </div>
      </section>

      {/* Pilot Request Form */}
      <section
        id="pilot-form"
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4"
      >
        <h2 className="font-display text-lg font-bold text-[#0F1A38]">
          B2B Pilot ulanish arizasi ({selectedPlan})
        </h2>

        {submitted ? (
          <div className="rounded-xl border border-[#10966B]/30 bg-[#ECFDF5] p-4 text-sm text-[#065F46] space-y-1">
            <p className="font-bold">✅ Arizangiz qabul qilindi!</p>
            <p className="text-xs">
              Kompaniya: <strong>{company}</strong> · STIR: {stir || "kiritilmagan"} · Tarif:{" "}
              <strong>{selectedPlan}</strong> · Aloqa: <strong>{contact}</strong>
            </p>
            {leadTgNote && <p className="text-xs font-semibold pt-1">{leadTgNote}</p>}
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 text-xs font-bold underline"
            >
              Yana ariza qoldirish
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitLead} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              required
              placeholder="Kompaniya nomi (MChJ)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm focus:border-[#2D5BFF] focus:outline-none"
            />
            <input
              placeholder="STIR (ixtiyoriy)"
              value={stir}
              onChange={(e) => setStir(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm tabular-nums focus:border-[#2D5BFF] focus:outline-none"
            />
            <input
              required
              placeholder="Telefon yoki @telegram"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] px-3.5 py-2.5 text-sm focus:border-[#2D5BFF] focus:outline-none"
            />
            <button
              type="submit"
              disabled={leadLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1A38] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2D5BFF] disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{leadLoading ? "Yuborilmoqda..." : "Pilot ulanishni so‘rash"}</span>
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
