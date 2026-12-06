const DNA_CLIPS = {
  nachtuil:      'dna/chillmaster.mp3',
  festivalbeest: 'dna/festivalbeest.mp3',
  tijdreiziger:  'dna/nostalgia-tripper.mp3',
  ontdekker:     'dna/underground-explorer.mp3',
  meezinger:     'dna/guilty-pleasure.mp3',
  beatmaker:     'dna/hiphop-head.mp3',
  rockziel:      'dna/rockziel.mp3',
  dromer:        'dna/klassieke-ziel.mp3',
  groovemeester: 'dna/genrehopper.mp3',
  hiphopper:     'dna/hiphop-head.mp3',
  klassieker:    'dna/klassieke-ziel.mp3',
  alleseter:     'dna/mainstream-lover.mp3',
  hollander:     'dna/hollander.mp3',
};

const LABELS = {
  nachtuil:      { mood: 'Chill & Mellow', style: 'Lo-fi beats' },
  festivalbeest: { mood: 'Euphoric', style: 'EDM / Hardstyle' },
  tijdreiziger:  { mood: 'Nostalgisch', style: 'Synthwave' },
  ontdekker:     { mood: 'Mysterieus', style: 'Experimental' },
  meezinger:     { mood: 'Feel-good', style: 'Pop hook' },
  beatmaker:     { mood: 'Confident', style: 'Trap / 808' },
  rockziel:      { mood: 'Krachtig', style: 'Rock riff' },
  dromer:        { mood: 'Emotioneel', style: 'Orchestral' },
  groovemeester: { mood: 'Speels', style: 'Eclectic mix' },
  hiphopper:     { mood: 'Hard', style: 'Hiphop beats' },
  klassieker:    { mood: 'Elegant', style: 'Klassiek' },
  alleseter:     { mood: 'Uplifting', style: 'Pop anthem' },
  hollander:     { mood: 'Gezellig', style: 'Feestmuziek' },
};

let currentAudio = null;

export function playSoundDNA(typeId) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }

  const src = DNA_CLIPS[typeId];
  if (!src) return null;

  const audio = new Audio(src);
  audio.volume = 0.7;
  currentAudio = audio;

  const p = audio.play();
  if (p) p.catch(() => {});

  return {
    audio,
    stop() {
      audio.pause();
      audio.currentTime = 0;
      if (currentAudio === audio) currentAudio = null;
    }
  };
}

export function getSoundDNADescription(typeId) {
  return LABELS[typeId] || { mood: 'Uniek', style: 'Mixed' };
}
