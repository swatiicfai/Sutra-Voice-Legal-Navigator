/**
 * @file app.js
 * @description Client-side audio controller, Web Speech API integration,
 * dynamic legal fact rendering, audio waveform animation, and WhatsApp deep-link notice dispatch.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const micBtn = document.getElementById('micBtn');
  const voiceStatus = document.getElementById('voiceStatus');
  const waveform = document.getElementById('waveform');
  const noiseAlert = document.getElementById('noiseAlert');
  const transcriptBox = document.getElementById('transcriptBox');

  const factEmployer = document.getElementById('factEmployer');
  const factAmount = document.getElementById('factAmount');
  const factDuration = document.getElementById('factDuration');
  const factWorkplace = document.getElementById('factWorkplace');
  const factLegalAct = document.getElementById('factLegalAct');

  const noticeDisplay = document.getElementById('noticeDisplay');
  const tabVernacular = document.getElementById('tabVernacular');
  const tabEnglish = document.getElementById('tabEnglish');
  const whatsappBtn = document.getElementById('whatsappBtn');
  const audioReadoutBtn = document.getElementById('audioReadoutBtn');
  const presetBtns = document.querySelectorAll('.preset-btn');

  let isRecording = false;
  let recognition = null;
  let activeNotice = { englishNotice: '', vernacularNotice: '' };
  let activeTab = 'vernacular';

  // Initialize Speech Recognition if supported
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'hi-IN'; // Default to Indian Hindi / Hinglish

    recognition.onstart = () => {
      isRecording = true;
      micBtn.classList.add('recording');
      waveform.classList.remove('hidden');
      voiceStatus.textContent = 'सुन रहा हूँ... अपनी समस्या बोलें (Listening to your dispute...)';
    };

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      const current = finalTranscript || interimTranscript;
      if (current) {
        transcriptBox.textContent = `"${current}"`;
      }
    };

    recognition.onerror = (event) => {
      console.warn('Speech recognition notice:', event.error);
      stopRecording();
    };

    recognition.onend = () => {
      stopRecording();
      const spokenText = transcriptBox.textContent.replace(/^"|"$/g, '').trim();
      if (spokenText && !spokenText.startsWith('माइक दबाकर')) {
        processVoiceTranscript(spokenText);
      }
    };
  }

  function startRecording() {
    if (recognition) {
      try {
        recognition.start();
      } catch (err) {
        console.warn('Recognition start retry:', err);
      }
    } else {
      voiceStatus.textContent = '⚠️ Browser speech recognition not supported. Use quick test scenarios below!';
    }
  }

  function stopRecording() {
    isRecording = false;
    micBtn.classList.remove('recording');
    waveform.classList.add('hidden');
    voiceStatus.textContent = 'बोलने के लिए माइक दबाएं (Tap to Speak Your Dispute)';
  }

  micBtn.addEventListener('click', () => {
    if (isRecording) {
      if (recognition) recognition.stop();
      stopRecording();
    } else {
      startRecording();
    }
  });

  // Handle Preset Click
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-text');
      transcriptBox.textContent = `"${text}"`;
      processVoiceTranscript(text);
    });
  });

  // Client-side fallback legal engine for zero-server / GitHub Pages static preview
  function processLocally(text) {
    const lower = (text || '').toLowerCase();
    let withheldAmount = null;
    const hazarMatch = text.match(/([0-9]+)\s*(?:hazaar|hazar|k)\b/i);
    const rupeeMatch = text.match(/(?:rs\.?|inr|₹)\s*([0-9]{1,3}(?:,[0-9]{3})+|[0-9]+)/i) ||
                       text.match(/([0-9]{1,3}(?:,[0-9]{3})+|[0-9]+)\s*(?:rupaye|rupees|rs|paisa)/i);
    const commaMatch = text.match(/\b([0-9]{1,3}(?:,[0-9]{3})+)\b/);
    const standaloneMatch = text.match(/\b([1-9][0-9]{2,})\b(?!\s*(?:din|days|mahina|mahine|hafte|ghante|hours))/i);

    if (hazarMatch && hazarMatch[1]) withheldAmount = parseInt(hazarMatch[1], 10) * 1000;
    else if (rupeeMatch && rupeeMatch[1]) withheldAmount = parseInt(rupeeMatch[1].replace(/,/g, ''), 10);
    else if (commaMatch && commaMatch[1]) withheldAmount = parseInt(commaMatch[1].replace(/,/g, ''), 10);
    else if (standaloneMatch && standaloneMatch[1]) withheldAmount = parseInt(standaloneMatch[1], 10);
    else if (/overtime/i.test(lower)) withheldAmount = 'Overtime Arrears (Double Rate)';
    else withheldAmount = 8000;

    let daysUnpaid = '15 दिन (Days)';
    const daysMatch = text.match(/([0-9]+)\s*(?:din|days|mahina|mahine|hafte)/i);
    if (daysMatch && daysMatch[1]) {
      const num = parseInt(daysMatch[1], 10);
      daysUnpaid = `${/mahina|mahine/i.test(daysMatch[0]) ? num * 30 : (/hafte/i.test(daysMatch[0]) ? num * 7 : num)} दिन (Days)`;
    } else if (/overtime/i.test(lower)) {
      daysUnpaid = 'Ongoing Period (निरंतर अवधि)';
    }

    let employerName = 'Factory Supervisor';
    if (/thekedar|contractor/i.test(lower)) employerName = 'Labor Contractor / Thekedar';
    else if (/malik|owner/i.test(lower)) employerName = 'Establishment Owner / Malik';
    else if (/warehouse|godown/i.test(lower)) employerName = 'Warehouse Manager / Incharge';

    let workplace = 'Industrial Factory Unit';
    if (/site|construction/i.test(lower)) workplace = 'Construction Job Site';
    else if (/warehouse|godown/i.test(lower)) workplace = 'Logistics Warehouse';

    let actName = 'The Payment of Wages Act, 1936';
    let section = 'Section 15(2)';

    if (/overtime/i.test(lower)) {
      actName = 'The Factories Act, 1948';
      section = 'Section 59 (Overtime Double Rate)';
    }

    const formattedAmount = typeof withheldAmount === 'number' ? `₹${withheldAmount.toLocaleString('en-IN')}` : withheldAmount;

    return {
      facts: {
        employerName,
        withheldAmount,
        daysUnpaid,
        workplace,
        isHighNoise: text.length > 150
      },
      violations: [{ actName, section }],
      notice: {
        englishNotice: `FORMAL STATUTORY NOTICE OF DEMAND FOR ARREARS OF WAGES\nIssued under ${actName} (${section})\n\nTo:\n${employerName}\nWorksite: ${workplace}\n\nSUB: DEMAND FOR IMMEDIATE RELEASE OF WITHHELD STATUTORY DUES (${formattedAmount})\n\nPlease take notice that non-payment of legitimate earned wages/overtime constitutes a statutory violation under ${actName}. You are hereby called upon to disburse the outstanding sum within seven (7) days, failing which formal legal proceedings before the Labour Commissioner and DLSA shall be initiated at your cost.\n\nYours faithfully,\nAggrieved Worker`,
        vernacularNotice: `औपचारिक कानूनी सूचना (वेतन / ओवरटाइम भुगतान की मांग)\nअधिनियम: ${actName} (${section})\n\nसेवा में:\n${employerName}\nकार्यस्थल: ${workplace}\n\nविषय: बकाये राशि (${formattedAmount}) के तत्काल भुगतान बाबत।\n\nमहोदय,\nमेरा वैध बकाया वेतन एवं ओवरटाइम कार्य का भुगतान (${formattedAmount}) आपके द्वारा रोका गया है। कृपया 7 दिनों के भीतर इसका पूर्ण भुगतान करें, अन्यथा श्रम आयुक्त एवं जिला विधिक सेवा प्राधिकरण (DLSA) में वैधानिक शिकायत दर्ज कराई जाएगी।\n\nभवदीय,\nपीड़ित श्रमिक`
      }
    };
  }

  // Process transcript with backend API (with graceful static fallback)
  async function processVoiceTranscript(text) {
    voiceStatus.textContent = 'कानूनी धाराएं और तथ्य निकाले जा रहे हैं... (Processing legal facts...)';

    try {
      const res = await fetch('/api/voice-intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: text })
      });

      if (!res.ok) throw new Error('API offline');
      const data = await res.json();
      if (data.success) {
        renderFacts(data.facts, data.violations);
        activeNotice = data.notice;
        updateNoticeView();
        if (data.facts.isHighNoise) noiseAlert.classList.remove('hidden');
        else noiseAlert.classList.add('hidden');
        voiceStatus.textContent = '✅ कानूनी नोटिस तैयार है! (Statutory notice generated!)';
      }
    } catch (_err) {
      // Graceful client-side fallback for static previews (GitHub Pages / Vercel)
      const localData = processLocally(text);
      renderFacts(localData.facts, localData.violations);
      activeNotice = localData.notice;
      updateNoticeView();
      if (localData.facts.isHighNoise) noiseAlert.classList.remove('hidden');
      else noiseAlert.classList.add('hidden');
      voiceStatus.textContent = '✅ कानूनी नोटिस तैयार है! (Statutory notice generated via client engine!)';
    }
  }

  function renderFacts(facts, violations) {
    factEmployer.textContent = facts.employerName || 'Not Specified';
    factAmount.textContent = facts.withheldAmount ? `₹${Number(facts.withheldAmount).toLocaleString('en-IN')}` : '₹0';
    factDuration.textContent = facts.daysUnpaid ? `${facts.daysUnpaid} दिन (Days)` : 'अज्ञात (Unknown)';
    factWorkplace.textContent = facts.workplace || 'Worksite';

    if (violations && violations.length > 0) {
      factLegalAct.textContent = `${violations[0].actName} (${violations[0].section})`;
    }
  }

  function updateNoticeView() {
    if (activeTab === 'vernacular') {
      noticeDisplay.textContent = activeNotice.vernacularNotice || 'कोई नोटिस नहीं';
    } else {
      noticeDisplay.textContent = activeNotice.englishNotice || 'No notice generated';
    }
  }

  tabVernacular.addEventListener('click', () => {
    activeTab = 'vernacular';
    tabVernacular.classList.add('active');
    tabEnglish.classList.remove('active');
    updateNoticeView();
  });

  tabEnglish.addEventListener('click', () => {
    activeTab = 'english';
    tabEnglish.classList.add('active');
    tabVernacular.classList.remove('active');
    updateNoticeView();
  });

  // WhatsApp Dispatch
  whatsappBtn.addEventListener('click', () => {
    const textToShare = activeNotice.vernacularNotice || activeNotice.englishNotice;
    if (!textToShare) {
      alert('कृपया पहले अपनी शिकायत बोलकर नोटिस तैयार करें।');
      return;
    }
    const encoded = encodeURIComponent(`*SUTRA LEGAL GRIEVANCE NOTICE*\n\n${textToShare}`);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  });

  // Audio Readout (Text-to-Speech)
  audioReadoutBtn.addEventListener('click', () => {
    const text = activeTab === 'vernacular' ? activeNotice.vernacularNotice : activeNotice.englishNotice;
    if (!text || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = activeTab === 'vernacular' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  });
});
