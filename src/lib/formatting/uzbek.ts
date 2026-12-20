import type { ContentType, Difficulty, SourceStatus } from "@/types/content";

export function formatNumber(value: number, maximumFractionDigits = 0): string {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("uz-UZ", {
    maximumFractionDigits,
  })
    .format(value)
    .replace(/,/g, " ");
}

export function formatUzs(amount: number): string {
  if (!Number.isFinite(amount)) return "—";
  const rounded = Math.round(amount);
  return `${formatNumber(rounded)} so‘m`;
}

export function formatMillionUzs(millions: number): string {
  if (!Number.isFinite(millions)) return "—";
  return `${formatNumber(millions, 1)} mln so‘m`;
}

export function formatPercent(value: number | null, digits = 1): string {
  if (value === null || !Number.isFinite(value)) return "—";
  return `${value.toFixed(digits)}%`;
}

export const SOURCE_STATUS_META: Record<
  SourceStatus,
  { label: string; description: string; className: string }
> = {
  official: {
    label: "Rasmiy manba",
    description: "Rasmiy davlat yoki institutsional nashrdan olingan ma’lumot.",
    className: "bg-[#EBF2FF] text-[#1D4ED8] border-[#C7DAFF]",
  },
  verified: {
    label: "Manba tekshirilgan",
    description: "Ko‘rsatilgan birlamchi manba bilan solishtirib tekshirilgan.",
    className: "bg-[#DCF5E8] text-[#103D32] border-[#B6E6CD]",
  },
  author_statement: {
    label: "Muallif bayonoti",
    description: "Podkast yoki maqola muallifining o‘z so‘zlariga asoslangan.",
    className: "bg-[#F3F4F6] text-[#374151] border-[#E5E7EB]",
  },
  pending_verification: {
    label: "Tekshirish kutilmoqda",
    description: "Foydalanuvchi eslatmasi; mustaqil manba bilan hali tasdiqlanmagan.",
    className: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
  },
  derived: {
    label: "Hisobiy ko‘rsatkich",
    description: "Kiritilgan parametrlar asosida formula orqali hisoblangan.",
    className: "bg-[#EEF2F6] text-[#334155] border-[#CBD5E1]",
  },
  educational: {
    label: "O‘quv ma’lumoti",
    description: "Ta’lim uchun yaratilgan shartli model yoki original tushuntirish.",
    className: "bg-[#DCF5E8] text-[#15805D] border-[#B6E6CD]",
  },
  demo: {
    label: "Demo ma’lumot",
    description: "Namoyish uchun shartli ma’lumot. Real rasmiy statistika emas.",
    className: "bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]",
  },
};

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  podcast: "Podcast",
  telegram: "Telegram",
  maqola: "Maqola",
  intervyu: "Intervyu",
  biznes_keys: "Biznes keys",
  tadqiqot: "Tadqiqot",
  dars: "Dars",
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  boshlangich: "Boshlang‘ich",
  orta: "O‘rta",
  yuqori: "Yuqori",
};
