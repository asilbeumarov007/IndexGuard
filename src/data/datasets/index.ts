import type { DataChallenge, OpenDataset } from "@/types/datasets";

export const OPEN_DATASETS: OpenDataset[] = [
  {
    id: "ds-regions-demo",
    slug: "hududlar-demo",
    title: "Shartli hududlar bo‘yicha bozor ko‘rsatkichlari (DEMO)",
    description:
      "Yangi filial ochish uchun aholi soni, o‘rtacha ish haqi, o‘sish sur’ati, faol oziq-ovqat nuqtalari va ijara indeksini solishtirish uchun o‘quv to‘plami.",
    source: {
      id: "src-regions-demo",
      title: "NEGIZ o‘quv simulyatsiyasi — Demo hududlar (A, B, C)",
      publisher: "NEGIZ o‘quv tahririyati (demo adapter)",
      sourceUrl: "https://stat.uz/",
      referencePeriod: "Shartli 12 oylik davr",
      retrievedAt: "2026-12-19",
      unit: "Ming kishi / ming so‘m / dona / indeks (100 = tayanch)",
      geographicLevel: "Shartli hududlar (Hudud A, B, C)",
      methodology:
        "Ushbu to‘plam haqiqiy O‘zbekiston viloyatlari emas. Rasmiy /data/raw/ fayllari yuklanmaguncha metodologiyani sinash uchun yaratilgan shartli demo ma’lumot.",
      transformations: [
        "Indeks 100 sifatida o‘rtacha shartli ijara darajasi olingan.",
        "Real stat.uz / siat.stat.uz fayllari kelganda aynan shu interfeysga ulanadi.",
      ],
      status: "demo",
    },
    regions: [
      {
        regionId: "hudud-a",
        regionName: "Hudud A",
        populationThousands: 850,
        avgMonthlyWageThousandUzs: 5200,
        wageGrowthPercent: 10,
        activeFoodBusinesses: 420,
        estimatedRentIndex: 135,
        notes: "Eng katta aholi va yuqori ish haqi, ammo raqobat va ijara sezilarli qimmat.",
      },
      {
        regionId: "hudud-b",
        regionName: "Hudud B",
        populationThousands: 520,
        avgMonthlyWageThousandUzs: 4600,
        wageGrowthPercent: 14,
        activeFoodBusinesses: 180,
        estimatedRentIndex: 95,
        notes: "Tez o‘sayotgan xarid qobiliyati va mo‘tadil raqobat hamda ijara nisbati.",
      },
      {
        regionId: "hudud-c",
        regionName: "Hudud C",
        populationThousands: 310,
        avgMonthlyWageThousandUzs: 3400,
        wageGrowthPercent: 5,
        activeFoodBusinesses: 75,
        estimatedRentIndex: 68,
        notes: "Kirish xarajatlari past, biroq umumiy bozor hajmi va daromad darajasi kichikroq.",
      },
    ],
    limitations: [
      "Ushbu raqamlar demo o‘quv ma’lumoti bo‘lib, real O‘zbekiston hududlari statistikasi emas.",
      "O‘rtacha ish haqi — bu aholining bo‘sh qoladigan xarid puli (disposable income) degani emas.",
      "Aholi soni yolg‘iz o‘zi mahsulotga real talabni kafolatlamaydi.",
      "Ko‘cha bo‘yicha aniq ijara va piyodalar oqimi ochiq statistikada bo‘lmaydi.",
    ],
  },
  {
    id: "ds-inflation-demo",
    slug: "inflyatsiya-demo",
    title: "Umumiy inflyatsiya va oziq-ovqat indeksi (DEMO)",
    description:
      "Narx belgilashda umumiy iste’mol narxlari indeksi bilan xomashyo tannarxi o‘sishi o‘rtasidagi farqni ko‘rsatuvchi o‘quv qatori.",
    source: {
      id: "src-inflation-demo",
      title: "NEGIZ o‘quv simulyatsiyasi — Demo narx indeksi",
      publisher: "NEGIZ o‘quv tahririyati (demo adapter)",
      sourceUrl: "https://cbu.uz/",
      referencePeriod: "Shartli 4 chorak",
      retrievedAt: "2026-12-19",
      unit: "Foiz (%)",
      geographicLevel: "Shartli milliy ko‘rsatkich",
      methodology:
        "Ta’lim maqsadida tayyorlangan namuna qatori. Rasmiy CBU/Stat.uz ma’lumotlari ulanganda real davr bilan almashtiriladi.",
      transformations: ["Choraklar bo‘yicha yillik o‘zgarish ko‘rinishida keltirilgan."],
      status: "demo",
    },
    inflationSeries: [
      { period: "1-chorak", generalInflationPercent: 8.4, foodInflationPercent: 9.8, sugarFlourIndexPercent: 12.1 },
      { period: "2-chorak", generalInflationPercent: 8.9, foodInflationPercent: 10.6, sugarFlourIndexPercent: 13.5 },
      { period: "3-chorak", generalInflationPercent: 9.2, foodInflationPercent: 11.4, sugarFlourIndexPercent: 15.0 },
      { period: "4-chorak", generalInflationPercent: 9.0, foodInflationPercent: 11.1, sugarFlourIndexPercent: 14.2 },
    ],
    limitations: [
      "Demo ko‘rsatkich — haqiqiy Markaziy bank yoki Statistika agentligi hisoboti emas.",
      "Umumiy inflyatsiya sizning aniq xomashyongiz narx o‘sishini aks ettirmaydi.",
    ],
  },
];

