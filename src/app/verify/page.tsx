"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

interface VerifyResponse {
  valid: boolean;
  reason?: string;
  data?: {
    id: string;
    ts: string;
    cn: string;
    cp: string;
    st: string;
    sd: string;
    cur: string;
    sr: number;
    cr: number;
    src: string;
    cpi: number;
    fxS: number;
    cpiS: number;
    bm: number;
    rm: number;
    oa: number;
    na: number;
    dlt: number;
    pct: number;
  };
}

function fmtUzs(v: number): string {
  return `${Math.round(v).toLocaleString("ru-RU")} so‘m`;
}

function VerifyContent() {
  const searchParams = useSearchParams();
  const d = searchParams.get("d") || "";
  const s = searchParams.get("s") || "";

  const [loading, setLoading] = useState(Boolean(d || s));
  const [result, setResult] = useState<VerifyResponse | null>(null);

  useEffect(() => {
    if (!d && !s) {
      setLoading(false);
      setResult(null);
      return;
    }
    setLoading(true);
    fetch(`/api/annex/verify?d=${encodeURIComponent(d)}&s=${encodeURIComponent(s)}`, {
      cache: "no-store",
    })
      .then((r) => r.json())
      .then((json: VerifyResponse) => setResult(json))
      .catch(() =>
        setResult({
          valid: false,
          reason: "Verifikatsiya serveri bilan bog‘lanib bo‘lmadi.",
        })
      )
      .finally(() => setLoading(false));
  }, [d, s]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F7F1] px-3 py-1 text-xs font-semibold text-[#15805D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            IndexGuard UZ — Mustaqil Verifikatsiya Portali
          </span>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#18201D]">
            Hujjat haqiqiyligini tekshirish
          </h1>
          <p className="mt-1 text-sm text-[#68756F]">
            B2B indeksatsiya dalolatnomasining HMAC-SHA256 kriptografik imzosini serverda tekshiring.
          </p>
        </div>
        <Link
          href="/indeksatsiya"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4E9E5] bg-white px-4 py-2 text-sm font-semibold text-[#18201D] hover:bg-[#F4F6F4]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Orqaga</span>
        </Link>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#E4E9E5] bg-white p-10 text-center text-sm text-[#68756F]">
          Imzo tekshirilmoqda...
        </div>
      ) : !d && !s ? (
        <div className="rounded-2xl border border-[#E4E9E5] bg-white p-8 space-y-3 text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-[#15805D]" />
          <h2 className="font-display text-lg font-bold text-[#18201D]">
            Tekshirish uchun imzolangan havolani oching
          </h2>
          <p className="text-sm text-[#68756F]">
            Avval <strong>Indeksatsiya Qalqon</strong> sahifasida rasmiy dalolatnoma yarating va
            uning verifikatsiya havolasini bosing.
          </p>
          <div className="pt-2">
            <Link
              href="/indeksatsiya"
              className="inline-flex items-center gap-2 rounded-xl bg-[#15805D] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Dalolatnoma yaratishga o‘tish
            </Link>
          </div>
        </div>
      ) : result?.valid && result.data ? (
        <div className="rounded-2xl border-2 border-[#15805D] bg-white p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-[#E9F7F1] p-2.5 text-[#15805D]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[#15805D]">
                HUJJAT HAQIQIY — HMAC-SHA256 TASDIQLANGAN
              </h2>
              <p className="text-sm text-[#68756F] mt-0.5">
                Hujjat ID: <strong>{result.data.id}</strong> • Yaratilgan:{" "}
                {new Date(result.data.ts).toLocaleString("uz-UZ")}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-sm">
            <div className="rounded-xl bg-[#FAFBF9] border border-[#E4E9E5] p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase text-[#68756F]">Shartnoma</p>
              <p><strong>Raqam:</strong> {result.data.cn}</p>
              <p><strong>Kontragent:</strong> {result.data.cp}</p>
              <p><strong>STIR:</strong> {result.data.st}</p>
              <p><strong>Boshlanish sanasi:</strong> {result.data.sd}</p>
            </div>
            <div className="rounded-xl bg-[#FAFBF9] border border-[#E4E9E5] p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase text-[#68756F]">Ochiq ma’lumotlar</p>
              <p>
                <strong>Arxiv {result.data.cur}:</strong> {result.data.sr.toLocaleString("ru-RU")} so‘m
              </p>
              <p>
                <strong>Joriy {result.data.cur}:</strong> {result.data.cr.toLocaleString("ru-RU")} so‘m
              </p>
              <p><strong>stat.uz INI:</strong> {result.data.cpi}% / yil</p>
              <p><strong>Manba:</strong> {result.data.src}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E4E9E5] p-4">
              <p className="text-xs text-[#68756F]">Asl summa</p>
              <p className="mt-1 text-base font-bold tabular-nums">{fmtUzs(result.data.oa)}</p>
            </div>
            <div className="rounded-xl border border-[#E4E9E5] p-4">
              <p className="text-xs text-[#68756F]">Qo‘shimcha</p>
              <p className="mt-1 text-base font-bold tabular-nums text-[#1D4ED8]">
                +{fmtUzs(result.data.dlt)} (+{result.data.pct}%)
              </p>
            </div>
            <div className="rounded-xl border border-[#15805D] bg-[#E9F7F1] p-4">
              <p className="text-xs font-semibold text-[#15805D]">Yangi summa</p>
              <p className="mt-1 text-base font-bold tabular-nums text-[#15805D]">
                {fmtUzs(result.data.na)}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-[#B91C1C] bg-[#FEF2F2] p-6 sm:p-8 space-y-3">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-8 w-8 text-[#B91C1C] shrink-0" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#B91C1C]">
                HUJJAT O‘ZGARTIRILGAN YOKI SOXTALASHTIRILGAN
              </h2>
              <p className="mt-1 text-sm text-[#7F1D1D]">
                {result?.reason || "Imzo tekshiruvdan o‘tmadi."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#E4E9E5] bg-white p-10 text-center text-sm text-[#68756F]">
          Yuklanmoqda...
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
