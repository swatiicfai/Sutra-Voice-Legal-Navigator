/**
 * @file legal-engine.js
 * @description Domain knowledge engine mapping blue-collar worker grievances to statutory Indian labor laws.
 * Covers: Payment of Wages Act 1936, Minimum Wages Act 1948, Industrial Disputes Act 1947,
 * and Contract Labour (Regulation and Abolition) Act 1970.
 */

'use strict';

const STATUTORY_FRAMEWORK = {
  unpaid_wages: {
    actName: 'The Payment of Wages Act, 1936',
    section: 'Section 15(2)',
    remedy: 'Claim for recovery of deducted or delayed wages with compensation up to 10 times the amount deducted.',
    limitationDays: 365,
    authorities: ['Inspector under Payment of Wages Act', 'Labour Commissioner', 'District Legal Services Authority (DLSA)']
  },
  minimum_wage_violation: {
    actName: 'The Minimum Wages Act, 1948',
    section: 'Section 20(2)',
    remedy: 'Recovery of the difference between statutory minimum wage and wage paid, plus statutory penalties.',
    limitationDays: 180,
    authorities: ['Labour Officer / Conciliation Officer', 'Labour Court']
  },
  arbitrary_termination: {
    actName: 'The Industrial Disputes Act, 1947',
    section: 'Section 25F',
    remedy: 'Mandatory 1 month notice / wages in lieu of notice + retrenchment compensation (15 days average pay per completed year of service).',
    limitationDays: 365,
    authorities: ['Conciliation Officer', 'Industrial Tribunal / Labour Court']
  },
  unpaid_overtime: {
    actName: 'The Factories Act, 1948 / State Shops & Establishments Act',
    section: 'Section 59',
    remedy: 'Overtime wages at twice the ordinary rate of wages (Double Rate) for work exceeding 9 hours/day or 48 hours/week.',
    limitationDays: 365,
    authorities: ['Inspector of Factories', 'Labour Officer']
  },
  unlawful_retaliation: {
    actName: 'The Industrial Disputes Act, 1947 & Bharatiya Nyaya Sanhita (BNS)',
    section: 'Section 33 & BNS Criminal Intimidation',
    remedy: 'Protection against unfair labor practice and criminal prosecution for physical/verbal intimidation.',
    limitationDays: 90,
    authorities: ['Local Police Station (for intimidation)', 'Labour Commissioner']
  }
};

/**
 * Extracts legal violation categories from unstructured spoken narrative.
 * Handles vernacular terms ("tankha", "pagar", "hafta", "dihadi", "hisaab", "supervisor ne nikala", "dhamki").
 *
 * @param {string} text - Cleaned transcribed text
 * @returns {Object} Legal metadata including matched acts, claim viability, and formal notice structure
 */
function mapGrievanceToLaw(text) {
  const lower = (text || '').toLowerCase();
  const violations = [];

  // 1. Wage theft / delayed wages
  if (
    lower.includes('salary') || lower.includes('wages') || lower.includes('paisa') ||
    lower.includes('tankha') || lower.includes('pagar') || lower.includes('hafta') ||
    lower.includes('dihadi') || lower.includes('bakaya') || lower.includes('roka') ||
    lower.includes('withheld') || lower.includes('hold') || lower.includes('katli') || lower.includes('kata')
  ) {
    violations.push({
      type: 'unpaid_wages',
      ...STATUTORY_FRAMEWORK.unpaid_wages
    });
  }

  // 2. Unlawful termination / dismissal
  if (
    lower.includes('nikal diya') || lower.includes('hata diya') || lower.includes('fire') ||
    lower.includes('terminated') || lower.includes('job se nikal') || lower.includes('chhutti kar di')
  ) {
    violations.push({
      type: 'arbitrary_termination',
      ...STATUTORY_FRAMEWORK.arbitrary_termination
    });
  }

  // 3. Intimidation / Threats
  if (
    lower.includes('dhamki') || lower.includes('threat') || lower.includes('maarne') ||
    lower.includes('police bula') || lower.includes('gaali') || lower.includes('abused')
  ) {
    violations.push({
      type: 'unlawful_retaliation',
      ...STATUTORY_FRAMEWORK.unlawful_retaliation
    });
  }

  // 4. Overtime
  if (
    lower.includes('overtime') || lower.includes('zyada ghante') || lower.includes('12 ghante') ||
    lower.includes('extra time') || lower.includes('double duty')
  ) {
    violations.push({
      type: 'unpaid_overtime',
      ...STATUTORY_FRAMEWORK.unpaid_overtime
    });
  }

  // Default fallback if no specific category matched
  if (violations.length === 0) {
    violations.push({
      type: 'unpaid_wages',
      ...STATUTORY_FRAMEWORK.unpaid_wages
    });
  }

  return violations;
}

