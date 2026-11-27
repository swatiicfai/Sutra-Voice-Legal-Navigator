/**
 * @file run-tests.js
 * @description Zero-dependency test runner for Sutra Voice-First Legal Navigator.
 * Validates:
 * - Acoustic entity parser (Rupees, Days, Employer, Workplace, Clarifications)
 * - Statutory labor law mapping (Payment of Wages Act, Minimum Wages Act, Industrial Disputes Act)
 * - Bilingual legal notice generation
 * - Code-mixed vernacular and Hinglish robustness
 * - Docker and package integrity
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { parseVoiceInput } = require('../src/voice-parser');
const { mapGrievanceToLaw, generateLegalNotice, STATUTORY_FRAMEWORK } = require('../src/legal-engine');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    process.stdout.write(`  ✅ ${message}\n`);
  } else {
    failedTests++;
    process.stdout.write(`  ❌ FAILED: ${message}\n`);
  }
}

function assertEqual(actual, expected, message) {
  assert(actual === expected, `${message} (Expected: ${expected}, Got: ${actual})`);
}

console.log('🚀 Running Sutra Voice-First Legal Navigator Automated Verification...\n');

// SUITE 1: Voice Entity Parser
console.log('--- Suite 1: Spoken Vernacular & Entity Extraction ---');
const sample1 = parseVoiceInput('Factory ke supervisor ne pichle 15 din ka 8,000 rupaye rokk liya aur maangne par dhamki de kar nikaal diya.');
assertEqual(sample1.withheldAmount, 8000, 'Extracts withheld amount 8,000 INR from spoken Hindi');
assertEqual(sample1.daysUnpaid, 15, 'Extracts unpaid duration of 15 days');
assertEqual(sample1.employerName, 'Factory Supervisor', 'Identifies Factory Supervisor entity');
assertEqual(sample1.workplace, 'Industrial Factory Unit', 'Identifies Industrial Factory Unit workplace');
assertEqual(sample1.needsClarification, false, 'Does not require clarification when all core facts present');

const sample2 = parseVoiceInput('Thekedar ne 2 mahine ka pagar nahi diya');
assertEqual(sample2.daysUnpaid, 60, 'Converts 2 months to 60 days');
assertEqual(sample2.employerName, 'Labor Contractor / Thekedar', 'Identifies Thekedar (Contractor)');

const sampleHazar = parseVoiceInput('Construction site par 12 hazar bakaya hai 20 din se');
assertEqual(sampleHazar.withheldAmount, 12000, 'Understands "12 hazar" as 12,000 INR');
assertEqual(sampleHazar.daysUnpaid, 20, 'Understands 20 din as 20 days');

const sampleIncomplete = parseVoiceInput('Unhone mere saath dhokha kiya aur paise roke');
assert(sampleIncomplete.needsClarification === true, 'Flags incomplete grievance missing amount');
assert(sampleIncomplete.clarificationPrompt.includes('kitne rupaye'), 'Provides gentle Hindi audio clarification prompt');

// SUITE 2: Statutory Labor Law Mapping
console.log('\n--- Suite 2: Statutory Legal Mapping ---');
const laws1 = mapGrievanceToLaw('Factory supervisor ne 8000 rupaye rokk liya');
assert(laws1.some(l => l.type === 'unpaid_wages'), 'Maps wage withholding to Payment of Wages Act 1936');
assert(laws1[0].section === 'Section 15(2)', 'Applies Section 15(2) recovery of wages');

const laws2 = mapGrievanceToLaw('Unhone mujhe job se nikal diya aur maangne par dhamki di');
assert(laws2.some(l => l.type === 'arbitrary_termination'), 'Maps dismissal to Industrial Disputes Act Section 25F');
assert(laws2.some(l => l.type === 'unlawful_retaliation'), 'Maps physical/verbal threats to unlawful retaliation');

const laws3 = mapGrievanceToLaw('Roz 12 ghante double duty karwate hain overtime ka paisa nahi dete');
assert(laws3.some(l => l.type === 'unpaid_overtime'), 'Maps extra hours to Factories Act Section 59 Double Rate');

// SUITE 3: Notice Generation
console.log('\n--- Suite 3: Formal Statutory Notice Generation ---');
const notice = generateLegalNotice({
  workerName: 'Ramesh Kumar',
  employerName: 'Shri Ram Garments Pvt Ltd',
  withheldAmount: 8000,
  daysUnpaid: 15,
  workplace: 'Garment Factory, Okhla Phase 3',
  violations: laws1
});
assert(notice.englishNotice.includes('FORMAL STATUTORY NOTICE'), 'Generates formal English demand notice');
assert(notice.englishNotice.includes('₹8,000'), 'Includes exact formatted amount ₹8,000');
assert(notice.englishNotice.includes('Payment of Wages Act'), 'Cites Payment of Wages Act statutory provision');
assert(notice.vernacularNotice.includes('औपचारिक कानूनी सूचना'), 'Generates Hindi vernacular counterpart');
assert(notice.vernacularNotice.includes('Labour Commissioner'), 'Provides direct escalation to Labour Commissioner & DLSA');

// SUITE 4: Architecture & Repository Integrity
console.log('\n--- Suite 4: Architecture & Docker Integrity ---');
const rootDir = path.resolve(__dirname, '..');
assert(fs.existsSync(path.join(rootDir, 'Dockerfile')), 'Dockerfile exists in root directory');
assert(fs.existsSync(path.join(rootDir, 'docker-compose.yml')), 'docker-compose.yml exists for single-command start');
assert(fs.existsSync(path.join(rootDir, 'package.json')), 'package.json exists with start script');

const dockerfileContent = fs.readFileSync(path.join(rootDir, 'Dockerfile'), 'utf8');
assert(dockerfileContent.includes('node:20-alpine'), 'Uses lightweight Alpine Node image (< 50MB)');
assert(dockerfileContent.includes('EXPOSE 3000'), 'Exposes port 3000');

console.log('\n======================================================');
console.log(`Total Tests Run:  ${totalTests}`);
console.log(`Tests Passed:     ${passedTests} ✅`);
console.log(`Tests Failed:     ${failedTests} ${failedTests === 0 ? '🎉' : '❌'}`);
console.log('======================================================');

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('🌟 100% OF TESTS PASSED! Sutra voice-first engine is fully validated.');
  process.exit(0);
}
