import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from lxml import etree

# Reference Palette (Deep Navy / Cobalt / Clean White / Emerald / Red / Amber)
NAVY = RGBColor(0x0F, 0x1A, 0x38)
NAVY_CARD = RGBColor(0x19, 0x29, 0x54)
LIGHT_BG = RGBColor(0xF7, 0xF9, 0xFC)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
LIGHT_BORDER = RGBColor(0xE2, 0xE8, 0xF0)
COBALT = RGBColor(0x2D, 0x5B, 0xFF)
COBALT_SOFT = RGBColor(0x6E, 0x90, 0xFF)
COBALT_BG = RGBColor(0xEE, 0xF2, 0xFF)
GREEN = RGBColor(0x10, 0x96, 0x6B)
GREEN_BRIGHT = RGBColor(0x10, 0xB9, 0x81)
GREEN_BG = RGBColor(0xEC, 0xFD, 0xF5)
RED = RGBColor(0xE5, 0x48, 0x4D)
RED_BG = RGBColor(0xFE, 0xF2, 0xF2)
RED_BORDER = RGBColor(0xE5, 0x73, 0x77)
AMBER = RGBColor(0xC4, 0x84, 0x26)
TEXT_DARK = RGBColor(0x0F, 0x1A, 0x38)
TEXT_MUTED_LIGHT = RGBColor(0x52, 0x60, 0x7A)
TEXT_MUTED_DARK = RGBColor(0x94, 0xA3, 0xC4)

FONT = "Segoe UI"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
blank = prs.slide_layouts[6]


def set_bg(slide, color):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def set_shape_alpha(shape, alpha_pct):
    ns = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main"}
    srgb = shape._element.find(".//a:solidFill/a:srgbClr", namespaces=ns)
    if srgb is not None:
        existing = srgb.find("a:alpha", namespaces=ns)
        if existing is not None:
            srgb.remove(existing)
        alpha = etree.SubElement(srgb, "{http://schemas.openxmlformats.org/drawingml/2006/main}alpha")
        alpha.set("val", str(int(alpha_pct * 1000)))


def rrect(slide, x, y, w, h, fill, border=None, bpt=1.0, radius=0.07):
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


def circle(slide, x, y, d, fill, alpha_pct=None):
    s = slide.shapes.add_shape(MSO_SHAPE.OVAL, Inches(x), Inches(y), Inches(d), Inches(d))
    s.fill.solid()
    s.fill.fore_color.rgb = fill
    s.line.fill.background()
    if alpha_pct is not None:
        try:
            set_shape_alpha(s, alpha_pct)
        except Exception:
            pass
    return s


def text_box(slide, x, y, w, h, runs, align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, ls=1.18):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = valign
    tf.margin_left = Pt(2)
    tf.margin_right = Pt(2)
    tf.margin_top = Pt(2)
    tf.margin_bottom = Pt(2)
    p = tf.paragraphs[0]
    p.alignment = align
    p.line_spacing = ls
    for t, sz, col, bld in runs:
        r = p.add_run()
        r.text = t
        r.font.name = FONT
        r.font.size = Pt(sz)
        r.font.color.rgb = col
        r.font.bold = bld
    return tb


def eyebrow(slide, text, color=COBALT):
    text_box(slide, 0.85, 0.68, 9.5, 0.34, [(text.upper(), 11, color, True)])


def footer(slide, num, dark=True):
    col_l = COBALT_SOFT if dark else COBALT
    col_r = TEXT_MUTED_DARK if dark else TEXT_MUTED_LIGHT
    text_box(slide, 0.85, 6.76, 4.0, 0.32, [("INDEXGUARD", 11, col_l, True)])
    text_box(slide, 11.5, 6.76, 0.98, 0.32, [(f"{num} / 8", 11, col_r, False)], align=PP_ALIGN.RIGHT)


