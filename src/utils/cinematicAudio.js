// Web Audio API Synth Engine for Cinematic Movie Scores & SFX

class CinematicAudioEngine {
  constructor() {
    this.audioCtx = null;
    this.masterGain = null;
    this.ambientOsc = null;
    this.ambientGain = null;
    this.isPlaying = false;
    this.volume = 0.7;
    this.currentTheme = 'scifi_epic';
  }

  init() {
    if (this.audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.audioCtx = new AudioContext();

    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.setValueAtTime(this.volume, this.audioCtx.currentTime);
    this.masterGain.connect(this.audioCtx.destination);
  }

  setVolume(val) {
    this.volume = val;
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setValueAtTime(val, this.audioCtx.currentTime);
    }
  }

  // Trigger Cinematic Sub Drop / Bass Braam on scene reveal
  playBassBraam() {
    this.init();
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const t = this.audioCtx.currentTime;

    // Sub Bass Oscillator (Sawtooth + Lowpass filter)
    const osc = this.audioCtx.createOscillator();
    const subOsc = this.audioCtx.createOscillator();
    const filter = this.audioCtx.createBiquadFilter();
    const gain = this.audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, t);
    osc.frequency.exponentialRampToValueAtTime(32, t + 1.8);

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(55, t);
    subOsc.frequency.exponentialRampToValueAtTime(25, t + 2.0);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, t);
    filter.frequency.exponentialRampToValueAtTime(60, t + 1.8);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.65, t + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 2.2);

    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    subOsc.start(t);
    osc.stop(t + 2.3);
    subOsc.stop(t + 2.3);
  }

  // Trigger High-Tech Holographic Riser / Transition Swoosh
  playRiserSwoosh() {
    this.init();
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const t = this.audioCtx.currentTime;

    // White noise generator for swoosh
    const bufferSize = this.audioCtx.sampleRate * 1.2;
    const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(200, t);
    filter.frequency.exponentialRampToValueAtTime(3500, t + 1.1);
    filter.Q.setValueAtTime(3, t);

    const gain = this.audioCtx.createGain();
    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(0.35, t + 0.9);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start(t);
    noise.stop(t + 1.2);
  }

  // Continuous Ambient Cinematic Drone
  startAmbientTrack() {
    this.init();
    if (this.isPlaying) return;
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    this.isPlaying = true;
    const t = this.audioCtx.currentTime;

    // Low C Drone (65.4 Hz) + G (98.0 Hz) fifth interval harmony
    const osc1 = this.audioCtx.createOscillator();
    const osc2 = this.audioCtx.createOscillator();
    const filter = this.audioCtx.createBiquadFilter();
    this.ambientGain = this.audioCtx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(65.41, t); // C2

    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(97.99, t); // G2

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(280, t);

    this.ambientGain.gain.setValueAtTime(0.001, t);
    this.ambientGain.gain.linearRampToValueAtTime(0.3, t + 2.0);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.masterGain);

    osc1.start(t);
    osc2.start(t);

    this.ambientOsc = { osc1, osc2 };
  }

  stopAmbientTrack() {
    if (!this.isPlaying || !this.ambientGain || !this.audioCtx) return;
    const t = this.audioCtx.currentTime;
    this.ambientGain.gain.linearRampToValueAtTime(0.001, t + 0.8);

    setTimeout(() => {
      if (this.ambientOsc) {
        this.ambientOsc.osc1.stop();
        this.ambientOsc.osc2.stop();
        this.ambientOsc = null;
      }
      this.isPlaying = false;
    }, 850);
  }
}

export const cinematicAudio = new CinematicAudioEngine();
