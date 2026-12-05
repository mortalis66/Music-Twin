export const DIMENSIONS = [
  'genre_diversity',
  'energy',
  'discovery',
  'era',
  'time_of_day',
  'depth',
  'live',
  'guilty_pleasure'
];

export const QUESTIONS = [
  {
    id: 'genres',
    text: 'Kies je top 3 genres',
    type: 'grid',
    dimension: 'genre_diversity',
    maxSelect: 3,
    options: [
      { label: 'Pop', emoji: '🎤', value: 0.3, tags: ['mainstream'] },
      { label: 'Rock', emoji: '🎸', value: 0.5, tags: ['rock'] },
      { label: 'Hiphop', emoji: '🎙️', value: 0.6, tags: ['urban'] },
      { label: 'R&B', emoji: '💜', value: 0.5, tags: ['urban'] },
      { label: 'Electronic', emoji: '🎛️', value: 0.7, tags: ['electronic'] },
      { label: 'Indie', emoji: '🌙', value: 0.8, tags: ['alternative'] },
      { label: 'Metal', emoji: '🤘', value: 0.9, tags: ['rock'] },
      { label: 'Jazz', emoji: '🎷', value: 0.9, tags: ['classic'] },
      { label: 'Klassiek', emoji: '🎻', value: 0.9, tags: ['classic'] },
      { label: 'Latin', emoji: '💃', value: 0.5, tags: ['world'] },
      { label: 'Reggaeton', emoji: '🔥', value: 0.4, tags: ['urban'] },
      { label: 'Country', emoji: '🤠', value: 0.6, tags: ['roots'] },
      { label: 'Funk/Soul', emoji: '🕺', value: 0.7, tags: ['groovy'] },
      { label: 'Singer-songwriter', emoji: '📝', value: 0.7, tags: ['alternative'] },
      { label: 'Hardstyle', emoji: '⚡', value: 0.9, tags: ['electronic'] }
    ]
  },
  {
    id: 'energy',
    text: 'Hoe wil je je voelen bij muziek?',
    type: 'slider',
    dimension: 'energy',
    min: { label: '😌 Chill', emoji: '😌' },
    max: { label: '🔥 Wild', emoji: '🔥' }
  },
  {
    id: 'discovery',
    text: 'Hoe vind jij nieuwe muziek?',
    type: 'single',
    dimension: 'discovery',
    options: [
      { label: 'Playlists van Spotify/Apple', emoji: '📋', value: 0.4 },
      { label: 'Via vrienden en familie', emoji: '👥', value: 0.5 },
      { label: 'Radio en tv', emoji: '📻', value: 0.2 },
      { label: 'Zelf zoeken en graven', emoji: '🔍', value: 0.9 }
    ]
  },
  {
    id: 'era',
    text: 'Welk muziekdecennium past het beste bij je?',
    type: 'single',
    dimension: 'era',
    options: [
      { label: '60s — 70s', emoji: '🌸', value: 0.1 },
      { label: '80s — 90s', emoji: '📼', value: 0.3 },
      { label: '2000s', emoji: '💿', value: 0.5 },
      { label: '2010s', emoji: '📱', value: 0.7 },
      { label: 'Nu — alles van dit jaar', emoji: '⚡', value: 0.9 }
    ]
  },
  {
    id: 'time_of_day',
    text: 'Wanneer luister je het meest?',
    type: 'single',
    dimension: 'time_of_day',
    options: [
      { label: 'Ochtend', emoji: '🌅', value: 0.2 },
      { label: 'Onderweg', emoji: '🚗', value: 0.4 },
      { label: 'Avond', emoji: '🌆', value: 0.6 },
      { label: 'Nacht', emoji: '🌙', value: 0.9 }
    ]
  },
  {
    id: 'depth',
    text: 'Hoe goed ken je je favoriete artiesten?',
    type: 'slider',
    dimension: 'depth',
    min: { label: '😊 De hits', emoji: '😊' },
    max: { label: '🤓 Elke B-side', emoji: '🤓' }
  },
  {
    id: 'live',
    text: 'Hoe vaak ga je naar concerten of festivals?',
    type: 'single',
    dimension: 'live',
    options: [
      { label: 'Nooit, liever thuis', emoji: '🏠', value: 0.0 },
      { label: 'Af en toe, als het uitkomt', emoji: '🎫', value: 0.3 },
      { label: 'Vaak — ik hou ervan', emoji: '🎪', value: 0.7 },
      { label: 'Elk weekend als het kan', emoji: '🤩', value: 1.0 }
    ]
  },
  {
    id: 'guilty_pleasure',
    text: 'Kies je guilty pleasure',
    type: 'single',
    dimension: 'guilty_pleasure',
    options: [
      { label: 'Schlager & volksmuziek', emoji: '🍺', value: 0.2 },
      { label: 'K-pop', emoji: '🇰🇷', value: 0.5 },
      { label: 'Musicals', emoji: '🎭', value: 0.4 },
      { label: 'Hardstyle & hardcore', emoji: '💥', value: 0.8 },
      { label: 'Guilty-free — ik schaam me nergens voor', emoji: '😎', value: 0.6 }
    ]
  }
];

