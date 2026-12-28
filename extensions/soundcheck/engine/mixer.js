// An identical mixer runs on the standalone page and in the extension.
// Keep both channels and leave headroom for two simultaneous sources.
// Never connect either source to the speakers.
export async function connectMixer(audio, sources, nodes, onLevel, onError) {
  await audio.audioWorklet.addModule(new URL('./meter-worklet.js', import.meta.url));
  if (audio.state === 'closed') throw new Error('cancelled');
  await audio.resume();
  if (audio.state !== 'running') throw new Error('audioFailed');
  const mixed = audio.createMediaStreamDestination();
  const inputs = Object.entries(sources);
  const gain = audio.createGain();
  gain.gain.value = 1 / inputs.length;
  gain.connect(mixed);
  nodes.push(gain, mixed);
  for (const [id, track] of inputs) {
    const source = audio.createMediaStreamSource(new MediaStream([track]));
    const level = new AudioWorkletNode(audio, 'soundcheck-level', {
      channelCount: 2,
      channelCountMode: 'explicit',
      outputChannelCount: [2],
    });
    level.port.onmessage = (e) => onLevel(id, e.data);
    level.onprocessorerror = onError;
    source.connect(level);
    level.connect(gain);
    nodes.push(source, level);
  }
  return mixed.stream;
}

export function disconnect(nodes) {
  for (const node of nodes.splice(0)) {
    node.port?.close();
    node.disconnect();
    node.stream?.getTracks().forEach((track) => track.stop());
  }
}
