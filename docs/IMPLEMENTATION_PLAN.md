# Amalga oshirish rejasi (IMPLEMENTATION_PLAN.md)

## Bosqichlar
1. **Poydevor va dizayn tizimi** — Next.js App Router, TypeScript strict, Tailwind CSS v4, Deep Forest / Emerald / Mint ranglar palitrasi, Inter va Manrope shriftlari, umumiy UI komponentlari.
2. **Tipizatsiyalangan ma’lumotlar va mantiq** — `src/types/`, `src/data/` (12 ta original dars, Safia keysi, 5 bosqichli simulyator, 3 ta Open Data mashqi, 7 ta biznes yo‘nalishi, 10 modulli o‘quv yo‘li), `src/lib/calculations/`, `src/lib/scoring/`, `src/lib/search/`, `src/store/`.
3. **Ilova qobig‘i va navigatsiya** — 240px chap sidebar, 68px header, Ctrl+K / Cmd+K global qidiruv, mobil drawer va pastki navigatsiya.
4. **P0 sahifalar** — Bosh sahifa, Bilimlar kutubxonasi, Safia biznes keysi (YouTube embed + fallback + timestamp), 5 bosqichli Founder Mode simulyatori (jonli moliyaviy kalkulyator + Socratic feedback), Open Data Lab, Business DNA natijalari, Saqlanganlar.
5. **P1 sahifalar** — Biznes yo‘nalishlari katalogi, O‘quv yo‘llari, Sozlamalar (demo rejim va tozalash), Manbalar reyestri.
6. **Tekshiruv va sifat** — Vitest unit testlari (moliya, simulyator, skorlash, qidiruv), `tsc --noEmit`, `eslint`, `next build`.

## Texnik xatarlar va yechimlar
- **YouTube embed bloklanishi / oflayn rejim:** Rasmiy iframe va to‘g‘ridan-to‘g‘ri havola fallback (click-to-load).
- **Rasmiy Open Data API ga ulanmaslik:** Aniq belgilangan `demo` adapter va `docs/DATA_NEEDED.md` orqali keyinchalik CSV/XLSX import qilish.
- **Qayta-qayta bosishda takroriy ball:** Simulyator reducer va store da `decisionId` bo‘yicha idempotent saqlash.
- **Hydration xatolari:** `localStorage` ni `useEffect` / Zustand `skipHydration` + mounted holat orqali xavfsiz o‘qish.
