# Kerakli rasmiy ochiq ma’lumotlar (DATA_NEEDED.md)

Hozirda MVP da shartli `demo` hududiy ma’lumotlar (Hudud A, Hudud B, Hudud C) ishlatilgan. Real O‘zbekiston ochiq statistikasini ulash uchun quyidagi fayllarni `/data/raw/` papkasiga joylashtiring:

## 1. Hududlar bo‘yicha aholi soni
- **Manba:** [stat.uz](https://stat.uz/) / [siat.stat.uz](https://siat.stat.uz/)
- **Fayl:** `/data/raw/population.xlsx` yoki `population.csv`
- **Kerakli ustunlar:** Hudud nomi, yil, doimiy aholi soni (ming kishi), shahar/qishloq ulushi (%)

## 2. O‘rtacha oylik nominal ish haqi (hududlar kesimida)
- **Manba:** [siat.stat.uz](https://siat.stat.uz/) / [data.egov.uz](https://data.egov.uz/)
- **Fayl:** `/data/raw/wages.xlsx` yoki `wages.csv`
- **Kerakli ustunlar:** Hudud nomi, davr (yil/chorak), o‘rtacha ish haqi (ming so‘m), o‘tgan yilga nisbatan o‘sish (%)

## 3. Faoliyat ko‘rsatayotgan korxona va tashkilotlar soni
- **Manba:** [siat.stat.uz](https://siat.stat.uz/)
- **Fayl:** `/data/raw/enterprises.xlsx` yoki `enterprises.csv`
- **Kerakli ustunlar:** Hudud nomi, iqtisodiy faoliyat turi (OKED / umumiy ovqatlanish va savdo), faol korxonalar soni, davr

## 4. Iste’mol narxlari indeksi (inflyatsiya)
- **Manba:** [stat.uz](https://stat.uz/) / [cbu.uz](https://cbu.uz/)
- **Fayl:** `/data/raw/inflation.xlsx` yoki `inflation.csv`
- **Kerakli ustunlar:** Davr (yil/oy), umumiy INI (%), oziq-ovqat mahsulotlari INI (%)

## 5. Manbalar manifesti
`/data/raw/sources.md` fayliga har bir faylning aniq URL manzili, yuklab olingan sanasi va o‘lchov birligini yozing.
