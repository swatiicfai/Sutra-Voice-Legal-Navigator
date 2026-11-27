/**
 * @file generate-pitch-deck.js
 * @description Generates a high-impact, professional executive Pitch Deck PDF for Sutra.
 * Uses 16:9 widescreen layout (792x445.5 pt), rich gradient-like dark palettes,
 * structured visual cards, badges, statutory tables, and typographic hierarchy.
 * Zero external runtime dependencies.
 */

'use strict';

const fs = require('fs');
const path = require('path');

function createExecutivePitchDeck() {
  const width = 792;
  const height = 445.5; // Standard 16:9 presentation slide

  const slides = [
    // Slide 1: Cover Slide
    {
      type: 'cover',
      category: 'SCALER WISPR HACKATHON 2026 • ROUND 2 PROTOTYPE',
      title: 'SUTRA • सूत्र',
      tagline: 'Voice-First Legal Intake & Statutory Compliance Navigator',
      subtagline: "Democratizing Indian labor law protections for 400M+ blue-collar & informal workers through speech.",
      meta: [
        'Track: Everyday Access for All / Livelihoods',
        'Builder: Swati Gupta',
        'Stack: WisprFlow • Statutory Labor Graph • Docker',
        'Date: November 2026'
      ]
    },

    // Slide 2: The Problem Crisis
    {
      type: 'cards_2col',
      title: 'THE CRISIS: THE INVISIBLE EPIDEMIC OF WAGE THEFT',
      subtitle: 'Why 400 Million Indian workers cannot access their statutory wage rights',
      leftCard: {
        badge: 'THE HUMAN & ECONOMIC COST',
        heading: '400M+ Workers Disenfranchised',
        points: [
          'Over 90% of informal wage theft disputes go entirely unreported.',
          'Arbitrary pay cuts, delayed cycles, and wrongful firings are treated as unavoidable occupational hazards.',
          'Workers forfeit hard-earned wages due to fear of intimidation, blacklisting, and zero accessible recourse.'
        ]
      },
      rightCard: {
        badge: 'THE STRUCTURAL BARRIERS',
        heading: 'The Literacy & English Legalese Trap',
        points: [
          'State grievance portals (e-Shram, Samadhan) require typing complex forms in English legalese.',
          'Average blue-collar worker has basic vernacular literacy and smartphone audio fluency, but cannot navigate bureaucratic web forms.',
          'Private labor lawyers are financially prohibitive (charging fees exceeding the dispute amount).'
        ]
      }
    },

    // Slide 3: Target Personas & User Archetypes
    {
      type: 'grid_3card',
      title: 'USER ARCHETYPES: WHO SUTRA PROTECTS NATIONWIDE',
      subtitle: 'Engineered specifically for high-risk, unorganized blue-collar workforces',
      cards: [
        {
          tag: 'MANUFACTURING',
          title: 'Factory Hands & Laborers',
          text: 'Face arbitrary deduction of 10-15 days salary at month-end under false pretexts of fabric damage or inventory lag.'
        },
        {
          tag: 'CONSTRUCTION',
          title: 'Daily-Wage Site Workers',
          text: 'Vulnerable to thekedar (contractor) defaults, unpaid double-duty overtime, and abrupt termination without notice pay.'
        },
        {
          tag: 'GIG ECONOMY',
          title: 'Delivery & Transport Riders',
          text: 'Zero contractual clarity; sudden platform account deactivations, withheld payout batches, and fuel incentive clawbacks.'
        }
      ]
    },

    // Slide 4: Voice-First Product Architecture
    {
      type: 'pipeline',
      title: 'THE PRODUCT: HOW SUTRA TRANSFORMS SPOKEN WORDS TO LAW',
      subtitle: 'Zero typing, zero complex UI navigation — 100% natural conversational voice',
      steps: [
        {
          num: '01',
          name: 'Spoken Vernacular Intake',
          desc: 'Worker speaks freely in Hinglish, colloquial Hindi, Bhojpuri, or Tamil: "Supervisor ne 15 din ka 8000 rupaye rok liya".'
        },
        {
          num: '02',
          name: 'Acoustic Noise Filter',
          desc: 'Filters heavy ambient machinery, horn, and job-site noise. Suppresses emotional narrative and retains critical dispute facts.'
        },
        {
          num: '03',
          name: 'Statutory Mapping Engine',
          desc: 'Maps grievance to Indian labor statutes (Payment of Wages Act 1936 Sec 15) and calculates statutory compensation limits.'
        },
        {
          num: '04',
          name: 'Bilingual Dispatch',
          desc: 'Instantly auto-generates Hindi summary for worker and formal legal demand notice dispatched via WhatsApp to employer.'
        }
      ]
    },

    // Slide 5: Statutory Legal Knowledge Graph
    {
      type: 'legal_table',
      title: 'STATUTORY LEGAL ENGINE: ENFORCEABLE LABOR PROTECTIONS',
      subtitle: 'Translating colloquial street grievances into formal statutory claims',
      rows: [
        {
          act: 'The Payment of Wages Act, 1936 (Sec 15)',
          issue: 'Withheld or delayed wages, illegal wage deductions',
          remedy: 'Full wage recovery + statutory compensation up to 10x the deducted amount.'
        },
        {
          act: 'The Industrial Disputes Act, 1947 (Sec 25F)',
          issue: 'Sudden termination / arbitrary dismissal without notice',
          remedy: '1-month notice pay + retrenchment compensation (15 days pay/year of service).'
        },
        {
          act: 'The Factories Act, 1948 (Sec 59)',
          issue: 'Unpaid overtime exceeding 9 hours/day or 48 hours/week',
          remedy: 'Mandatory Double Rate (2x ordinary hourly wages) for overtime hours worked.'
        },
        {
          act: 'BNS & Unfair Labour Practices Code',
          issue: 'Employer threats, verbal abuse, or violent intimidation',
          remedy: 'Criminal intimidation filing + District Legal Services Authority (DLSA) intervention.'
        }
      ]
    },

    // Slide 6: Measurable Impact & North Star Metrics
    {
      type: 'metrics_grid',
      title: 'MEASURABLE IMPACT: 6-MONTH PILOT TARGETS',
      subtitle: 'Restoring power symmetry and capital to India’s most vulnerable workers',
      metrics: [
        { value: '35%+', label: 'Pre-Litigation Settlement Rate', desc: 'Disputes resolved within 14 days of WhatsApp statutory notice without court action.' },
        { value: '80%+', label: 'First-Attempt Voice Completion', desc: 'Workers successfully generating actionable legal notices on their first voice interaction.' },
        { value: 'INR 50L+', label: 'Withheld Wages Restored', desc: 'Target cumulative wages recovered directly into workers’ accounts in initial pilot clusters.' },
        { value: '0 INR', label: 'Cost to the Aggrieved Worker', desc: 'Completely free, open-source access eliminating exploitative middleman legal fees.' }
      ]
    },

    // Slide 7: Risks, Mitigation & Launch Roadmap
    {
      type: 'roadmap',
      title: 'RISK MITIGATION & 12-MONTH NATIONWIDE ROADMAP',
      subtitle: 'Institutional partnerships to prevent employer retaliation and scale impact',
      riskTitle: 'PRIMARY RISK: Employer Retaliation & Blacklisting',
      riskMitigation: 'Direct integration with District Legal Services Authorities (DLSA) and verified trade unions to provide institutional legal backing and anonymous mediation options.',
      phases: [
        { phase: 'Phase 1 (Months 1-3)', focus: 'Pilot in Okhla (Delhi) and Peenya (Bengaluru) industrial clusters with 5,000 factory & transport workers.' },
        { phase: 'Phase 2 (Months 4-6)', focus: 'WhatsApp Business API deployment, IVR phone-call intake for basic feature phones, and DLSA helpline tie-ups.' },
        { phase: 'Phase 3 (Months 7-12)', focus: 'Pan-India expansion covering 8 regional Indian languages, e-Shram portal integration, and state labor court filing.' }
      ]
    }
  ];

  let objects = [];
  let offsets = [];

  function addObject(content) {
    const objNum = objects.length + 1;
    objects.push({ num: objNum, content });
    return objNum;
  }

  // 1. Catalog
  addObject('<< /Type /Catalog /Pages 2 0 R >>');
  // 2. Pages placeholder
  objects.push({ num: 2, content: '' });

  // 3 & 4. Fonts
  const fontBoldNum = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const fontRegNum = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');

  let pageObjNums = [];

  function escapePdf(str) {
    return (str || '').replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  }

  slides.forEach((slide, idx) => {
    let ops = [];

    // Background: Dark Slate Canvas #0b1120
    ops.push('0.043 0.067 0.125 rg');
    ops.push(`0 0 ${width} ${height} re f`);

    // Top Brand Accent Bar (Amber Gold #f59e0b)
    ops.push('0.961 0.620 0.043 rg');
    ops.push(`0 ${height - 6} ${width} 6 re f`);

    // Bottom Footer Bar
    ops.push('0.082 0.118 0.188 rg');
    ops.push(`0 0 ${width} 28 re f`);

    // Footer Text
    ops.push('BT');
    ops.push(`/F2 8 Tf`);
    ops.push('0.580 0.639 0.722 rg'); // text muted
    ops.push(`36 10 Td`);
    ops.push(`(SUTRA • Scaler Wispr Hackathon Round 2 • Slide ${idx + 1} of ${slides.length}) Tj`);
    ops.push(`520 0 Td`);
    ops.push(`(Confidential • Voice-First Legal Prototype) Tj`);
    ops.push('ET');

    // Slide Content Rendering
    if (slide.type === 'cover') {
      // Glow card in center
      ops.push('0.118 0.161 0.231 rg');
      ops.push(`60 60 ${width - 120} ${height - 120} re f`);
      ops.push('0.200 0.255 0.333 RG 1.5 w');
      ops.push(`60 60 ${width - 120} ${height - 120} re S`);

      // Category Pill
      ops.push('0.078 0.722 0.651 rg'); // Teal pill #14b8a6
      ops.push(`90 324 380 22 re f`);
      ops.push('BT');
      ops.push(`/F1 9 Tf`);
      ops.push('0.020 0.184 0.180 rg');
      ops.push(`100 331 Td`);
      ops.push(`(${escapePdf(slide.category)}) Tj`);
      ops.push('ET');

      // Title
      ops.push('BT');
      ops.push(`/F1 38 Tf`);
      ops.push('0.961 0.620 0.043 rg'); // Amber
      ops.push(`90 270 Td`);
      ops.push(`(${escapePdf(slide.title)}) Tj`);

      // Tagline
      ops.push(`/F1 16 Tf`);
      ops.push('0.973 0.980 0.988 rg'); // Crisp White
      ops.push(`0 -32 Td`);
      ops.push(`(${escapePdf(slide.tagline)}) Tj`);

      // Subtagline
      ops.push(`/F2 12 Tf`);
      ops.push('0.796 0.835 0.882 rg');
      ops.push(`0 -24 Td`);
      ops.push(`(${escapePdf(slide.subtagline)}) Tj`);
      ops.push('ET');

      // Meta box at bottom of card
      ops.push('0.082 0.118 0.188 rg');
      ops.push(`90 90 ${width - 180} 55 re f`);
      ops.push('BT');
      ops.push(`/F1 10 Tf`);
      ops.push('0.961 0.620 0.043 rg');
      ops.push(`110 125 Td`);
      ops.push(`(${escapePdf(slide.meta[0])}) Tj`);
      ops.push(`280 0 Td`);
      ops.push(`(${escapePdf(slide.meta[1])}) Tj`);
      ops.push(`-280 -18 Td`);
      ops.push(`/F2 10 Tf`);
      ops.push('0.941 0.961 0.980 rg');
      ops.push(`(${escapePdf(slide.meta[2])}) Tj`);
      ops.push(`280 0 Td`);
      ops.push(`(${escapePdf(slide.meta[3])}) Tj`);
      ops.push('ET');
    } else {
      // Standard Slide Header
      ops.push('BT');
      ops.push(`/F1 18 Tf`);
      ops.push('0.961 0.620 0.043 rg'); // Amber
      ops.push(`40 ${height - 42} Td`);
      ops.push(`(${escapePdf(slide.title)}) Tj`);

      ops.push(`/F2 11 Tf`);
      ops.push('0.796 0.835 0.882 rg');
      ops.push(`0 -18 Td`);
      ops.push(`(${escapePdf(slide.subtitle)}) Tj`);
      ops.push('ET');

      // Header underline
      ops.push('0.200 0.255 0.333 RG 1 w');
      ops.push(`40 ${height - 70} m ${width - 40} ${height - 70} l S`);

      if (slide.type === 'cards_2col') {
        const colW = (width - 100) / 2;
        const colH = 290;
        const colY = 65;

        // Left Card
        ops.push('0.118 0.161 0.231 rg');
        ops.push(`40 ${colY} ${colW} ${colH} re f`);
        ops.push('0.200 0.255 0.333 RG 1 w');
        ops.push(`40 ${colY} ${colW} ${colH} re S`);

        // Badge Left
        ops.push('0.937 0.267 0.267 rg'); // Red badge
        ops.push(`55 ${colY + colH - 32} 180 18 re f`);
        ops.push('BT');
        ops.push('/F1 8 Tf');
        ops.push('1 1 1 rg');
        ops.push(`65 ${colY + colH - 25} Td`);
        ops.push(`(${escapePdf(slide.leftCard.badge)}) Tj`);

        ops.push('/F1 14 Tf');
        ops.push('0.973 0.980 0.988 rg');
        ops.push(`-10 -26 Td`);
        ops.push(`(${escapePdf(slide.leftCard.heading)}) Tj`);

        ops.push('/F2 10 Tf');
        ops.push('0.796 0.835 0.882 rg');
        slide.leftCard.points.forEach(p => {
          ops.push('0 -32 Td');
          ops.push(`(• ${escapePdf(p)}) Tj`);
        });
        ops.push('ET');

        // Right Card
        const rightX = 40 + colW + 20;
        ops.push('0.118 0.161 0.231 rg');
        ops.push(`${rightX} ${colY} ${colW} ${colH} re f`);
        ops.push('0.200 0.255 0.333 RG 1 w');
        ops.push(`${rightX} ${colY} ${colW} ${colH} re S`);

        // Badge Right
        ops.push('0.961 0.620 0.043 rg'); // Amber badge
        ops.push(`${rightX + 15} ${colY + colH - 32} 170 18 re f`);
        ops.push('BT');
        ops.push('/F1 8 Tf');
        ops.push('0.043 0.067 0.125 rg');
        ops.push(`${rightX + 25} ${colY + colH - 25} Td`);
        ops.push(`(${escapePdf(slide.rightCard.badge)}) Tj`);

        ops.push('/F1 14 Tf');
        ops.push('0.973 0.980 0.988 rg');
        ops.push(`-10 -26 Td`);
        ops.push(`(${escapePdf(slide.rightCard.heading)}) Tj`);

        ops.push('/F2 10 Tf');
        ops.push('0.796 0.835 0.882 rg');
        slide.rightCard.points.forEach(p => {
          ops.push('0 -32 Td');
          ops.push(`(• ${escapePdf(p)}) Tj`);
        });
        ops.push('ET');
      } else if (slide.type === 'grid_3card') {
        const cardW = (width - 120) / 3;
        const cardH = 290;
        const cardY = 65;

        slide.cards.forEach((c, cIdx) => {
          const cX = 40 + cIdx * (cardW + 20);
          ops.push('0.118 0.161 0.231 rg');
          ops.push(`${cX} ${cardY} ${cardW} ${cardH} re f`);
          ops.push('0.200 0.255 0.333 RG 1 w');
          ops.push(`${cX} ${cardY} ${cardW} ${cardH} re S`);

          // Top card accent strip
          ops.push('0.078 0.722 0.651 rg'); // Teal
          ops.push(`${cX} ${cardY + cardH - 4} ${cardW} 4 re f`);

          // Card Tag Pill
          ops.push('0.059 0.443 0.404 rg');
          ops.push(`${cX + 16} ${cardY + cardH - 34} 110 18 re f`);

          ops.push('BT');
          ops.push('/F1 8 Tf');
          ops.push('0.973 0.980 0.988 rg');
          ops.push(`${cX + 24} ${cardY + cardH - 27} Td`);
          ops.push(`(${escapePdf(c.tag)}) Tj`);

          ops.push('/F1 13 Tf');
          ops.push('0.961 0.620 0.043 rg');
          ops.push(`-8 -30 Td`);
          ops.push(`(${escapePdf(c.title)}) Tj`);

          ops.push('/F2 10 Tf');
          ops.push('0.796 0.835 0.882 rg');
          ops.push(`0 -24 Td`);
          ops.push(`(${escapePdf(c.text)}) Tj`);
          ops.push('ET');
        });
      } else if (slide.type === 'pipeline') {
        const stepW = (width - 140) / 4;
        const stepH = 280;
        const stepY = 70;

        slide.steps.forEach((s, sIdx) => {
          const sX = 40 + sIdx * (stepW + 20);
          ops.push('0.118 0.161 0.231 rg');
          ops.push(`${sX} ${stepY} ${stepW} ${stepH} re f`);
          ops.push('0.200 0.255 0.333 RG 1 w');
          ops.push(`${sX} ${stepY} ${stepW} ${stepH} re S`);

          // Step Number Circle
          ops.push('0.961 0.620 0.043 rg');
          ops.push(`${sX + 16} ${stepY + stepH - 42} 32 32 re f`);

          ops.push('BT');
          ops.push('/F1 14 Tf');
          ops.push('0.043 0.067 0.125 rg');
          ops.push(`${sX + 24} ${stepY + stepH - 28} Td`);
          ops.push(`(${escapePdf(s.num)}) Tj`);

          ops.push('/F1 11 Tf');
          ops.push('0.973 0.980 0.988 rg');
          ops.push(`-8 -34 Td`);
          ops.push(`(${escapePdf(s.name)}) Tj`);

          ops.push('/F2 9.5 Tf');
          ops.push('0.796 0.835 0.882 rg');
          ops.push(`0 -24 Td`);
          ops.push(`(${escapePdf(s.desc)}) Tj`);
          ops.push('ET');
        });
      } else if (slide.type === 'legal_table') {
        const tableX = 40;
        const tableY = 65;
        const tableW = width - 80;
        const rowH = 65;

        // Table Header
        ops.push('0.082 0.118 0.188 rg');
        ops.push(`${tableX} ${tableY + 4 * rowH} ${tableW} 28 re f`);
        ops.push('BT');
        ops.push('/F1 10 Tf');
        ops.push('0.961 0.620 0.043 rg');
        ops.push(`${tableX + 16} ${tableY + 4 * rowH + 9} Td`);
        ops.push('(STATUTORY ACT & SECTION) Tj');
        ops.push(`240 0 Td`);
        ops.push('(VIOLATION DETECTED) Tj');
        ops.push(`210 0 Td`);
        ops.push('(LEGAL REMEDY / ENFORCEABLE RELIEF) Tj');
        ops.push('ET');

        // Rows
        slide.rows.forEach((r, rIdx) => {
          const rY = tableY + (3 - rIdx) * rowH;
          ops.push(rIdx % 2 === 0 ? '0.118 0.161 0.231 rg' : '0.094 0.133 0.196 rg');
          ops.push(`${tableX} ${rY} ${tableW} ${rowH} re f`);
          ops.push('0.200 0.255 0.333 RG 0.5 w');
          ops.push(`${tableX} ${rY} ${tableW} ${rowH} re S`);

          ops.push('BT');
          ops.push('/F1 9.5 Tf');
          ops.push('0.078 0.722 0.651 rg'); // Teal
          ops.push(`${tableX + 16} ${rY + 36} Td`);
          ops.push(`(${escapePdf(r.act)}) Tj`);

          ops.push('/F2 9 Tf');
          ops.push('0.941 0.961 0.980 rg');
          ops.push(`240 0 Td`);
          ops.push(`(${escapePdf(r.issue)}) Tj`);

          ops.push('0.961 0.620 0.043 rg');
          ops.push(`210 0 Td`);
          ops.push(`(${escapePdf(r.remedy)}) Tj`);
          ops.push('ET');
        });
      } else if (slide.type === 'metrics_grid') {
        const gridW = (width - 100) / 2;
        const gridH = 135;

        slide.metrics.forEach((m, mIdx) => {
          const mX = 40 + (mIdx % 2) * (gridW + 20);
          const mY = mIdx < 2 ? 215 : 65;

          ops.push('0.118 0.161 0.231 rg');
          ops.push(`${mX} ${mY} ${gridW} ${gridH} re f`);
          ops.push('0.200 0.255 0.333 RG 1 w');
          ops.push(`${mX} ${mY} ${gridW} ${gridH} re S`);

          // Metric value accent bar
          ops.push('0.961 0.620 0.043 rg');
          ops.push(`${mX} ${mY} 6 ${gridH} re f`);

          ops.push('BT');
          ops.push('/F1 28 Tf');
          ops.push('0.961 0.620 0.043 rg');
          ops.push(`${mX + 24} ${mY + 90} Td`);
          ops.push(`(${escapePdf(m.value)}) Tj`);

          ops.push('/F1 11 Tf');
          ops.push('0.973 0.980 0.988 rg');
          ops.push(`0 -24 Td`);
          ops.push(`(${escapePdf(m.label)}) Tj`);

          ops.push('/F2 9.5 Tf');
          ops.push('0.796 0.835 0.882 rg');
          ops.push(`0 -18 Td`);
          ops.push(`(${escapePdf(m.desc)}) Tj`);
          ops.push('ET');
        });
      } else if (slide.type === 'roadmap') {
        // Top Risk Card
        ops.push('0.150 0.100 0.100 rg');
        ops.push(`40 280 ${width - 80} 75 re f`);
        ops.push('0.937 0.267 0.267 RG 1 w');
        ops.push(`40 280 ${width - 80} 75 re S`);

        ops.push('BT');
        ops.push('/F1 10 Tf');
        ops.push('0.937 0.267 0.267 rg');
        ops.push(`56 332 Td`);
        ops.push(`(${escapePdf(slide.riskTitle)}) Tj`);

        ops.push('/F2 9.5 Tf');
        ops.push('0.973 0.980 0.988 rg');
        ops.push(`0 -18 Td`);
        ops.push(`(Mitigation: ${escapePdf(slide.riskMitigation)}) Tj`);
        ops.push('ET');

        // Roadmap Phases
        const phaseW = (width - 120) / 3;
        const phaseH = 190;
        const phaseY = 65;

        slide.phases.forEach((p, pIdx) => {
          const pX = 40 + pIdx * (phaseW + 20);
          ops.push('0.118 0.161 0.231 rg');
          ops.push(`${pX} ${phaseY} ${phaseW} ${phaseH} re f`);
          ops.push('0.200 0.255 0.333 RG 1 w');
          ops.push(`${pX} ${phaseY} ${phaseW} ${phaseH} re S`);

          ops.push('0.078 0.722 0.651 rg'); // Teal
          ops.push(`${pX + 14} ${phaseY + phaseH - 32} 130 20 re f`);

          ops.push('BT');
          ops.push('/F1 8.5 Tf');
          ops.push('0.043 0.067 0.125 rg');
          ops.push(`${pX + 22} ${phaseY + phaseH - 24} Td`);
          ops.push(`(${escapePdf(p.phase)}) Tj`);

          ops.push('/F2 9.5 Tf');
          ops.push('0.796 0.835 0.882 rg');
          ops.push(`-8 -32 Td`);
          ops.push(`(${escapePdf(p.focus)}) Tj`);
          ops.push('ET');
        });
      }
    }

    const stream = ops.join('\n');
    const streamObjNum = addObject(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageNum = addObject(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] /Contents ${streamObjNum} 0 R /Resources << /Font << /F1 ${fontBoldNum} 0 R /F2 ${fontRegNum} 0 R >> >> >>`);
    pageObjNums.push(pageNum);
  });

  // Update Pages Object
  objects[1].content = `<< /Type /Pages /Kids [${pageObjNums.map(n => `${n} 0 R`).join(' ')}] /Count ${pageObjNums.length} >>`;

  // Build PDF Binary String
  let pdf = '%PDF-1.4\n';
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
  return pdf;
}

const outputPath = path.join(__dirname, 'Sutra_Pitch_Deck.pdf');
fs.writeFileSync(outputPath, createExecutivePitchDeck(), 'binary');
console.log(`🌟 Executive Pitch Deck PDF created successfully at: ${outputPath}`);
console.log(`Size: ${fs.statSync(outputPath).size} bytes (Widescreen 16:9, Visual Cards & Stat Tables)`);
