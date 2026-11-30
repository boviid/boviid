/**
 * A moo made in the browser (Web Audio): a sawtooth voice gliding up and down through two vowel
 * formants, with breath noise. No sound files and no licences; calves get a higher voice.
 */
let ctx: AudioContext | null = null;

export function moo(pitch = 1) {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const c = ctx;
    const t0 = c.currentTime + 0.02;
    const len = 1.35 + Math.random() * 0.35;
    const f = 92 * pitch * (0.94 + Math.random() * 0.12);

    const out = c.createGain();
    out.gain.setValueAtTime(0.0001, t0);
    out.gain.exponentialRampToValueAtTime(0.55, t0 + 0.14);
    out.gain.setValueAtTime(0.55, t0 + len * 0.7);
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    const master = c.createDynamicsCompressor();
    out.connect(master).connect(c.destination);

    // voice: two detuned saws through a low-pass and two «у/о» formants
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(600, t0);
    lp.frequency.linearRampToValueAtTime(1100, t0 + len * 0.35);
    lp.frequency.linearRampToValueAtTime(500, t0 + len);
    const f1 = c.createBiquadFilter();
    f1.type = "bandpass"; f1.frequency.value = 380; f1.Q.value = 4;
    const f2 = c.createBiquadFilter();
    f2.type = "bandpass"; f2.frequency.value = 780; f2.Q.value = 5;
    const g1 = c.createGain(); g1.gain.value = 1.4;
    const g2 = c.createGain(); g2.gain.value = 0.8;
    const dry = c.createGain(); dry.gain.value = 0.35;
    lp.connect(f1).connect(g1).connect(out);
    lp.connect(f2).connect(g2).connect(out);
    lp.connect(dry).connect(out);

    const vib = c.createOscillator();
    vib.frequency.value = 5.2;
    const vibAmt = c.createGain();
    vibAmt.gain.value = f * 0.025;
    vib.connect(vibAmt);
    for (const detune of [-6, 7]) {
      const o = c.createOscillator();
      o.type = "sawtooth";
      o.detune.value = detune;
      o.frequency.setValueAtTime(f * 0.9, t0);
      o.frequency.linearRampToValueAtTime(f * 1.45, t0 + len * 0.3);
      o.frequency.linearRampToValueAtTime(f * 1.3, t0 + len * 0.7);
      o.frequency.linearRampToValueAtTime(f * 0.85, t0 + len);
      vibAmt.connect(o.frequency);
      o.connect(lp);
      o.start(t0);
      o.stop(t0 + len + 0.05);
    }
    vib.start(t0);
    vib.stop(t0 + len + 0.05);

    // breath
    const buf = c.createBuffer(1, Math.ceil(c.sampleRate * len), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.5;
    const noise = c.createBufferSource();
    noise.buffer = buf;
    const nf = c.createBiquadFilter();
    nf.type = "bandpass"; nf.frequency.value = 1400; nf.Q.value = 0.8;
    const ng = c.createGain(); ng.gain.value = 0.05;
    noise.connect(nf).connect(ng).connect(out);
    noise.start(t0);
  } catch {
    /* no audio on this device: stay silent */
  }
}
