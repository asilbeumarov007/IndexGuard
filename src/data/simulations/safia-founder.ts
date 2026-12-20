import type { Simulation } from "@/types/simulation";

export const SAFIA_FOUNDER_SIMULATION: Simulation = {
  id: "sim-safia-founder",
  slug: "safia-founder",
  title: "Founder Mode: Qandolatchilik tarmog‘ini boshqarish",
  subtitle:
    "5 ta ketma-ket strategik qaror orqali ishlab chiqarish, jamoa, narxlash, bozor tahlili va masshtablashni amalda sinab ko‘ring.",
  companyName: "Shartli o‘quv qandolatchilik biznesi",
  disclaimer:
    "Ushbu mashq ta’lim uchun yaratilgan shartli biznes vaziyatidir. Ssenariydagi moliyaviy raqamlar real kompaniyaning (jumladan Safia’ning) moliyaviy hisoboti emas.",
  estimatedMinutes: 12,
  initialMetrics: {
    capitalMillionUzs: 100,
    monthlyProfitMillionUzs: 18,
    capacityPercent: 80,
    qualityScore: 90,
    employeeSatisfaction: 75,
    riskLevel: 25,
    operationalReadiness: 60,
  },
  steps: [
    {
      id: "step-1-capacity",
      order: 1,
      type: "decision",
      title: "Ishlab chiqarish quvvati chegara yaqinida",
      objective:
        "Talab oshgan sharoitda «tor joy» (bottleneck)ni aniqlab, kapitalni eng oqilona yo‘naltirish.",
      context:
        "Sizda 3 ta savdo nuqtasi, 40 nafar xodim va 100 mln so‘m bo‘sh o‘quv kapitalingiz bor. Oxirgi ikki oyda buyurtmalar 25% ga oshdi, ammo sexingiz hozir 80% quvvatda ishlamoqda va dam olish kunlari kechikishlar boshlandi.",
      evidenceNote:
        "Hozirgi shartli o‘quv ko‘rsatkichi: quvvat bandligi 80%, sifat 90/100, bo‘sh kapital 100 mln so‘m.",
      evidenceStatus: "educational",
      options: [
        {
          id: "opt-1a",
          label: "A",
          title: "Darhol 2 ta yangi filial ochish",
          description:
            "Talab yuqoriligidan foydalanib, bozor ulushini tezroq egallash uchun yangi do‘konlar ochish.",
          opportunityCost:
            "Ishlab chiqarish va sifat nazorati uchun ajratiladigan mablag‘ yangi ijaralarga ketib qoladi.",
          deltas: {
            capitalMillionUzs: -65,
            monthlyProfitMillionUzs: 4,
            capacityPercent: 18,
            qualityScore: -16,
            employeeSatisfaction: -10,
            riskLevel: 28,
            operationalReadiness: -12,
          },
          competencyScores: [
            {
              competencyId: "operatsion_boshqaruv",
              earned: 2,
              available: 10,
              reason: "Quvvat muammosini hal qilmay turib yuklama yanada oshirildi.",
            },
            {
              competencyId: "risklarni_baholash",
              earned: 3,
              available: 10,
              reason: "Kapitalning 65% i bir vaqtda yuqori xatarli kengayishga tikildi.",
            },
            {
              competencyId: "strategik_fikrlash",
              earned: 5,
              available: 10,
              reason: "Bozor ulushini ko‘zlagansiz, ammo poydevor hisobga olinmadi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Savdo nuqtalari ko‘paydi, ammo sex ulgurmay qoldi. Natijada sifat pasaydi, xodimlar charchadi va kapital zaxirasi keskin kamaydi.",
            pros: ["Bozorda ko‘rinish tez oshdi", "Qisqa muddatda tushum ko‘tarilishi mumkin"],
            risks: [
              "Bo‘sh rastalar va kechikishlar mijoz ishonchini pasaytiradi",
              "Kapital zaxirasi 35 mln so‘mga tushib, kutilmagan xarajatga joy qolmadi",
            ],
            realBusinessNote:
              "Oziq-ovqat tarmoqlarida yangi filial ochishdan oldin markaziy ishlab chiqarishning zaxira quvvati tekshiriladi.",
            conceptLearned: "Ishlab chiqarishdagi «tor joy» (Bottleneck)",
            conceptExplanation:
              "Tizimning umumiy tezligi uning eng sekin ishlaydigan bo‘g‘ini bilan cheklanadi. Savdo nuqtasi ko‘paygani bilan sex ulgurmasa, daromad barqaror o‘smaydi.",
            mentorStrength: "Siz o‘sish imkoniyatini va talab to‘lqinini qo‘ldan boy bermaslikka intildingiz.",
            mentorMissingFactors: [
              "Hozirgi sexning real maksimal quvvati",
              "Yangi filiallardagi yetkazib berish va sifat nazorati xarajatlari",
            ],
            mentorQuestion:
              "Agar yangi filialda eng mashhur 5 ta mahsulotingiz soat 15:00 da tugab qolsa, mijoz qaytib keladimi?",
            recommendedTopicIds: ["operatsion-jarayon", "risklarni-baholash"],
          },
        },
        {
          id: "opt-1b",
          label: "B",
          title: "Markazlashgan ishlab chiqarish quvvatini oshirish",
          description:
            "Uskunalarni yangilash va ish oqimini optimallashtirish orqali quvvatni kengaytirish.",
          opportunityCost:
            "Yangi filial ochish biroz kechikadi va qisqa muddatli tushum tez o‘smaydi.",
          deltas: {
            capitalMillionUzs: -45,
            monthlyProfitMillionUzs: 5,
            capacityPercent: -24,
            qualityScore: 4,
            employeeSatisfaction: 8,
            riskLevel: -6,
            operationalReadiness: 18,
          },
          competencyScores: [
            {
              competencyId: "operatsion_boshqaruv",
              earned: 10,
              available: 10,
              reason: "Avval asosiy «tor joy» bartaraf etilib, masshtabga tayyor zaxira yaratildi.",
            },
            {
              competencyId: "risklarni_baholash",
              earned: 9,
              available: 10,
              reason: "Kapitalning yarmidan ko‘pi zaxirada qoldi.",
            },
            {
              competencyId: "strategik_fikrlash",
              earned: 9,
              available: 10,
              reason: "Qisqa muddatli shoshilish o‘rniga barqaror poydevor tanlandi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Sex quvvati oshdi, yuklama 80% dan 56% ga tushdi. Endi yangi filiallarni sifatni yo‘qotmasdan ochish uchun zaxira mavjud.",
            pros: ["Sifat va barqarorlik saqlandi", "Xodimlarning ortiqcha yuklamasi kamaydi", "Keyingi kengayishga tayyor poydevor"],
            risks: [
              "Agar yangi talab kutilganidan sekin kelsa, uskuna to‘liq ishlamasligi mumkin",
              "45 mln so‘m uzoq muddatli aktivga bog‘landi",
            ],
            realBusinessNote:
              "Tarmoq yaratgan yirik qandolatchilik korxonalari odatda filiallar sonini oshirish bilan parallel ravishda markaziy ishlab chiqarish quvvatini kengaytiradi.",
            conceptLearned: "Operatsion masshtablash (Scalability)",
            conceptExplanation:
              "Barqaror o‘sish uchun talabdan bir qadam oldinda ishlab chiqarish va boshqaruv quvvatiga ega bo‘lish kerak.",
            mentorStrength: "Siz sabab va oqibatni ajratib, asosiy cheklovni (sex quvvatini) hal qildingiz.",
            mentorMissingFactors: [
              "Yangi uskunaning o‘zini oqlash muddati (payback)",
              "Qaysi mahsulotlar eng ko‘p vaqt va joy olayotgani",
            ],
            mentorQuestion:
              "Yangi quvvatning qaysi qismi yaqin 6 oyda haqiqiy buyurtmalar bilan band bo‘lishini qanday tekshirasiz?",
            recommendedTopicIds: ["operatsion-jarayon", "zararsizlik-nuqtasi"],
          },
        },
        {
          id: "opt-1c",
          label: "C",
          title: "Narxlarni 15% ga oshirish",
          description:
            "Talabni biroz sovutib, mavjud quvvatdan yuqoriroq marja olishga urinish.",
          opportunityCost:
            "Narxga sezgir mijozlar raqobatchilarga o‘tib ketishi mumkin.",
          deltas: {
            capitalMillionUzs: 0,
            monthlyProfitMillionUzs: 6,
            capacityPercent: -10,
            qualityScore: 0,
            employeeSatisfaction: 2,
            riskLevel: 8,
            operationalReadiness: 2,
          },
          competencyScores: [
            {
              competencyId: "operatsion_boshqaruv",
              earned: 6,
              available: 10,
              reason: "Yuklama kamaydi, ammo uzoq muddatli quvvat oshirilmadi.",
            },
            {
              competencyId: "risklarni_baholash",
              earned: 7,
              available: 10,
              reason: "Kapital saqlab qolindi, lekin mijoz yo‘qotish xatari bor.",
            },
            {
              competencyId: "strategik_fikrlash",
              earned: 7,
              available: 10,
              reason: "Kapitalni tejab marjani sinash oqilona taktika bo‘lishi mumkin.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Kapital sarflanmadi va buyurtma bosimi biroz yumshadi. Qisqa muddatda foyda oshdi, lekin bozor ulushini raqobatchilarga boy berish xavfi paydo bo‘ldi.",
            pros: ["Kapital zaxirasi to‘liq saqlandi", "Har bir sotuvdan olinadigan foyda oshishi mumkin"],
            risks: ["Mijozlarning qaytish chastotasi pasayishi mumkin", "Mahalliy raqobatchilar uchun imkoniyat yaratadi"],
            realBusinessNote:
              "Narx oshirish ko‘pincha sifat yoki xizmat darajasi oshishi bilan birga olib borilganda mijozlar tomonidan osonroq qabul qilinadi.",
            conceptLearned: "Narx siyosati va talab muvozanati",
            conceptExplanation:
              "Cheklangan quvvat sharoitida narxni oshirish qisqa muddatli foydani ko‘taradi, ammo uzoq muddatda talabning narxga sezgirligini hisobga olish lozim.",
            mentorStrength: "Siz kapitalni xavf ostiga qo‘ymasdan, daromadlilikni himoya qilish yo‘lini tanladingiz.",
            mentorMissingFactors: [
              "Mijozlarning qancha qismi narx 15% oshsa ketib qolishi",
              "Raqobatchilarning o‘xshash mahsulot narxlari",
            ],
            mentorQuestion:
              "Agar narxni hamma mahsulotga emas, faqat eng talabgir va noyob 20% mahsulotga oshirsangiz, qanday natija bo‘lar edi?",
            recommendedTopicIds: ["ustama-narx", "foyda-marjasi"],
          },
        },
        {
          id: "opt-1d",
          label: "D",
          title: "Ishlab chiqarishning bir qismini autsorsga berish",
          description:
            "Yordamchi mahsulotlarni hamkor sexga buyurtma berib, o‘z quvvatingizni asosiy assortimentga yo‘naltirish.",
          opportunityCost:
            "Hamkor sexning sifat va yetkazib berish intizomiga qaramlik paydo bo‘ladi.",
          deltas: {
            capitalMillionUzs: -12,
            monthlyProfitMillionUzs: 3,
            capacityPercent: -15,
            qualityScore: -4,
            employeeSatisfaction: 3,
            riskLevel: 5,
            operationalReadiness: 10,
          },
          competencyScores: [
            {
              competencyId: "operatsion_boshqaruv",
              earned: 8,
              available: 10,
              reason: "Yuqori kapital xarajatisiz quvvat zaxirasi olindi.",
            },
            {
              competencyId: "risklarni_baholash",
              earned: 8,
              available: 10,
              reason: "Katakcha kapital sarflanmadi, lekin yetkazib beruvchi riski mavjud.",
            },
            {
              competencyId: "strategik_fikrlash",
              earned: 8,
              available: 10,
              reason: "Moslashuvchan va tezkor sinov modeli tanlandi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Katta investitsiyasiz talabni qondirishga ulgurdingiz. Endi asosiy xatar — tashqi hamkorning sifat barqarorligi.",
            pros: ["Kam kapital sarflandi", "Talab o‘zgarsa, tezda moslashish mumkin"],
            risks: ["Hamkor sifatni tushirsa, sizning brendingiz zarar ko‘radi", "Uzoq muddatda birlik tannarx yuqoriroq bo‘lishi mumkin"],
            realBusinessNote:
              "O‘sib borayotgan ko‘p kompaniyalar yordamchi yoki mavsumiy assortimentni vaqtincha autsors qilib, talabni tasdiqlagach o‘zida ishlab chiqaradi.",
            conceptLearned: "Kapitalni tejash va moslashuvchan quvvat",
            conceptExplanation:
              "Noaniq talab sharoitida hamma narsani o‘zingiz qurish o‘rniga hamkorlik orqali riskni kamaytirish mumkin.",
            mentorStrength: "Siz kapitalni saqlab qolgan holda operatsion yuklamani kamaytirdingiz.",
            mentorMissingFactors: [
              "Hamkor bilan sifat nazorati shartnomasi",
              "Retsept va brend maxfiyligi himoyasi",
            ],
            mentorQuestion:
              "Hamkorning sifati ikki marta yomon chiqsa, mijozlar buni sizning xatoyingiz deb biladimi?",
            recommendedTopicIds: ["operatsion-jarayon", "risklarni-baholash"],
          },
        },
      ],
    },
    {
      id: "step-2-hr",
      order: 2,
      type: "decision",
      title: "Xodimlarni o‘qitish va sifat farqlari",
      objective:
        "Filiallar o‘rtasidagi sifat farqini bartaraf etib, jamoani tizimli rivojlantirish.",
      context:
        "Oxirgi oyda 8 nafar yangi xodim ishga keldi. Tajribali ustalar ularni o‘rgatishga ulgurmayapti, natijada bir filialda tortlar a’lo, boshqasida esa bezak va vazn farqlanib qolmoqda.",
      evidenceNote: "Sifat ko‘rsatkichi va xodimlar mamnunligi yangi xodimlar moslashuviga bog‘liq.",
      evidenceStatus: "educational",
      options: [
        {
          id: "opt-2a",
          label: "A",
          title: "Faqat tajribali mutaxassislarni qimmatga yollash",
          description: "Bozordan tayyor qandolatchilarni yuqoriroq maosh bilan jalb qilish.",
          opportunityCost: "Doimiy ish haqi fondi keskin oshadi va ichki o‘qitish tizimi baribir shakllanmaydi.",
          deltas: {
            capitalMillionUzs: -15,
            monthlyProfitMillionUzs: -5,
            qualityScore: 4,
            employeeSatisfaction: -4,
            riskLevel: 6,
            operationalReadiness: 2,
          },
          competencyScores: [
            {
              competencyId: "xodimlarni_boshqarish",
              earned: 4,
              available: 10,
              reason: "Muammo vaqtincha yopildi, ammo ichki kadrlar tizimi yaratilmadi.",
            },
            {
              competencyId: "operatsion_boshqaruv",
              earned: 4,
              available: 10,
              reason: "Standart bo‘lmagani uchun har bir usta o‘zicha ishlashda davom etadi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Sifat biroz yaxshilandi, lekin doimiy xarajatlar oshdi va eski xodimlar yangilarning yuqori maoshidan norozi bo‘la boshladi.",
            pros: ["Tezroq natija olish mumkin"],
            risks: ["Doimiy maosh xarajati oshadi", "Ichki tenglik va motivatsiya buzilishi mumkin"],
            realBusinessNote:
              "Katta tarmoqlarda «tayyor mutaxassis yollash» tez kengayishda qimmat va yetarsiz yechim bo‘lib qoladi.",
            conceptLearned: "Tizimsiz kadr yollash xatari",
            conceptExplanation:
              "Aniq jarayon va standart bo‘lmasa, hatto tajribali xodimlar ham turli xil natija beradi.",
            mentorStrength: "Siz sifatni tezroq tiklash uchun tajribaga tayandingiz.",
            mentorMissingFactors: [
              "Doimiy ish haqi o‘sishining zararsizlik nuqtasiga ta’siri",
              "Eski jamoaning bunga munosabati",
            ],
            mentorQuestion:
              "Agar o‘sha tajribali ustalar 6 oydan keyin boshqa joyga ketsa, biznesingizda nima o‘zgaradi?",
            recommendedTopicIds: ["xodimlarni-oqitish", "operatsion-jarayon"],
          },
        },
        {
          id: "opt-2b",
          label: "B",
          title: "Vizual SOP va tizimli onboarding joriy qilish",
          description:
            "Har bir mahsulot uchun bosqichma-bosqich foto-yo‘riqnoma va 7 kunlik o‘qitish chek-listini yaratish.",
          opportunityCost:
            "Yo‘riqnomalarni tayyorlashga 2–3 hafta vaqt va boshqaruvchi e’tibori ketadi.",
          deltas: {
            capitalMillionUzs: -8,
            monthlyProfitMillionUzs: 3,
            qualityScore: 8,
            employeeSatisfaction: 10,
            riskLevel: -8,
            operationalReadiness: 16,
          },
          competencyScores: [
            {
              competencyId: "xodimlarni_boshqarish",
              earned: 10,
              available: 10,
              reason: "Takrorlanadigan va shaffof o‘qitish tizimi yaratildi.",
            },
            {
              competencyId: "operatsion_boshqaruv",
              earned: 10,
              available: 10,
              reason: "Sifat shaxsiy xotiradan emas, vizual standartdan kelib chiqadi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Yangi xodimlar ikki barobar tezroq moslashdi. Filiallar o‘rtasidagi vazn va ko‘rinish farqi keskin kamaydi.",
            pros: ["Barqaror sifat", "Yangi filialga xodim tayyorlash osonlashadi", "Xodimlar o‘ziga ishonchi ortadi"],
            risks: ["SOP lar muntazam yangilanmasa, eskirib qolishi mumkin"],
            realBusinessNote:
              "Kuchli tarmoqlarda ichki o‘qitish va aniq vizual standartlar sifatni saqlashning asosiy vositasi hisoblanadi.",
            conceptLearned: "Standart operatsion jarayon (SOP) va Onboarding",
            conceptExplanation:
              "Yaxshi SOP murakkab ishni oddiy, takrorlanadigan va tekshirsa bo‘ladigan qadamlarga ajratadi.",
            mentorStrength: "Siz muammoning ildizini (standart yo‘qligini) ko‘ra oldingiz.",
            mentorMissingFactors: ["Standartlarga amal qilinishini kim va qanday tezlikda tekshirishi"],
            mentorQuestion:
              "Qanday qilib SOP ni shunday qisqa qilasizki, band oshpaz ham uni haqiqatda ishlatsin?",
            recommendedTopicIds: ["operatsion-jarayon", "xodimlarni-oqitish"],
          },
        },
        {
          id: "opt-2c",
          label: "C",
          title: "Jarayonni o‘zgartirmay maoshni oshirish",
          description: "Xodimlar diqqatliroq ishlashi uchun barchaga 15% ustama berish.",
          opportunityCost: "Xarajat oshadi, ammo sifat muammosining texnik sababi bartaraf etilmaydi.",
          deltas: {
            capitalMillionUzs: -10,
            monthlyProfitMillionUzs: -6,
            qualityScore: 1,
            employeeSatisfaction: 5,
            riskLevel: 5,
            operationalReadiness: 0,
          },
          competencyScores: [
            {
              competencyId: "xodimlarni_boshqarish",
              earned: 4,
              available: 10,
              reason: "Motivatsiya vaqtincha oshdi, ammo ko‘nikma va standart yaratilmadi.",
            },
            {
              competencyId: "operatsion_boshqaruv",
              earned: 3,
              available: 10,
              reason: "Tizimli muammo pul bilan hal qilinmadi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Jamoaning kayfiyati vaqtincha ko‘tarildi, lekin ikki haftadan keyin o‘sha-o‘sha xatolar yana takrorlandi.",
            pros: ["Xodimlarni qisqa muddatda ushlab qolishga yordam beradi"],
            risks: ["Doimiy xarajat oshib, foyda marjasi kamayadi"],
            realBusinessNote:
              "Boshqaruv amaliyotida «bilmaganlik» muammosi maosh bilan emas, o‘qitish va standart bilan hal qilinadi.",
            conceptLearned: "Motivatsiya va ko‘nikma farqi",
            conceptExplanation:
              "Xodim xohlamaganidan emas, aniq qoidani bilmaganidan xato qilayotgan bo‘lsa, maosh oshirish natija bermaydi.",
            mentorStrength: "Siz jamoa mamnunligini saqlab qolish haqida o‘yladingiz.",
            mentorMissingFactors: ["Xatolar sababini (motivatsiyami yoki bilimsizlikmi) tekshirish"],
            mentorQuestion:
              "Agar xodim to‘g‘ri standartni bilmasa, qo‘shimcha oylik uni tezroq o‘rgatadimi?",
            recommendedTopicIds: ["xodimlarni-oqitish", "foyda-marjasi"],
          },
        },
        {
          id: "opt-2d",
          label: "D",
          title: "Assortimentni keskin qisqartirish",
          description: "Faqat eng oson va mashhur 10 ta mahsulotni qoldirib, murakkablarini to‘xtatish.",
          opportunityCost: "Ba’zi sodiq mijozlar sevimli mahsulotini topa olmasligi mumkin.",
          deltas: {
            capitalMillionUzs: 0,
            monthlyProfitMillionUzs: 1,
            qualityScore: 6,
            employeeSatisfaction: 4,
            riskLevel: -2,
            operationalReadiness: 9,
          },
          competencyScores: [
            {
              competencyId: "xodimlarni_boshqarish",
              earned: 7,
              available: 10,
              reason: "Yangi xodimlar uchun o‘rganish yuki sezilarli kamaydi.",
            },
            {
              competencyId: "operatsion_boshqaruv",
              earned: 8,
              available: 10,
              reason: "Murakkablikni kamaytirish orqali sifat barqarorlashdi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Ishlab chiqarish soddalashdi va xatolar kamaydi. Endi qisqartirilgan assortimentni barqaror ushlab turish osonroq.",
            pros: ["Xatolar va brak kamayadi", "Yangi xodim tezroq o‘rganadi"],
            risks: ["O‘rtacha chek yoki mijozlar soni qisqarishi mumkin"],
            realBusinessNote:
              "Assortimentni tozalash (ABC tahlil) ko‘plab bizneslarga kam foydali va murakkab mahsulotlardan voz kechishga yordam beradi.",
            conceptLearned: "Murakkablikni boshqarish (Focus)",
            conceptExplanation:
              "Hamma narsani birdek zo‘r qilish qiyin. Kamroq, ammo barqaror mahsulot ba’zan yuqoriroq foyda keltiradi.",
            mentorStrength: "Siz jarayonni soddalashtirish orqali sifatni himoya qildingiz.",
            mentorMissingFactors: ["Qaysi mahsulotlar eng yuqori marja va takroriy xarid berishi"],
            mentorQuestion:
              "Assortimentdan qaysi mahsulotni olib tashlashdan oldin nimani o‘lchagan bo‘lardingiz?",
            recommendedTopicIds: ["operatsion-jarayon", "mijoz-segmenti"],
          },
        },
      ],
    },
    {
      id: "step-3-pricing",
      order: 3,
      type: "financial_calculator",
      title: "Xomashyo qimmatlashishi va narxlash",
      objective:
        "Jonli kalkulyator yordamida birlik tannarx +15% oshganda foyda va zararsizlik nuqtasini tahlil qilish.",
      context:
        "Shartli o‘quv misol: asosiy mahsulotingizning sotuv narxi 20 000 so‘m, o‘zgaruvchan tannarxi 12 000 so‘m, oylik doimiy xarajatlar 40 mln so‘m va oylik savdo 6 000 dona. Xomashyo narxi +15% ga oshib, tannarx 13 800 so‘mga chiqdi!",
      evidenceNote:
        "Kalkulyatordagi barcha qiymatlar o‘quv modeli hisoblanadi; formula natijalari bir zumda yangilanadi.",
      evidenceStatus: "derived",
      options: [
        {
          id: "opt-3a",
          label: "A",
          title: "Narxni o‘zgartirmasdan qoldirish",
          description: "Mijozlarni saqlab qolish uchun eski 20 000 so‘mlik narxda davom etish.",
          opportunityCost: "Har bir sotuvdan olinadigan birlik foyda (contribution) 1 800 so‘mga kamayadi.",
          deltas: {
            monthlyProfitMillionUzs: -10.8,
            riskLevel: 12,
          },
          competencyScores: [
            {
              competencyId: "moliyaviy_savodxonlik",
              earned: 4,
              available: 10,
              reason: "Marja qisqarishi va zararsizlik nuqtasi oshishi e’tiborsiz qoldi.",
            },
            {
              competencyId: "marketing",
              earned: 7,
              available: 10,
              reason: "Mijoz ishonchini saqlashga harakat qilindi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Xomashyo 15% oshgani sabab oylik operatsion foyda keskin tushib ketdi. Zararsizlik nuqtasi 5 000 donadan 6 452 donaga chiqdi!",
            pros: ["Mijozlar narx o‘zgarishini sezmaydi"],
            risks: ["6 000 dona savdoda biznes 2,8 mln so‘m zararga o‘tib ketadi!"],
            realBusinessNote:
              "Inflyatsiya sharoitida narxni uzoq vaqt muzlatib qo‘yish kichik biznesda tezda kassa uzilishiga olib keladi.",
            conceptLearned: "Zararsizlik nuqtasining sezgirligi",
            conceptExplanation:
              "O‘zgaruvchan tannarx oshganda, foydani saqlab qolish uchun kerak bo‘ladigan savdo hajmi o‘ylagandan tezroq o‘sadi.",
            mentorStrength: "Siz mijozlarning narxga sezgirligini hisobga oldingiz.",
            mentorMissingFactors: ["6 000 dona savdoda biznes haqiqatan ham zararga kirishini tekshirish"],
            mentorQuestion:
              "Agar narx o‘zgarmay qolsa, qo‘shimcha 452+ dona mahsulotni qayerga sotasiz?",
            recommendedTopicIds: ["zararsizlik-nuqtasi", "foyda-marjasi"],
          },
        },
        {
          id: "opt-3b",
          label: "B",
          title: "Narxni bosqichma-bosqich +10% ga oshirish (22 000 so‘m)",
          description: "Xarajat o‘sishini qoplash va mijozlarni keskin cho‘chitmaslik o‘rtasidagi muvozanat.",
          opportunityCost: "Narxga sezgir kichik qism mijozlar soni kamayishi mumkin.",
          deltas: {
            monthlyProfitMillionUzs: 1.2,
            riskLevel: -4,
            operationalReadiness: 4,
          },
          competencyScores: [
            {
              competencyId: "moliyaviy_savodxonlik",
              earned: 10,
              available: 10,
              reason: "Birlik marja va zararsizlik nuqtasi muvozanatli saqlandi.",
            },
            {
              competencyId: "marketing",
              earned: 9,
              available: 10,
              reason: "Xarajatni keskin emas, bosqichma-bosqich aks ettirish tanlandi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "22 000 so‘mlik narxda birlik farq 8 200 so‘mni tashkil qiladi. Zararsizlik nuqtasi 4 878 donaga tushib, biznes barqaror foydada qoladi.",
            pros: ["Moliyaviy barqarorlik saqlandi", "Xarajat o‘sishi adolatli qoplandi"],
            risks: ["Mijozlarga sifat yoki qadoqlash qiymatini tushuntirish zarur"],
            realBusinessNote:
              "Tajribali tadbirkorlar xomashyo narxi oshganda barcha mahsulotlarni birdaniga emas, qiymatiga qarab bosqichma-bosqich qayta narxlaydi.",
            conceptLearned: "Birlik marja (Contribution Margin)",
            conceptExplanation:
              "Doimiy xarajatlarni qoplab, foyda yaratadigan asosiy kuch — har bir sotilgan birlikdan qoladigan sof farqdir.",
            mentorStrength: "Siz moliyaviy formulaga tayanib, keskin bo‘lmagan narx yechimini topdingiz.",
            mentorMissingFactors: ["Qaysi qo‘shimcha qiymat (masalan, qulay qadoq) narx o‘sishini oqlaydi"],
            mentorQuestion:
              "Agar narx +10% oshsa-yu, savdo hajmi 5% kamaysa, operatsion foydangiz qanday o‘zgaradi? Yuqoridagi kalkulyatorda sinab ko‘ring!",
            recommendedTopicIds: ["ustama-narx", "tannarx"],
          },
        },
        {
          id: "opt-3c",
          label: "C",
          title: "Xomashyo va brakni optimallashtirish + kichik narx tuzatish",
          description: "Ulgurji xarid orqali tannarxni tushirish va narxni faqat +5% oshirish.",
          opportunityCost: "Yetkazib beruvchilar bilan muzokara va retsept sinovlari vaqt talab qiladi.",
          deltas: {
            capitalMillionUzs: -4,
            monthlyProfitMillionUzs: 2,
            qualityScore: 2,
            riskLevel: -5,
          },
          competencyScores: [
            {
              competencyId: "moliyaviy_savodxonlik",
              earned: 9,
              available: 10,
              reason: "Narx va tannarx ikkala tomondan boshqarildi.",
            },
            {
              competencyId: "marketing",
              earned: 9,
              available: 10,
              reason: "Mijozga tushadigan yuk minimal bo‘ldi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Tannarxdagi isrofni kamaytirish va kichik narx tuzatish orqali ham mijozlar, ham foyda marjasi himoya qilindi.",
            pros: ["Raqobatbardosh narx saqlandi", "Ichki samaradorlik oshdi"],
            risks: ["Arzonroq xomashyo sifatni tushirib yubormasligini qat’iy nazorat qilish shart"],
            realBusinessNote:
              "Ko‘p hollarda tannarxni kamaytirishning eng xavfsiz yo‘li — retseptni buzish emas, brak va logistika yo‘qotishlarini qisqartirishdir.",
            conceptLearned: "Samaradorlik orqali marjani himoya qilish",
            conceptExplanation:
              "Foyda = (Narx − Tannarx) × Hajm − Doimiy xarajat. Bu tenglamada har doim bir nechta dastak mavjud.",
            mentorStrength: "Siz faqat narxni oshirishga emas, tannarxni boshqarishga ham e’tibor berdingiz.",
            mentorMissingFactors: ["Arzonroq yetkazib beruvchining sifati va yetkazish barqarorligi"],
            mentorQuestion:
              "Tannarxni 500 so‘mga tushirish uchun sifatni pasaytirsangiz, uzoq muddatli takroriy xaridga qanday ta’sir qiladi?",
            recommendedTopicIds: ["tannarx", "foyda-marjasi"],
          },
        },
      ],
    },
    {
      id: "step-4-opendata",
      order: 4,
      type: "open_data_decision",
      title: "Yangi filial uchun hudud tanlash (Open Data)",
      objective:
        "Bir nechta ko‘rsatkichni solishtirish va statistikada yetishmayotgan muhim ma’lumotni aniqlash.",
      context:
        "Endi yangi filial ochish uchun 3 ta shartli demo hududni (Hudud A, Hudud B, Hudud C) solishtiring. Eslatma: bular rasmiy O‘zbekiston ma’lumotlari emas, o‘quv mashqi uchun demo ko‘rsatkichlardir.",
      evidenceNote:
        "Demo ma’lumot to‘plami: aholi soni, o‘rtacha ish haqi, o‘sish sur’ati, faol oziq-ovqat nuqtalari va shartli ijara indeksi.",
      evidenceStatus: "demo",
      missingDataOptions: [
        { id: "miss-rent", label: "Aniq ko‘cha bo‘yicha ijara narxi", isCritical: true },
        { id: "miss-foot", label: "Piyodalar oqimi va parkovka qulayligi", isCritical: true },
        { id: "miss-comp", label: "To‘g‘ridan-to‘g‘ri raqobatchilar sifati va narxi", isCritical: true },
        { id: "miss-color", label: "Hududda eng mashhur bino rangi", isCritical: false },
      ],
      options: [
        {
          id: "opt-4a",
          label: "A",
          title: "Hudud A — eng katta aholi, yuqori raqobat",
          description: "Aholi 850 ming, ish haqi 5 200 ming so‘m, 420 ta raqobatchi, ijara indeksi 135.",
          opportunityCost: "Yuqori ijara va kuchli raqobat sabab marketing va doimiy xarajatlar katta bo‘ladi.",
          deltas: {
            capitalMillionUzs: -25,
            monthlyProfitMillionUzs: 3,
            riskLevel: 9,
            operationalReadiness: 2,
          },
          competencyScores: [
            {
              competencyId: "bozor_tahlili",
              earned: 8,
              available: 10,
              reason: "Katta bozor salohiyati ko‘rilgan, ammo raqobat va ijara og‘irligi bor.",
            },
            {
              competencyId: "malumotlar_bilan_ishlash",
              earned: 8,
              available: 10,
              reason: "Bir nechta ko‘rsatkich taqqoslandi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Hudud A da talab katta, lekin yuqori ijara va raqobat sabab zararsizlik nuqtasi boshqa hududlarga qaraganda yuqoriroq.",
            pros: ["Katta aholi va barqaror oqim", "Yuqori o‘rtacha ish haqi"],
            risks: ["Ijara xarajatlari yuqori", "Mijoz jalb qilish qimmatroq"],
            realBusinessNote:
              "Bitta asosiy bozor har doim ham eng yaxshi foyda bermaydi — joylashuv narxi va raqobat hal qiluvchi bo‘lishi mumkin.",
            conceptLearned: "Bozor hajmi va sof imkoniyat farqi",
            conceptExplanation:
              "Aholi soni katta bo‘lgani bilan raqobatchilar va xarajatlar yuqori bo‘lsa, bo‘sh imkoniyat (gap) tor bo‘lishi mumkin.",
            mentorStrength: "Siz yuqori talab va xarid qobiliyatiga tayandingiz.",
            mentorMissingFactors: [
              "Aniq ko‘cha bo‘yicha ijara narxi",
              "Raqobatchilarning bo‘sh qolgan narx/sifat segmenti",
            ],
            mentorQuestion:
              "Hudud A dagi yuqori ijarani qoplash uchun kuniga nechta qo‘shimcha mijoz kerak bo‘ladi?",
            recommendedTopicIds: ["bozor-hajmi", "raqobatchilar"],
          },
        },
        {
          id: "opt-4b",
          label: "B",
          title: "Hudud B — tez o‘sish, mo‘tadil raqobat va ijara",
          description: "Aholi 520 ming, ish haqi 4 600 ming so‘m (+14% o‘sish), 180 ta raqobatchi, ijara indeksi 95.",
          opportunityCost: "Bozor Hudud A dan kichikroq, ammo o‘sish sur’ati va xarajat nisbati qulay.",
          deltas: {
            capitalMillionUzs: -18,
            monthlyProfitMillionUzs: 5,
            riskLevel: -3,
            operationalReadiness: 6,
          },
          competencyScores: [
            {
              competencyId: "bozor_tahlili",
              earned: 10,
              available: 10,
              reason: "Talab o‘sishi, raqobat va ijara indeksi o‘rtasidagi eng qulay muvozanat baholandi.",
            },
            {
              competencyId: "malumotlar_bilan_ishlash",
              earned: 10,
              available: 10,
              reason: "Faqat mutlaq raqam emas, o‘sish va nisbiy ko‘rsatkichlar ham inobatga olindi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Hudud B o‘rganish uchun eng muvozanatli nomzod bo‘lib chiqdi: o‘rtacha ish haqi tez o‘smoqda, ijara esa nisbatan past.",
            pros: ["Mo‘tadil raqobat", "Tez o‘sayotgan xarid qobiliyati", "Past boshlang‘ich ijara riski"],
            risks: ["Joyiga borib haqiqiy piyodalar oqimini tekshirish baribir shart"],
            realBusinessNote:
              "Ochiq statistika eng yaxshi nomzod hududni saralab beradi, lekin yakuniy qaror joyidagi kuzatuv bilan tasdiqlanadi.",
            conceptLearned: "Ko‘p o‘lchovli bozor tahlili",
            conceptExplanation:
              "Yagona ko‘rsatkich (masalan, faqat aholi) hech qachon to‘liq javob bermaydi. Dinamika + xarajat + raqobat birga qaraladi.",
            mentorStrength: "Siz o‘sish sur’ati va ijara yukini birga solishtirdingiz.",
            mentorMissingFactors: [
              "O‘rtacha ish haqi hamma qatlam uchun bir xil emasligi",
              "Hududdagi mavsumiylik va transport qulayligi",
            ],
            mentorQuestion:
              "Agar rasmiy ma’lumotda Hudud B yaxshi ko‘rinsa-yu, joyiga borganda asosiy ko‘chalar ta’mirlanayotgan bo‘lsa, qaroringiz o‘zgaradimi?",
            recommendedTopicIds: ["bozor-hajmi", "risklarni-baholash"],
          },
        },
        {
          id: "opt-4c",
          label: "C",
          title: "Hudud C — eng past ijara, ammo sekin o‘sish",
          description: "Aholi 310 ming, ish haqi 3 400 ming so‘m (+5% o‘sish), 75 ta raqobatchi, ijara indeksi 68.",
          opportunityCost: "Xarid qobiliyati pastroq bo‘lgani uchun qimmat mahsulotlarni sotish qiyin bo‘lishi mumkin.",
          deltas: {
            capitalMillionUzs: -12,
            monthlyProfitMillionUzs: 2,
            riskLevel: 2,
            operationalReadiness: 3,
          },
          competencyScores: [
            {
              competencyId: "bozor_tahlili",
              earned: 7,
              available: 10,
              reason: "Past xarajat afzalligi ko‘rildi, ammo talab hajmi cheklangan.",
            },
            {
              competencyId: "malumotlar_bilan_ishlash",
              earned: 7,
              available: 10,
              reason: "Xarid qobiliyati bilan assortiment mosligi chuqurroq tekshirilishi kerak.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Past ijara sabab moliyaviy kirish xarajati kichik, ammo yuqori chekli mahsulotlarga talab yetarli bo‘lmasligi mumkin.",
            pros: ["Eng kam boshlang‘ich investitsiya", "Past raqobat"],
            risks: ["Assortiment va narxni mahalliy daromadga moslash talab etiladi"],
            realBusinessNote:
              "Past xarajatli hududlarda biznes modeli ham boshqacha — ko‘proq ommaviy, hamyonbop mahsulotlarga moslashtiriladi.",
            conceptLearned: "Hudud va biznes modeli mosligi",
            conceptExplanation:
              "Bitta narx siyosati va assortiment barcha hududlarda birdek ishlamaydi.",
            mentorStrength: "Siz boshlang‘ich xarajatni minimallashtirishni birinchi o‘ringa qo‘ydingiz.",
            mentorMissingFactors: [
              "Mahalliy aholining o‘rtacha xarid cheki",
              "Logistika masofasi va yetkazish narxi",
            ],
            mentorQuestion:
              "Hudud C da ishlash uchun mahsulot assortimenti va narxingizni qanday o‘zgartirgan bo‘lardingiz?",
            recommendedTopicIds: ["bozor-hajmi", "mijoz-segmenti"],
          },
        },
      ],
    },
    {
      id: "step-5-scale",
      order: 5,
      type: "decision",
      title: "Yakuniy bosqich: kengayish va sifat muvozanati",
      objective:
        "Tez o‘sish, standartlashtirish, franshiza yoki konsolidatsiya strategiyalaridan birini ongli tanlash.",
      context:
        "Biznesingiz endi bir nechta nuqtada ishlamoqda, lekin operatsion murakkablik oshib bormoqda. Keyingi 12 oy uchun strategik yo‘nalishni tanlang.",
      evidenceNote:
        "Qaroringiz oldingi 4 bosqichda shakllangan kapital, sifat va operatsion tayyorgarlik darajangizga tayanadi.",
      evidenceStatus: "educational",
      options: [
        {
          id: "opt-5a",
          label: "A",
          title: "Tezda yana 5 ta filial ochish",
          description: "Katta bozor ulushini egallash uchun agressiv kengayish.",
          opportunityCost: "Boshqaruv va kassa zaxirasi keskin zo‘riqadi.",
          deltas: {
            capitalMillionUzs: -30,
            monthlyProfitMillionUzs: 4,
            qualityScore: -12,
            riskLevel: 22,
            operationalReadiness: -8,
          },
          competencyScores: [
            {
              competencyId: "strategik_fikrlash",
              earned: 5,
              available: 10,
              reason: "Yuqori ambitsiya bor, ammo sifat va zaxira risklari katta.",
            },
            {
              competencyId: "risklarni_baholash",
              earned: 3,
              available: 10,
              reason: "Tez o‘sishning kassa va boshqaruv risklari yuqori.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Bozordagi ko‘rinish keskin oshdi, ammo boshqaruv murakkabligi va sifat nazorati eng katta muammoga aylandi.",
            pros: ["Tez brend kengayishi"],
            risks: ["Kassa uzilishi ehtimoli oshadi", "Sifat pasayishi brendga zarar yetkazishi mumkin"],
            realBusinessNote:
              "Ko‘plab tez o‘sgan bizneslar aynan ichki tizim ulgurmagan pallada qiyinchilikka duch keladi.",
            conceptLearned: "O‘sish va barqarorlik muvozanati",
            conceptExplanation:
              "Tezlik har doim ham ustunlik emas; boshqarilmaydigan o‘sish xatolarni bir necha barobar kattalashtiradi.",
            mentorStrength: "Siz bozor ulushini tez kengaytirishga jur’at qildingiz.",
            mentorMissingFactors: ["5 ta yangi filial menejerini qayerdan olish"],
            mentorQuestion:
              "Agar keyingi 3 oy davomida ikkita filialingiz zararga ishlasa, zaxira kapitalingiz bunga dosh beradimi?",
            recommendedTopicIds: ["risklarni-baholash", "pul-oqimi"],
          },
        },
        {
          id: "opt-5b",
          label: "B",
          title: "Avval jarayonlarni standartlashtirib, keyin kengayish",
          description: "Sifat nazorati, hisobot va logistikani mustahkamlab, keyin reja asosida o‘sish.",
          opportunityCost: "Qisqa muddatda sekinroq ko‘rinishingiz mumkin.",
          deltas: {
            capitalMillionUzs: -10,
            monthlyProfitMillionUzs: 5,
            qualityScore: 6,
            employeeSatisfaction: 8,
            riskLevel: -10,
            operationalReadiness: 18,
          },
          competencyScores: [
            {
              competencyId: "strategik_fikrlash",
              earned: 10,
              available: 10,
              reason: "Uzoq muddatli barqaror masshtablash strategiyasi tanlandi.",
            },
            {
              competencyId: "risklarni_baholash",
              earned: 10,
              available: 10,
              reason: "Tizim tayyor bo‘lmaguncha katta risk olinmadi.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Biznesingiz boshqariladigan, sifatli va investor/hamkorlar uchun ishonchli tarmoqqa aylandi.",
            pros: ["Yuqori operatsion tayyorgarlik", "Kamaytirilgan xato va risk", "Barqaror sifat"],
            risks: ["Raqobatchi ba’zi joylashuvlarni oldinroq egallashi mumkin"],
            realBusinessNote:
              "Uzoq yillar davom etadigan yirik tarmoqlar o‘sish tezligini sifat va tizim tayyorgarligi bilan muvofiqlashtiradi.",
            conceptLearned: "Barqaror masshtablash (Sustainable Scaling)",
            conceptExplanation:
              "Har bir yangi filial mavjud tizimning nusxasi bo‘lishi kerak. Tizim tayyor bo‘lmasa, siz muammoni ko‘paytirasiz.",
            mentorStrength: "Siz uzoq muddatli sifat va tizimni birinchi o‘ringa qo‘ydingiz.",
            mentorMissingFactors: ["Standartlashtirish tugagach birinchi kengayish mezonlari"],
            mentorQuestion:
              "Qaysi 3 ta aniq ko‘rsatkich bajarilsa, «endi yangi filial ochishga tayyormiz» deb qaror qilasiz?",
            recommendedTopicIds: ["operatsion-jarayon", "risklarni-baholash"],
          },
        },
        {
          id: "opt-5c",
          label: "C",
          title: "Franshiza modelini ishga tushirish",
          description: "Hamkorlar kapitali hisobidan brendni kengaytirish.",
          opportunityCost: "Hamkorlar ustidan sifat nazorati qiyinlashadi va tayyor qo‘llanma (brandbook + SOP) kerak.",
          deltas: {
            capitalMillionUzs: 15,
            monthlyProfitMillionUzs: 4,
            qualityScore: -5,
            riskLevel: 8,
            operationalReadiness: 5,
          },
          competencyScores: [
            {
              competencyId: "strategik_fikrlash",
              earned: 8,
              available: 10,
              reason: "Kapitalni tejaydigan kengayish modeli ko‘rib chiqildi.",
            },
            {
              competencyId: "risklarni_baholash",
              earned: 7,
              available: 10,
              reason: "Moliyaviy risk kam, lekin brend sifati riski mavjud.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Hamkorlar kapitali yordamida tezroq o‘sish imkoniyati paydo bo‘ldi, lekin kuchli nazorat tizimi talab etiladi.",
            pros: ["Kam shaxsiy kapital bilan o‘sish", "Yangi hududlarga tez kirish"],
            risks: ["Standartsiz franshiza brend obro‘siga tez putur yetkazadi"],
            realBusinessNote:
              "Muvaffaqiyatli franshiza faqat o‘zi kuchli ishlagan va to‘liq hujjatlashtirilgan biznes model asosida quriladi.",
            conceptLearned: "Hamkorlik orqali masshtablash",
            conceptExplanation:
              "Franshiza — bu mahsulot emas, ishlaydigan biznes tizimini sotishdir.",
            mentorStrength: "Siz boshqa investorlar resursidan foydalanib o‘sishni ko‘zdingiz.",
            mentorMissingFactors: ["Hamkor sifatni buzsa qo‘llaniladigan nazorat mexanizmlari"],
            mentorQuestion:
              "Sizning hozirgi hujjatlaringiz va SOP laringiz notanish hamkorga biznesni muvaffaqiyatli yuritish uchun yetarlimi?",
            recommendedTopicIds: ["operatsion-jarayon", "risklarni-baholash"],
          },
        },
        {
          id: "opt-5d",
          label: "D",
          title: "Mavjud filiallarni konsolidatsiya qilish",
          description: "Yangi nuqta ochmay, mavjud do‘konlarning o‘rtacha cheki va foydasini oshirish.",
          opportunityCost: "Yangi hududlarga chiqish keyingi yilga qoldiriladi.",
          deltas: {
            capitalMillionUzs: 5,
            monthlyProfitMillionUzs: 4,
            qualityScore: 8,
            employeeSatisfaction: 6,
            riskLevel: -12,
            operationalReadiness: 12,
          },
          competencyScores: [
            {
              competencyId: "strategik_fikrlash",
              earned: 9,
              available: 10,
              reason: "Mavjud aktivlardan maksimal foyda olish strategiyasi tanlandi.",
            },
            {
              competencyId: "risklarni_baholash",
              earned: 10,
              available: 10,
              reason: "Eng xavfsiz va moliyaviy intizomli yondashuv.",
            },
          ],
          feedback: {
            outcomeSummary:
              "Mavjud filiallarning rentabelligi va xizmat sifati sezilarli oshdi, kassa zaxirasi mustahkamlandi.",
            pros: ["Eng past risk", "Mavjud mijozlardan ko‘proq qaytish"],
            risks: ["Uzoq vaqt kengaymaslik bozorni raqobatchilarga qoldirishi mumkin"],
            realBusinessNote:
              "Ba’zan eng foydali o‘sish yangi filial ochishda emas, eski filialning samaradorligini 20% oshirishda bo‘ladi.",
            conceptLearned: "Intensiv o‘sish (Same-store growth)",
            conceptExplanation:
              "Yangi nuqta ochish — ekstensiv o‘sish; mavjud nuqtadan ko‘proq foyda chiqarish — intensiv o‘sish.",
            mentorStrength: "Siz mavjud resurslardan unumli foydalanish va riskni kamaytirishni tanladingiz.",
            mentorMissingFactors: ["Mavjud filiallarda qancha o‘sish potensiali qolgani"],
            mentorQuestion:
              "Yangi nuqta ochishdan oldin mavjud filiallaringizning qaysi ko‘rsatkichini 15% yaxshilash eng tez foyda beradi?",
            recommendedTopicIds: ["foyda-marjasi", "mijoz-segmenti"],
          },
        },
      ],
    },
  ],
};
