"""
Sutra Pitch Deck Generator v3
- White background, dark text — no custom canvas background rect
- All widths computed from CONTENT_W (usable area after margins)
- Tables and columns fit within page margins
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import cm, mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    HRFlowable, PageBreak
)
from reportlab.lib.colors import HexColor
import os

# ── Colours ──────────────────────────────────────────────────────────────────
NAVY      = HexColor("#0D1B2A")
AMBER     = HexColor("#F5A623")
TEAL      = HexColor("#1A7A6E")
WHITE     = colors.white
DARK      = HexColor("#222222")
MIDGRAY   = HexColor("#555555")
LIGHT_ROW = HexColor("#F3F7FB")
RULE_COL  = HexColor("#CCCCCC")

# ── Page geometry ─────────────────────────────────────────────────────────────
PAGE_W, PAGE_H = A4          # 595.28 x 841.89 pt
L_MARGIN = R_MARGIN = 1.8*cm
T_MARGIN = 1.5*cm
B_MARGIN = 1.3*cm
CONTENT_W = PAGE_W - L_MARGIN - R_MARGIN   # ≈ 523 pt — ALL tables use this

# ── Output ────────────────────────────────────────────────────────────────────
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "Sutra_Pitch_Deck.pdf")

# ── Style factory ─────────────────────────────────────────────────────────────
def ps(name, **kw):
    defaults = dict(fontName="Helvetica", fontSize=11, textColor=DARK,
                    leading=15, spaceAfter=4, spaceBefore=0)
    defaults.update(kw)
    return ParagraphStyle(name, **defaults)

# All reusable styles
H_COVER  = ps("H_COVER",  fontName="Helvetica-Bold", fontSize=34,
               textColor=NAVY, leading=42, alignment=TA_CENTER, spaceAfter=6)
SUB_COV  = ps("SUB_COV",  fontName="Helvetica",      fontSize=15,
               textColor=TEAL, leading=20, alignment=TA_CENTER, spaceAfter=5)
TAG_COV  = ps("TAG_COV",  fontName="Helvetica-Oblique", fontSize=12,
               textColor=MIDGRAY, leading=17, alignment=TA_CENTER, spaceAfter=4)
H_SLIDE  = ps("H_SLIDE",  fontName="Helvetica-Bold", fontSize=22,
               textColor=NAVY, leading=28, spaceAfter=5, spaceBefore=4)
H_SUB    = ps("H_SUB",    fontName="Helvetica-Bold", fontSize=12,
               textColor=TEAL, leading=16, spaceAfter=3, spaceBefore=7)
BODY     = ps("BODY",     fontName="Helvetica",      fontSize=10,
               textColor=DARK, leading=14, spaceAfter=3)
BULLET   = ps("BULLET",   fontName="Helvetica",      fontSize=10,
               textColor=DARK, leading=14, spaceAfter=3, leftIndent=12)
STAT_V   = ps("STAT_V",   fontName="Helvetica-Bold", fontSize=20,
               textColor=AMBER, leading=26, alignment=TA_CENTER, spaceAfter=1)
STAT_L   = ps("STAT_L",   fontName="Helvetica",      fontSize=9,
               textColor=MIDGRAY, leading=12, alignment=TA_CENTER, spaceAfter=4)
FOOTER   = ps("FOOTER",   fontName="Helvetica-Oblique", fontSize=9,
               textColor=MIDGRAY, alignment=TA_CENTER, leading=12)
TBL_HDR  = ps("TBL_HDR",  fontName="Helvetica-Bold", fontSize=10,
               textColor=WHITE, leading=14)
TBL_CELL = ps("TBL_CELL", fontName="Helvetica",      fontSize=9,
               textColor=DARK, leading=13)
URL_STYLE= ps("URL_STYLE",fontName="Helvetica-Bold", fontSize=11,
               textColor=TEAL, alignment=TA_CENTER, leading=15)

# ── Helpers ───────────────────────────────────────────────────────────────────

def amber_bar(text):
    """Full-width navy title bar — width = CONTENT_W exactly."""
    tbl = Table(
        [[Paragraph(text, ParagraphStyle("ab", fontName="Helvetica-Bold",
           fontSize=17, textColor=WHITE, leading=22, alignment=TA_LEFT))]],
        colWidths=[CONTENT_W]
    )
    tbl.setStyle(TableStyle([
        ("BACKGROUND",    (0,0), (-1,-1), NAVY),
        ("LEFTPADDING",   (0,0), (-1,-1), 10),
        ("RIGHTPADDING",  (0,0), (-1,-1), 10),
        ("TOPPADDING",    (0,0), (-1,-1), 9),
        ("BOTTOMPADDING", (0,0), (-1,-1), 9),
        ("VALIGN",        (0,0), (-1,-1), "MIDDLE"),
    ]))
    return tbl

def divider(col=AMBER, t=2):
    return HRFlowable(width="100%", thickness=t, color=col,
                      spaceAfter=6, spaceBefore=4)

def bul(items):
    return [Paragraph(f"• {i}", BULLET) for i in items]

def stats_row(items):
    """items = [(value, label), ...]  — fits within CONTENT_W."""
    n = len(items)
    cw = CONTENT_W / n
    cells = []
    for v, l in items:
        cells.append(Table(
            [[Paragraph(v, STAT_V)], [Paragraph(l, STAT_L)]],
            colWidths=[cw - 4],
            rowHeights=[30, 18]
        ))
    tbl = Table([cells], colWidths=[cw]*n)
    tbl.setStyle(TableStyle([
        ("BACKGROUND",    (0,0), (-1,-1), LIGHT_ROW),
        ("GRID",          (0,0), (-1,-1), 0.5, RULE_COL),
        ("ALIGN",         (0,0), (-1,-1), "CENTER"),
        ("VALIGN",        (0,0), (-1,-1), "MIDDLE"),
        ("LEFTPADDING",   (0,0), (-1,-1), 4),
        ("RIGHTPADDING",  (0,0), (-1,-1), 4),
        ("TOPPADDING",    (0,0), (-1,-1), 6),
        ("BOTTOMPADDING", (0,0), (-1,-1), 6),
    ]))
    return tbl

def two_col(hl, hr, left, right):
    """Two-column table with header row; widths split from CONTENT_W."""
    cw = CONTENT_W / 2
    rows = [[Paragraph(hl, TBL_HDR), Paragraph(hr, TBL_HDR)]]
    maxr = max(len(left), len(right))
    for i in range(maxr):
        l = left[i]  if i < len(left)  else ""
        r = right[i] if i < len(right) else ""
        rows.append([
            Paragraph(f"• {l}" if l else "", TBL_CELL),
            Paragraph(f"• {r}" if r else "", TBL_CELL),
        ])
    tbl = Table(rows, colWidths=[cw, cw])
    tbl.setStyle(TableStyle([
        ("BACKGROUND",    (0,0), (-1,0), TEAL),
        ("ROWBACKGROUNDS",(0,1), (-1,-1), [WHITE, LIGHT_ROW]),
        ("GRID",          (0,0), (-1,-1), 0.5, RULE_COL),
        ("LEFTPADDING",   (0,0), (-1,-1), 8),
        ("RIGHTPADDING",  (0,0), (-1,-1), 8),
        ("TOPPADDING",    (0,0), (-1,-1), 6),
        ("BOTTOMPADDING", (0,0), (-1,-1), 6),
        ("VALIGN",        (0,0), (-1,-1), "TOP"),
    ]))
    return tbl

def demo_table(rows_data):
    """
    rows_data = list of [col1_text, col2_text]
    col widths: 36% | 64% of CONTENT_W
    """
    cw1 = CONTENT_W * 0.36
    cw2 = CONTENT_W * 0.64
    rows = []
    for i, (c1, c2) in enumerate(rows_data):
        style = TBL_HDR if i == 0 else TBL_CELL
        rows.append([Paragraph(c1, style), Paragraph(c2, style)])
    tbl = Table(rows, colWidths=[cw1, cw2])
    tbl.setStyle(TableStyle([
        ("BACKGROUND",    (0,0), (-1,0), NAVY),
        ("ROWBACKGROUNDS",(0,1), (-1,-1), [WHITE, LIGHT_ROW]),
        ("GRID",          (0,0), (-1,-1), 0.5, RULE_COL),
        ("LEFTPADDING",   (0,0), (-1,-1), 7),
        ("RIGHTPADDING",  (0,0), (-1,-1), 7),
        ("TOPPADDING",    (0,0), (-1,-1), 6),
        ("BOTTOMPADDING", (0,0), (-1,-1), 6),
        ("VALIGN",        (0,0), (-1,-1), "TOP"),
        ("WORDWRAP",      (0,0), (-1,-1), True),
    ]))
    return tbl

# ── Page callbacks ─────────────────────────────────────────────────────────────

def on_first_page(canvas, doc):
    _top_amber(canvas)
    _bottom_bar(canvas, "Sutra – Voice-First Legal Navigator  |  Scaler Wispr Hackathon Round 2  |  2024")

def on_later_pages(canvas, doc):
    _top_amber(canvas)
    _bottom_bar(canvas, f"Sutra Pitch Deck  |  Page {doc.page}")

def _top_amber(c):
    c.saveState()
    c.setFillColor(AMBER)
    c.rect(0, PAGE_H - 5*mm, PAGE_W, 5*mm, fill=1, stroke=0)
    c.restoreState()

def _bottom_bar(c, text):
    c.saveState()
    c.setFillColor(NAVY)
    c.rect(0, 0, PAGE_W, 7*mm, fill=1, stroke=0)
    c.setFillColor(WHITE)
    c.setFont("Helvetica", 7.5)
    c.drawCentredString(PAGE_W/2, 2*mm, text)
    c.restoreState()

# ── Slides ────────────────────────────────────────────────────────────────────

def slide_cover():
    return [
        Spacer(1, 2*cm),
        Paragraph("🎙 SUTRA", H_COVER),
        divider(AMBER, 3),
        Paragraph("Voice-First Legal Navigator", SUB_COV),
        Spacer(1, 0.3*cm),
        Paragraph(
            "Empowering India's 500 million blue-collar workers<br/>"
            "with instant, voice-driven legal rights awareness",
            TAG_COV
        ),
        Spacer(1, 1*cm),
        stats_row([
            ("500M+", "Unserved Workers"),
            ("₹8,500 Cr", "Wage Theft/Year"),
            ("<3 sec",  "Response Time"),
            ("Free",    "Cost to User"),
        ]),
        Spacer(1, 1*cm),
        Paragraph(
            "Hackathon: <b>Scaler Wispr Round 2</b>  •  "
            "GitHub: <b>swatiicfai/Sutra-Voice-Legal-Navigator</b>  •  "
            "Builder: <b>Swati Gupta</b>",
            ps("cred", fontName="Helvetica", fontSize=9,
               textColor=MIDGRAY, alignment=TA_CENTER, leading=13)
        ),
        PageBreak(),
    ]

def slide_problem():
    return [
        amber_bar("01  |  The Problem"),
        Spacer(1, 0.25*cm),
        Paragraph(
            "India's 500 million informal and blue-collar workers face a silent crisis:",
            BODY
        ),
        Spacer(1, 0.15*cm),
        *bul([
            "<b>Wage theft</b> — ₹8,500 crore withheld annually; workers don't know their rights",
            "<b>Low digital literacy</b> — 73% cannot navigate text-heavy legal portals",
            "<b>Language barrier</b> — Legal resources exist only in English or formal Hindi",
            "<b>No real-time help</b> — Labour courts and unions are geographically inaccessible",
            "<b>Fear and silence</b> — Workers lose jobs if they complain without knowing their legal standing",
        ]),
        Spacer(1, 0.4*cm),
        divider(TEAL, 1),
        Paragraph("Impact Snapshot", H_SUB),
        stats_row([
            ("73%",      "Can't read legal docs"),
            ("₹8,500 Cr","Annual wage theft"),
            ("48 hrs",   "Avg legal query wait"),
            ("12 Laws",  "Workers must navigate"),
        ]),
        PageBreak(),
    ]

def slide_solution():
    return [
        amber_bar("02  |  Our Solution — Sutra"),
        Spacer(1, 0.25*cm),
        Paragraph(
            "<b>Sutra</b> is a <b>voice-first legal intake system</b> — speak naturally in Hindi "
            "or Hinglish and instantly receive your <b>legal rights, dues, and next steps</b>. "
            "Zero typing, zero reading, zero cost.",
            BODY
        ),
        Spacer(1, 0.3*cm),
        two_col(
            "❌  Before Sutra", "✅  After Sutra",
            [
                "Visit labour court (1–2 days travel)",
                "Hire a lawyer (₹500–₹2,000/hr)",
                "Documents only in English",
                "Wait 48+ hours for any answer",
                "Risk job loss just to ask a question",
            ],
            [
                "Speak from any phone, anywhere",
                "Free — works without internet (SMS fallback)",
                "Full Hindi & Hinglish support",
                "Instant response in under 3 seconds",
                "Anonymous — no login required",
            ]
        ),
        Spacer(1, 0.3*cm),
        Paragraph("How It Works — 3 Steps", H_SUB),
        *bul([
            "🎙 <b>SPEAK</b> — \"Mujhe 3 mahine se salary nahi mili\"",
            "⚡ <b>PROCESS</b> — Sutra parses intent, extracts entities (₹, months, context)",
            "📋 <b>RESPOND</b> — Rights under Payment of Wages Act, deadline, complaint steps",
        ]),
        PageBreak(),
    ]

def slide_technical():
    return [
        amber_bar("03  |  Technical Architecture"),
        Spacer(1, 0.25*cm),
        Paragraph("Built in <b>Node.js with zero external dependencies</b> for the core engine:", BODY),
        Spacer(1, 0.15*cm),
        *bul([
            "<b>Voice Parser</b> (src/voice-parser.js) — Acoustic entity extraction: rupee amounts "
            "(hazar/hazaar/rupaye), time periods (din/mahine/saal), intents (salary/overtime/termination/safety)",
            "<b>Legal Engine</b> (src/legal-engine.js) — Statutory lookup: Payment of Wages Act 1936, "
            "Industrial Disputes Act 1947, Factories Act 1948, BNS; calculates exact dues and notice periods",
            "<b>REST API Server</b> (server.js) — Zero-dependency Node.js HTTP on port 3000; "
            "POST /api/query responds in under 3 seconds",
            "<b>Progressive Web App</b> (public/) — Web Speech API; offline capable; mobile-first; "
            "client-side fallback parser if server is down",
            "<b>Docker ready</b> — docker compose up starts everything; no secrets or API keys required",
        ]),
        Spacer(1, 0.3*cm),
        divider(TEAL, 1),
        Paragraph("Tech Stack at a Glance", H_SUB),
        stats_row([
            ("Node.js 20", "Runtime"),
            ("0 deps",     "Core Engine"),
            ("2,459+",     "Lines of Code"),
            ("26/26",      "Tests Passing"),
        ]),
        Spacer(1, 0.2*cm),
        *bul([
            "Deployment: Docker / GitHub Pages (static fallback)",
            "Voice: Web Speech API (browser) + acoustic Hindi entity extraction",
            "No API keys — fully self-contained and open source",
        ]),
        PageBreak(),
    ]

def slide_criteria():
    return [
        amber_bar("04  |  Scaler Wispr Judging Criteria — Our Response"),
        Spacer(1, 0.25*cm),

        Paragraph("Criterion 1: Does it solve a real problem?", H_SUB),
        *bul([
            "500M+ blue-collar workers in India have no accessible legal guidance",
            "₹8,500 Cr/year wage theft goes unchallenged — workers don't know their rights",
            "Sutra gives instant, free, voice-first access to 12 key Indian labour laws",
        ]),

        Spacer(1, 0.1*cm),
        Paragraph("Criterion 2: Is voice the right interface?", H_SUB),
        *bul([
            "73% of target users cannot navigate text-heavy portals — voice is the ONLY viable interface",
            "Hindi/Hinglish NLP handles real speech: 'hazar rupaye', '3 mahine', 'ghante' (correctly excluded)",
            "Works on any phone with a browser — no app install needed",
        ]),

        Spacer(1, 0.1*cm),
        Paragraph("Criterion 3: Technical depth and completeness?", H_SUB),
        *bul([
            "Full legal engine: calculates exact dues, notice periods, compensation under 4 major acts",
            "26/26 tests passing; 2,459+ lines of production-quality code",
            "Docker-ready, GitHub Actions CI/CD, GitHub Pages live deployment",
        ]),

        Spacer(1, 0.1*cm),
        Paragraph("Criterion 4: Impact and scalability?", H_SUB),
        *bul([
            "Theme: 'Everyday access for all' — directly targets the most underserved demographic",
            "Zero marginal cost per additional user (serverless/static deployment)",
            "Extensible: add more states, more acts, SMS/IVR channel with same engine",
        ]),
        PageBreak(),
    ]

def slide_demo():
    rows = [
        ["Voice Input (Hindi/Hinglish)", "Sutra's Response"],
        ['"Teen mahine se salary nahi mili"',
         "Payment of Wages Act Sec 5: Employer liable for delayed wages + 10% penalty. "
         "File complaint at Labour Office within 1 year."],
        ['"25 ghante kaam karaya, sirf 8 ka paisa diya"',
         "Factories Act Sec 59: Overtime = 2x regular wage. "
         "Owed 17 hrs x 2x rate. Issue notice within 6 months."],
        ['"Bina notice ke nikal diya"',
         "Industrial Disputes Act Sec 25F: 30-day notice or 1 month salary required. "
         "File for reinstatement within 3 years."],
        ['"Kaam pe injury hui, kuch nahi mila"',
         "Factories Act Sec 88: Employer must report injury within 4 hrs. "
         "Workmen Compensation Act entitles you to medical costs and compensation."],
    ]
    return [
        amber_bar("05  |  Live Demo — Sample Interactions"),
        Spacer(1, 0.25*cm),
        Paragraph("Real voice queries Sutra handles today:", BODY),
        Spacer(1, 0.2*cm),
        demo_table(rows),
        Spacer(1, 0.3*cm),
        Paragraph(
            "Live at: <b>https://swatiicfai.github.io/Sutra-Voice-Legal-Navigator/</b>",
            URL_STYLE
        ),
        PageBreak(),
    ]

def slide_traction():
    return [
        amber_bar("06  |  Traction and Validation"),
        Spacer(1, 0.25*cm),
        Paragraph("Built and validated in 48 hours:", BODY),
        Spacer(1, 0.15*cm),
        *bul([
            "<b>26/26 automated tests</b> passing — wage calculation, overtime, termination, harassment, safety",
            "<b>2,459+ lines</b> of production-quality, documented source code",
            "<b>Live PWA</b> accessible at GitHub Pages — works on any device, offline capable",
            "<b>Docker image verified</b> — docker compose up gives a working app in under 60 seconds",
            "<b>Zero-dependency core</b> — no npm packages needed for the legal engine itself",
            "<b>Hindi NLP accuracy</b> — correctly parses hazar/hazaar, rupaye/rupaiye, din/mahine/saal; "
            "excludes 'ghante' (hours) from monetary amount extraction",
        ]),
        Spacer(1, 0.4*cm),
        divider(AMBER, 1),
        Paragraph("Key Metrics", H_SUB),
        stats_row([
            ("2,459+", "Lines of Code"),
            ("26/26",  "Tests Pass"),
            ("4 Acts", "Indian Laws"),
            ("<3 sec", "Response Time"),
        ]),
        PageBreak(),
    ]

def slide_roadmap():
    return [
        amber_bar("07  |  Roadmap and Vision"),
        Spacer(1, 0.25*cm),
        two_col(
            "Phase 1 — Done (Hackathon)", "Phase 2 — Next 90 Days",
            [
                "Voice NLP for Hindi/Hinglish",
                "4 major Indian labour laws",
                "Real-time rights calculation",
                "PWA + Docker deployment",
                "26/26 tests passing",
            ],
            [
                "IVR / missed-call channel (feature phones)",
                "SMS response in Hindi",
                "10 more state-specific labour rules",
                "NGO and union partnerships",
                "Telugu, Tamil, Marathi language support",
            ]
        ),
        Spacer(1, 0.4*cm),
        Paragraph("Long-Term Vision", H_SUB),
        *bul([
            "Become India's <b>largest accessible legal rights platform</b> — serving factory, "
            "domestic, and gig workers",
            "Partner with <b>labour departments in 5+ states</b> for official referral integration",
            "Scale to <b>50 million users in 3 years</b> via ASHA/Anganwadi worker network",
            "Sustained by <b>CSR grants, government partnerships, international development funding</b>",
        ]),
        PageBreak(),
    ]

def slide_closing():
    return [
        Spacer(1, 1.8*cm),
        Paragraph("Every Worker Deserves to Know Their Rights.", H_COVER),
        divider(AMBER, 3),
        Spacer(1, 0.4*cm),
        Paragraph(
            "Sutra gives India's 500 million blue-collar workers<br/>"
            "instant, free, voice-first access to legal justice —<br/>"
            "in the language they already speak.",
            ps("cb", fontName="Helvetica", fontSize=14, textColor=NAVY,
               leading=22, alignment=TA_CENTER, spaceAfter=8)
        ),
        Spacer(1, 0.8*cm),
        stats_row([
            ("🎙", "Voice First"),
            ("🆓", "Free Forever"),
            ("⚡", "Instant"),
            ("🇮🇳", "India-Made"),
        ]),
        Spacer(1, 0.8*cm),
        Paragraph(
            "<b>GitHub:</b> github.com/swatiicfai/Sutra-Voice-Legal-Navigator<br/>"
            "<b>Live App:</b> swatiicfai.github.io/Sutra-Voice-Legal-Navigator<br/>"
            "<b>Built by:</b> Swati Gupta  •  <b>Hackathon:</b> Scaler Wispr Round 2",
            ps("lnk", fontName="Helvetica", fontSize=11,
               textColor=TEAL, alignment=TA_CENTER, leading=18)
        ),
    ]

# ── Build ──────────────────────────────────────────────────────────────────────

def build():
    doc = SimpleDocTemplate(
        OUT,
        pagesize=A4,
        leftMargin=L_MARGIN,
        rightMargin=R_MARGIN,
        topMargin=T_MARGIN,
        bottomMargin=B_MARGIN,
        title="Sutra – Voice-First Legal Navigator",
        author="Swati Gupta",
        subject="Scaler Wispr Hackathon Round 2 Pitch Deck",
    )
    story = (
        slide_cover()   +
        slide_problem() +
        slide_solution()+
        slide_technical()+
        slide_criteria()+
        slide_demo()    +
        slide_traction()+
        slide_roadmap() +
        slide_closing()
    )
    doc.build(story, onFirstPage=on_first_page, onLaterPages=on_later_pages)
    print(f"PDF written: {OUT}")
    import os as _os
    size = _os.path.getsize(OUT)
    print(f"Size: {size:,} bytes  |  9 slides  |  White bg dark text")

if __name__ == "__main__":
    build()
