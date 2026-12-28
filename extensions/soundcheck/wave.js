import { meter } from './engine/sound.js';

const canvas = document.getElementById('wave');
const ctx = canvas.getContext('2d');

export function draw(heights) {
  const {width:w, height:h} = canvas;
  ctx.clearRect(0,0,w,h);
  const gap = w / heights.length;
  ctx.lineWidth = gap * 0.63;
  ctx.lineCap = 'round';
  for (let i=0;i<heights.length;i++) {
    const x = (i+.5)*gap;
    const reach = Math.min(h/2 - gap, Math.max(.01, heights[i]*h*.44));
    ctx.beginPath();
    ctx.strokeStyle = 'rgb(255,'+Math.round(77+100*heights[i])+',69)';
    ctx.moveTo(x,h/2-reach);
    ctx.lineTo(x,h/2+reach);
    ctx.stroke();
  }
}

export function drawIdle() {
  const half = [0,.02,.05,.09,.16,.24,.31,.23,.14,.12,.19,.38,.55,.72,.56,.4,.24,.2,.29,.45,.69,.88,1];
  draw([...half,...half.slice(0,-1).reverse()]);
}

export function decodedLevels(buffer) {
  const result = Array(50).fill(0);
  for (let channel=0;channel<buffer.numberOfChannels;channel++) {
    const data = buffer.getChannelData(channel);
    for (let i=0;i<result.length;i++) {
      const part = data.subarray(i*data.length/result.length,(i+1)*data.length/result.length);
      let energy = 0;
      for (const sample of part) energy+=sample*sample;
      const rms = Math.sqrt(energy/Math.max(1,part.length));
      result[i] = Math.max(result[i],meter(rms)/23);
    }
  }
  return result;
}

export function waveFile(buffer) {
  const channels = Array.from({length:buffer.numberOfChannels},(_,i)=>buffer.getChannelData(i));
  const block = 2*channels.length, length = buffer.length*block;
  const bytes = new ArrayBuffer(44+length);
  const view = new DataView(bytes);
  const string = (at,tag) => new Uint8Array(bytes,at,tag.length).set(new TextEncoder().encode(tag));
  string(0,'RIFF');
  view.setUint32(4,36+length,true);
  string(8,'WAVEfmt ');
  view.setUint32(16,16,true);
  view.setUint16(20,1,true);
  view.setUint16(22,channels.length,true);
  view.setUint32(24,buffer.sampleRate,true);
  view.setUint32(28,buffer.sampleRate*block,true);
  view.setUint16(32,block,true);
  view.setUint16(34,16,true);
  string(36,'data');
  view.setUint32(40,length,true);
  let at=44;
  for (let i=0;i<buffer.length;i++) {
    for (const channel of channels) {
      const sample = Math.max(-1,Math.min(1,channel[i]));
      view.setInt16(at,Math.round(sample*32767),true);
      at+=2;
    }
  }
  return new Blob([bytes],{type:'audio/wav'});
}
