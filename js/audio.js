class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playTone(freq, duration = 0.12, type = "sine", volume = 0.12) {
    if (this.muted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  pickup() {
    this.playTone(520, 0.1, "triangle", 0.14);
  }

  match() {
    this.playTone(587.33, 0.12, "sine", 0.15);
    setTimeout(() => this.playTone(880, 0.18, "sine", 0.15), 80);
  }

  wrong() {
    this.playTone(190, 0.2, "sawtooth", 0.12);
  }

  hit() {
    this.playTone(130, 0.24, "square", 0.14);
  }

  levelClear() {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.18, "triangle", 0.15), i * 90);
    });
  }
}

export const sound = new SoundEngine();
