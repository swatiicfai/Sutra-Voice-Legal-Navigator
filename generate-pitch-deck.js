/**
 * @file generate-pitch-deck.js
 * @description Generates a high-impact, professional executive Pitch Deck PDF for Sutra.
 * Strictly adheres to the Scaler Wispr Build requirements:
 * 1. Problem and solution: who has the problem and how product solves it
 * 2. Who it is for: who users are and how many of them there could be (400M+)
 * 3. What it depends on: voice tools, AI models, services, AND what happens if they get costly or stop working
 * 4. Launch plan: how to reach first users and grow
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

    // Slide 2: Problem & Solution
    {
      type: 'cards_2col',
      title: '1. PROBLEM & SOLUTION: BREAKING THE WAGE THEFT TRAP',
      subtitle: 'Who has the problem and how Sutra directly solves it',
      leftCard: {
        badge: 'THE UNREPORTED PROBLEM',
        heading: '400M+ Workers Face Systematic Wage Theft',
        points: [
          'Over 90% of blue-collar wage disputes in India go unreported due to fear, cost, and literacy barriers.',
          'Arbitrary 10-15 day pay deductions and sudden terminations leave families without basic sustenance.',
          'State complaint portals (e-Shram, Samadhan) require typing complex web forms in dense English legalese.'
        ]
      },
      rightCard: {
        badge: 'THE SUTRA SOLUTION',
        heading: 'Voice-First Statutory Legal Navigator',
        points: [
          'Worker speaks naturally in conversational Hindi/Hinglish for 60 seconds describing the dispute.',
          'Acoustic noise filtering handles harsh industrial environments (factories, construction sites, traffic).',
          'Instantly maps speech to Indian labor statutes (Payment of Wages Act 1936 Sec 15) and auto-drafts bilingual notice.'
        ]
      }
    },

    // Slide 3: Who It Is For
    {
      type: 'grid_3card',
      title: '2. WHO IT IS FOR: 400 MILLION INFORMAL SECTOR WORKERS',
      subtitle: 'Target user breakdown across India’s core unorganized workforce',
      cards: [
        {
          tag: '120M+ WORKERS',
          title: 'Factory Hands & Micro-Manufacturing',
          text: 'Garment, chemical, and metal fabrication laborers suffering arbitrary salary cuts at month-end without statutory pay slips.'
        },
        {
          tag: '75M+ WORKERS',
          title: 'Daily-Wage Construction Laborers',
          text: 'Vulnerable to thekedar (contractor) defaults, unpaid double-duty overtime, and abrupt dismissal without notice compensation.'
        },
        {
          tag: '15M+ WORKERS',
          title: 'Gig Delivery & Transport Drivers',
          text: 'E-commerce and ride-hailing drivers facing sudden algorithm deactivations, withheld payout batches, and zero dispute clarity.'
        }
      ]
    },

    // Slide 4: Voice-First Workflow
    {
      type: 'pipeline',
      title: 'HOW SUTRA WORKS: ZERO-TYPING END-TO-END FLOW',
      subtitle: 'From emotional colloquial speech to an enforceable statutory demand notice',
      steps: [
        {
          num: '01',
          name: 'Spoken Vernacular Intake',
          desc: 'Worker speaks naturally in regional dialect: "Supervisor ne pichle 15 din ka 8000 rupaye rokk liya aur dhamki di".'
        },
        {
          num: '02',
          name: 'Acoustic Noise Filter',
          desc: 'WisprFlow acoustic filter suppresses industrial machinery and road noise while extracting employer, amount, and duration.'
        },
        {
          num: '03',
          name: 'Statutory Mapping Engine',
          desc: 'Deterministic rules map facts to Payment of Wages Act Sec 15 (up to 10x compensation) or Industrial Disputes Act Sec 25F.'
        },
        {
          num: '04',
          name: 'One-Tap WhatsApp Dispatch',
          desc: 'Auto-generates bilingual notice (Hindi + English) dispatched to employer and District Legal Services Authority (DLSA).'
        }
      ]
    },

    // Slide 5: Dependencies & Resilient Fallbacks (CRITICAL HACKATHON CRITERION)
    {
      type: 'cards_2col',
      title: '3. WHAT IT DEPENDS ON: ARCHITECTURE & FAILURE RESILIENCE',
      subtitle: 'Clear analysis of AI dependencies, API costs, and graceful offline fallbacks',
      leftCard: {
        badge: 'CORE DEPENDENCIES',
        heading: 'Technology Services Utilized',
        points: [
          'WisprFlow Speech API / Web Speech API: For multi-dialect Indian acoustic transcription and noise isolation.',
          'Lightweight LLM Parser (Gemini / Whisper): For extracting structured entities from emotional narratives.',
          'Statutory Legal Knowledge Graph: Deterministic rule engine encoding Indian labor acts (zero cloud dependency).'
        ]
      },
      rightCard: {
        badge: 'RESILIENCE & COST FAIL-SAFES',
        heading: 'What If Services Get Costly or Fail?',
        points: [
          'Cost Mitigation: On-device quantized Whisper (0.5s local inference) eliminates per-minute cloud API costs.',
          'Zero-Key Default Mode: Built-in deterministic heuristic parser operates 100% offline with zero external API keys.',
          'Network Failure Fallback: If cloud STT drops, browser client falls back to native Web Speech API + SMS/WhatsApp deep-link.'
        ]
      }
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

    // Slide 7: Launch Plan & Nationwide Scaling
    {
      type: 'roadmap',
      title: '4. LAUNCH PLAN: HOW WE REACH OUR FIRST USERS & GROW',
      subtitle: 'Grassroots distribution strategy to bypass digital literacy bottlenecks',
      riskTitle: 'GO-TO-MARKET CHALLENGE: Reaching Informal Workers Without Traditional Digital Ads',
      riskMitigation: 'Partner directly with industrial clusters, Mazdoor Kisan Shakti Sangathan (MKSS), SEWA, and auto-driver unions to distribute Sutra via QR voice stickers at labor chowks.',
      phases: [
        { phase: 'Phase 1: Pilot (M1-3)', focus: 'Deploy in Okhla (Delhi) & Peenya (Bengaluru) targeting 5,000 workers via DLSA legal clinics & labor nakas.' },
        { phase: 'Phase 2: Growth (M4-6)', focus: 'Launch toll-free missed-call IVR voice intake for basic feature phones and automated WhatsApp Bot integration.' },
        { phase: 'Phase 3: Scale (M7-12)', focus: 'Nationwide rollout across 8 Indian languages, integrating with state labor helplines (1800-425-388) and e-Shram.' }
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
    ops.push('0.580 0.639 0.722 rg');
    ops.push(`36 10 Td`);
    ops.push(`(SUTRA • Scaler Wispr Hackathon Round 2 Build • Slide ${idx + 1} of ${slides.length}) Tj`);
    ops.push(`470 0 Td`);
    ops.push(`(Theme: Everyday Access for All • Confidential) Tj`);
    ops.push('ET');

    if (slide.type === 'cover') {
      ops.push('0.118 0.161 0.231 rg');
      ops.push(`60 60 ${width - 120} ${height - 120} re f`);
      ops.push('0.200 0.255 0.333 RG 1.5 w');
      ops.push(`60 60 ${width - 120} ${height - 120} re S`);

      // Category Pill
      ops.push('0.078 0.722 0.651 rg');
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
      ops.push('0.961 0.620 0.043 rg');
      ops.push(`90 270 Td`);
      ops.push(`(${escapePdf(slide.title)}) Tj`);

      ops.push(`/F1 16 Tf`);
      ops.push('0.973 0.980 0.988 rg');
      ops.push(`0 -32 Td`);
      ops.push(`(${escapePdf(slide.tagline)}) Tj`);

      ops.push(`/F2 12 Tf`);
      ops.push('0.796 0.835 0.882 rg');
      ops.push(`0 -24 Td`);
      ops.push(`(${escapePdf(slide.subtagline)}) Tj`);
      ops.push('ET');

      // Meta box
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
      ops.push('BT');
      ops.push(`/F1 18 Tf`);
      ops.push('0.961 0.620 0.043 rg');
      ops.push(`40 ${height - 42} Td`);
      ops.push(`(${escapePdf(slide.title)}) Tj`);

      ops.push(`/F2 11 Tf`);
      ops.push('0.796 0.835 0.882 rg');
      ops.push(`0 -18 Td`);
      ops.push(`(${escapePdf(slide.subtitle)}) Tj`);
      ops.push('ET');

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
        ops.push('0.937 0.267 0.267 rg');
        ops.push(`55 ${colY + colH - 32} 190 18 re f`);
        ops.push('BT');
        ops.push('/F1 8 Tf');
        ops.push('1 1 1 rg');
        ops.push(`65 ${colY + colH - 25} Td`);
        ops.push(`(${escapePdf(slide.leftCard.badge)}) Tj`);

        ops.push('/F1 13 Tf');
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
        ops.push('0.078 0.722 0.651 rg'); // Teal badge
        ops.push(`${rightX + 15} ${colY + colH - 32} 190 18 re f`);
        ops.push('BT');
        ops.push('/F1 8 Tf');
        ops.push('0.020 0.184 0.180 rg');
        ops.push(`${rightX + 25} ${colY + colH - 25} Td`);
        ops.push(`(${escapePdf(slide.rightCard.badge)}) Tj`);

        ops.push('/F1 13 Tf');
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

          ops.push('0.078 0.722 0.651 rg');
          ops.push(`${cX} ${cardY + cardH - 4} ${cardW} 4 re f`);

          ops.push('0.059 0.443 0.404 rg');
          ops.push(`${cX + 16} ${cardY + cardH - 34} 120 18 re f`);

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
        ops.push(`(Mitigation Strategy: ${escapePdf(slide.riskMitigation)}) Tj`);
        ops.push('ET');

        const phaseW = (width - 120) / 3;
        const phaseH = 190;
        const phaseY = 65;

        slide.phases.forEach((p, pIdx) => {
          const pX = 40 + pIdx * (phaseW + 20);
          ops.push('0.118 0.161 0.231 rg');
          ops.push(`${pX} ${phaseY} ${phaseW} ${phaseH} re f`);
          ops.push('0.200 0.255 0.333 RG 1 w');
          ops.push(`${pX} ${phaseY} ${phaseW} ${phaseH} re S`);

          ops.push('0.078 0.722 0.651 rg');
          ops.push(`${pX + 14} ${phaseY + phaseH - 32} 140 20 re f`);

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

  objects[1].content = `<< /Type /Pages /Kids [${pageObjNums.map(n => `${n} 0 R`).join(' ')}] /Count ${pageObjNums.length} >>`;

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
console.log(`🌟 Scaler Wispr Compliant Pitch Deck PDF created at: ${outputPath}`);
console.log(`File Size: ${fs.statSync(outputPath).size} bytes (16:9 Presentation Format)`);
