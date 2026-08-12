// Web Audio API Synth for ambient background sounds without external assets

class SoundPlayer {
  constructor() {
    this.audioCtx = null;
    this.rainNode = null;
    this.binauralNode = null;
    this.isPlaying = false;
    this.currentMode = null;
  }

  init() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  playRain() {
    this.stop();
    this.init();
    this.currentMode = 'rain';

    const bufferSize = 2 * this.audioCtx.sampleRate;
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Pink/Brown noise filter simulation for rain
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5;
    }

    const whiteNoise = this.audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Low pass filter for soft rain sound
    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, this.audioCtx.currentTime);

    const gain = this.audioCtx.createGain();
    gain.gain.setValueAtTime(0.12, this.audioCtx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioCtx.destination);

    whiteNoise.start();
    this.rainNode = { source: whiteNoise, gain };
    this.isPlaying = true;
  }

  playBinaural() {
    this.stop();
    this.init();
    this.currentMode = 'binaural';

    // 200Hz base frequency with 40Hz gamma offset (240Hz right ear simulation)
    const osc1 = this.audioCtx.createOscillator();
    const osc2 = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(200, this.audioCtx.currentTime);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(210, this.audioCtx.currentTime);

    gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.audioCtx.destination);

    osc1.start();
    osc2.start();

    this.binauralNode = { osc1, osc2, gain };
    this.isPlaying = true;
  }

  stop() {
    if (this.rainNode) {
      try { this.rainNode.source.stop(); } catch (e) {}
      this.rainNode = null;
    }
    if (this.binauralNode) {
      try {
        this.binauralNode.osc1.stop();
        this.binauralNode.osc2.stop();
      } catch (e) {}
      this.binauralNode = null;
    }
    this.isPlaying = false;
    this.currentMode = null;
  }
}

export const soundPlayer = new SoundPlayer();
