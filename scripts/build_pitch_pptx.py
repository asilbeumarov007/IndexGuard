import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

EMERALD = RGBColor(0x15, 0x80, 0x5D)
EMERALD_DARK = RGBColor(0x0D, 0x4E, 0x39)
MINT = RGBColor(0xE9, 0xF7, 0xF1)
SLATE_DARK = RGBColor(0x0F, 0x17, 0x2A)
BG_LIGHT = RGBColor(0xF4, 0xF6, 0xF4)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
BORDER = RGBColor(0xE4, 0xE9, 0xE5)
TEXT_MAIN = RGBColor(0x18, 0x20, 0x1D)
TEXT_MUTED = RGBColor(0x68, 0x75, 0x6F)
DANGER = RGBColor(0xB9, 0x1C, 0x1C)
DANGER_BG = RGBColor(0xFE, 0xF2, 0xF2)
BLUE = RGBColor(0x1D, 0x4E, 0xD8)
GOLD = RGBColor(0xD9, 0xF9, 0x9D)
FONT = "Segoe UI"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
blank = prs.slide_layouts[6]


def bg(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def rect(slide, x, y, w, h, fill, border=None, bpt=1.0, radius=0.05):
    s = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    s.adjustments[0] = radius
    s.fill.solid()
    s.fill.fore_color.rgb = fill
    if border:
        s.line.color.rgb = border
        s.line.width = Pt(bpt)
    else:
        s.line.fill.background()
    return s


def bar(slide, x, y, w, h, fill):
    s = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(x), Inches(y), Inches(w), Inches(h))
    s.fill.solid()
    s.fill.fore_color.rgb = fill
    s.line.fill.background()
    return s


def txt(slide, x, y, w, h, text, size=14, color=TEXT_MAIN, bold=False, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, ls=1.2):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = valign
    p = tf.paragraphs[0]
    p.alignment = align
    p.line_spacing = ls
    r = p.add_run()
    r.text = text
    r.font.name = FONT
    r.font.size = Pt(size)
    r.font.color.rgb = color
    r.font.bold = bold
    return tb


