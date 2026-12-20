import type { ContentSource } from "@/types/content";

export const CONTENT_SOURCES: ContentSource[] = [
  {
    id: "negiz-editorial",
    name: "NEGIZ o‘quv tahririyati",
    platform: "NEGIZ",
    status: "educational",
    notes: "Platforma uchun mustaqil tayyorlangan asl o‘zbek tilidagi o‘quv materiallari.",
  },
  {
    id: "safia-youtube",
    name: "YouTube — Safia podkasti (XAnefWoFk98)",
    url: "https://www.youtube.com/watch?v=XAnefWoFk98",
    platform: "YouTube",
    status: "pending_verification",
    notes:
      "Foydalanuvchi taqdim etgan rasmiy YouTube havolasi. Video ichidagi ishchi eslatmalar va taymstemlar mustaqil tekshirilishi kutilmoqda.",
  },
  {
    id: "negiz-open-data-demo",
    name: "NEGIZ Open Data Demo to‘plami",
    platform: "Stat.uz",
    status: "demo",
    notes:
      "Haqiqiy davlat CSV/XLSX fayllari yuklanmaguncha o‘quv maqsadida ishlatilayotgan shartli hududiy to‘plam (Hudud A, B, C).",
  },
];
