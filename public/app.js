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

  // Process transcript with backend API
  async function processVoiceTranscript(text) {
    voiceStatus.textContent = 'कानूनी धाराएं और तथ्य निकाले जा रहे हैं... (Processing legal facts...)';

    try {
      const res = await fetch('/api/voice-intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript: text })
      });

      const data = await res.json();
      if (data.success) {
        renderFacts(data.facts, data.violations);
        activeNotice = data.notice;
        updateNoticeView();

        if (data.facts.isHighNoise) {
          noiseAlert.classList.remove('hidden');
        } else {
          noiseAlert.classList.add('hidden');
        }

        voiceStatus.textContent = '✅ कानूनी नोटिस तैयार है! (Statutory notice generated!)';
      }
    } catch (err) {
      console.error('API Error:', err);
      voiceStatus.textContent = 'त्रुटि हुई। कृपया पुनः प्रयास करें।';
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