# ============================================================
# SLIDE 1: DARK NAVY HERO WITH 3-CIRCLE VENN
# ============================================================
s1 = prs.slides.add_slide(blank)
set_bg(s1, NAVY)

eyebrow(s1, "OPEN DATA CHALLENGE 2026  ·  BIZNES SEKTORI", COBALT_SOFT)
text_box(s1, 0.82, 1.98, 7.2, 1.35, [("INDEXGUARD", 64, WHITE, True)], ls=1.0)
text_box(
    s1, 0.85, 3.42, 7.1, 1.32,
    [
        ("Shartnomangizni shunchaki tuzmang.\n", 26, WHITE, True),
        ("Himoyalang.", 26, COBALT_SOFT, True),
    ],
    ls=1.22,
)
text_box(
    s1, 0.85, 4.88, 6.8, 0.45,
    [("Jonli cbu.uz kursi. Rasmiy stat.uz INI. Kriptografik isbot.", 13.5, TEXT_MUTED_DARK, False)],
)
circle(s1, 7.85, 1.55, 2.95, COBALT, alpha_pct=82)
circle(s1, 9.55, 1.55, 2.95, AMBER, alpha_pct=74)
circle(s1, 8.70, 3.05, 2.95, GREEN, alpha_pct=78)


# ============================================================
# SLIDE 2: REAL B2B PROBLEM (3 FACTS IN PLAIN UZBEK)
# ============================================================
s2 = prs.slides.add_slide(blank)
set_bg(s2, NAVY)

eyebrow(s2, "01 · HAQIQIY B2B MUAMMO", COBALT_SOFT)
text_box(s2, 0.85, 1.08, 11.6, 0.80, [("Bu o‘ylab topilgan muammo emas.", 38, WHITE, True)])

facts = [
    ("01 · QONUNIY FAKT", "Faqat so‘mda\n(UZS) to‘lanadi", "O‘zbekiston ichida rezidentlar o‘rtasidagi barcha B2B shartnomalar qonunan so‘mda tuziladi.", COBALT_SOFT),
    ("02 · IQTISODIY FAKT", "Tannarx CNY / USD\nva 9.8% INI da", "Qurilish, uskuna, tibbiy va xomashyo importchilari 6–18 oylik so‘mdagi shartnomada foydasini yo‘qotadi.", AMBER),
    ("03 · JANJAL NUQTASI", "“Excel’da o‘zing\nyozib kelgansan”", "Yetkazib beruvchi narxni oshirishni so‘raganda, xaridor dalilga ishonmasdan rad etadi.", RED),
]
for i, (tag, head, desc, col) in enumerate(facts):
    cx = 0.85 + i * 3.98
    rrect(s2, cx, 2.15, 3.68, 2.85, NAVY_CARD, border=col, bpt=1.2, radius=0.09)
    text_box(s2, cx + 0.30, 2.45, 3.08, 0.32, [(tag, 10.5, col, True)])
    text_box(s2, cx + 0.30, 2.86, 3.08, 0.88, [(head, 22, WHITE, True)], ls=1.18)
    text_box(s2, cx + 0.30, 3.84, 3.08, 0.92, [(desc, 13, TEXT_MUTED_DARK, False)], ls=1.28)

text_box(
    s2, 0.85, 5.42, 11.6, 0.80,
    [
        ("Muammo formulada emas. ", 29, WHITE, True),
        ("Muammo — ishonch va isbot yo‘qligida.", 29, RED, True),
    ],
)
footer(s2, 2, dark=True)


# ============================================================
# SLIDE 3: LIGHT GAP — CHATGPT vs INDEXGUARD
# ============================================================
s3 = prs.slides.add_slide(blank)
set_bg(s3, LIGHT_BG)

eyebrow(s3, "01 · NEGA ODDIY AI EMAS?", COBALT)
text_box(s3, 0.85, 1.15, 11.6, 0.55, [("Muammo AI yo‘qligida emas.", 24, TEXT_MUTED_LIGHT, False)])
text_box(
    s3, 0.85, 1.68, 11.6, 0.85,
    [
        ("AI javobini ", 38, TEXT_DARK, True),
        ("isbotlab", 38, COBALT, True),
        (" bo‘lmasligida.", 38, TEXT_DARK, True),
    ],
)