def header(slide, badge, title, subtitle, num):
    bg(slide, BG_LIGHT)
    bar(slide, 0, 0, 13.333, 0.08, EMERALD)
    rect(slide, 0.7, 0.42, 3.2, 0.34, MINT, radius=0.4)
    txt(slide, 0.72, 0.44, 3.16, 0.30, badge.upper(), size=9.5, color=EMERALD, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    txt(slide, 11.7, 0.42, 0.9, 0.34, num, size=10, color=TEXT_MUTED, bold=True, align=PP_ALIGN.RIGHT, valign=MSO_ANCHOR.MIDDLE)
    txt(slide, 0.7, 0.86, 11.9, 0.62, title, size=27, color=TEXT_MAIN, bold=True)
    txt(slide, 0.7, 1.44, 11.9, 0.38, subtitle, size=13, color=TEXT_MUTED)
    bar(slide, 0.7, 1.90, 11.93, 0.018, BORDER)


def footer(slide):
    txt(slide, 0.7, 7.02, 7.8, 0.3, "NEGIZ • IndexGuard UZ  |  Open Data Challenge 2026  |  Biznes sektori", size=9.5, color=TEXT_MUTED)
    txt(slide, 9.0, 7.02, 3.63, 0.3, "Manbalar: cbu.uz  •  siat.stat.uz  •  data.egov.uz", size=9.5, color=TEXT_MUTED, align=PP_ALIGN.RIGHT)


# SLIDE 1: HERO
s1 = prs.slides.add_slide(blank)
bg(s1, SLATE_DARK)
bar(s1, 0, 0, 0.18, 7.5, EMERALD)
rect(s1, 8.75, 1.0, 3.85, 5.4, EMERALD_DARK, border=EMERALD, bpt=1.5, radius=0.05)

rect(s1, 0.85, 1.15, 4.45, 0.42, EMERALD, radius=0.4)
txt(s1, 0.9, 1.18, 4.35, 0.36, "OPEN DATA CHALLENGE 2026  •  BIZNES SEKTORI", size=10.5, color=GOLD, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

txt(s1, 0.85, 1.90, 7.6, 1.6, "IndexGuard UZ\n(NEGIZ Open Data)", size=46, color=WHITE, bold=True, ls=1.08)
txt(s1, 0.85, 3.70, 7.4, 1.05, "So‘mdagi B2B shartnomalar marjasini cbu.uz arxiv/jonli\nkurslari va siat.stat.uz inflyatsiya indeksi orqali himoyalovchi\nhamda HMAC-SHA256 imzoli dalolatnoma yaratuvchi tizim.", size=17.5, color=RGBColor(0xCB, 0xD5, 0xE1), ls=1.32)

rect(s1, 0.85, 5.25, 6.95, 0.72, RGBColor(0x1E, 0x29, 0x3B), border=RGBColor(0x33, 0x41, 0x55), radius=0.12)
txt(s1, 1.1, 5.32, 6.45, 0.58, "ChatGPT dalolatnoma matni yozadi — biz esa kriptografik\ntasdiqlanadigan va soxtalashtirib bo‘lmaydigan /verify havola beramiz.", size=12.5, color=GOLD, bold=True, valign=MSO_ANCHOR.MIDDLE)

txt(s1, 0.85, 6.45, 7.4, 0.4, "Next.js 16 • React 19 • TypeScript • Zod v4 • Recharts • Node HMAC-SHA256", size=11.5, color=RGBColor(0x94, 0xA3, 0xB8))

txt(s1, 9.1, 1.35, 3.15, 0.4, "JONLI OCHIQ MA’LUMOTLAR", size=10.5, color=GOLD, bold=True)
bar(s1, 9.1, 1.78, 3.15, 0.02, EMERALD)
for i, (v, d) in enumerate([
    ("cbu.uz Arxiv API", "Shartnoma sanasidagi rasmiy kurs"),
    ("cbu.uz Jonli API", "Bugungi USD, CNY, EUR, TRY, RUB"),
    ("siat.stat.uz INI", "9.8% / yil rasmiy inflyatsiya"),
    ("HMAC-SHA256", "Tamper-proof /verify portali"),
]):
    yy = 2.08 + i * 1.02
    rect(s1, 9.1, yy, 3.15, 0.86, RGBColor(0x13, 0x3D, 0x2E), border=EMERALD, bpt=0.8, radius=0.1)
    txt(s1, 9.28, yy + 0.13, 2.8, 0.34, v, size=14, color=WHITE, bold=True)
    txt(s1, 9.28, yy + 0.47, 2.8, 0.30, d, size=10, color=RGBColor(0xA7, 0xF3, 0xD0))


# SLIDE 2: PROBLEM
s2 = prs.slides.add_slide(blank)
header(s2, "1. Dolzarb Muammo", "So‘mdagi shartnomalar valyuta va inflyatsiyada yashirincha yeyiladi", "O‘zbekistonda B2B shartnomalar so‘mda tuziladi, lekin tannarx CNY/USD/EUR ga bog‘langan", "02 / 08")
for i, (stat, h, b, acc, bgc) in enumerate([
    ("1 mlrd so‘m", "Ichki B2B shartnoma\nfaqat so‘mda", "Qonunchilikka ko‘ra to‘lov so‘mda belgilanadi. 6–18 oylik yetkazib berish va qurilish shartnomalari kurs riskiga ochiq qoladi.", DANGER, DANGER_BG),
    ("60–70%", "Tannarx import\nvalyutasiga bog‘liq", "Xomashyo va uskunalar CNY, USD yoki EUR da kiradi. Kurs 5–10% o‘ssa, 18% lik foyda bir necha haftada 0% ga tushishi mumkin.", BLUE, RGBColor(0xEF, 0xF6, 0xFF)),
    ("Ishonchsizlik", "Mijoz “nimaga asoslanib?”\ndeb rad etadi", "Tadbirkor og‘zaki yoki Excel hisob yuborganda kontragent ishonmaydi. Rasmiy davlat API ga bog‘langan imzoli dalolatnoma yo‘q.", EMERALD, MINT),
]):
    cx = 0.7 + i * 4.1
    rect(s2, cx, 2.25, 3.72, 2.95, bgc, border=BORDER, radius=0.06)
    bar(s2, cx, 2.25, 3.72, 0.1, acc)
    txt(s2, cx + 0.25, 2.52, 3.2, 0.55, stat, size=24, color=acc, bold=True)
    txt(s2, cx + 0.25, 3.12, 3.2, 0.65, h, size=15.5, color=TEXT_MAIN, bold=True)
    txt(s2, cx + 0.25, 3.85, 3.2, 1.15, b, size=12.5, color=TEXT_MUTED, ls=1.25)

rect(s2, 0.7, 5.55, 11.93, 1.15, SLATE_DARK, radius=0.08)
txt(s2, 1.0, 5.72, 11.3, 0.80, "YECHIM:  IndexGuard UZ kontragent inkor eta olmaydigan, cbu.uz arxiv + jonli kurslari va stat.uz INI\nasosida HMAC-SHA256 imzolangan hamda /verify havolali rasmiy Qo‘shimcha kelishuv yaratadi.", size=14.5, color=WHITE, bold=True, valign=MSO_ANCHOR.MIDDLE, ls=1.28)
footer(s2)


# SLIDE 3: WHY NOT CHATGPT
s3 = prs.slides.add_slide(blank)
header(s3, "2. AI O‘rnini Bosolmaydi", "Nima uchun ChatGPT / Claude / Gemini bunga yetarli emas?", "Kontragent va buxgalteriya AI javobiga emas — kriptografik isbotga ishonadi", "03 / 08")
rect(s3, 0.7, 2.22, 3.2, 0.58, SLATE_DARK, radius=0.02)
txt(s3, 0.88, 2.26, 2.84, 0.50, "TALAB", size=11.5, color=WHITE, bold=True, valign=MSO_ANCHOR.MIDDLE)
rect(s3, 4.02, 2.22, 4.15, 0.58, RGBColor(0x7F, 0x1D, 0x1D), radius=0.02)
txt(s3, 4.2, 2.26, 3.8, 0.50, "GIGANT AI (ChatGPT / Claude)", size=11.5, color=WHITE, bold=True, valign=MSO_ANCHOR.MIDDLE)
rect(s3, 8.29, 2.22, 4.34, 0.58, EMERALD, radius=0.02)
txt(s3, 8.48, 2.26, 3.96, 0.50, "INDEXGUARD UZ (NEGIZ)", size=11.5, color=GOLD, bold=True, valign=MSO_ANCHOR.MIDDLE)

for idx, (crit, ai_t, our_t) in enumerate([
    ("Arxiv + Jonli API", "Eski/taxminiy kursni gallyutsinatsiya qiladi", "cbu.uz /all/YYYY-MM-DD/ jonli arxivdan oladi"),
    ("Kriptografik isbot", "Matnni istagan kishi tahrirlashi mumkin", "Node crypto HMAC-SHA256 imzo + timingSafeEqual"),
    ("Mustaqil tekshirish", "Kontragent tekshiradigan portal yo‘q", "Ochiq /verify?d=&s= — 1 harf o‘zgarsa BLOK!"),
    ("Deterministik hisob", "Murakkab marja formulasida xato qiladi", "Serverda Zod v4 + aniq matematik formula"),
    ("Hujjat formati", "Chop etishga tayyor rasmiy blank yo‘q", "1 klikda PDF/chop etiladigan Qo‘shimcha kelishuv"),
]):
    ry = 2.90 + idx * 0.72
    rect(s3, 0.7, ry, 3.2, 0.62, WHITE if idx % 2 == 0 else RGBColor(0xEE, 0xF2, 0xEF), border=BORDER, bpt=0.6, radius=0.01)
    txt(s3, 0.88, ry + 0.05, 2.84, 0.52, crit, size=12, color=TEXT_MAIN, bold=True, valign=MSO_ANCHOR.MIDDLE)
    rect(s3, 4.02, ry, 4.15, 0.62, DANGER_BG, border=BORDER, bpt=0.6, radius=0.01)
    txt(s3, 4.2, ry + 0.05, 3.8, 0.52, "✗  " + ai_t, size=11.5, color=DANGER, valign=MSO_ANCHOR.MIDDLE)
    rect(s3, 8.29, ry, 4.34, 0.62, MINT, border=BORDER, bpt=0.6, radius=0.01)
    txt(s3, 8.48, ry + 0.05, 3.96, 0.52, "✓  " + our_t, size=11.5, color=EMERALD_DARK, bold=True, valign=MSO_ANCHOR.MIDDLE)
footer(s3)


# SLIDE 4: ARCHITECTURE
s4 = prs.slides.add_slide(blank)
header(s4, "3. Arxitektura", "Rasmiy ochiq ma’lumotlardan imzolangan /verify hujjatgacha", "Zero-database, stateless HMAC-SHA256 — istalgan serverda soniyada ishlaydi", "04 / 08")
for i, (head, desc) in enumerate([
    ("cbu.uz Arxiv JSON API", "/json/all/YYYY-MM-DD/ — shartnoma tuzilgan kundagi rasmiy kurs."),
    ("cbu.uz Jonli JSON API", "USD, CNY, EUR, TRY, RUB joriy kurslari va kunlik farq."),
    ("siat.stat.uz / data.egov.uz", "Yillik INI (9.8%), PPI (8.6%) va 10 ta hudud ish haqi."),
]):
    sy = 2.6 + i * 1.38
    rect(s4, 0.7, sy, 3.45, 1.2, WHITE, border=EMERALD, bpt=1.2, radius=0.06)
    txt(s4, 0.9, sy + 0.14, 3.05, 0.34, head, size=13, color=EMERALD, bold=True)
    txt(s4, 0.9, sy + 0.50, 3.05, 0.58, desc, size=11, color=TEXT_MUTED)
txt(s4, 0.7, 2.18, 3.5, 0.34, "① OCHIQ MA’LUMOT MANBALARI", size=11, color=EMERALD, bold=True)

arr1 = s4.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, Inches(4.28), Inches(4.25), Inches(0.45), Inches(0.42))
arr1.fill.solid(); arr1.fill.fore_color.rgb = EMERALD; arr1.line.fill.background()

txt(s4, 4.88, 2.18, 3.55, 0.34, "② SERVER ENGINE & IMZO", size=11, color=EMERALD, bold=True)
rect(s4, 4.88, 2.60, 3.55, 3.96, SLATE_DARK, radius=0.06)
txt(s4, 5.12, 2.86, 3.08, 0.38, "cbu-stat.ts", size=16, color=GOLD, bold=True)
txt(s4, 5.12, 3.24, 3.08, 0.28, "Next.js 16 API  •  Zod v4  •  crypto", size=10.5, color=RGBColor(0x94, 0xA3, 0xB8))
bar(s4, 5.12, 3.62, 3.08, 0.02, EMERALD)
txt(s4, 5.12, 3.84, 3.08, 2.45, "• GET /api/opendata/cbu\n  Arxiv + jonli kurs + Stat.uz\n\n• POST /api/annex/sign\n  Serverda hisoblash + HMAC-SHA256\n\n• GET /api/annex/verify\n  timingSafeEqual tekshiruvi", size=11.5, color=WHITE, ls=1.35)

arr2 = s4.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, Inches(8.56), Inches(4.25), Inches(0.45), Inches(0.42))
arr2.fill.solid(); arr2.fill.fore_color.rgb = EMERALD; arr2.line.fill.background()

