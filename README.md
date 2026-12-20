# NEGIZ — Interaktiv biznes ta’lim platformasi

**Boshqalarning tajribasi. Sizning qarorlaringiz. Haqiqiy bilim.**

NEGIZ — O‘zbekistondagi yangi boshlayotgan va rivojlanayotgan tadbirkorlar uchun real biznes tajribalari, ochiq ma’lumotlar tahlili va interaktiv qaror qabul qilish mashqlarini birlashtiruvchi ta’lim platformasi.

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
