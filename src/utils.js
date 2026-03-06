// src/utils.js

// Unique ID for current utterance - only resume mic when OUR utterance ends (fixes race when speak() interrupts previous)
let _currentUtteranceId = 0;

export const triggerHaptic = (pattern) => {
  if (navigator.vibrate) {
    navigator.vibrate(pattern);
  }
};

export const stopSpeaking = () => {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
};

/**
 * Ensures speech synthesis voices are loaded (Chrome returns [] initially on production).
 * Resolves when voices are available or after timeout.
 */
function ensureVoicesLoaded() {
  return new Promise((resolve) => {
    const syn = window.speechSynthesis;
    if (!syn) {
      resolve();
      return;
    }
    if (syn.getVoices().length > 0) {
      resolve();
      return;
    }
    const timeout = setTimeout(resolve, 1500);
    syn.onvoiceschanged = () => {
      clearTimeout(timeout);
      syn.onvoiceschanged = null;
      resolve();
    };
  });
}

/**
 * Warms up speech synthesis - call once after user interaction to prime TTS for production.
 * Helps when deployed (different timing, voices loading async).
 */
export const warmUpSpeech = () => {
  if (!window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0.01;
    u.rate = 10;
    window.speechSynthesis.speak(u);
  } catch (e) { /* ignore */ }
};

export const speak = (text, onEndCallback = null) => {
  if (!window.speechSynthesis || !text) return;

  // Signal start to other components
  try { window.dispatchEvent(new Event("voltcharge-speaking-start")); } catch (e) { void e; }
  try { window.dispatchEvent(new Event("voltcharge-pause-mic")); } catch (e) { void e; }
  try { window.isSystemSpeaking = true; } catch (e) { void e; }

  // Cancel any ongoing speech to avoid overlaps
  window.speechSynthesis.cancel();

  const utteranceId = ++_currentUtteranceId;
  const doSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    const handleEnd = () => {
      if (utteranceId !== _currentUtteranceId) return;
      try {
        window.isSystemSpeaking = false;
        window.dispatchEvent(new Event("voltcharge-speaking-end"));
        window.dispatchEvent(new Event("voltcharge-resume-mic"));
        if (onEndCallback) onEndCallback();
      } catch (e) {
        console.error("Error in speech end handler:", e);
      }
    };

    utterance.onend = handleEnd;
    utterance.onerror = () => handleEnd();
    window.speechSynthesis.speak(utterance);
  };

  // Wait for voices on production (Chrome returns [] initially)
  ensureVoicesLoaded().then(doSpeak);
};

export const beep = (duration = 500) => {
  if ('AudioContext' in window || 'webkitAudioContext' in window) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.frequency.value = 1000;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + duration / 1000
    );
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
  }
};
