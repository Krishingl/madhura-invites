/**
 * Lightweight, zero-dependency Web Audio API synthesizer playing a gentle
 * Indian classical Raga Bhupali (Sa Re Ga Pa Dha Sa) wedding melody with a
 * soft warm tanpura drone. Starts cleanly on user tap without broken external MP3 links.
 */
class WeddingMelodyPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private droneOscs: OscillatorNode[] = [];
  private active = false;

  // Raga Bhupali frequencies in Hz (C4 pentatonic: C4, D4, E4, G4, A4, C5, D5, E5)
  private readonly melodySequence: { freq: number; duration: number }[] = [
    { freq: 261.63, duration: 0.7 }, // Sa
    { freq: 293.66, duration: 0.6 }, // Re
    { freq: 329.63, duration: 0.9 }, // Ga
    { freq: 392.0, duration: 0.8 },  // Pa
    { freq: 440.0, duration: 0.7 },  // Dha
    { freq: 523.25, duration: 1.2 }, // Sa'
    { freq: 440.0, duration: 0.6 },  // Dha
    { freq: 392.0, duration: 0.9 },  // Pa
    { freq: 329.63, duration: 0.7 }, // Ga
    { freq: 293.66, duration: 0.7 }, // Re
    { freq: 329.63, duration: 0.7 }, // Ga
    { freq: 261.63, duration: 1.3 }, // Sa
  ];

  private stepIndex = 0;

  public start(): boolean {
    if (this.active) return true;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      const master = this.ctx.createGain();
      master.gain.setValueAtTime(0.001, this.ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.22, this.ctx.currentTime + 0.8);
      master.connect(this.ctx.destination);
      this.masterGain = master;

      // Soft tanpura Sa + Pa warm pad
      this.startDrone(130.81, 0.05); // C3
      this.startDrone(196.0, 0.032); // G3

      this.active = true;
      this.stepIndex = 0;
      this.scheduleNextNote();
      return true;
    } catch {
      return false;
    }
  }

  private startDrone(freq: number, level: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(level, this.ctx.currentTime);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    this.droneOscs.push(osc);
  }

  private scheduleNextNote() {
    if (!this.active || !this.ctx || !this.masterGain) return;

    const note = this.melodySequence[this.stepIndex % this.melodySequence.length];
    this.stepIndex += 1;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    // Warm flute/santoor blend
    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(note.freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.24, now + 0.09);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + note.duration + 0.25);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + note.duration + 0.3);
    overtone.stop(now + note.duration + 0.3);

    this.timerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, note.duration * 1000);
  }

  public stop() {
    this.active = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.droneOscs.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore stopped oscillator
      }
    });
    this.droneOscs = [];

    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.masterGain.disconnect();
      } catch {
        // ignore
      }
      this.masterGain = null;
    }
  }

  public isPlaying(): boolean {
    return this.active;
  }
}

export const weddingMelody = new WeddingMelodyPlayer();
