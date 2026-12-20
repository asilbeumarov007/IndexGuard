# IndexGuard UZ — B2B Shartnoma Indeksatsiya va Verifikatsiya Qalqoni

**Jonli cbu.uz kursi. Rasmiy stat.uz INI. Kriptografik isbot.**

IndexGuard UZ — O‘zbekistondagi B2B shartnomalar marjasini rasmiy **Markaziy Bank (`cbu.uz`)** arxiv/jonli valyuta kurslari va **Statistika agentligi (`siat.stat.uz`)** inflyatsiya indeksi (INI 9.8%) orqali himoyalovchi hamda **HMAC-SHA256 imzoli, `/verify` havolali** rasmiy dalolatnoma yaratuvchi platforma.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:3000` manzilini oching.

## Tekshirish buyruqlari

```bash
npm run typecheck   # TypeScript tekshiruvi
npm run lint        # ESLint tekshiruvi
npm test            # Vitest unit testlar
npm run build       # Production build
```

## Texnologiyalar
- Next.js App Router, React, TypeScript (strict)
- Tailwind CSS v4
- Lucide React, Recharts, Motion
- Zustand (`localStorage` bilan), Zod
- Vitest

## Ma’lumotlar halolligi
- Simulyatsiya raqamlari real kompaniyalarning moliyaviy hisoboti emas.
- Tekshirilmagan podkast eslatmalari va taymstemlar `pending_verification` holati bilan belgilangan.
- Open Data Lab da rasmiy `/data/raw/` fayllari yuklanmaguncha aniq belgilangan `demo` hududiy ma’lumotlar ishlatiladi. Tafsilotlar: [docs/DATA_NEEDED.md](docs/DATA_NEEDED.md).
