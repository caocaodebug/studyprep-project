// Web Audio API ambient sound generator for cozy studying
// Clean, local, zero-external-network dependency

class CozyAudioEngine {
  private ctx: AudioContext | null = null;
  private rainNode: AudioNode | null = null;
  private gainNode: GainNode | null = null;
  private currentMode: string | null = null;
  private isPlaying = false;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public play(mode: 'rain' | 'cafe' | 'birds' | 'fireplace', volume: number = 0.5) {
    this.stop();
    this.initContext();
    if (!this.ctx) return;

    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(volume * 0.4, this.ctx.currentTime);
    this.gainNode.connect(this.ctx.destination);

    // Create pink/brown noise buffer for natural soothing textures
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (mode === 'rain' || mode === 'cafe') {
        // Pink noise filter
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 2.5;
      } else if (mode === 'fireplace') {
        // Brown noise with random crackle pops
        output[i] = (lastOut + 0.01 * white) / 1.01;
        lastOut = output[i];
        if (Math.random() < 0.003) output[i] += (Math.random() - 0.5) * 1.5;
      } else {
        // Gentle airy breeze
        output[i] = (lastOut + 0.005 * white) / 1.005;
        lastOut = output[i];
      }
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter frequency based on mode
    const filter = this.ctx.createBiquadFilter();
    if (mode === 'rain') {
      filter.type = 'lowpass';
      filter.frequency.value = 850;
    } else if (mode === 'fireplace') {
      filter.type = 'bandpass';
      filter.frequency.value = 320;
    } else if (mode === 'cafe') {
      filter.type = 'lowpass';
      filter.frequency.value = 600;
    } else {
      filter.type = 'bandpass';
      filter.frequency.value = 1400;
    }

    whiteNoise.connect(filter);
    filter.connect(this.gainNode);
    whiteNoise.start();

    this.rainNode = whiteNoise;
    this.currentMode = mode;
    this.isPlaying = true;
  }

  public setVolume(vol: number) {
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(vol * 0.4, this.ctx.currentTime);
    }
  }

  public stop() {
    if (this.rainNode) {
      try {
        (this.rainNode as AudioScheduledSourceNode).stop();
        this.rainNode.disconnect();
      } catch {}
      this.rainNode = null;
    }
    this.isPlaying = false;
    this.currentMode = null;
  }

  public getStatus() {
    return { isPlaying: this.isPlaying, currentMode: this.currentMode };
  }
}

export const cozyAudio = new CozyAudioEngine();