export const DATA_CHALLENGES: DataChallenge[] = [
  {
    id: "ch-hudud-tanlash",
    slug: "hudud-tanlash",
    title: "Yangi filial uchun hudud tanlang",
    subtitle: "Aholi, daromad o‘sishi, raqobat va ijara indeksini birga baholash.",
    question:
      "Qaysi hududda yangi filial ochish imkoniyatini birinchi navbatda chuqurroq o‘rganish kerak?",
    context:
      "Sizda cheklangan kapital bor. Quyidagi demo ma’lumotlarga qarab bitta ustuvor hududni tanlang va statistika javob bermaydigan muhim savollarni belgilang.",
    datasetId: "ds-regions-demo",
    missingInformationPrompt:
      "Qaror qabul qilishdan oldin ochiq statistikada mavjud bo‘lmagan qaysi ma’lumotlarni joyiga borib tekshirish kerak?",
    missingInfoChecklist: [
      {
        id: "m-rent",
        label: "Aniq ko‘cha bo‘yicha ijara narxi",
        explanation: "Hududiy o‘rtacha indeks aniq savdo nuqtasining ijara xarajatini ko‘rsatmaydi.",
      },
      {
        id: "m-traffic",
        label: "Piyodalar oqimi va ish vaqti faolligi",
        explanation: "Bir ko‘chadan boshqasiga o‘tganda mijoz oqimi 3–5 barobar farq qilishi mumkin.",
      },
      {
        id: "m-competitors",
        label: "To‘g‘ridan-to‘g‘ri raqobatchilar sifati va narxi",
        explanation: "Korxonalar soni ularning kuchli yoki zaif ekanini ko‘rsatmaydi.",
      },
    ],
    options: [
      {
        id: "opt-a",
        label: "Hudud A ni chuqurroq o‘rganaman",
        description: "Eng katta bozor hajmi va eng yuqori ish haqi darajasi.",
        feedback:
          "Katta bozor — jozibador, lekin ijara (135) va raqobatchilar (420) eng yuqori. Faqat kuchli farqlanish va yetarli zaxira bo‘lsa o‘zini oqlaydi.",
        pros: ["Katta aholi bazasi", "Yuqori nominal ish haqi"],
        blindSpots: ["Yuqori ijara sabab zararsizlik nuqtasi baland", "Raqobat zichligi"],
        competencyScores: [
          {
            competencyId: "bozor_tahlili",
            earned: 8,
            available: 10,
            reason: "Bozor hajmi inobatga olindi.",
          },
          {
            competencyId: "malumotlar_bilan_ishlash",
            earned: 7,
            available: 10,
            reason: "Ijara va raqobat xatari kamroq vazn oldi.",
          },
        ],
      },
      {
        id: "opt-b",
        label: "Hudud B ni chuqurroq o‘rganaman",
        description: "Yuqori o‘sish sur’ati (+14%), mo‘tadil raqobat va qulay ijara (95).",
        feedback:
          "Eng muvozanatli tanlov! O‘sish dinamikasi va xarajat nisbati yaxshi. Keyingi qadam — joyidagi piyodalar oqimi va raqobatchilar sifatini tekshirish.",
        pros: ["Eng yuqori ish haqi o‘sishi", "Ijara va raqobat muvozanatli"],
        blindSpots: ["Joyidagi haqiqiy o‘rtacha chekni alohida tekshirish kerak"],
        competencyScores: [
          {
            competencyId: "bozor_tahlili",
            earned: 10,
            available: 10,
            reason: "Dinamika, xarajat va raqobat birga baholandi.",
          },
          {
            competencyId: "malumotlar_bilan_ishlash",
            earned: 10,
            available: 10,
            reason: "Ko‘p o‘lchovli tahlil qo‘llanildi.",
          },
        ],
      },
      {
        id: "opt-c",
        label: "Hudud C ni chuqurroq o‘rganaman",
        description: "Eng past ijara (68) va eng kam raqobat (75).",
        feedback:
          "Kirish xarajati past, ammo bozor kichik va daromad o‘sishi sust (+5%). Yuqori chekli assortiment bu yerda sekin sotilishi mumkin.",
        pros: ["Minimal boshlang‘ich xarajat", "Past raqobat"],
        blindSpots: ["Xarid qobiliyati cheklanganligi", "Logistika masofasi"],
        competencyScores: [
          {
            competencyId: "bozor_tahlili",
            earned: 7,
            available: 10,
            reason: "Xarajatlar inobatga olingan, talab salohiyati past.",
          },
          {
            competencyId: "malumotlar_bilan_ishlash",
            earned: 8,
            available: 10,
            reason: "Past risk tanlangan.",
          },
        ],
      },
    ],
    educationalTakeaway:
      "Umumiy davlat statistikasi biznes muvaffaqiyatini kafolatlamaydi. U to‘g‘ri savol berish va joyida tekshirilishi kerak bo‘lgan eng istiqbolli 1–2 hududni tanlash uchun ishlatiladi.",
    relatedTopicIds: ["bozor-hajmi", "raqobatchilar", "risklarni-baholash"],
    estimatedMinutes: 6,
  },
  {
    id: "ch-inflyatsiya-narx",
    slug: "inflyatsiya-narx",
    title: "Inflyatsiya sharoitida narxni qanday belgilaysiz?",
    subtitle: "Umumiy inflyatsiya va xomashyo narxi o‘sishining farqini tushunish.",
    question:
      "Umumiy inflyatsiya ~9%, lekin sizning asosiy xomashyongiz +15% oshdi. Narx siyosatini qaysi ko‘rsatkichga asoslaysiz?",
    context:
      "Ko‘plab tadbirkorlar yangiliklardagi umumiy inflyatsiya raqamiga qarab narxni 9% oshiradi, ammo o‘z tannarxidagi real o‘sishni hisoblamaydi.",
    datasetId: "ds-inflation-demo",
    missingInformationPrompt: "Narxni o‘zgartirishdan oldin yana qaysi ma’lumotlarni bilish zarur?",
    missingInfoChecklist: [
      {
        id: "m-margin",
        label: "Har bir mahsulotning haqiqiy birlik marjasi",
        explanation: "Narx o‘sishi hamma mahsulotga bir xil ta’sir qilmaydi.",
      },
      {
        id: "m-elasticity",
        label: "Mijozlarning narx o‘zgarishiga sezgirligi",
        explanation: "Ba’zi asosiy mahsulotlarda narx oshishi savdoni keskin kamaytirishi mumkin.",
      },
    ],
    options: [
      {
        id: "opt-inf-a",
        label: "Faqat umumiy inflyatsiyaga (9%) qarab narx oshiraman",
        description: "Rasmiy umumiy indeksni barcha mahsulotlarga birdek qo‘llash.",
        feedback:
          "Agar xomashyongiz +15% oshgan bo‘lsa, faqat +9% narx oshirish foyda marjangizni yemirib boradi.",
        pros: ["Mijozga tushuntirish oson"],
        blindSpots: ["O‘zingizning haqiqiy tannarx tarkibingiz e’tibordan chetda qoldi"],
        competencyScores: [
          {
            competencyId: "moliyaviy_savodxonlik",
            earned: 4,
            available: 10,
            reason: "Umumiy indeks va shaxsiy tannarx aralashtirib yuborildi.",
          },
          {
            competencyId: "malumotlar_bilan_ishlash",
            earned: 5,
            available: 10,
            reason: "Tegishli ko‘rsatkich (xomashyo) o‘rniga umumiy o‘rtacha olindi.",
          },
        ],
      },
      {
        id: "opt-inf-b",
        label: "Haqiqiy xomashyo tannarxi va mahsulot marjasiga qarayman",
        description: "Har bir mahsulotning real tannarx ulushini qayta hisoblab, bosqichma-bosqich narxlash.",
        feedback:
          "To‘g‘ri yondashuv! Makroiqtisodiy indeks kontekst beradi, ammo yakuniy narx sizning texnologik kartangiz va real tannarxingizdan kelib chiqadi.",
        pros: ["Marjani aniq himoya qiladi", "Har bir mahsulotga individual yondashuv"],
        blindSpots: ["Retsept va tannarx jadvalini muntazam yangilab turish kerak"],
        competencyScores: [
          {
            competencyId: "moliyaviy_savodxonlik",
            earned: 10,
            available: 10,
            reason: "Real tannarx va marja asosida hisoblash tanlandi.",
          },
          {
            competencyId: "malumotlar_bilan_ishlash",
            earned: 10,
            available: 10,
            reason: "Umumiy va maxsus indeks farqi to‘g‘ri tushunildi.",
          },
        ],
      },
    ],
    educationalTakeaway:
      "Hech qachon umumiy o‘rtacha inflyatsiyani o‘z biznesingiz tannarxi o‘sishi deb qabul qilmang.",
    relatedTopicIds: ["tannarx", "ustama-narx", "foyda-marjasi"],
    estimatedMinutes: 5,
  },
  {
    id: "ch-bozor-hajmi",
    slug: "bozor-hajmi",
    title: "Bozor hajmini qanday baholash mumkin?",
    subtitle: "Ochiq statistikani shaxsiy farazlardan aniq ajratish mashqi.",
    question:
      "Hududda 520 ming aholi bor. Bu ma’lumotga tayanib, mahsulotingizga qanday real talab borligini baholash mumkinmi?",
    context:
      "Yangi tadbirkorlar ko‘pincha «520 ming kishining 1 foizi ham olsa boyib ketaman» degan xatoga yo‘l qo‘yadi.",
    datasetId: "ds-regions-demo",
    missingInformationPrompt:
      "Bozor hajmini hisoblashda «taxminiy faraz» sifatida alohida yozilishi shart bo‘lgan omillar:",
    missingInfoChecklist: [
      {
        id: "m-target",
        label: "Maqsadli segment ulushi (masalan, faqat ofis xodimlari yoki oilalar)",
        explanation: "Butun aholi sizning mijozingiz emas.",
      },
      {
        id: "m-freq",
        label: "Xarid chastotasi va o‘rtacha chek",
        explanation: "Oyiga necha marta va necha so‘mlik xarid qilinishi hajmni belgilaydi.",
      },
    ],
    options: [
      {
        id: "opt-bm-a",
        label: "Ha, aholi sonining 1–2% ini darhol olish mumkin",
        description: "Oddiy foiz ko‘paytmasi bilan tezkor prognoz qilish.",
        feedback:
          "Bu «top-down» xatosi deb ataladi. Mijozning real ehtiyoji, joylashuv va raqobat hisobga olinmasa, prognoz haqiqatdan yiroq chiqadi.",
        pros: ["Hisoblash juda tez"],
        blindSpots: ["Bozor ulushini egallash xarajati va vaqti yo‘q"],
        competencyScores: [
          {
            competencyId: "bozor_tahlili",
            earned: 3,
            available: 10,
            reason: "Asoslanmagan umumiy foiz ishlatildi.",
          },
          {
            competencyId: "malumotlar_bilan_ishlash",
            earned: 3,
            available: 10,
            reason: "Dalil va faraz ajratilmadi.",
          },
        ],
      },
      {
        id: "opt-bm-b",
        label: "Yo‘q, maqsadli segment + o‘rtacha chek + xarid chastotasini birlashtiraman",
        description: "Ochiq statistikani aniq belgilangan farazlar bilan pastdan-yuqoriga (bottom-up) hisoblash.",
        feedback:
          "A’lo! Aniq farazlarni yozib chiqish orqali ularni kichik sinov savdolari bilan tezda tekshirish va tuzatish mumkin.",
        pros: ["Realistik va tekshirsa bo‘ladigan reja", "Farazlar shaffof"],
        blindSpots: ["Dastlabki sinov davrida raqamlarni yangilab borish kerak"],
        competencyScores: [
          {
            competencyId: "bozor_tahlili",
            earned: 10,
            available: 10,
            reason: "Bottom-up bozor baholash tamoyili qo‘llanildi.",
          },
          {
            competencyId: "malumotlar_bilan_ishlash",
            earned: 10,
            available: 10,
            reason: "Fakt va taxmin aniq ajratildi.",
          },
        ],
      },
    ],
    educationalTakeaway:
      "Aholi soni = bozor hajmi emas. Har doim rasmiy ko‘rsatkich va shaxsiy farazingizni alohida ustunda yozing.",
    relatedTopicIds: ["bozor-hajmi", "mijoz-segmenti"],
    estimatedMinutes: 5,
  },
];