export const PERSONALITY_TYPES = [
  {
    id: 'nachtuil',
    name: 'De Nachtuil',
    emoji: '🦉',
    description: 'Jij luistert het liefst als de wereld slaapt. Diepe beats, chille vibes, en muziek die je meeneemt op een reis. Je playlist is je dagboek.',
    traits: ['Nachtmens', 'Deep listener', 'Sfeermaker'],
    color: '#7c4dff',
    centroid: [0.7, 0.3, 0.7, 0.6, 0.9, 0.8, 0.3, 0.6]
  },
  {
    id: 'festivalbeest',
    name: 'De Festivalbeest',
    emoji: '🎪',
    description: 'Als er een podium staat, sta jij vooraan. Je leeft voor live muziek, hoge energie en die ene drop waar iedereen gek van wordt.',
    traits: ['Energiebom', 'Live-junkie', 'Breed repertoire'],
    color: '#ff5252',
    centroid: [0.6, 0.9, 0.5, 0.7, 0.6, 0.5, 1.0, 0.7]
  },
  {
    id: 'tijdreiziger',
    name: 'De Tijdreiziger',
    emoji: '🕰️',
    description: 'Jij weet dat de beste muziek al geschreven is. Van vinyl tot cassette — je kent de klassiekers én de vergeten pareltjes uit vervlogen tijden.',
    traits: ['Retro-liefhebber', 'Muziekkenner', 'Vinyl-mentaliteit'],
    color: '#ffab40',
    centroid: [0.6, 0.4, 0.6, 0.1, 0.6, 0.9, 0.4, 0.3]
  },
  {
    id: 'ontdekker',
    name: 'De Ontdekker',
    emoji: '🔮',
    description: 'Jij luistert naar artiesten voordat ze cool worden. Je graaft diep, ontdekt obscure genres en deelt je vondsten met iedereen die het horen wil.',
    traits: ['Trendsetter', 'Nichéjager', 'Early adopter'],
    color: '#00e5ff',
    centroid: [0.9, 0.5, 0.9, 0.8, 0.7, 0.9, 0.5, 0.6]
  },
  {
    id: 'meezinger',
    name: 'De Meezinger',
    emoji: '🎤',
    description: 'Als het op de radio komt, zing jij mee. Je houdt van feelgood-muziek, catchy refreinen en nummers waar iedereen de tekst van kent.',
    traits: ['Karaoke-kampioen', 'Hitgevoelig', 'Positieve vibes'],
    color: '#ff4081',
    centroid: [0.3, 0.5, 0.3, 0.7, 0.4, 0.2, 0.3, 0.4]
  },
  {
    id: 'beatmaker',
    name: 'De Beatmaker',
    emoji: '🎹',
    description: 'Bass, beats en synths — dat is jouw wereld. Je hoort dingen in muziek die anderen missen en je weet precies welke BPM bij welk moment past.',
    traits: ['Producer-oor', 'Nachtleven', 'Bass-liefhebber'],
    color: '#e040fb',
    centroid: [0.7, 0.8, 0.6, 0.8, 0.9, 0.7, 0.6, 0.8]
  },
  {
    id: 'rockziel',
    name: 'De Rockziel',
    emoji: '🤘',
    description: 'Gitaarriffs door je aderen, drumbeats in je hartslag. Van classic rock tot metal — als het hard gaat, ben jij gelukkig.',
    traits: ['Headbanger', 'Gitaarheld', 'Moshpit-veteraan'],
    color: '#ff6e40',
    centroid: [0.5, 0.8, 0.5, 0.3, 0.6, 0.7, 0.8, 0.3]
  },
  {
    id: 'dromer',
    name: 'De Dromer',
    emoji: '☁️',
    description: 'Muziek is voor jou een wereld om in te verdwijnen. Atmospheric, ambient, of gewoon dat ene nummer op repeat — jij luistert met je ogen dicht.',
    traits: ['Luisteraar', 'Sfeerzoeker', 'Introvert'],
    color: '#82b1ff',
    centroid: [0.6, 0.2, 0.5, 0.5, 0.8, 0.6, 0.1, 0.5]
  },
  {
    id: 'groovemeester',
    name: 'De Groovemeester',
    emoji: '🕺',
    description: 'Funk, soul, R&B — alles met een groove maakt jou blij. Je voeten bewegen vanzelf en je danst alsof niemand kijkt (maar iedereen kijkt).',
    traits: ['Dansmachine', 'Soulvol', 'Feel-good expert'],
    color: '#ffd740',
    centroid: [0.7, 0.6, 0.4, 0.4, 0.6, 0.5, 0.5, 0.4]
  },
  {
    id: 'hiphopper',
    name: 'De Hiphopper',
    emoji: '🎙️',
    description: 'Bars, beats en straatcultuur. Jij kent de hele discografie van je favoriete rappers en weet welke producer welke beat maakte.',
    traits: ['Lyrisch sterk', 'Cultuurkenner', 'Streetwise'],
    color: '#69f0ae',
    centroid: [0.5, 0.7, 0.5, 0.8, 0.7, 0.7, 0.4, 0.6]
  },
  {
    id: 'klassieker',
    name: 'De Klassieker',
    emoji: '🎻',
    description: 'Van Bach tot Coltrane — jij waardeert vakmanschap en compositie. Muziek is voor jou kunst, en je luistert met volle aandacht.',
    traits: ['Fijnproever', 'Ochtendluisteraar', 'Cultuurminnaar'],
    color: '#b388ff',
    centroid: [0.8, 0.2, 0.5, 0.1, 0.2, 0.9, 0.3, 0.3]
  },
  {
    id: 'alleseter',
    name: 'De Alleseter',
    emoji: '🌈',
    description: 'Van metal tot musical, van K-pop tot klassiek — jij luistert naar alles en geniet overal van. Je playlist is een muzikale wereldreis.',
    traits: ['Veelzijdig', 'Open mind', 'Muziekverslaafde'],
    color: '#64ffda',
    centroid: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]
  }
];