blocks3 = [
    ("ChatGPT / AI", "Matn yozadi, tahrirlanadi", COBALT, None, WHITE, RGBColor(0xDB, 0xE6, 0xFF)),
    ("Bo‘shliq", "Xaridor ishonmaydi", RED_BG, RED_BORDER, TEXT_DARK, TEXT_MUTED_LIGHT),
    ("IndexGuard", "cbu.uz + HMAC-SHA256", GREEN, None, WHITE, RGBColor(0xD1, 0xFA, 0xE5)),
]
for i, (t, s, bgc, brd, tc, sc) in enumerate(blocks3):
    bx = 0.85 + i * 3.98
    rrect(s3, bx, 2.95, 3.68, 1.48, bgc, border=brd, bpt=1.5 if brd else 0, radius=0.12)
    text_box(s3, bx + 0.34, 3.24, 3.0, 0.48, [(t, 24, tc, True)])
    text_box(s3, bx + 0.34, 3.76, 3.0, 0.42, [(s, 14, sc, False)])

text_box(
    s3, 0.85, 4.94, 11.6, 0.60,
    [("Xaridor so‘zga emas — inson aralasha olmaydigan kriptografik raqamga ishonadi.", 20, TEXT_DARK, True)],
)
footer(s3, 3, dark=False)


# ============================================================
# SLIDE 4: DARK NAVY MATH SHOCK
# ============================================================
s4 = prs.slides.add_slide(blank)
set_bg(s4, NAVY)

eyebrow(s4, "02 · JONLI HISOB", COBALT_SOFT)
text_box(s4, 0.85, 1.15, 11.6, 0.80, [("Valyuta va INI o‘sdi — marja yarmiga qisqardi.", 32, WHITE, True)])

rrect(s4, 0.85, 2.25, 5.15, 1.98, NAVY_CARD, radius=0.09)
text_box(s4, 1.25, 2.55, 4.4, 0.88, [("+180 mln", 50, GREEN_BRIGHT, True)])
text_box(s4, 1.25, 3.48, 4.4, 0.45, [("Boshlang‘ich foyda  ·  18% marja", 14.5, TEXT_MUTED_DARK, False)])

arr4 = s4.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, Inches(6.28), Inches(3.02), Inches(0.76), Inches(0.42))
arr4.fill.solid(); arr4.fill.fore_color.rgb = COBALT_SOFT; arr4.line.fill.background()

rrect(s4, 7.33, 2.25, 5.15, 1.98, NAVY_CARD, radius=0.09)
text_box(s4, 7.73, 2.55, 4.4, 0.88, [("+72 mln", 50, RED, True)])
text_box(s4, 7.73, 3.48, 4.4, 0.45, [("Real qolgan foyda  ·  cbu.uz + stat.uz", 14.5, TEXT_MUTED_DARK, False)])

rrect(s4, 0.85, 4.55, 5.65, 1.18, NAVY_CARD, radius=0.1)
text_box(s4, 1.20, 4.78, 5.0, 0.30, [("Rasmiy valyuta manbasi", 12, TEXT_MUTED_DARK, False)])
text_box(s4, 1.20, 5.08, 5.0, 0.42, [("cbu.uz Arxiv  →  Jonli API", 20, WHITE, True)])

rrect(s4, 6.83, 4.55, 5.65, 1.18, NAVY_CARD, radius=0.1)
text_box(s4, 7.18, 4.78, 5.0, 0.30, [("Rasmiy inflyatsiya indeksi", 12, TEXT_MUTED_DARK, False)])
text_box(s4, 7.18, 5.08, 5.0, 0.42, [("siat.stat.uz yillik INI: 9.8%", 20, WHITE, True)])

