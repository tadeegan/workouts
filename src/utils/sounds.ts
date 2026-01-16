// Audio context for generating sounds
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

// Play a beep sound with specified frequency and duration
function playTone(frequency: number, duration: number, volume: number = 0.5): void {
  const ctx = getAudioContext();

  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.frequency.value = frequency;
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(volume, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + duration);
}

// Warning sound at 45 seconds (15 seconds remaining) - double beep
export function playWarningSound(): void {
  playTone(880, 0.15, 0.4); // A5
  setTimeout(() => playTone(880, 0.15, 0.4), 200);
}

// Transition sound when exercise changes - triple ascending beep
export function playTransitionSound(): void {
  playTone(523, 0.12, 0.5); // C5
  setTimeout(() => playTone(659, 0.12, 0.5), 150); // E5
  setTimeout(() => playTone(784, 0.2, 0.5), 300); // G5
}

// Workout complete sound - celebratory melody
export function playCompleteSound(): void {
  playTone(523, 0.15, 0.5); // C5
  setTimeout(() => playTone(659, 0.15, 0.5), 150); // E5
  setTimeout(() => playTone(784, 0.15, 0.5), 300); // G5
  setTimeout(() => playTone(1047, 0.4, 0.5), 450); // C6
}

// Initialize audio context on user interaction (required by browsers)
export function initAudio(): void {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    ctx.resume();
  }
}
