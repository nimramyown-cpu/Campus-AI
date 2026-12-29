let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore autoplay resume warnings
    });
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  endFrequency: number,
  durationSec: number,
  gainPeak: number,
  type: OscillatorType = 'sine',
  delaySec = 0
) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    if (endFrequency !== frequency) {
      oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(now);
    oscillator.stop(now + durationSec + 0.02);
  } catch {
    // Silent fallback if Web Audio is blocked
  }
}

export const soundFX = {
  send() {
    playTone(520, 680, 0.09, 0.04, 'sine');
  },
  receive() {
    playTone(587.33, 587.33, 0.12, 0.032, 'sine', 0);
    playTone(880, 880, 0.18, 0.028, 'sine', 0.065);
  },
  copy() {
    playTone(780, 980, 0.08, 0.026, 'triangle');
  },
  select() {
    playTone(440, 500, 0.055, 0.02, 'sine');
  },
  reset() {
    playTone(490, 320, 0.14, 0.028, 'sine');
  },
};