text_box(s4, 0.85, 5.95, 11.6, 0.35, [("1 mlrd so‘mlik import shartnomasi misoli (60% CNY / 40% UZS). Barcha kurslar jonli API’dan olinadi.", 11.5, TEXT_MUTED_DARK, False)])
footer(s4, 4, dark=True)


# ============================================================
# SLIDE 5: LIGHT — 3-STEP EXACT SOLUTION
# ============================================================
s5 = prs.slides.add_slide(blank)
set_bg(s5, LIGHT_BG)

eyebrow(s5, "02 · BIZNING ANIQ YECHIMIMIZ", COBALT)
text_box(
    s5, 0.85, 1.12, 11.6, 0.85,
    [
        ("Inson aralasha olmaydigan ", 36, TEXT_DARK, True),
        ("3 ta qadam.", 36, COBALT, True),
    ],
)

steps5 = [
    ("1", "Server avtomatik oladi", "Shartnoma sanasidagi cbu.uz arxiv kursi (/json/all/YYYY-MM-DD/), bugungi jonli kurs va stat.uz INI.", False),
    ("2", "Deterministik hisob", "Hech qanday AI taxminisiz, boshlang‘ich marjani tiklovchi aniq yangi narxni formula bilan chiqaradi.", False),
    ("3", "HMAC-SHA256 + /verify", "Kriptografik imzoli Qo‘shimcha kelishuv. Xaridor 1 ta harf ham o‘zgarmaganini mustaqil tekshiradi.", True),
]
for i, (n, t, d, active) in enumerate(steps5):
    sx = 0.85 + i * 4.02
    rrect(s5, sx, 2.38, 3.62, 2.50, COBALT if active else WHITE, border=None if active else LIGHT_BORDER, bpt=1.0, radius=0.09)
    text_box(s5, sx + 0.32, 2.66, 2.98, 0.48, [(n, 28, WHITE if active else COBALT, True)])
    text_box(s5, sx + 0.32, 3.18, 2.98, 0.45, [(t, 19, WHITE if active else TEXT_DARK, True)])
    text_box(s5, sx + 0.32, 3.68, 2.98, 0.98, [(d, 12.5, RGBColor(0xDB, 0xE6, 0xFF) if active else TEXT_MUTED_LIGHT, False)], ls=1.28)
    if i < 2:
        arr = s5.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW, Inches(sx + 3.71), Inches(3.52), Inches(0.24), Inches(0.20))
        arr.fill.solid(); arr.fill.fore_color.rgb = COBALT; arr.line.fill.background()

# Bottom bonus ecosystem strip
rrect(s5, 0.85, 5.25, 11.63, 0.90, WHITE, border=LIGHT_BORDER, radius=0.14)
text_box(
    s5, 1.15, 5.32, 11.0, 0.76,
    [
        ("Qo‘shimcha B2B vositalar:   ", 13, COBALT, True),
        ("Portfel stress-test & CFO CSV   ·   AI skaner & 4.3-yuridik band   ·   @shartnomaAIbot Telegram alertlari", 13, TEXT_DARK, False),
    ],
    valign=MSO_ANCHOR.MIDDLE,
)
footer(s5, 5, dark=False)


# ============================================================
# SLIDE 6: LIGHT — 3-ELEMENT VENN
# ============================================================
s6 = prs.slides.add_slide(blank)
set_bg(s6, LIGHT_BG)

eyebrow(s6, "03 · ARXITEKTURA", COBALT)
text_box(s6, 0.85, 1.15, 11.6, 0.80, [("Uch element — bitta qalqon.", 38, TEXT_DARK, True)])