txt(s4, 9.16, 2.18, 3.5, 0.34, "③ NATIJA VA ISHONCH", size=11, color=EMERALD, bold=True)
for i, (head, desc) in enumerate([
    ("Indeksatsiya Qalqoni", "/indeksatsiya — jonli grafik va 1-klik presetlar."),
    ("Chop etish / PDF", "Rasmiy O‘zbekcha Qo‘shimcha kelishuv blanki."),
    ("Tamper-Proof /verify", "1 ta belgi o‘zgarsa ham soxtalashtirishni tutadi."),
]):
    ty = 2.6 + i * 1.38
    rect(s4, 9.16, ty, 3.47, 1.2, MINT, border=EMERALD, bpt=1.0, radius=0.06)
    txt(s4, 9.36, ty + 0.14, 3.07, 0.34, head, size=13, color=EMERALD_DARK, bold=True)
    txt(s4, 9.36, ty + 0.50, 3.07, 0.58, desc, size=11, color=TEXT_MAIN)
footer(s4)


# SLIDE 5: FORMULAS
s5 = prs.slides.add_slide(blank)
header(s5, "4. Deterministik Model", "Barcha hisob-kitoblar 100% ochiq va tekshiriladigan", "Kontragent o‘zi formula va CBU arxiv sanasini qayta tekshira oladi", "05 / 08")
for idx, (lbl, form, note) in enumerate([
    ("1. Valyuta o‘zgarishi (CBU arxiv → bugun)", "fxChange = ((currentRate − startRate) / startRate) × 100", "cbu.uz/json/all/YYYY-MM-DD/"),
    ("2. Davr inflyatsiyasi (Stat.uz INI)", "cpiPeriod = annualCpi (9.8%) × (monthsElapsed / 12)", "siat.stat.uz rasmiy indeksi"),
    ("3. Vaznli tannarx o‘sishi", "costInc = fxShare × fxChange + cpiShare × cpiPeriod", "Masalan: 60% CNY + 40% UZS"),
    ("4. Yangi shartnoma summasi", "newAmount = ceil((newCost / (1 − baseMargin)) / 1000) × 1000", "Boshlang‘ich marjani tiklaydi"),
    ("5. Kriptografik imzo", "sig = HMAC_SHA256(secret, base64url(payload)).slice(0, 32)", "timingSafeEqual verification"),
]):
    fy = 2.18 + idx * 0.94
    rect(s5, 0.7, fy, 11.93, 0.84, WHITE if idx % 2 == 0 else MINT, border=BORDER, radius=0.05)
    txt(s5, 0.92, fy + 0.12, 3.7, 0.30, lbl, size=12, color=EMERALD_DARK, bold=True)
    txt(s5, 0.92, fy + 0.44, 3.7, 0.28, note, size=10.5, color=TEXT_MUTED)
    rect(s5, 4.78, fy + 0.14, 7.6, 0.56, SLATE_DARK, radius=0.05)
    txt(s5, 4.98, fy + 0.16, 7.2, 0.52, form, size=11.5, color=GOLD, bold=True, valign=MSO_ANCHOR.MIDDLE)
