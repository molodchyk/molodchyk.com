// Short time-domain windows. Never store microphone samples in diagnostics.
export const MIN_SIGNAL = 0.0025;
export function energy(channels) {
  let energy = 0,
    peak = 0,
    n = 0;
  for (const samples of channels) {
    for (let i = 0; i < samples.length; i++) {
      const v = samples[i];
      energy += v * v;
      peak = Math.max(peak, Math.abs(v));
    }
    n += samples.length;
  }
  return { rms: n ? Math.sqrt(energy / n) : 0, peak };
}
export function audioProof(buffer) {
  let audible = 0,
    peak = 0;
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const src = buffer.getChannelData(c),
      step = Math.round(buffer.sampleRate / 20);
    let count = 0;
    for (let p = 0; p < src.length; p += step) {
      const e = energy([src.subarray(p, p + step)]);
      if (e.rms > MIN_SIGNAL) count++;
      peak = Math.max(peak, e.peak);
    }
    audible = Math.max(count, audible);
  }
  return { seconds: buffer.duration, signal: audible >= 3, peak };
}
export function meter(rms) {
  return Math.max(0, Math.min(23, Math.round(((20 * Math.log10(Math.max(rms, 1e-6)) + 60) / 60) * 23)));
}
export function evidenceError(expected, levels, decoded) {
  if (!expected.length) return '';
  if (!decoded || decoded.seconds < 3 || !Number.isFinite(decoded.seconds)) return 'unreadable';
  if (!decoded.signal) return 'silent';
  if (expected.includes('tab') && levels.tab < 3) return 'silentTab';
  if (expected.includes('mic') && levels.mic < 3) return 'silentMic';
  return '';
}
export function showTime(ms) {
  const s = Math.floor(Math.max(0, ms) / 1000);
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
}
export class QuietLog {
  constructor(inputs, threshold = 12000) {
    this.threshold = threshold;
    this.inputs = inputs;
    this.items = [];
    this.reset(0);
  }
  reset(time) {
    this.last = Object.fromEntries(this.inputs.map((id) => [id, time]));
    this.active = {};
  }
  add(id, signal, time) {
    if (!Object.hasOwn(this.last, id)) return;
    if (signal) {
      this.last[id] = time;
      delete this.active[id];
      return;
    }
    if (time - this.last[id] < this.threshold) return;
    if (!this.active[id]) {
      this.active[id] = { id, from: this.last[id], to: time };
      this.items.push(this.active[id]);
      if (this.items.length > 300) this.items.shift();
    }
    this.active[id].to = time;
  }
  get quiet() {
    return Object.keys(this.active);
  }
}
