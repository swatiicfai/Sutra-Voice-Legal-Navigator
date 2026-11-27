"""
Professional Executive Pitch Deck Generator for Sutra (Scaler Wispr Hackathon Round 2)
Uses ReportLab with Flowables, Paragraphs, auto-wrapping, and 16:9 canvas.
"""
import os
from reportlab.lib.pagesizes import landscape, letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.pdfgen import canvas

PDF_PATH = r"C:\Users\Swati\.gemini\antigravity\scratch\Sutra-Voice-Legal-Navigator\Sutra_Pitch_Deck.pdf"
PAGE_WIDTH, PAGE_HEIGHT = landscape(letter) # 792 x 612

# Color Palette
BG_COLOR = colors.HexColor("#0B1120") # Deep slate
CARD_BG = colors.HexColor("#1E293B")  # Elevated card slate
CARD_BORDER = colors.HexColor("#334155")
AMBER = colors.HexColor("#F59E0B")     # Primary warm accent
TEAL = colors.HexColor("#14B8A6")      # Secondary energetic accent
TEXT_WHITE = colors.HexColor("#F8FAFC")
TEXT_MUTED = colors.HexColor("#94A3B8")
RED_BADGE = colors.HexColor("#EF4444")

class NumberedCanvas(canvas.Canvas):
    """Custom canvas to draw dark background and brand header/footer on every slide."""
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_decorations(self, total_pages):
        self.saveState()
        # Full slide dark background
        self.setFillColor(BG_COLOR)
        self.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, fill=True, stroke=False)
        
        # Top amber brand accent bar
        self.setFillColor(AMBER)
        self.rect(0, PAGE_HEIGHT - 6, PAGE_WIDTH, 6, fill=True, stroke=False)
        
        # Bottom footer bar
        self.setFillColor(colors.HexColor("#080D1A"))
        self.rect(0, 0, PAGE_WIDTH, 26, fill=True, stroke=False)
        
        # Footer text
        self.setFont("Helvetica", 8)
        self.setFillColor(TEXT_MUTED)
        self.drawString(36, 9, f"SUTRA (सूत्र) • Scaler Wispr Hackathon Round 2 Build • Slide {self._pageNumber} of {total_pages}")
        self.drawRightString(PAGE_WIDTH - 36, 9, "Track: Everyday Access for All • Confidential Pitch Deck")
        self.restoreState()