/**
 * Formats a bilingual formal statutory legal grievance notice.
 *
 * @param {Object} facts - Extracted facts (workerName, employerName, amount, days, location, violations)
 * @returns {Object} { englishNotice, vernacularNotice, summary }
 */
function generateLegalNotice(facts) {
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const worker = facts.workerName || 'Aggrieved Worker';
  const employer = facts.employerName || 'Concerned Employer / Supervisor';
  const amount = facts.withheldAmount ? `₹${Number(facts.withheldAmount).toLocaleString('en-IN')}` : 'Stipulated Statutory Dues';
  const duration = facts.daysUnpaid ? `${facts.daysUnpaid} days` : 'the relevant employment period';
  const primaryViolation = facts.violations && facts.violations[0] ? facts.violations[0] : STATUTORY_FRAMEWORK.unpaid_wages;

  const englishNotice = `FORMAL STATUTORY NOTICE OF DEMAND FOR ARREARS OF WAGES
Issued under ${primaryViolation.actName} (${primaryViolation.section})

Date: ${dateStr}

To:
${employer}
Workplace / Establishment: ${facts.workplace || 'Worksite Premises'}

From:
${worker} (Worker / Complainant)
Contact: ${facts.workerPhone || 'Provided via Sutra Voice Intake'}

SUB: DEMAND FOR IMMEDIATE RELEASE OF WITHHELD EARNED WAGES AMOUNTING TO ${amount.toUpperCase()} FOR ${duration.toUpperCase()}

Sir/Madam,

1. I was engaged as a worker under your direct supervision/employment at ${facts.workplace || 'your establishment'}.
2. For the period of ${duration}, I have diligently rendered my manual/skilled services.
3. However, my legitimate earned wages amounting to ${amount} have been unlawfully withheld/delayed in direct contravention of Section 15 of ${primaryViolation.actName}.
4. Please take notice that non-payment of earned wages constitutes an offense attracting compensation up to 10 times the withheld amount under statutory provisions.

DEMAND:
You are hereby called upon to disburse the outstanding sum of ${amount} within seven (7) days of receipt of this notice, failing which I shall be constrained to submit a formal complaint before the Labour Commissioner, the District Legal Services Authority (DLSA), and initiate appropriate legal proceedings at your cost and consequence.

Yours faithfully,
${worker}`;

  const vernacularNotice = `औपचारिक कानूनी सूचना (वेतन भुगतान की मांग)
अधिनियम: ${primaryViolation.actName}

दिनांक: ${dateStr}

सेवा में:
${employer}
कार्यस्थल: ${facts.workplace || 'कार्यस्थल'}

प्रार्थी:
${worker} (श्रमिक)

विषय: ${duration} के बकाये वेतन ${amount} का तत्काल भुगतान करने बाबत।

महोदय,
1. मैंने आपके अधीन ईमानदारी से कार्य किया है।
2. पिछले ${duration} का मेरा कुल बकाया वेतन ${amount} मुझे आज तक नहीं दिया गया है।
3. कानूनन किसी भी मजदूर का कमाया हुआ वेतन रोकना गैर-कानूनी है।

अतः आपसे अनुरोध है कि आगामी 7 दिनों के भीतर मेरे बकाये वेतन ${amount} का पूर्ण भुगतान करें, अन्यथा मुझे विवश होकर श्रम आयुक्त (Labour Commissioner) एवं जिला विधिक सेवा प्राधिकरण (DLSA) में वैधानिक शिकायत दर्ज करानी होगी।

भवदीय,
${worker}`;

  return {
    englishNotice,
    vernacularNotice,
    primaryAct: primaryViolation.actName,
    section: primaryViolation.section,
    authorities: primaryViolation.authorities
  };
}

module.exports = {
  STATUTORY_FRAMEWORK,
  mapGrievanceToLaw,
  generateLegalNotice
};