circle(s6, 0.95, 2.15, 2.65, COBALT, alpha_pct=34)
circle(s6, 2.60, 2.15, 2.65, AMBER, alpha_pct=36)
circle(s6, 1.78, 3.55, 2.65, GREEN, alpha_pct=34)
text_box(s6, 1.25, 2.85, 1.3, 0.35, [("cbu.uz", 14, TEXT_DARK, True)], align=PP_ALIGN.CENTER)
text_box(s6, 3.65, 2.85, 1.3, 0.35, [("stat.uz", 14, TEXT_DARK, True)], align=PP_ALIGN.CENTER)
text_box(s6, 2.45, 5.25, 1.3, 0.35, [("HMAC", 14, TEXT_DARK, True)], align=PP_ALIGN.CENTER)
text_box(s6, 2.25, 3.82, 1.7, 0.38, [("IndexGuard", 14.5, NAVY, True)], align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

items6 = [
    (COBALT, "Jonli va Arxiv CBU API", "USD, CNY, EUR, TRY, RUB — /json/all/YYYY-MM-DD/"),
    (AMBER, "Rasmiy Stat.uz INI (9.8%)", "siat.stat.uz va data.egov.uz inflyatsiya indeksi"),
    (GREEN, "Tamper-proof /verify portali", "Node crypto HMAC-SHA256 + timingSafeEqual"),
]
for i, (dot, heading, desc) in enumerate(items6):
    iy = 2.52 + i * 0.96
    circle(s6, 6.0, iy + 0.08, 0.24, dot)
    text_box(s6, 6.42, iy, 6.0, 0.36, [(heading, 19, TEXT_DARK, True)])
    text_box(s6, 6.42, iy + 0.36, 6.0, 0.34, [(desc, 13.5, TEXT_MUTED_LIGHT, False)])

rrect(s6, 6.0, 5.42, 6.45, 0.72, COBALT, radius=0.18)
text_box(s6, 6.32, 5.44, 5.9, 0.68, [("= Soxtalashtirib bo‘lmaydigan B2B dalolatnoma", 17.5, WHITE, True)], valign=MSO_ANCHOR.MIDDLE)
footer(s6, 6, dark=False)


# ============================================================
# SLIDE 7: LIGHT — WHO ACTUALLY PAYS? (HONEST REALISM)
# ============================================================
s7 = prs.slides.add_slide(blank)
set_bg(s7, LIGHT_BG)

eyebrow(s7, "04 · KIM VA NIMA UCHUN PUL TO‘LAYDI?", COBALT)
text_box(s7, 0.85, 1.08, 11.6, 0.76, [("Realizm — ertak emas.", 36, TEXT_DARK, True)])

# Honest "Who does NOT pay" pill strip
rrect(s7, 0.85, 1.98, 11.63, 0.68, RED_BG, border=RED_BORDER, bpt=1.0, radius=0.18)
text_box(
    s7, 1.15, 2.02, 11.0, 0.60,
    [
        ("PUL TO‘LAMAYDI:   ", 12, RED, True),
        ("Yiliga 1–2 ta shartnoma tuzadigan kichik tadbirkor — ular Start (0 so‘m) da bepul hisoblaydi.", 12.5, TEXT_DARK, False),
    ],
    valign=MSO_ANCHOR.MIDDLE,
)

# 3 Paying B2B segments
paying = [
    ("01 · ASOSIY MIJOZ", "Importchi va distribyutor\nMChJ’lar", "290 000 so‘m / oy", "Har oyda 20–200 ta shartnoma. Bitta 1 mlrd’lik shartnomada 80–120 mln qutqaradi — obuna o‘zini 30x oqlaydi.", COBALT, WHITE, COBALT_BG, True),
    ("02 · B2B2B KANAL", "Buxgalteriya autsorsing\nva yuridik firmalar", "290 000 so‘m / oy", "Bir vaqtda 30–100 ta korxonaga tayyor asoslangan dalolatnoma va CFO CSV hisobot chiqarib beradi.", GREEN, WHITE, WHITE, False),
    ("03 · ENTERPRISE API", "EDO / 1C integratorlar\n(Didox, Faktura.uz, 1C)", "790 000 so‘m / oy", "O‘z tizimiga “Avto-indeksatsiya dalolatnomasi” tugmasini REST API orqali ulash uchun.", NAVY, GOLD := RGBColor(0xD9, 0xF9, 0x9D), WHITE, False),
]
for i, (tag, title, price, desc, accent, _unused, bgc, is_hi) in enumerate(paying):
    px = 0.85 + i * 3.98
    rrect(s7, px, 2.98, 3.68, 3.12, bgc, border=accent if is_hi else LIGHT_BORDER, bpt=2.0 if is_hi else 1.0, radius=0.09)
    text_box(s7, px + 0.30, 3.24, 3.08, 0.30, [(tag, 10.5, accent, True)])
    text_box(s7, px + 0.30, 3.60, 3.08, 0.80, [(title, 19.5, TEXT_DARK, True)], ls=1.18)
    rrect(s7, px + 0.30, 4.46, 2.15, 0.42, accent, radius=0.35)
    text_box(s7, px + 0.30, 4.46, 2.15, 0.42, [(price, 12, WHITE, True)], align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    text_box(s7, px + 0.30, 5.02, 3.08, 0.96, [(desc, 11.8, TEXT_MUTED_LIGHT, False)], ls=1.24)

footer(s7, 7, dark=False)


# ============================================================
# SLIDE 8: DARK NAVY VISION & CLOSING
# ============================================================
s8 = prs.slides.add_slide(blank)
set_bg(s8, NAVY)

eyebrow(s8, "VISION · JONLI DEMO", COBALT_SOFT)
text_box(
    s8, 0.85, 1.32, 11.6, 1.15,
    [
        ("Narxni oshirishdan oldin — ", 42, WHITE, True),
        ("isbotlang.", 42, COBALT_SOFT, True),
    ],
)
text_box(s8, 0.85, 2.48, 10.6, 0.48, [("O‘zbekiston B2B shartnomalari uchun ochiq ma’lumotlarga tayangan ishonch standarti.", 17, TEXT_MUTED_DARK, False)])

closing = [
    ("Excel’da", "Taxmin qilasiz", False),
    ("AI’dan", "So‘raysiz", False),
    ("IndexGuard’da", "Isbotlaysiz", True),
]
for i, (top, big, is_blue) in enumerate(closing):
    bx = 0.85 + i * 3.98
    rrect(s8, bx, 3.42, 3.68, 1.48, COBALT if is_blue else NAVY_CARD, radius=0.1)
    text_box(s8, bx + 0.34, 3.70, 3.0, 0.34, [(top, 13.5, RGBColor(0xDB, 0xE6, 0xFF) if is_blue else TEXT_MUTED_DARK, False)])
    text_box(s8, bx + 0.34, 4.06, 3.0, 0.54, [(big, 25 if not is_blue else 28, WHITE, True)])

text_box(
    s8, 0.85, 5.42, 11.6, 0.50,
    [
        ("https://index-guard-delta.vercel.app", 15.5, COBALT_SOFT, True),
        ("    ·    Telegram bot: ", 14.5, TEXT_MUTED_DARK, False),
        ("@shartnomaAIbot", 15.5, GREEN_BRIGHT, True),
    ],
)
text_box(s8, 0.85, 5.95, 11.6, 0.38, [("E’tiboringiz uchun rahmat!", 13.5, TEXT_MUTED_DARK, False)])
footer(s8, 8, dark=True)

base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out_path = os.path.join(base_dir, "IndexGuard_Taqdimot_Qisqa.pptx")
try:
    prs.save(out_path)
    print("SHORT_PPTX_SAVED:", out_path, "SIZE:", os.path.getsize(out_path))
except PermissionError:
    alt_path = os.path.join(base_dir, "IndexGuard_Taqdimot_Final.pptx")
    prs.save(alt_path)
    print("LOCKED_SAVED_ALT:", alt_path, "SIZE:", os.path.getsize(alt_path))