def build_pdf():
    doc = SimpleDocTemplate(
        PDF_PATH,
        pagesize=landscape(letter),
        leftMargin=36,
        rightMargin=36,
        topMargin=26,
        bottomMargin=36
    )

    styles = getSampleStyleSheet()

    # Custom Typography Styles
    title_style = ParagraphStyle(
        'SlideTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=AMBER,
        spaceAfter=3
    )

    subtitle_style = ParagraphStyle(
        'SlideSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10.5,
        leading=14,
        textColor=TEXT_MUTED,
        spaceAfter=14
    )

    card_heading_style = ParagraphStyle(
        'CardHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=TEXT_WHITE,
        spaceAfter=6
    )

    body_style = ParagraphStyle(
        'CardBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=TEXT_WHITE
    )

    bullet_style = ParagraphStyle(
        'CardBullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13.5,
        textColor=colors.HexColor("#E2E8F0"),
        spaceAfter=6
    )

    badge_style = ParagraphStyle(
        'BadgeText',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.5,
        leading=9,
        textColor=TEXT_WHITE
    )

    story = []

    # ==========================================
    # SLIDE 1: COVER
    # ==========================================
    story.append(Spacer(1, 40))
    cover_data = [
        [Paragraph("<font color='#14B8A6'><b>SCALER WISPR HACKATHON 2026 • ROUND 2 PROTOTYPE</b></font>", badge_style)],
        [Spacer(1, 10)],
        [Paragraph("<font size='34' color='#F59E0B'><b>SUTRA • सूत्र</b></font>", title_style)],
        [Paragraph("<font size='16' color='#FFFFFF'><b>Voice-First Legal Intake &amp; Statutory Compliance Navigator</b></font>", title_style)],
        [Paragraph("<font size='11' color='#94A3B8'>Democratizing statutory Indian labor law protections for 400M+ blue-collar &amp; informal workers purely through speech.</font>", subtitle_style)],
        [Spacer(1, 16)],
        [
            Table([
                [
                    Paragraph("<b>Track:</b> Everyday Access for All / Livelihoods", body_style),
                    Paragraph("<b>Builder:</b> Swati Gupta", body_style)
                ],
                [
                    Paragraph("<b>Stack:</b> WisprFlow Speech • Statutory Labor Graph • Docker", body_style),
                    Paragraph("<b>Repository:</b> github.com/swatiicfai/Sutra-Voice-Legal-Navigator", body_style)
                ]
            ], colWidths=[360, 340], style=[
                ('BACKGROUND', (0,0), (-1,-1), CARD_BG),
                ('BOX', (0,0), (-1,-1), 1, CARD_BORDER),
                ('TOPPADDING', (0,0), (-1,-1), 10),
                ('BOTTOMPADDING', (0,0), (-1,-1), 10),
                ('LEFTPADDING', (0,0), (-1,-1), 16),
                ('RIGHTPADDING', (0,0), (-1,-1), 16),
            ])
        ]
    ]
    cover_table = Table(cover_data, colWidths=[720])
    cover_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#10192A")),
        ('BOX', (0,0), (-1,-1), 1.5, CARD_BORDER),
        ('LEFTPADDING', (0,0), (-1,-1), 32),
        ('RIGHTPADDING', (0,0), (-1,-1), 32),
        ('TOPPADDING', (0,0), (-1,-1), 32),
        ('BOTTOMPADDING', (0,0), (-1,-1), 32),
    ]))
    story.append(cover_table)
    story.append(PageBreak())

    # ==========================================
    # SLIDE 2: PROBLEM & SOLUTION
    # ==========================================
    story.append(Paragraph("1. PROBLEM &amp; SOLUTION: BREAKING THE WAGE THEFT TRAP", title_style))
    story.append(Paragraph("Who has the problem and how Sutra directly solves it through voice technology", subtitle_style))

    p1 = [
        Paragraph("<font color='#EF4444'><b>THE UNREPORTED CRISIS</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("400M+ Workers Face Systematic Wage Theft", card_heading_style),
        Spacer(1, 6),
        Paragraph("• <b>Over 90% of informal wage disputes go unreported</b> due to literacy barriers, fear of employer intimidation, and zero accessible legal support.", bullet_style),
        Paragraph("• <b>Arbitrary 10-15 day pay cuts</b> and sudden unlawful terminations leave vulnerable families without basic monthly sustenance.", bullet_style),
        Paragraph("• <b>State complaint portals (e-Shram, Samadhan)</b> are locked behind dense English legalese and complex digital web forms.", bullet_style),
        Paragraph("• <b>Private labor lawyers</b> charge fees that exceed the disputed wage amount, completely pricing out informal laborers.", bullet_style)
    ]

    p2 = [
        Paragraph("<font color='#14B8A6'><b>THE SUTRA VOICE-FIRST SOLUTION</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("Voice-First Statutory Legal Navigator", card_heading_style),
        Spacer(1, 6),
        Paragraph("• <b>60-Second Spoken Intake:</b> Worker speaks naturally in conversational Hindi or Hinglish describing what happened at the workplace.", bullet_style),
        Paragraph("• <b>Acoustic Noise Filtering:</b> Built-in audio filter suppresses machinery, traffic, and construction noise on factory floors.", bullet_style),
        Paragraph("• <b>Statutory Labor Law Mapping:</b> Automatically maps spoken narrative to Indian statutes like The Payment of Wages Act, 1936.", bullet_style),
        Paragraph("• <b>Bilingual Statutory Demand Notice:</b> Auto-generates formal notices in Hindi and formal English ready for one-tap WhatsApp dispatch.", bullet_style)
    ]

    prob_sol_table = Table([[p1, p2]], colWidths=[350, 350])
    prob_sol_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), CARD_BG),
        ('BOX', (0,0), (-1,-1), 1, CARD_BORDER),
        ('TOPPADDING', (0,0), (-1,-1), 16),
        ('BOTTOMPADDING', (0,0), (-1,-1), 16),
        ('LEFTPADDING', (0,0), (-1,-1), 18),
        ('RIGHTPADDING', (0,0), (-1,-1), 18),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(prob_sol_table)
    story.append(PageBreak())

    # ==========================================
    # SLIDE 3: WHO IT IS FOR (400M+ WORKERS)
    # ==========================================
    story.append(Paragraph("2. WHO IT IS FOR: 400 MILLION INFORMAL SECTOR WORKERS", title_style))
    story.append(Paragraph("Detailed user breakdown across India's core unorganized workforce sectors", subtitle_style))

    u1 = [
        Paragraph("<font color='#F59E0B'><b>120M+ WORKERS</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("Factory Hands &amp; Laborers", card_heading_style),
        Spacer(1, 6),
        Paragraph("• <b>Worksite:</b> Micro-manufacturing, garment units, metal and auto workshops.", bullet_style),
        Paragraph("• <b>Primary Dispute:</b> Arbitrary deduction of 10-15 days salary at month-end under false pretexts of fabric damage or delayed production.", bullet_style),
        Paragraph("• <b>Barrier:</b> Zero written employment contracts; complete dependency on verbal supervisor assurances.", bullet_style)
    ]

    u2 = [
        Paragraph("<font color='#14B8A6'><b>75M+ WORKERS</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("Daily-Wage Site Laborers", card_heading_style),
        Spacer(1, 6),
        Paragraph("• <b>Worksite:</b> Urban residential construction projects, highway infrastructure.", bullet_style),
        Paragraph("• <b>Primary Dispute:</b> Thekedar (labor contractor) absconding or defaulting after project completion; unpaid double-duty overtime.", bullet_style),
        Paragraph("• <b>Barrier:</b> Threat of violent intimidation or blacklisting from labor chowks if they demand dues.", bullet_style)
    ]

    u3 = [
        Paragraph("<font color='#38BDF8'><b>15M+ WORKERS</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("Gig Delivery &amp; Transport Drivers", card_heading_style),
        Spacer(1, 6),
        Paragraph("• <b>Worksite:</b> Food delivery, parcel logistics, e-rickshaws, and auto fleets.", bullet_style),
        Paragraph("• <b>Primary Dispute:</b> Sudden algorithmic platform deactivations, withheld payout batches, and fuel incentive clawbacks.", bullet_style),
        Paragraph("• <b>Barrier:</b> Inability to reach human dispute arbitration; opaque automated ticket closures.", bullet_style)
    ]

    users_table = Table([[u1, u2, u3]], colWidths=[230, 230, 230])
    users_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), CARD_BG),
        ('BOX', (0,0), (-1,-1), 1, CARD_BORDER),
        ('TOPPADDING', (0,0), (-1,-1), 16),
        ('BOTTOMPADDING', (0,0), (-1,-1), 16),
        ('LEFTPADDING', (0,0), (-1,-1), 14),
        ('RIGHTPADDING', (0,0), (-1,-1), 14),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(users_table)
    story.append(PageBreak())

    # ==========================================
    # SLIDE 4: HOW SUTRA WORKS (WORKFLOW)
    # ==========================================
    story.append(Paragraph("HOW SUTRA WORKS: ZERO-TYPING END-TO-END FLOW", title_style))
    story.append(Paragraph("From emotional spoken narrative to an enforceable statutory demand notice", subtitle_style))

    w1 = [
        Paragraph("<font size='18' color='#F59E0B'><b>01</b></font>", title_style),
        Paragraph("<b>Spoken Intake</b>", card_heading_style),
        Spacer(1, 4),
        Paragraph("Worker taps the central mic and speaks naturally: <i>'Supervisor ne 15 din ka 8000 rupaye rokk liya.'</i>", bullet_style)
    ]

    w2 = [
        Paragraph("<font size='18' color='#14B8A6'><b>02</b></font>", title_style),
        Paragraph("<b>Acoustic Filter</b>", card_heading_style),
        Spacer(1, 4),
        Paragraph("Suppresses ambient factory floor noise and extracts entity metadata: Employer, Amount, and Unpaid Duration.", bullet_style)
    ]

    w3 = [
        Paragraph("<font size='18' color='#38BDF8'><b>03</b></font>", title_style),
        Paragraph("<b>Legal Mapping</b>", card_heading_style),
        Spacer(1, 4),
        Paragraph("Maps the dispute to Payment of Wages Act Sec 15 (up to 10x compensation) or Factories Act Sec 59 for overtime.", bullet_style)
    ]

    w4 = [
        Paragraph("<font size='18' color='#22C55E'><b>04</b></font>", title_style),
        Paragraph("<b>Notice Dispatch</b>", card_heading_style),
        Spacer(1, 4),
        Paragraph("Auto-generates bilingual notice (Hindi + English) dispatched to employer and legal aid helpline over WhatsApp.", bullet_style)
    ]

    flow_table = Table([[w1, w2, w3, w4]], colWidths=[170, 170, 170, 170])
    flow_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), CARD_BG),
        ('BOX', (0,0), (-1,-1), 1, CARD_BORDER),
        ('TOPPADDING', (0,0), (-1,-1), 16),
        ('BOTTOMPADDING', (0,0), (-1,-1), 16),
        ('LEFTPADDING', (0,0), (-1,-1), 12),
        ('RIGHTPADDING', (0,0), (-1,-1), 12),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(flow_table)
    story.append(PageBreak())

    # ==========================================
    # SLIDE 5: DEPENDENCIES & FAILURE RESILIENCE (KEY HACKATHON POINT)
    # ==========================================
    story.append(Paragraph("3. WHAT IT DEPENDS ON: ARCHITECTURE &amp; RESILIENCE", title_style))
    story.append(Paragraph("Explicit breakdown of voice tools, AI models, and graceful offline/cost fail-safes", subtitle_style))

    d1 = [
        Paragraph("<font color='#38BDF8'><b>CORE TECHNOLOGY DEPENDENCIES</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("Services Utilized in Prototype", card_heading_style),
        Spacer(1, 6),
        Paragraph("• <b>WisprFlow Speech API / Web Speech API:</b> Used for multi-dialect Indian vernacular transcription and ambient acoustic noise filtering.", bullet_style),
        Paragraph("• <b>NLP Entity Extraction:</b> Parses emotional conversational narratives into structured facts (employer, amount in rupees, unpaid duration).", bullet_style),
        Paragraph("• <b>Statutory Labor Law Knowledge Graph:</b> Fully deterministic local rule engine mapping grievances to enforceable Indian labor acts.", bullet_style),
        Paragraph("• <b>WhatsApp Web Deep-Link Protocol:</b> Zero-cost direct notice dispatch to employer phones and legal aid helplines.", bullet_style)
    ]

    d2 = [
        Paragraph("<font color='#F59E0B'><b>FAIL-SAFE &amp; COST RESILIENCE</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("What If Services Get Costly or Stop Working?", card_heading_style),
        Spacer(1, 6),
        Paragraph("• <b>Cost Mitigation via On-Device Whisper:</b> Deploying quantized 4-bit Whisper on edge devices achieves sub-0.5s transcription with zero recurring per-minute cloud API fees.", bullet_style),
        Paragraph("• <b>Zero-Key Default Mode:</b> Sutra's built-in heuristic parser functions 100% locally with zero external API keys required, guaranteeing 100% uptime.", bullet_style),
        Paragraph("• <b>Cloud Failure Fallback:</b> If cloud STT disconnects, client automatically degrades to browser-native speech synthesis and local template drafting.", bullet_style),
        Paragraph("• <b>Docker Container Portability:</b> Starts anywhere with single command (<code>docker compose up</code>) on port 3000 with zero external dependencies.", bullet_style)
    ]

    dep_table = Table([[d1, d2]], colWidths=[350, 350])
    dep_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), CARD_BG),
        ('BOX', (0,0), (-1,-1), 1, CARD_BORDER),
        ('TOPPADDING', (0,0), (-1,-1), 16),
        ('BOTTOMPADDING', (0,0), (-1,-1), 16),
        ('LEFTPADDING', (0,0), (-1,-1), 18),
        ('RIGHTPADDING', (0,0), (-1,-1), 18),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(dep_table)
    story.append(PageBreak())

    # ==========================================
    # SLIDE 6: MEASURABLE IMPACT
    # ==========================================
    story.append(Paragraph("MEASURABLE IMPACT: 6-MONTH PILOT TARGETS", title_style))
    story.append(Paragraph("Restoring power symmetry and economic justice to India's most vulnerable workforce", subtitle_style))

    m1 = [
        Paragraph("<font size='22' color='#F59E0B'><b>35%+</b></font>", title_style),
        Paragraph("<b>Pre-Litigation Settlement Rate</b>", card_heading_style),
        Paragraph("Disputes settled within 14 days of WhatsApp statutory notice without requiring protracted court litigation.", bullet_style)
    ]
    m2 = [
        Paragraph("<font size='22' color='#14B8A6'><b>80%+</b></font>", title_style),
        Paragraph("<b>First-Attempt Voice Completion</b>", card_heading_style),
        Paragraph("Workers successfully generating a finalized statutory notice on their very first voice interaction.", bullet_style)
    ]
    m3 = [
        Paragraph("<font size='22' color='#38BDF8'><b>₹50 Lakh+</b></font>", title_style),
        Paragraph("<b>Withheld Wages Restored</b>", card_heading_style),
        Paragraph("Target cumulative withheld wages recovered directly into workers' bank accounts during pilot clusters.", bullet_style)
    ]
    m4 = [
        Paragraph("<font size='22' color='#22C55E'><b>₹0 Cost</b></font>", title_style),
        Paragraph("<b>Cost to Aggrieved Workers</b>", card_heading_style),
        Paragraph("Completely free, open-source access eliminating exploitative middleman and tout fees at labor offices.", bullet_style)
    ]

    metrics_table = Table([[m1, m2], [m3, m4]], colWidths=[350, 350])
    metrics_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), CARD_BG),
        ('BOX', (0,0), (-1,-1), 1, CARD_BORDER),
        ('TOPPADDING', (0,0), (-1,-1), 16),
        ('BOTTOMPADDING', (0,0), (-1,-1), 16),
        ('LEFTPADDING', (0,0), (-1,-1), 20),
        ('RIGHTPADDING', (0,0), (-1,-1), 20),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(metrics_table)
    story.append(PageBreak())

    # ==========================================
    # SLIDE 7: LAUNCH PLAN & SCALING
    # ==========================================
    story.append(Paragraph("4. LAUNCH PLAN: HOW WE REACH OUR FIRST USERS &amp; GROW", title_style))
    story.append(Paragraph("Grassroots distribution strategy to bypass digital literacy bottlenecks", subtitle_style))

    risk_box = [
        Paragraph("<font color='#EF4444'><b>PRIMARY RISK &amp; MITIGATION: EMPLOYER RETALIATION</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("<b>Risk:</b> Employer threats or informal blacklisting upon receiving a notice.", body_style),
        Paragraph("<b>Mitigation:</b> Direct partnership with District Legal Services Authorities (DLSA) and verified trade unions to provide institutional backing and anonymous mediation options.", bullet_style)
    ]
    risk_table = Table([[risk_box]], colWidths=[710])
    risk_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#2A1215")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#7F1D1D")),
        ('TOPPADDING', (0,0), (-1,-1), 10),
        ('BOTTOMPADDING', (0,0), (-1,-1), 10),
        ('LEFTPADDING', (0,0), (-1,-1), 16),
        ('RIGHTPADDING', (0,0), (-1,-1), 16),
    ]))
    story.append(risk_table)
    story.append(Spacer(1, 14))

    r1 = [
        Paragraph("<font color='#14B8A6'><b>PHASE 1: PILOT (M1-3)</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("Industrial Cluster Trials", card_heading_style),
        Spacer(1, 4),
        Paragraph("• Deploy in Okhla (Delhi) &amp; Peenya (Bengaluru) targeting 5,000 workers.", bullet_style),
        Paragraph("• Place voice QR code stickers at labor nakas (chowks) and tea stalls.", bullet_style),
        Paragraph("• Coordinate with DLSA legal clinics for frontline escalation.", bullet_style)
    ]

    r2 = [
        Paragraph("<font color='#F59E0B'><b>PHASE 2: GROWTH (M4-6)</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("IVR &amp; WhatsApp Scale", card_heading_style),
        Spacer(1, 4),
        Paragraph("• Launch toll-free missed-call IVR voice intake for basic feature phones.", bullet_style),
        Paragraph("• Deploy automated WhatsApp Chatbot for instant notice generation.", bullet_style),
        Paragraph("• Partner with gig-worker unions (IFAT) for nationwide driver support.", bullet_style)
    ]

    r3 = [
        Paragraph("<font color='#38BDF8'><b>PHASE 3: SCALE (M7-12)</b></font>", badge_style),
        Spacer(1, 4),
        Paragraph("Institutional Integration", card_heading_style),
        Spacer(1, 4),
        Paragraph("• Expand to 8 Indian vernacular languages (Tamil, Telugu, Marathi, etc.).", bullet_style),
        Paragraph("• Direct API integration with Ministry of Labour's e-Shram portal.", bullet_style),
        Paragraph("• Pan-India state labor department dispute filing automation.", bullet_style)
    ]

    roadmap_table = Table([[r1, r2, r3]], colWidths=[230, 230, 230])
    roadmap_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), CARD_BG),
        ('BOX', (0,0), (-1,-1), 1, CARD_BORDER),
        ('TOPPADDING', (0,0), (-1,-1), 14),
        ('BOTTOMPADDING', (0,0), (-1,-1), 14),
        ('LEFTPADDING', (0,0), (-1,-1), 14),
        ('RIGHTPADDING', (0,0), (-1,-1), 14),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ]))
    story.append(roadmap_table)

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"🌟 Pitch Deck generated with ReportLab at: {PDF_PATH}")
    print(f"File Size: {os.path.getsize(PDF_PATH)} bytes")

if __name__ == "__main__":
    build_pdf()
