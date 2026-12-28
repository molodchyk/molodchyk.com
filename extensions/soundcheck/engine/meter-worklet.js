// Process the audio clock even when the recorder tab is in the background.
// Each 50 ms message contains only a level. The audio itself is passed through.
class SoundcheckLevel extends AudioWorkletProcessor {
  constructor() {
    super();
    this.sum = 0;
    this.samples = 0;
    this.frames = 0;
  }
  process(inputs, outputs) {
    const input = inputs[0],
      output = outputs[0];
    for (let i = 0; i < output.length; i++) {
      const channel = input[i];
      if (!channel) continue;
      output[i].set(channel);
      for (const sample of channel) this.sum += sample * sample;
      this.samples += channel.length;
    }
    this.frames += output[0].length;
    if (this.frames >= sampleRate / 20) {
      this.port.postMessage(Math.sqrt(this.sum / Math.max(1, this.samples)));
      this.sum = 0;
      this.frames = 0;
      this.samples = 0;
    }
    return true;
  }
}
registerProcessor('soundcheck-level', SoundcheckLevel);
