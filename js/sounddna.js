// Sound DNA — generates a unique melody from an 8-dimensional music taste vector
// Dimensions: genre_diversity, energy, discovery, era, time_of_day, depth, live, guilty_pleasure

const SCALES = {
  minor:    [0, 2, 3, 5, 7, 8, 10],
  major:    [0, 2, 4, 5, 7, 9, 11],
  pentatonic: [0, 2, 4, 7, 9],
  blues:    [0, 3, 5, 6, 7, 10],
  dorian:   [0, 2, 3, 5, 7, 9, 10],
};

function pickScale(vector) {
  const energy = vector[1];
  const era = vector[3];
  const depth = vector[5];
  if (depth > 0.7) return 'minor';
  if (energy > 0.7) return 'pentatonic';
  if (era < 0.3) return 'blues';
  if (energy < 0.3) return 'dorian';
  return 'major';
}

function vectorToParams(vector) {
  const [diversity, energy, discovery, era, timeOfDay, depth, live, guilty] = vector;

  const baseNote = 48 + Math.round(era * 12);
  const tempo = 80 + Math.round(energy * 100);
  const beatDur = 60 / tempo;
  const scale = pickScale(vector);
  const scaleNotes = SCALES[scale];
  const noteCount = 8 + Math.round(diversity * 8);
  const swing = guilty > 0.5 ? 0.15 : 0;
  const reverbMix = depth * 0.6;
  const filterCutoff = 800 + energy * 4000;
  const waveType = live > 0.6 ? 'sawtooth' : discovery > 0.6 ? 'triangle' : 'sine';
  const detune = diversity * 15;

  const seed = vector.reduce((a, v, i) => a + v * (i + 1) * 1000, 0);

  return { baseNote, tempo, beatDur, scale, scaleNotes, noteCount, swing, reverbMix, filterCutoff, waveType, detune, seed, timeOfDay, energy };
}

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function generateMelody(params) {
  const { baseNote, scaleNotes, noteCount, seed, energy } = params;
  const rng = seededRandom(Math.round(seed));
  const notes = [];
  let currentDegree = Math.floor(scaleNotes.length / 2);

  for (let i = 0; i < noteCount; i++) {
    const jump = Math.floor(rng() * 5) - 2;
    currentDegree = Math.max(0, Math.min(scaleNotes.length - 1, currentDegree + jump));

    const octaveShift = rng() > 0.7 ? 12 : 0;
    const midi = baseNote + scaleNotes[currentDegree] + octaveShift;
    const velocity = 0.3 + rng() * 0.4;
    const isRest = rng() > (0.75 + energy * 0.15);
    const duration = rng() > 0.6 ? 2 : 1;

    notes.push({ midi, velocity, rest: isRest, duration });
  }
  return notes;
}

function createReverb(ctx, mix) {
  const convolver = ctx.createConvolver();
  const rate = ctx.sampleRate;
  const length = rate * 1.5;
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.5);
    }
  }
  convolver.buffer = impulse;

  const dry = ctx.createGain();
  const wet = ctx.createGain();
  dry.gain.value = 1 - mix;
  wet.gain.value = mix;

  const input = ctx.createGain();
  input.connect(dry);
  input.connect(convolver);
  convolver.connect(wet);

  return { input, outputs: [dry, wet] };
}

export function playSoundDNA(vector, typeColor) {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const params = vectorToParams(vector);
  const melody = generateMelody(params);

  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.25;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = params.filterCutoff;
  filter.Q.value = 1 + params.energy * 3;

  const reverb = createReverb(ctx, params.reverbMix);
  filter.connect(reverb.input);
  reverb.outputs.forEach(o => o.connect(masterGain));
  masterGain.connect(ctx.destination);

  // Pad layer for atmosphere
  const padOsc = ctx.createOscillator();
  const padGain = ctx.createGain();
  padOsc.type = 'sine';
  padOsc.frequency.value = midiToFreq(params.baseNote);
  padOsc.detune.value = params.detune;
  padGain.gain.value = 0;
  padGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.5);
  padOsc.connect(padGain);
  padGain.connect(reverb.input);
  padOsc.start();

  let time = ctx.currentTime + 0.1;
  const totalDuration = melody.reduce((sum, n) => sum + n.duration * params.beatDur, 0);

  melody.forEach((note) => {
    const dur = note.duration * params.beatDur;
    const swingOffset = params.swing * params.beatDur * (Math.random() > 0.5 ? 1 : 0);

    if (!note.rest) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = params.waveType;
      osc.frequency.value = midiToFreq(note.midi);
      osc.detune.value = params.detune * (Math.random() - 0.5);

      gain.gain.setValueAtTime(0, time + swingOffset);
      gain.gain.linearRampToValueAtTime(note.velocity * 0.4, time + swingOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, time + swingOffset + dur * 0.9);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(time + swingOffset);
      osc.stop(time + swingOffset + dur);
    }
    time += dur;
  });

  // Fade out pad
  padGain.gain.setValueAtTime(0.08, ctx.currentTime + totalDuration - 0.5);
  padGain.gain.linearRampToValueAtTime(0, ctx.currentTime + totalDuration + 0.5);
  padOsc.stop(ctx.currentTime + totalDuration + 0.6);

  // Auto-cleanup
  setTimeout(() => ctx.close(), (totalDuration + 1) * 1000);

  return { duration: totalDuration, params, stop: () => { try { ctx.close(); } catch(_){} } };
}

export function getSoundDNADescription(vector) {
  const params = vectorToParams(vector);
  const tempoLabel = params.tempo < 100 ? 'Chill' : params.tempo < 140 ? 'Groovy' : 'High energy';
  const scaleLabel = {
    minor: 'Emotioneel',
    major: 'Uplifting',
    pentatonic: 'Catchy',
    blues: 'Soulful',
    dorian: 'Mysterieus'
  }[params.scale];
  const waveLabel = {
    sine: 'Warm & smooth',
    triangle: 'Helder & clean',
    sawtooth: 'Raw & edgy'
  }[params.waveType];

  return { tempoLabel, scaleLabel, waveLabel, bpm: params.tempo, scale: params.scale };
}
