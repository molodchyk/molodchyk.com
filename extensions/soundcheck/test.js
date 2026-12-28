import { copy } from './text.js';
import { connectMixer, disconnect } from './engine/mixer.js';
import { audioProof, evidenceError, meter, MIN_SIGNAL } from './engine/sound.js';
import { draw, drawIdle, decodedLevels, waveFile } from './wave.js';

const c = copy[document.documentElement.lang] || copy.en;
const byId = id => document.getElementById(id);
const main = byId('primary'), cancel = byId('secondary'), player = byId('player');
const inputs = ['tab', 'mic'];
const micOnly = byId('mic-quick');
const canRecord = !!(window.MediaRecorder?.isTypeSupported?.('audio/webm;codecs=opus') &&
  window.AudioContext && window.AudioWorkletNode);
const chosen = () => inputs.filter(key => byId(key).checked);
const sourceKey = (base, keys) => base + (keys.length === 2 ? '' : keys[0] === 'mic' ? 'Mic' : 'Tab');
let current, url, view;

function setView(name, heading, hint, tone = '') {
  view = name;
  byId('panel').dataset.view = name;
  byId('panel').dataset.tone = tone;
  byId('state').textContent = c[heading];
  byId('hint').textContent = c[hint];
  // A preview can be reconfigured. During capture and replay show status labels instead of inert switches.
  const editable = name === 'idle' || name === 'live';
  byId('sources').textContent = c[editable ? 'sources' : name === 'sample' ? 'included' : 'selected'];
  for (const id of inputs) {
    const control = byId(id);
    control.disabled = !editable;
    if (name !== 'sample') byId(id+'-status').textContent = editable ? '' : c[control.checked ? 'on' : 'off'];
  }
  if (name === 'live' || name === 'recording') {
    byId('time').textContent = name === 'live' ? c.notYet : '0:00 / 0:05';
    byId('time').setAttribute('aria-hidden', name === 'live' ? 'false' : 'true');
  }
  main.hidden = !['idle','live','sample'].includes(name);
  main.disabled = false;
  main.textContent = c[name === 'live' ? 'test' : name === 'sample' ? 'retry' : byId('tab').checked ? 'choose' : 'chooseMic'];
  cancel.hidden = name === 'idle';
  micOnly.hidden = name !== 'idle' || !canRecord || !navigator.mediaDevices?.getUserMedia || !byId('tab').checked;
  cancel.textContent = c[name === 'sample' ? 'clear' : name === 'live' ? 'stop' : 'cancel'];
  if (name === 'sample') player.focus({preventScroll:true});
  if (name === 'live') main.focus({preventScroll:true});
}

function release(check) {
  if (!check) return;
  check.stopped = true;
  clearTimeout(check.expiry);
  clearInterval(check.paint);
  clearTimeout(check.timer);
  if (check.recorder?.state === 'recording') check.recorder.stop();
  for (const stream of check.streams) {
    for (const track of stream.getTracks()) {
      track.onended = null;
      track.stop();
    }
  }
  disconnect(check.nodes);
  if (check.audio && check.audio.state !== 'closed') check.audio.close().catch(() => {});
}

function reset(reason = '', notice = '') {
  release(current);
  current = null;
  player.pause();
  player.hidden = true;
  player.removeAttribute('src');
  player.load();
  if (url) URL.revokeObjectURL(url);
  url = null;
  byId('time').hidden = false;
  byId('time').setAttribute('aria-hidden','true');
  byId('time').textContent = '0:00 / 0:05';
  for (const id of inputs) {
    byId(id+'-level').value = 0;
    byId(id+'-status').textContent = '';
  }
  drawIdle();
  const keys = chosen();
  const devices = navigator.mediaDevices;
  const enabled = !!(canRecord &&
    (!keys.includes('tab') || devices?.getDisplayMedia) &&
    (!keys.includes('mic') || devices?.getUserMedia));
  const help = keys.length === 2 ? 'bothHint' : keys[0] === 'tab' ? 'chooseTab' : 'micHint';
  const hint = reason || (!keys.length ? 'empty' : !enabled ? 'unsupported' : help);
  const title = !keys.length ? 'chooseOne' : enabled ? 'ready' : 'unavailable';
  setView('idle', reason ? 'warn' : notice || title, hint, reason ? 'warn' : '');
  main.disabled = !enabled || !keys.length;
}

// A cancelled prompt may still resolve. Release any late stream immediately.
function attach(check, id, stream) {
  check.streams.push(stream);
  if (check !== current || check.stopped) {
    release(check);
    return false;
  }
  const track = stream.getAudioTracks()[0];
  if (!track || track.readyState !== 'live') throw Error(id === 'tab' ? 'missingTab' : 'missingMic');
  check.sources[id] = track;
  for (const t of stream.getTracks()) {
    t.onended = () => { if (current === check && !check.stopped) reset('ended'); };
  }
  return true;
}

