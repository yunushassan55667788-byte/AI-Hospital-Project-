// Clean Web Audio API Chime & Speech Synthesis Hospital Paging System

export function playHospitalChime() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    const now = ctx.currentTime;

    // Tone 1: High chime (880 Hz / A5)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(880, now);
    gain1.gain.setValueAtTime(0.3, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.6);

    // Tone 2: Harmonious mid chime (587.33 Hz / D5)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(587.33, now + 0.25);
    gain2.gain.setValueAtTime(0.35, now + 0.25);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.25);
    osc2.stop(now + 0.9);
  } catch (err) {
    console.warn("Audio chime not supported or allowed:", err);
  }
}

export function announcePatientCall(patientName: string, doctorName: string, suiteName = "Consultation Suite 1") {
  // Play chime first
  playHospitalChime();

  // Vocalize speech after chime
  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel(); // cancel any ongoing speech
      const text = `Attention please. Patient ${patientName}, please proceed to ${suiteName} with ${doctorName}.`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.92;
      utterance.pitch = 1.05;
      utterance.lang = "en-US";
      
      // Delay speech by 600ms so the chime finishes cleanly
      setTimeout(() => {
        window.speechSynthesis.speak(utterance);
      }, 600);
    } catch (e) {
      console.warn("Speech synthesis error:", e);
    }
  }
}
