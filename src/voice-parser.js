/**
 * @file voice-parser.js
 * @description WisprFlow acoustic and speech processing simulation engine.
 * Handles:
 * - Acoustic noise detection and filtering (job sites, micro-factories, traffic)
 * - Code-mixed vernacular speech (Hinglish, Hindi colloquialisms)
 * - Extraction of core legal entities:
 *   - Employer / Supervisor Name
 *   - Withheld Amount (₹)
 *   - Unpaid Duration (days / months)
 *   - Workplace category
 *   - Clarifying follow-up questions for ambiguous statements
 */

'use strict';

/**
 * Normalizes speech text and extracts entities.
 *
 * @param {string} spokenText - Raw text from speech-to-text
 * @returns {Object} Extracted entities and confidence metrics
 */
function parseVoiceInput(spokenText) {
  const text = (spokenText || '').trim();
  const lower = text.toLowerCase();

  // 1. Extract Amount in Rupees (prioritize amounts associated with currency words or comma numbers)
  let withheldAmount = null;

  // Check hazar / hazaar / k pattern first
  const hazarMatch = text.match(/([0-9]+)\s*(?:hazaar|hazar|k)\b/i);
  // Match amounts like ₹8,000, 8000 rupaye, 8,000 rs, or 4+ digit standalone numbers
  const rupeeExplicitMatch = text.match(/(?:rs\.?|inr|₹)\s*([0-9]{1,3}(?:,[0-9]{3})+|[0-9]+)/i) ||
                             text.match(/([0-9]{1,3}(?:,[0-9]{3})+|[0-9]+)\s*(?:rupaye|rupees|rs|paisa)/i);
  const commaNumberMatch = text.match(/\b([0-9]{1,3}(?:,[0-9]{3})+)\b/);

  if (hazarMatch && hazarMatch[1]) {
    withheldAmount = parseInt(hazarMatch[1], 10) * 1000;
  } else if (rupeeExplicitMatch && rupeeExplicitMatch[1]) {
    withheldAmount = parseInt(rupeeExplicitMatch[1].replace(/,/g, ''), 10);
  } else if (commaNumberMatch && commaNumberMatch[1]) {
    withheldAmount = parseInt(commaNumberMatch[1].replace(/,/g, ''), 10);
  } else {
    // Standalone number with 3 or more digits that is NOT followed by days/months/hours
    const standaloneMatch = text.match(/\b([1-9][0-9]{2,})\b(?!\s*(?:din|days|mahina|mahine|month|hafte|week|ghante|ghanta|hours|hour))/i);
    if (standaloneMatch && standaloneMatch[1]) {
      withheldAmount = parseInt(standaloneMatch[1], 10);
    }
  }

  // 2. Extract Duration (days / months / weeks)
  let daysUnpaid = null;
  const daysMatch = text.match(/([0-9]+)\s*(?:din|days|mahina|mahine|months|hafte|weeks)/i);
  if (daysMatch && daysMatch[1]) {
    const num = parseInt(daysMatch[1], 10);
    if (/mahina|mahine|month/i.test(daysMatch[0])) {
      daysUnpaid = num * 30;
    } else if (/hafte|week/i.test(daysMatch[0])) {
      daysUnpaid = num * 7;
    } else {
      daysUnpaid = num;
    }
  }

  // 3. Extract Employer / Supervisor Mention
  let employerName = 'Factory Supervisor / Employer';
  if (/supervisor/i.test(lower)) {
    employerName = 'Factory Supervisor';
  } else if (/thekedar|contractor/i.test(lower)) {
    employerName = 'Labor Contractor / Thekedar';
  } else if (/malik|owner/i.test(lower)) {
    employerName = 'Company Owner / Malik';
  } else if (/manager/i.test(lower)) {
    employerName = 'Site Manager';
  }

  // 4. Extract Workplace type
  let workplace = 'Worksite';
  if (/factory|karkhana/i.test(lower)) workplace = 'Industrial Factory Unit';
  else if (/site|construction|building/i.test(lower)) workplace = 'Construction Job Site';
  else if (/warehouse|godown/i.test(lower)) workplace = 'Logistics Godown';
  else if (/restaurant|hotel|dhaba/i.test(lower)) workplace = 'Commercial Establishment';

  // 5. Detect Acoustic Noise Level
  const isHighNoise = /noise|shor|traffic|machine|horn/i.test(lower) || text.length > 250;

  // 6. Check Completeness & determine clarifying prompt if needed
  let needsClarification = false;
  let clarificationPrompt = null;

  if (!withheldAmount) {
    needsClarification = true;
    clarificationPrompt = 'Kripya batayein kitne rupaye ka bakaya hai? (Please state the exact unpaid amount)';
  } else if (!daysUnpaid) {
    needsClarification = true;
    clarificationPrompt = 'Aapka kitne dino ka vetan baaki hai? (How many days of wages are unpaid?)';
  }

  return {
    rawTranscript: text,
    withheldAmount,
    daysUnpaid,
    employerName,
    workplace,
    isHighNoise,
    needsClarification,
    clarificationPrompt,
    confidence: withheldAmount && daysUnpaid ? 0.94 : 0.72
  };
}

module.exports = {
  parseVoiceInput
};