async function connect() {
  const keys = chosen();
  if (current || !keys.length) return;
  const check = current = {
    keys, streams: [], sources: {}, nodes: [], counts: {tab:0,mic:0}, levels:{tab:0,mic:0},
    trace: Array(50).fill(0)
  };
  setView('connecting','prompt','preparing');
  try {
    if (keys.includes('tab')) {
      const options = {
        video: { displaySurface: 'browser', frameRate: {max:1} },
        audio: { suppressLocalAudioPlayback:false, echoCancellation:false, autoGainControl:false,
          noiseSuppression:false, channelCount:2 },
        systemAudio:'include', selfBrowserSurface:'exclude', surfaceSwitching:'exclude'
      };
      if (window.CaptureController) {
        options.controller = new CaptureController();
        options.controller.setFocusBehavior('no-focus-change');
      }
      let display;
      try { display = await navigator.mediaDevices.getDisplayMedia(options); }
      catch (error) {
        throw Error(['NotAllowedError','AbortError'].includes(error.name) ? 'cancelled' : 'error');
      }
      if (!attach(check, 'tab', display)) return;
    }
    if (keys.includes('mic')) {
      let mic;
      try { mic = await navigator.mediaDevices.getUserMedia({audio:true, video:false}); }
      catch { throw Error('missingMic'); }
      if (!attach(check, 'mic', mic)) return;
    }
    const audio = check.audio = new AudioContext({sampleRate:48000});
    check.output = await connectMixer(audio, check.sources, check.nodes, (id,rms) => {
      if (check !== current || check.stopped) return;
      if (view === 'recording' && rms > MIN_SIGNAL) check.counts[id]++;
      check.levels[id] = rms;
      byId(id+'-level').value = meter(rms);
    }, () => { if (check === current) reset('error'); });
    if (check !== current || check.stopped) { release(check); return; }
    check.streams.push(check.output);
    if (Object.values(check.sources).some(track => track.readyState !== 'live')) throw Error('ended');
    const tip = !navigator.mediaDevices.getDisplayMedia ? 'beforeMicOnly' : sourceKey('before', keys);
    setView('live',sourceKey('live', keys),tip);
    check.expiry = setTimeout(() => { if (check === current) reset('', 'timeout'); }, 90000);
    check.paint = setInterval(() => {
      check.trace.shift();
      check.trace.push(Math.max(0,...Object.values(check.levels).map(value => meter(value) / 23)));
      draw(check.trace);
      if (view === 'recording') {
        const second = Math.min(5,Math.floor((performance.now() - check.began)/1000));
        byId('time').textContent = '0:0'+second+' / 0:05';
      }
    },100);
  } catch (error) {
    release(check);
    if (current !== check) return;
    const known = ['missingTab','missingMic','ended','cancelled'];
    reset(known.includes(error.message) ? error.message : 'error');
  }
}

async function record() {
  const check = current;
  if (!check || view !== 'live') return;
  clearTimeout(check.expiry);
  setView('recording',sourceKey('speak', check.keys),sourceKey('record', check.keys),'active');
  check.began = performance.now();
  try {
    // Only the audio destination reaches MediaRecorder. Never attach the display video.
    const recorder = check.recorder = new MediaRecorder(check.output, {
      mimeType:'audio/webm;codecs=opus', audioBitsPerSecond:128000
    });
    const chunks = [];
    await new Promise((resolve,reject) => {
      recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = resolve;
      recorder.onerror = reject;
      recorder.start();
      check.timer = setTimeout(() => {
        if (recorder.state === 'recording') recorder.stop();
      }, 5000);
    });
    if (check !== current) return;
    const counts = {...check.counts};
    release(check);
    if (!chunks.length) throw Error('empty');
    setView('checking','working','record');
    const blob = new Blob(chunks,{type:'audio/webm'});
    let buffer, proof;
    try {
      const decoder = new OfflineAudioContext(2,1,48000);
      buffer = await decoder.decodeAudioData(await blob.arrayBuffer());
      proof = audioProof(buffer);
    } catch { /* Offer the original sample with an explicit warning. */ }
    if (check !== current) return;
    const warning = evidenceError(check.keys,counts,proof);
    for (const id of inputs) {
      byId(id+'-status').textContent = c[!check.keys.includes(id) ? 'off' : counts[id] >= 3 ? 'yes' : 'no'];
      byId(id+'-level').value = 0;
    }
    if (buffer) draw(decodedLevels(buffer));
    byId('time').hidden = true;
    // A finite PCM preview of the decoded mix provides native seek and duration.
    url = URL.createObjectURL(buffer ? waveFile(buffer) : blob);
    player.src = url;
    player.hidden = false;
    setView('sample', warning ? 'warn' : 'play', warning || sourceKey('good', check.keys), warning ? 'warn' : 'good');
  } catch {
    release(check);
    if (check === current) reset('error');
  }
}

for (const id of inputs) byId(id).addEventListener('change', () => {
  // Clear the previous stream before selecting another. Never open a permission prompt on a switch change.
  reset('', view === 'live' ? 'paused' : '');
});
micOnly.addEventListener('click', () => {
  if (view !== 'idle') return;
  byId('tab').checked = false;
  byId('mic').checked = true;
  reset();
  if (!main.disabled) connect();
});
main.addEventListener('click', () => {
  if (view === 'live') return record();
  if (view === 'sample') reset();
  if (view === 'idle' && !main.disabled) connect();
});
cancel.addEventListener('click', () => {
  reset('', view === 'live' ? 'paused' : '');
  main.focus({preventScroll:true});
});
window.addEventListener('pagehide', () => reset());
reset();
