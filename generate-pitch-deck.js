/**
 * @file generate-pitch-deck.js
 * @description Generates a valid standard multi-page Pitch Deck PDF for Sutra
 * conforming strictly to PDF 1.4 specification without third-party dependencies.
 * Covers: Problem, Users, Voice-First Product, Legal Engine, Impact, Risks, Launch Plan.
 */

'use strict';

const fs = require('fs');
const path = require('path');

function createPdf() {
  const slides = [
    {
      title: "SUTRA: Voice-First Legal Intake & Compliance Navigator",
      subtitle: "Scaler Wispr Hackathon 2026 • Round 2 Pitch Deck",
      bullets: [
        "Track: Everyday Access For All / Livelihoods & Small Business",
        "Target: India's 400M+ Blue-Collar & Informal Sector Workers",
        "Core Mission: Democratizing statutory wage rights and legal notice dispatch through natural voice.",
        "Presenter: Swati Gupta"
      ]
    },
    {
      title: "1. The Problem: The Invisible Epidemic of Wage Theft",
      subtitle: "Over 90% of blue-collar wage disputes go unreported in India",
      bullets: [
        "400M+ informal laborers face routine wage cuts, delayed payments, and arbitrary termination.",
        "Statutory grievance portals (Samadhan, e-Shram) are locked behind dense English legalese and complex web forms.",
        "Blue-collar workers face severe digital and literacy barriers, making typed legal claims impossible.",
        "High cost of private lawyers and fear of employer intimidation force workers to forfeit rightfully earned wages."
      ]
    },
    {
      title: "2. Target Users: Who Has It, Where, and How Often",
      subtitle: "Tailored for the backbone of India's economy",
      bullets: [
        "Factory Hands & Micro-Manufacturing Laborers: Arbitrary salary deductions upon cycle end.",
        "Daily-Wage Construction Workers: Unpaid overtime and sudden termination without statutory notice.",
        "Gig Delivery Partners & Transport Drivers: Withheld fuel incentives and disputable payout deductions.",
        "Domestic Help & Security Guards: Zero employment contracts, verbal intimidation when demanding dues."
      ]
    },
    {
      title: "3. The Voice-First Product: Why Voice is the Core Interface",
      subtitle: "Zero typing, zero complex navigation — powered by WisprFlow",
      bullets: [
        "Spoken Vernacular Intake: Workers speak naturally in conversational Hindi, Hinglish, Bhojpuri, or Tamil.",
        "Acoustic Noise Resilience: Built-in ambient noise detection calibrated for loud factories, traffic, and job sites.",
        "Live Intent & Entity Extraction: Automatically parses Employer, Withheld Amount (INR), Duration, and Site.",
        "Clarifying Audio Prompts: If details are missing, gentle voice prompts clarify: 'Kitne rupaye ka bakaya hai?'"
      ]
    },
    {
      title: "4. Statutory Labor Law Engine & Formal Notice Generation",
      subtitle: "Translating conversational speech into enforceable legal notices",
      bullets: [
        "The Payment of Wages Act, 1936 (Sec 15): Up to 10x statutory compensation for delayed or deducted pay.",
        "The Minimum Wages Act, 1948 (Sec 20): Recovery of wage discrepancies and statutory penalties.",
        "The Industrial Disputes Act, 1947 (Sec 25F): 1-month notice and retrenchment compensation for arbitrary firings.",
        "Instant Bilingual Notices: One-tap auto-drafted notices in Hindi and formal English.",
        "Instant Dispatch: Single-click dispatch to the employer via WhatsApp and District Legal Services Authorities (DLSA)."
      ]
    },
    {
      title: "5. Measurable Impact: Key Targets & Success Metrics",
      subtitle: "Creating tangible economic justice through technology",
      bullets: [
        "35% Wage Recovery Rate: Resolving disputes within 14 days without protracted litigation.",
        "80%+ Intake Completion: Successful voice intake and notice generation on the first attempt.",
        "INR 50 Lakh+ Capital Restored: Recovering withheld wages for informal workers within 6-month pilot.",
        "Institutional Leverage: Restores negotiation power symmetry without requiring lawyer fees."
      ]
    },
    {
      title: "6. Key Risks, Mitigation & Launch Roadmap",
      subtitle: "Ensuring worker safety and nationwide institutional scalability",
      bullets: [
        "Risk: Employer retaliation and informal blacklisting upon receiving a notice.",
        "Mitigation: Direct partnership with District Legal Services Authorities (DLSA) and grassroots unions for institutional backing.",
        "Phase 1 (Months 1-3): Pilot with 5,000 workers across Okhla (Delhi) and Peenya (Bengaluru) industrial clusters.",
        "Phase 2 (Months 4-6): Integration with state labor helplines, WhatsApp chatbot interface, and e-Shram API."
      ]
    }
  ];

  // Build clean minimal PDF 1.4 syntax
  let objects = [];
  let offsets = [];

  function addObject(content) {
    const objNum = objects.length + 1;
    objects.push({ num: objNum, content });
    return objNum;
  }

  // Catalog
  const catalogNum = addObject('<< /Type /Catalog /Pages 2 0 R >>');
  // Pages will be obj 2
  const pagesNum = 2;
  objects.push({ num: pagesNum, content: '' }); // placeholder

  // Font object
  const fontNum = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const fontRegularNum = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');

  let pageObjNums = [];

  slides.forEach((slide, idx) => {
    // Generate page content stream
    let streamLines = [
      'BT',
      `/F1 20 Tf`,
      `40 540 Td`,
      `(${escapePdf(slide.title)}) Tj`,
      `0 -24 Td`,
      `/F2 12 Tf`,
      `(${escapePdf(slide.subtitle)}) Tj`,
      `0 -32 Td`
    ];

    slide.bullets.forEach(b => {
      streamLines.push(`/F1 11 Tf`);
      streamLines.push(`(• ) Tj`);
      streamLines.push(`/F2 11 Tf`);
      streamLines.push(`(${escapePdf(b)}) Tj`);
      streamLines.push(`0 -22 Td`);
    });

    streamLines.push(`/F2 9 Tf`);
    streamLines.push(`0 -40 Td`);
    streamLines.push(`(Sutra • Scaler Wispr Hackathon Round 2 Build • Slide ${idx + 1} of ${slides.length}) Tj`);
    streamLines.push('ET');

    const streamContent = streamLines.join('\n');
    const streamObjNum = addObject(`<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream`);
    
    const pageNum = addObject(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Contents ${streamObjNum} 0 R /Resources << /Font << /F1 ${fontNum} 0 R /F2 ${fontRegularNum} 0 R >> >> >>`);
    pageObjNums.push(pageNum);
  });

  // Fill in Pages object
  const pagesContent = `<< /Type /Pages /Kids [${pageObjNums.map(n => `${n} 0 R`).join(' ')}] /Count ${pageObjNums.length} >>`;
  objects[1].content = pagesContent;

  // Render full PDF binary string
  let pdf = '%PDF-1.4\n';
  let xref = [];
  
  objects.forEach(obj => {
    offsets.push(pdf.length);
    pdf += `${obj.num} 0 obj\n${obj.content}\nendobj\n`;
  });

  const xrefOffset = pdf.length;
  pdf += 'xref\n';
  pdf += `0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  offsets.forEach(offset => {
    pdf += `${offset.toString().padStart(10, '0')} 00000 n \n`;
  });

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  function escapePdf(str) {
    return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  }

  return pdf;
}

const outputPath = path.join(__dirname, 'Sutra_Pitch_Deck.pdf');
fs.writeFileSync(outputPath, createPdf(), 'binary');
console.log(`✅ Pitch Deck PDF successfully created at: ${outputPath}`);
console.log(`Size: ${fs.statSync(outputPath).size} bytes`);
