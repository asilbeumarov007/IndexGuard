import type { ContentItem } from "@/types/content";

export const CONTENT_ITEMS: ContentItem[] = [
  {
    id: "lesson-tushum-va-foyda",
    slug: "tushum-va-foyda",
    title: "Tushum va foyda: nega savdo ko‘p bo‘lsa ham pul qolmaydi?",
    summary:
      "Kassaga tushgan umumiy pul (tushum) va barcha xarajatlar ayrilgandan keyingi haqiqiy natija (foyda) o‘rtasidagi asosiy farqni sodda misollar bilan tushunib oling.",
    type: "dars",
    topicIds: ["tushum-va-foyda", "foyda-marjasi", "tannarx"],
    difficulty: "boshlangich",
    durationMinutes: 6,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["savdo bor lekin foyda yoq", "tushum", "sof foyda", "kassa", "pul qolmayapti"],
    sections: {
      whatIsIt:
        "Tushum — bu mahsulot yoki xizmat sotishdan tushgan jami pul. Foyda esa shu tushumdan xomashyo, ish haqi, ijara, logistika va soliqlar kabi barcha xarajatlar ayrilgandan keyin qoladigan qismdir.",
      whyItMatters:
        "Ko‘plab yangi tadbirkorlar kunlik savdo hajmiga qarab o‘zini foydada deb o‘ylaydi. Aslida yuqori tushum bilan ham past narx yoki nazoratsiz xarajatlar sabab zarar ko‘rish mumkin.",
      example:
        "Qandolatchilik do‘koni oyiga 100 mln so‘mlik savdo qildi. Xomashyo 60 mln, ijara va ish haqi 35 mln, yetkazib berish 8 mln so‘m bo‘lsa, tushum 100 mln bo‘lgani bilan biznes 3 mln so‘m zararga ishlagan.",
      application:
        "Har hafta tushumni alohida, to‘g‘ridan-to‘g‘ri xarajatlarni alohida va doimiy xarajatlarni alohida jadvalda yuritishni odat qiling.",
      commonMistake:
        "Kassadagi pulni shaxsiy daromad deb hisoblab, keyingi xomashyo xaridi va ijara uchun zaxira qoldirmaslik.",
      keyTakeaways: [
        "Tushum — biznes hajmini ko‘rsatadi, foyda — uning samaradorligini.",
        "Chegirma berishdan oldin foyda qismingiz qancha qolishini hisoblang.",
        "Foydani kamida oyiga bir marta, to‘liq xarajatlar bilan tekshiring.",
      ],
    },
    relatedExerciseRoute: "/practice/safia-founder",
  },
  {
    id: "lesson-tannarx",
    slug: "tannarx",
    title: "Tannarxni to‘g‘ri hisoblash: yashirin xarajatlar qayerda?",
    summary:
      "Bir dona mahsulotning haqiqiy tannarxini hisoblashda faqat xomashyo emas, qadoqlash, brak va yetkazib berish xarajatlarini ham kiritish tartibi.",
    type: "dars",
    topicIds: ["tannarx", "foyda-marjasi", "ustama-narx"],
    difficulty: "boshlangich",
    durationMinutes: 7,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["tannarx", "xarajat", "yashirin xarajat", "savdo bor lekin foyda yoq"],
    sections: {
      whatIsIt:
        "Tannarx — bitta mahsulot yoki xizmatni mijozga yetkazishgacha sarflanadigan barcha bevosita va tegishli xarajatlar yig‘indisi.",
      whyItMatters:
        "Agar tannarx noto‘g‘ri hisoblansa, sotuv narxi ham noto‘g‘ri belgilanadi. Natijada har bir sotilgan mahsulot biznesni sekin-asta zararga olib boradi.",
      example:
        "Bir dona shirinlikning xomashyosi 10 000 so‘m bo‘lsin. Quti 1 200 so‘m, ishlab chiqarishdagi yo‘qotish (brak) 500 so‘m, yetkazish 800 so‘m. Demak, haqiqiy o‘zgaruvchan tannarx 10 000 emas, 12 500 so‘m.",
      application:
        "Eng ko‘p sotiladigan 5 ta mahsulotingiz uchun texnologik karta tuzing: xomashyo + qadoqlash + yo‘qotish + komissiya.",
      commonMistake:
        "Xomashyo narxi 10–15% oshganda eski tannarx bilan ishlashda davom etish.",
      keyTakeaways: [
        "Yashirin xarajatlar (brak, qadoq, komissiya) o‘rtacha 10–25% gacha borishi mumkin.",
        "O‘zgaruvchan va doimiy xarajatlarni alohida ajrating.",
        "Xomashyo narxi o‘zgarganda tannarxni qayta hisoblang.",
      ],
    },
    relatedExerciseRoute: "/practice/safia-founder",
  },
  {
    id: "lesson-foyda-marjasi",
    slug: "foyda-marjasi",
    title: "Foyda marjasi nima va u qanday o‘qiladi?",
    summary:
      "Marja biznesning moliyaviy chidamliligini o‘lchaydi. Ushbu darsda marjani to‘g‘ri hisoblash va chegirma ta’sirini tahlil qilishni o‘rganasiz.",
    type: "dars",
    topicIds: ["foyda-marjasi", "ustama-narx", "tushum-va-foyda"],
    difficulty: "boshlangich",
    durationMinutes: 5,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["marja", "rentabellik", "chegirma", "foyda kam"],
    sections: {
      whatIsIt:
        "Foyda marjasi = (Foyda / Sotuv tushumi) × 100%. U har 100 so‘mlik savdodan necha so‘m foyda qolayotganini ko‘rsatadi.",
      whyItMatters:
        "Past marjali biznesda hatto kichik chegirma yoki xomashyo qimmatlashishi foydani nolga tushirib qo‘yishi mumkin.",
      example:
        "Mahsulot 20 000 so‘mga sotiladi, tannarxi 12 000 so‘m. Birlik marja (contribution) 8 000 so‘m, foizda esa 8 000 / 20 000 = 40%.",
      application:
        "Aksiya yoki chegirma e’lon qilishdan oldin yangi marja necha foizga tushishini va xarajatni qoplash uchun savdo necha marta oshishi kerakligini hisoblang.",
      commonMistake:
        "Marja va ustama narxni bir xil tushuncha deb hisoblash.",
      keyTakeaways: [
        "Marja har doim sotuv narxiga (tushumga) nisbatan hisoblanadi.",
        "Chegirma to‘g‘ridan-to‘g‘ri marjadan olinadi.",
        "Yuqori marja biznesga xatolar va mavsumiylikdan himoya beradi.",
      ],
    },
    relatedExerciseRoute: "/practice/safia-founder",
  },
  {
    id: "lesson-ustama-narx",
    slug: "ustama-narx",
    title: "Ustama narx va marja: eng ko‘p uchraydigan xato",
    summary:
      "50% ustama qo‘yish 50% foyda degani emas! Ustama va marja o‘rtasidagi matematik farqni aniq jadval bilan tushuntiramiz.",
    type: "dars",
    topicIds: ["ustama-narx", "foyda-marjasi", "tannarx"],
    difficulty: "boshlangich",
    durationMinutes: 5,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["ustama", "markup", "narx belgilash", "narx qoyish"],
    sections: {
      whatIsIt:
        "Ustama narx (markup) = (Sotuv narxi − Tannarx) / Tannarx × 100%. U xarajat ustiga necha foiz qo‘shilganini bildiradi.",
      whyItMatters:
        "Ko‘plab tadbirkorlar 30% ustama qo‘yib, bemalol 25% chegirma berish mumkin deb o‘ylaydi va natijada zararga ishlaydi.",
      example:
        "Tannarx 100 000 so‘m, ustama 30% → sotuv narxi 130 000 so‘m. Agar 25% chegirma bersangiz, yangi narx 97 500 so‘m bo‘ladi — har bir sotuvdan 2 500 so‘m zarar!",
      application:
        "Narxni belgilaganda ham ustamani, ham marjani yonma-yon hisoblang. Chegirmani esa faqat marjaga nisbatan rejalashtiring.",
      commonMistake:
        "Ustama foizi bilan chegirma foizini to‘g‘ridan-to‘g‘ri solishtirish.",
      keyTakeaways: [
        "100% ustama = 50% marja.",
        "50% ustama = 33.3% marja.",
        "Chegirma berishdan oldin doim yangi sotuv narxini tannarx bilan solishtiring.",
      ],
    },
  },
  {
    id: "lesson-zararsizlik-nuqtasi",
    slug: "zararsizlik-nuqtasi",
    title: "Zararsizlik nuqtasi: biznes qachon o‘zini oqlaydi?",
    summary:
      "Doimiy xarajatlarni qoplash uchun oyiga nechta mahsulot sotish kerakligini hisoblash formulasi va amaliy misoli.",
    type: "dars",
    topicIds: ["zararsizlik-nuqtasi", "tannarx", "foyda-marjasi"],
    difficulty: "orta",
    durationMinutes: 8,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["zararsizlik", "break even", "qachon foydaga chiqaman", "minimal savdo"],
    sections: {
      whatIsIt:
        "Zararsizlik nuqtasi = Doimiy xarajatlar / (Sotuv narxi − Birlik o‘zgaruvchan tannarx). Bu biznes nolga chiqishi uchun kerak bo‘ladigan minimal birlik soni.",
      whyItMatters:
        "Yangi filial yoki biznes ochishdan oldin bu ko‘rsatkich real savdo imkoniyatini tekshirishga yordam beradi.",
      example:
        "Oylik doimiy xarajat 40 mln so‘m, sotuv narxi 20 000 so‘m, o‘zgaruvchan tannarx 12 000 so‘m. Birlik farq 8 000 so‘m. Zararsizlik = 40 000 000 / 8 000 = 5 000 dona.",
      application:
        "Hozirgi kunlik o‘rtacha savdongizni 30 kunga ko‘paytirib, zararsizlik nuqtasi bilan solishtiring.",
      commonMistake:
        "Doimiy xarajatlarga ijara va oylikni kiritib, kommunal, marketing yoki kredit to‘lovlarini unutib qoldirish.",
      keyTakeaways: [
        "Agar sotuv narxi o‘zgaruvchan tannarxdan past bo‘lsa, savdo hajmi oshgani sari zarar kattalashadi.",
        "Doimiy xarajat qanchalik yuqori bo‘lsa, zararsizlik nuqtasiga chiqish shuncha qiyinlashadi.",
        "Rejalashtirishda konservativ (pesimistik) savdo hajmidan foydalaning.",
      ],
    },
    relatedExerciseRoute: "/practice/safia-founder",
  },
  {
    id: "lesson-pul-oqimi",
    slug: "pul-oqimi",
    title: "Pul oqimi (Cash Flow): foydali biznes ham nega yopiladi?",
    summary:
      "Qog‘ozda foyda bor, lekin kassada pul yo‘q — kassa uzilishi qanday yuzaga keladi va uning oldini olish usullari.",
    type: "dars",
    topicIds: ["pul-oqimi", "risklarni-baholash", "tushum-va-foyda"],
    difficulty: "orta",
    durationMinutes: 7,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["pul oqimi", "cash flow", "kassa uzilishi", "pul qolmayapti"],
    sections: {
      whatIsIt:
        "Pul oqimi — ma’lum davr ichida biznes hisobiga haqiqatda kirib kelgan va chiqib ketgan pul mablag‘lari farqi.",
      whyItMatters:
        "Xodimlar oyligi, ijara va yetkazib beruvchilarga pul aynan bugun kerak bo‘ladi. Nasiya savdo ko‘payib ketsa, foydali biznes ham to‘lovga qobiliyatsiz bo‘lib qolishi mumkin.",
      example:
        "Korxona 50 mln so‘mlik buyurtmani 30 kunlik nasiyaga berdi, lekin xomashyo va oylik uchun shu hafta 40 mln so‘m to‘lashi kerak. Qog‘ozda foyda bor, amalda esa kassa uzilishi.",
      application:
        "Kamida 1–2 oylik doimiy xarajatlarga teng moliyaviy zaxira (xavfsizlik yostiqchasi) shakllantiring.",
      commonMistake:
        "Katta miqdordagi mablag‘ni sotilishi uzoq vaqt oladigan tovar zaxirasiga bog‘lab qo‘yish.",
      keyTakeaways: [
        "Foyda — bu hisob-kitob natijasi, pul oqimi — bu tirik qolish sharti.",
        "Nasiya savdo muddati yetkazib beruvchi to‘lov muddatidan qisqa bo‘lishi kerak.",
        "Har hafta kiruvchi va chiquvchi pul jadvalini yangilab boring.",
      ],
    },
  },
  {
    id: "lesson-bozor-hajmi",
    slug: "bozor-hajmi",
    title: "Bozor hajmini baholash: ochiq ma’lumotlardan to‘g‘ri foydalanish",
    summary:
      "Faqat aholi soniga qarab biznes ochish xatodir. Xarid qobiliyati, faol korxonalar va yetishmayotgan omillarni birga tahlil qilish usuli.",
    type: "tadqiqot",
    topicIds: ["bozor-hajmi", "mijoz-segmenti", "raqobatchilar"],
    difficulty: "orta",
    durationMinutes: 8,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["bozor hajmi", "hudud tanlash", "statistika", "open data", "qayerda ochish"],
    sections: {
      whatIsIt:
        "Bozor hajmi — ma’lum hududdagi maqsadli mijozlar soni, ularning xarid chastotasi va o‘rtacha chekining taxminiy ko‘paytmasi.",
      whyItMatters:
        "Rasmiy statistika yaxshi boshlang‘ich nuqta beradi, lekin u mahalliy ijara, piyodalar oqimi va raqobatchi sifatini o‘z ichiga olmaydi.",
      example:
        "Hududda aholi soni ko‘p bo‘lishi mumkin, lekin o‘rtacha ish haqi past va raqobatchilar ko‘p bo‘lsa, yuqori narxli mahsulotga talab kutilganidan kam bo‘ladi.",
      application:
        "Ochiq statistikani dastlabki saralash uchun ishlating, so‘ng joyiga borib piyodalar oqimi, narxlar va bo‘sh ehtiyojlarni tekshiring.",
      commonMistake:
        "O‘rtacha ish haqini to‘g‘ridan-to‘g‘ri «bo‘sh xarajat qilinadigan pul» deb qabul qilish.",
      keyTakeaways: [
        "Aholi soni = talab emas.",
        "Bir nechta ko‘rsatkichni birga solishtiring: aholi, daromad, raqobat, ijara.",
        "Qaror qabul qilishdan oldin qaysi ma’lumotlar yetishmayotganini yozib chiqing.",
      ],
    },
    relatedExerciseRoute: "/data-lab/hudud-tanlash",
  },
  {
    id: "lesson-mijoz-segmenti",
    slug: "mijoz-segmenti",
    title: "Mijoz segmenti: «hamma uchun» mahsulot nega ishlamaydi?",
    summary:
      "Aniq mijoz portretini tuzish orqali marketing xarajatlarini kamaytirish va takroriy xaridni oshirish usullari.",
    type: "maqola",
    topicIds: ["mijoz-segmenti", "bozor-hajmi", "raqobatchilar"],
    difficulty: "boshlangich",
    durationMinutes: 6,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["mijoz", "auditoriya", "marketing", "kim sotib oladi"],
    sections: {
      whatIsIt:
        "Mijoz segmenti — o‘xshash ehtiyoj, xarid qobiliyati va xulq-atvorga ega bo‘lgan xaridorlar guruhi.",
      whyItMatters:
        "Resurslar cheklangan paytda hamma odamga birdek sotishga urinish byudjetni behuda sarflaydi.",
      example:
        "Kichik qandolatchilik sexi uchun «ertalabki ofis xodimlari» (tezkor nonushta) va «to‘y/tadbir buyurtmachilari» (katta tortlar) — ikkita mutlaqo boshqa segment.",
      application:
        "Oxirgi 20 ta mijozingiz nima uchun aynan sizdan olganini so‘rab ko‘ring va javoblarni guruhlang.",
      commonMistake:
        "Mijozni faqat «18–65 yoshdagi barcha aholi» deb ta’riflash.",
      keyTakeaways: [
        "Yaxshi segment aniq muammoga va aniq xarid odatiga ega.",
        "Birinchi bosqichda 1–2 ta asosiy segmentga e’tibor qarating.",
        "Turli segmentlar uchun narx va taklif ham turlicha bo‘ladi.",
      ],
    },
  },
  {
    id: "lesson-raqobatchilar",
    slug: "raqobatchilar",
    title: "Raqobatchilarni tahlil qilish: faqat narxni solishtirmang",
    summary:
      "Mahsulot sifati, xizmat tezligi, joylashuv va brend ishonchini solishtirish orqali o‘z ustunligingizni toping.",
    type: "dars",
    topicIds: ["raqobatchilar", "bozor-hajmi", "mijoz-segmenti"],
    difficulty: "boshlangich",
    durationMinutes: 6,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["raqobat", "raqobatchi", "narx urushi", "qanday farqlanish"],
    sections: {
      whatIsIt:
        "Raqobatchilar tahlili — mijoz pulini o‘sha muammoni hal qilish uchun boshqa qaysi yechimlarga sarflayotganini tizimli o‘rganish.",
      whyItMatters:
        "Raqobatni ko‘rmaslik xato, lekin faqat narxni tushirib kurashish esa barchaning marjasini yemiradi.",
      example:
        "Qahvaxona uchun bilvosita raqobatchi — qo‘shni supermarketdagi arzon ichimlik yoki ofisdagi kofe mashinasi bo‘lishi mumkin.",
      application:
        "3–5 ta asosiy raqobatchidan mijoz sifatida xarid qiling va 5 mezonda baholang: narx, sifat, tezlik, qulaylik, xizmat.",
      commonMistake:
        "Faqat bitta mezon (masalan, eng arzon narx) bo‘yicha raqobatlashishga urinish.",
      keyTakeaways: [
        "To‘g‘ridan-to‘g‘ri va bilvosita raqobatchilarni ajrating.",
        "Mijoz shikoyatlari ko‘pincha yangi biznes imkoniyatini ko‘rsatadi.",
        "Barqaror ustunlik — jarayon, sifat va xizmat ishonchida.",
      ],
    },
  },
  {
    id: "lesson-operatsion-jarayon",
    slug: "operatsion-jarayon",
    title: "Operatsion jarayon va SOP: biznesni shaxsga bog‘lamaslik",
    summary:
      "Ishlab chiqarish va xizmat ko‘rsatishni standartlashtirish orqali sifat barqarorligi va masshtablashga tayyorlanish.",
    type: "dars",
    topicIds: ["operatsion-jarayon", "xodimlarni-oqitish", "risklarni-baholash"],
    difficulty: "orta",
    durationMinutes: 8,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["sop", "standart", "tizimlashtirish", "operatsion", "masshtablash", "sifat"],
    sections: {
      whatIsIt:
        "SOP (Standard Operating Procedure) — har bir takrorlanadigan ishni kim, qanday va qanday sifat mezonida bajarishini ko‘rsatuvchi oddiy va aniq yo‘riqnoma.",
      whyItMatters:
        "Tadbirkor har bir buyurtmani o‘zi tekshira olmaydi. Standart bo‘lmasa, 2- va 3-filial ochilishi bilan sifat keskin tushib ketadi.",
      example:
        "Bir xil retsept bo‘yicha tayyorlangan mahsulot bir filialda mazali, boshqasida boshqacha chiqsa, mijoz ishonchi yo‘qoladi. Vizual chek-list buni bartaraf etadi.",
      application:
        "Eng ko‘p xato yuz beradigan 3 ta jarayon uchun 1 sahifali vizual yo‘riqnoma yozing.",
      commonMistake:
        "Hech kim o‘qimaydigan 50 sahifali quruq hujjat tayyorlash.",
      keyTakeaways: [
        "Yaxshi SOP qisqa, vizual va ish joyida osongina ko‘rinadigan bo‘ladi.",
        "Avval jarayonni barqarorlashtiring, keyin filiallar sonini oshiring.",
        "Markazlashtirilgan ishlab chiqarish sifat nazoratini osonlashtiradi.",
      ],
    },
    relatedCaseSlug: "safia",
    relatedExerciseRoute: "/practice/safia-founder",
  },
  {
    id: "lesson-xodimlarni-oqitish",
    slug: "xodimlarni-oqitish",
    title: "Xodimlarni o‘qitish va moslashtirish: sifat nega jamoaga bog‘liq?",
    summary:
      "Yangi xodimni tez va samarali ishga tushirish (onboarding) orqali xatolar, qo‘nimsizlik va boshqaruvchi yukini kamaytirish.",
    type: "dars",
    topicIds: ["xodimlarni-oqitish", "operatsion-jarayon"],
    difficulty: "orta",
    durationMinutes: 6,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["xodim", "hr", "onboarding", "jamoa", "kadrlar", "sifat tushib ketdi"],
    sections: {
      whatIsIt:
        "Onboarding — yangi xodimni dastlabki kunlardan boshlab kompaniya qoidalari, mahsulot sifati va ish tartibiga tizimli o‘rgatish jarayoni.",
      whyItMatters:
        "Tajribali xodimlarni qimmatga yollash ham har doim yechim emas. Ichki o‘qitish tizimi bo‘lmasa, biznes doim «yaxshi kadr» qidirishda qiynaladi.",
      example:
        "Yangi sotuvchiga 1-haftada faqat asosiy 10 ta mahsulot, gigiyena qoidalari va kassa tartibini o‘rgatadigan chek-list berilsa, xatolar sezilarli kamayadi.",
      application:
        "Yangi xodimning 1-kun, 1-hafta va 1-oylik aniq vazifalar ro‘yxatini tuzing.",
      commonMistake:
        "Yangi xodimni «o‘zi ko‘rib o‘rganib oladi» deb tajribasiz qoldirish.",
      keyTakeaways: [
        "O‘qitish — xarajat emas, sifat va tezlikka kiritilgan investitsiya.",
        "Kichik jamoada ham oddiy mentorlik (ustoz-shogird) juda yaxshi ishlaydi.",
        "Oylikni oshirish jarayon tartibsizligini o‘zi hal qilmaydi.",
      ],
    },
    relatedCaseSlug: "safia",
    relatedExerciseRoute: "/practice/safia-founder",
  },
  {
    id: "lesson-risklarni-baholash",
    slug: "risklarni-baholash",
    title: "Biznesda risklarni baholash: tez o‘sishning ko‘rinmas xavflari",
    summary:
      "Yangi filial ochish, narx o‘zgartirish yoki qarz olishdan oldin 3 xil ssenariyda (yomon, o‘rta, yaxshi) fikrlash odati.",
    type: "dars",
    topicIds: ["risklarni-baholash", "pul-oqimi", "operatsion-jarayon"],
    difficulty: "yuqori",
    durationMinutes: 7,
    sourceId: "negiz-editorial",
    sourceStatus: "educational",
    problemKeywords: ["risk", "xatar", "masshtablash", "inflatisya", "zaxira"],
    sections: {
      whatIsIt:
        "Risklarni baholash — biznes qarorining kutilgan foydasi bilan birga eng katta salbiy oqibatini va uning ehtimolini oldindan ko‘rib chiqish.",
      whyItMatters:
        "Ko‘p bizneslar talab yo‘qligidan emas, balki tayyor bo‘lmagan paytda haddan tashqari tez kengaygani uchun qiyinchilikka uchraydi.",
      example:
        "Zaxira kapitali 100 mln so‘m bo‘lgan korxona 90 mln so‘mga yangi filial ochsa, kutilmagan ta’mirlash yoki savdo sustligi darhol kassa uzilishiga olib keladi.",
      application:
        "Har bir yirik qarordan oldin 3 ta savolga javob bering: Eng yomon ssenariy nima? Men bunga tayyormanmi? Qarorni orqaga qaytarish mumkinmi?",
      commonMistake:
        "Rejalashtirishda faqat eng optimistik savdo raqamlarini olish.",
      keyTakeaways: [
        "Tez o‘sish — har doim ham sog‘lom o‘sish degani emas.",
        "Har doim kapitalning bir qismini zaxirada saqlang.",
        "Qaror qabul qilishda ma’lumot yetishmasligini ochiq tan oling.",
      ],
    },
    relatedExerciseRoute: "/practice/safia-founder",
  },
];
