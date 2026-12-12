export type SynthPreset = 'float' | 'pulse';

/**
 * 純瀏覽器 Web Audio API 迷幻電音氛圍合成器（無需任何外部 mp3 音檔）
 */
class PsychedelicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private nodes: AudioNode[] = [];
  private isPlaying = false;
  private preset: SynthPreset = 'float';

  public getPlayingState(): boolean {
    return this.isPlaying;
  }

  public getPreset(): SynthPreset {
    return this.preset;
  }

  private createContext(): AudioContext {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    return new AudioCtx();
  }

  public async start(preset: SynthPreset = this.preset): Promise<void> {
    this.preset = preset;
    if (this.isPlaying) {
      this.stop();
    }

    if (!this.ctx) {
      this.ctx = this.createContext();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const now = this.ctx.currentTime;

    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.18, now + 1.4);
    masterGain.connect(this.ctx.destination);
    this.masterGain = masterGain;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(preset === 'float' ? 480 : 720, now);
    filter.Q.setValueAtTime(preset === 'float' ? 3.5 : 6.0, now);
    filter.connect(masterGain);
    this.filterNode = filter;

    // LFO modulating filter cutoff for hypnotic breathing sweep
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(preset === 'float' ? 0.14 : 1.55, now);
    lfoGain.gain.setValueAtTime(preset === 'float' ? 240 : 420, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start(now);
    this.lfoOsc = lfo;
    this.lfoGain = lfoGain;

    // Warm sub-bass + cyber minor 9th ambient pad frequencies (A1, A2, E3, G3, B3)
    const freqs =
      preset === 'float'
        ? [55, 110, 164.81, 196.0, 246.94]
        : [55, 55.3, 110, 130.81, 196.0];

    const createdNodes: AudioNode[] = [];

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.filterNode) return;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : idx % 2 === 0 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 2) * 5, now);

      const level = idx === 0 ? 0.42 : idx < 2 ? 0.18 : 0.08;
      oscGain.gain.setValueAtTime(level, now);

      osc.connect(oscGain);
      oscGain.connect(this.filterNode);
      osc.start(now);
      createdNodes.push(osc, oscGain);
    });

    this.nodes = createdNodes;
    this.isPlaying = true;
  }

  public stop(): void {
    if (!this.ctx || !this.masterGain) {
      this.isPlaying = false;
      return;
    }

    const now = this.ctx.currentTime;
    try {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    } catch {
      // Ignore ramp errors if context already closing
    }

    const oldNodes = [...this.nodes];
    const oldLfo = this.lfoOsc;
    const oldMaster = this.masterGain;
    const oldFilter = this.filterNode;
    const oldLfoGain = this.lfoGain;

    setTimeout(() => {
      oldNodes.forEach((node) => {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          try {
            (node as OscillatorNode).stop();
          } catch {
            // Already stopped
          }
        }
        try {
          node.disconnect();
        } catch {
          // Ignore
        }
      });
      if (oldLfo) {
        try {
          oldLfo.stop();
          oldLfo.disconnect();
        } catch {
          // Ignore
        }
      }
      oldLfoGain?.disconnect();
      oldFilter?.disconnect();
      oldMaster?.disconnect();
    }, 550);

    this.nodes = [];
    this.lfoOsc = null;
    this.lfoGain = null;
    this.filterNode = null;
    this.masterGain = null;
    this.isPlaying = false;
  }

  public async toggle(preset?: SynthPreset): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    await this.start(preset ?? this.preset);
    return true;
  }

  public async switchPreset(preset: SynthPreset): Promise<void> {
    this.preset = preset;
    if (this.isPlaying) {
      await this.start(preset);
    }
  }
}

export const psychedelicAudio = new PsychedelicAudioEngine();