footer(s5)


# SLIDE 6: LIVE DEMO
s6 = prs.slides.add_slide(blank)
header(s6, "5. Jonli Demo", "3 daqiqada hakamlar ko‘z o‘ngida “Soxtalashtirish testi”", "URL: /indeksatsiya  →  /verify?d=...&s=...", "06 / 08")
for i, (num, title, desc, t) in enumerate([
    ("01", "Preset tanlash", "“Xitoydan import (CNY, 1 mlrd, 12 oy)” ni 1 bosishda yuklaymiz.", "0:00–0:40"),
    ("02", "Jonli CBU arxiv", "Shartnoma sanasi va bugungi CBU kurslari + marja yemirilishi chiqadi.", "0:40–1:20"),
    ("03", "HMAC Imzolash", "“Rasmiy Verifikatsiyali Dalolatnoma” → /verify havolali PDF tayyor!", "1:20–2:10"),
    ("04", "Tamper Test!", "Havoladagi 1 ta belgini o‘zgartiramiz → QIZIL ogohlantirish chiqadi!", "2:10–3:00"),
]):
    sx = 0.7 + i * 3.06
    rect(s6, sx, 2.35, 2.75, 3.35, WHITE, border=BORDER, radius=0.06)
    c = s6.shapes.add_shape(MSO_SHAPE.OVAL, Inches(sx + 0.25), Inches(2.60), Inches(0.62), Inches(0.62))
    c.fill.solid(); c.fill.fore_color.rgb = EMERALD; c.line.fill.background()
    txt(s6, sx + 0.25, 2.60, 0.62, 0.62, num, size=18, color=GOLD, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    rect(s6, sx + 1.55, 2.72, 0.98, 0.36, MINT, radius=0.4)
    txt(s6, sx + 1.55, 2.74, 0.98, 0.32, t, size=9, color=EMERALD, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    txt(s6, sx + 0.25, 3.44, 2.25, 0.45, title, size=16, color=TEXT_MAIN, bold=True)
    txt(s6, sx + 0.25, 3.96, 2.25, 1.45, desc, size=12, color=TEXT_MUTED, ls=1.28)
rect(s6, 0.7, 6.00, 11.93, 0.74, MINT, border=EMERALD, radius=0.06)
txt(s6, 0.95, 6.08, 11.4, 0.58, "Offline chidamlilik:  10 daqiqalik kesh + 19.12.2026 tasdiqlangan snapshot zaxirasi — Wi-Fi o‘chsa ham demo ishlaydi.", size=13, color=EMERALD_DARK, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
footer(s6)


# SLIDE 7: TECH & BUSINESS MODEL
s7 = prs.slides.add_slide(blank)
header(s7, "6. Texnik Sifat va Biznes Model", "Stateless, tezkor va B2B SaaS ga tayyor yechim", "Qo‘shimcha baza xarajatisiz 10 000+ kompaniyaga masshtablanadi", "07 / 08")
rect(s7, 0.7, 2.22, 5.75, 4.45, WHITE, border=BORDER, radius=0.06)
txt(s7, 0.98, 2.45, 5.2, 0.38, "TEXNIK ARXITEKTURA", size=12, color=EMERALD, bold=True)
bar(s7, 0.98, 2.86, 5.18, 0.02, BORDER)
txt(s7, 0.98, 3.08, 5.2, 2.5, "• Next.js 16 App Router + React 19\n• TypeScript strict + Zod v4 validatsiya\n• Tailwind CSS v4 + Recharts vizualizatsiya\n• Node.js crypto HMAC-SHA256 imzo\n• CBU.uz Jonli & Arxiv JSON integratsiya\n• Chop etiladigan PDF Dalolatnoma (@media print)", size=12.5, color=TEXT_MAIN, ls=1.45)

rect(s7, 6.82, 2.22, 5.81, 4.45, WHITE, border=BORDER, radius=0.06)
txt(s7, 7.10, 2.45, 5.2, 0.38, "MONETIZATSIYA (B2B SAAS)", size=12, color=EMERALD, bold=True)
bar(s7, 7.10, 2.86, 5.25, 0.02, BORDER)
for i, (pt, pp, pd, pbg) in enumerate([
    ("BEPUL (Start)", "0 so‘m / oy", "Oyiga 3 ta shartnoma auditi va ochiq /verify tekshiruv.", BG_LIGHT),
    ("PRO (Import / B2B)", "199 000 so‘m / oy", "Cheksiz HMAC-SHA256 dalolatnomalar, Telegram kurs alert, PDF arxiv.", MINT),
    ("ENTERPRISE API", "690 000 so‘m / oy", "1C / Didox / ERP webhook integratsiyasi va ko‘p foydalanuvchili kabinet.", SLATE_DARK),
]):
    py = 3.08 + i * 1.16
    rect(s7, 7.10, py, 5.25, 1.04, pbg, border=EMERALD if pbg == MINT else BORDER, radius=0.07)
    txt(s7, 7.32, py + 0.12, 3.0, 0.32, pt, size=12.5, color=GOLD if pbg == SLATE_DARK else (EMERALD if pbg == MINT else TEXT_MAIN), bold=True)
    txt(s7, 10.25, py + 0.12, 1.9, 0.32, pp, size=12.5, color=WHITE if pbg == SLATE_DARK else EMERALD, bold=True, align=PP_ALIGN.RIGHT)
    txt(s7, 7.32, py + 0.48, 4.8, 0.48, pd, size=10.5, color=RGBColor(0xCB, 0xD5, 0xE1) if pbg == SLATE_DARK else TEXT_MUTED)
footer(s7)


# SLIDE 8: 5 CRITERIA
s8 = prs.slides.add_slide(blank)
bg(s8, SLATE_DARK)
bar(s8, 0, 0, 0.18, 7.5, EMERALD)
rect(s8, 0.85, 0.72, 3.85, 0.38, EMERALD, radius=0.4)
txt(s8, 0.85, 0.74, 3.85, 0.34, "5 TA MEZON BO‘YICHA NATIJA", size=10, color=GOLD, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
txt(s8, 0.85, 1.28, 11.6, 0.82, "Ishonch endi so‘zda emas —\nhar bir raqam CBU va HMAC-SHA256 bilan isbotlangan.", size=29, color=WHITE, bold=True, ls=1.15)

for i, (lt, cn, cd) in enumerate([
    ("A", "Loyiha mukammalligi", "B2B shartnomalar marjasini himoyalash — qo‘shimcha shartlarsiz real yechim."),
    ("B", "Realizatsiya sifati", "Jonli arxiv kurslar, grafik, dalolatnoma, PDF va tamper-proof /verify portali."),
    ("C", "Texnik mukammalligi", "Next.js 16, TS strict, Zod v4, Node crypto HMAC-SHA256, stateless arxitektura."),
    ("D", "Yechim originalligi", "AI wrapper emas — kriptografik verifikatsiyali B2B dalolatnoma dvigateli."),
    ("E", "Hamroh materiallar", "Jonli URL, web slaydlar (/taqdimot.html) va PPTX taqdimot."),
]):
    cy = 2.48 + i * 0.84
    rect(s8, 0.85, cy, 7.55, 0.72, RGBColor(0x1E, 0x29, 0x3B), border=RGBColor(0x33, 0x41, 0x55), radius=0.08)
    rect(s8, 1.03, cy + 0.14, 0.44, 0.44, EMERALD, radius=0.2)
    txt(s8, 1.03, cy + 0.14, 0.44, 0.44, lt, size=14, color=GOLD, bold=True, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    txt(s8, 1.65, cy + 0.08, 6.55, 0.28, cn, size=12.5, color=WHITE, bold=True)
    txt(s8, 1.65, cy + 0.36, 6.55, 0.28, cd, size=10.5, color=RGBColor(0xCB, 0xD5, 0xE1))

rect(s8, 8.78, 2.48, 3.72, 4.08, EMERALD_DARK, border=EMERALD, bpt=1.5, radius=0.06)
txt(s8, 9.08, 2.76, 3.12, 0.34, "JONLI SAHIFALAR", size=11, color=GOLD, bold=True)
bar(s8, 9.08, 3.14, 3.12, 0.02, EMERALD)
txt(s8, 9.08, 3.38, 3.12, 2.8, "Asosiy vosita:\n/indeksatsiya\n\nTekshirish portali:\n/verify\n\nWeb Taqdimot:\n/taqdimot.html\n\nOchiq API:\n/api/opendata/cbu", size=13, color=WHITE, ls=1.3)

txt(s8, 0.85, 6.86, 11.6, 0.32, "Rahmat!  •  Open Data Challenge 2026 — Toshkent", size=11, color=RGBColor(0x94, 0xA3, 0xB8))

out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "NEGIZ_IndexGuard_OpenData_2026.pptx")
prs.save(out)
print("PPTX_SAVED:", out, "SIZE:", os.path.getsize(out))
