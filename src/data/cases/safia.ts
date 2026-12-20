import type { BusinessCase } from "@/types/content";

export const SAFIA_CASE: BusinessCase = {
  id: "case-safia",
  slug: "safia",
  title: "Safia: oilaviy biznesdan yirik tarmoqqacha",
  subtitle:
    "Ishlab chiqarish, jarayonlarni standartlashtirish, xodimlarni rivojlantirish va biznesni masshtablash tajribasi.",
  companyName: "Safia",
  industry: "HoReCa / Qandolatchilik",
  readingTimeMinutes: 12,
  decisionCount: 5,
  difficulty: "orta",
  sourceStatus: "pending_verification",
  youtubeUrl: "https://www.youtube.com/watch?v=XAnefWoFk98",
  youtubeVideoId: "XAnefWoFk98",
  disclaimer:
    "Muhim eslatma: Ushbu sahifadagi miqdoriy eslatmalar va taymstemlar loyiha egasi taqdim etgan ishchi qaydlar bo‘lib, mustaqil manba bilan hali tasdiqlanmagan («Tekshirish kutilmoqda»). NEGIZ Safia kompaniyasi bilan rasmiy hamkorlik yoki ma’qullash da’vosini bildirmaydi.",
  overview:
    "Ushbu keys o‘zbek qandolatchilik bozorida kengayib borgan biznes tajribasidan ilhomlanib, kichik va o‘rta biznes egalari uchun tizimli saboqlarni ajratib ko‘rsatadi. Asosiy e’tibor markazlashtirilgan ishlab chiqarish, standartlashtirish, ichki kadrlar tayyorlash va sifat nazoratiga qaratilgan.",
  businessModel:
    "Mahsulotlarni yagona markazlashgan fabrikada tayyorlab, tarmoqlangan chakana savdo nuqtalari orqali mijozlarga yetkazish modeli. Bu yondashuv har bir filialda alohida to‘liq oshxona ushlab turish xarajatini kamaytirishga va retsept bir xilligini saqlashga xizmat qiladi.",
  production:
    "Ishlab chiqarishni kengaytirishda «tor joy»larni (bottleneck) vaqtida aniqlash muhim. Avtomatlashtirish, xomashyo oqimini tartibga solish va bosqichma-bosqich sifat nazorati tarmoq kattalashgani sari hal qiluvchi rol o‘ynaydi.",
  people:
    "Tarmoq o‘sgani sari faqat tayyor mutaxassislarga tayanish qiyinlashadi. Shu sababli ichki o‘qitish tizimi, aniq vazifa taqsimoti va yangi xodimlarni moslashtirish (onboarding) sifat barqarorligining asosiga aylanadi.",
  marketing:
    "Oziq-ovqat va qandolatchilik sohasida eng kuchli marketing — barqaror sifat va qulay joylashuvdir. Takroriy xarid va og‘zaki tavsiya yangi reklama kampaniyasidan ko‘ra uzoqroq ishlaydi.",
  strategy:
    "Kengayishdan oldin asosiy operatsion jarayonlarni standartlashtirish, logistika zanjirini mustahkamlash va doimiy takomillashtirish (Kayzen) madaniyatini yo‘lga qo‘yish uzoq muddatli barqarorlikni oshiradi.",
  metrics: [
    {
      id: "m-employees",
      label: "Jami xodimlar (eslatma)",
      value: "~5 500",
      explanation: "Taqdim etilgan ishchi qaydlardagi taxminiy ko‘rsatkich.",
      sourceStatus: "pending_verification",
      timestamp: "00:42",
      timestampSeconds: 42,
    },
    {
      id: "m-stores",
      label: "Filiallar soni (eslatma)",
      value: "~180",
      explanation: "Taqdim etilgan ishchi qaydlardagi taxminiy ko‘rsatkich.",
      sourceStatus: "pending_verification",
      timestamp: "09:13",
      timestampSeconds: 553,
    },
    {
      id: "m-factory-staff",
      label: "Fabrika xodimlari (eslatma)",
      value: "~2 500",
      explanation: "Markazlashgan ishlab chiqarishga oid ishchi eslatma.",
      sourceStatus: "pending_verification",
      timestamp: "20:30",
      timestampSeconds: 1230,
    },
    {
      id: "m-factory-area",
      label: "Fabrika maydoni (eslatma)",
      value: "~22 000 m²",
      explanation: "Ishlab chiqarish maydoni bo‘yicha dastlabki qayd.",
      sourceStatus: "pending_verification",
      timestamp: "20:30",
      timestampSeconds: 1230,
    },
    {
      id: "m-products",
      label: "Mahsulot turlari (eslatma)",
      value: "400–500",
      explanation: "Assortiment ko‘lamiga oid ishchi eslatma.",
      sourceStatus: "pending_verification",
      timestamp: "49:45",
      timestampSeconds: 2985,
    },
  ],
  timeline: [
    {
      id: "t-1",
      phase: "1-bosqich",
      title: "Oilaviy boshlanish va dastlabki talab",
      description:
        "Kichik hajmda sifatli mahsulot ishlab chiqarish va mahalliy mijozlar ishonchini qozonish.",
      sourceStatus: "educational",
    },
    {
      id: "t-2",
      phase: "2-bosqich",
      title: "Filiallar va markazlashgan ishlab chiqarish",
      description:
        "Talab oshishi bilan ishlab chiqarishni yagona markazda jamlash va savdo nuqtalariga yetkazib berish tizimiga o‘tish.",
      sourceStatus: "pending_verification",
    },
    {
      id: "t-3",
      phase: "3-bosqich",
      title: "Standartlashtirish va ichki o‘qitish",
      description:
        "Xodimlar soni ortgani sari jarayonlarni yozma va vizual standartlarga (SOP) tushirish, kadrlarni ichkaridan tayyorlash.",
      sourceStatus: "pending_verification",
    },
    {
      id: "t-4",
      phase: "4-bosqich",
      title: "Logistika va doimiy takomillashtirish",
      description:
        "Yangi hududlarga chiqish, yetkazib berish tezligini oshirish va Kayzen tamoyillari asosida samaradorlikni izchil yaxshilash.",
      sourceStatus: "pending_verification",
    },
  ],
  timestamps: [
    {
      id: "ts-1",
      time: "00:42",
      seconds: 42,
      title: "Xodimlar va jamoa",
      summary: "Jamoa ko‘lami va kadrlar boshqaruvi haqida dastlabki qayd.",
      sourceStatus: "pending_verification",
    },
    {
      id: "ts-2",
      time: "09:13",
      seconds: 553,
      title: "Filiallar",
      summary: "Tarmoq kengayishi va filial ochish tajribasi.",
      sourceStatus: "pending_verification",
    },
    {
      id: "ts-3",
      time: "20:30",
      seconds: 1230,
      title: "Ishlab chiqarish",
      summary: "Markazlashgan fabrika va ishlab chiqarish quvvati.",
      sourceStatus: "pending_verification",
    },
    {
      id: "ts-4",
      time: "30:38",
      seconds: 1838,
      title: "Xodimlarni rivojlantirish",
      summary: "Ichki o‘qitish va jamoa salohiyatini oshirish.",
      sourceStatus: "pending_verification",
    },
    {
      id: "ts-5",
      time: "49:45",
      seconds: 2985,
      title: "Jarayonlarni standartlashtirish",
      summary: "SOP va sifat bir xilligini saqlash yondashuvlari.",
      sourceStatus: "pending_verification",
    },
    {
      id: "ts-6",
      time: "55:35",
      seconds: 3335,
      title: "Narx va samaradorlik",
      summary: "Tannarx, narx belgilash va operatsion samaradorlik.",
      sourceStatus: "pending_verification",
    },
    {
      id: "ts-7",
      time: "01:09:53",
      seconds: 4193,
      title: "Logistika",
      summary: "Mahsulotlarni filiallarga yetkazib berish tizimi.",
      sourceStatus: "pending_verification",
    },
    {
      id: "ts-8",
      time: "01:52:22",
      seconds: 6742,
      title: "Kayzen",
      summary: "Kichik va uzluksiz yaxshilashlar madaniyati.",
      sourceStatus: "pending_verification",
    },
  ],
  lessons: [
    {
      id: "les-1",
      title: "Markazlashtirilgan ishlab chiqarish — sifat kafolati",
      whatHappened:
        "Ko‘p filialli oziq-ovqat biznesida har bir nuqtada noldan ishlab chiqarish o‘rniga markaziy sex/fabrika orqali ishlash samaradorlikni oshiradi.",
      principle: "Operatsion markazlashtirish va masshtab iqtisodiyoti.",
      whyImportant:
        "Retsept bir xilligini saqlash, xomashyoni ulgurji arzonroq olish va sifat nazoratini bitta joyda kuchaytirish imkonini beradi.",
      smallBusinessApplication:
        "2–3 ta savdo nuqtangiz bo‘lsa ham, yarim tayyor mahsulotlarni bitta oshxonada tayyorlab tarqatish orqali vaqt va brakni kamaytirishingiz mumkin.",
      limitations:
        "Markazlashtirish logistika va sovuq zanjir xarajatlarini oshiradi; filial soni kam bo‘lganda o‘zini oqlamasligi mumkin.",
      topicId: "operatsion-jarayon",
    },
    {
      id: "les-2",
      title: "Standartlashtirish (SOP)siz masshtablash xavfli",
      whatHappened:
        "Biznes kengaygani sari asoschining o‘zi hamma narsani nazorat qila olmaydi.",
      principle: "Jarayonni shaxsga emas, tizimga bog‘lash.",
      whyImportant:
        "Aniq standartlar yangi xodimlarni tezroq o‘rgatish va filiallar o‘rtasidagi sifat farqini yo‘qotishga yordam beradi.",
      smallBusinessApplication:
        "Eng ko‘p takrorlanadigan 3 ta jarayon (tayyorlash, qadoqlash, kassa) uchun qisqa vizual chek-list yarating.",
      limitations:
        "Haddan tashqari murakkab va moslashuvchan bo‘lmagan qoidalar jamoaning tashabbusini pasaytirishi mumkin.",
      topicId: "xodimlarni-oqitish",
    },
    {
      id: "les-3",
      title: "Kayzen — kichik, ammo muntazam yaxshilashlar",
      whatHappened:
        "Katta inqilobiy o‘zgarish kutmasdan, har kuni jarayonlardagi kichik yo‘qotishlarni kamaytirib borish.",
      principle: "Uzluksiz takomillashtirish (Continuous Improvement).",
      whyImportant:
        "Kichik tejamkorliklar (vaqt, xomashyo, brak) minglab buyurtmalar kesimida katta foydaga aylanadi.",
      smallBusinessApplication:
        "Har juma jamoa bilan 20 daqiqalik yig‘ilishda: «Bu hafta nimada ko‘p vaqt yoki material yo‘qotdik?» degan bitta savolni muhokama qiling.",
      limitations:
        "Asosiy strategik xatolar (masalan, noto‘g‘ri bozor yoki zararsiz narx) faqat kichik yaxshilashlar bilan hal bo‘lmaydi.",
      topicId: "risklarni-baholash",
    },
  ],
  checklist: [
    { id: "chk-1", text: "Podkastning asosiy mavzulari va manba holatini ko‘rib chiqdim" },
    { id: "chk-2", text: "Markazlashtirishning afzallik va cheklovlarini tushundim" },
    { id: "chk-3", text: "SOP va xodimlarni o‘qitish saboqlarini o‘rgandim" },
    { id: "chk-4", text: "Founder Mode simulyatsiyasini boshlashga tayyorman" },
  ],
  relatedContentIds: [
    "lesson-operatsion-jarayon",
    "lesson-xodimlarni-oqitish",
    "lesson-tannarx",
    "lesson-zararsizlik-nuqtasi",
  ],
  simulationSlug: "safia-founder",
};

export const BUSINESS_CASES: BusinessCase[] = [SAFIA_CASE];
