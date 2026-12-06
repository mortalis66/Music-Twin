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
    text: 'Pick je top 3 genres',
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
    text: 'Welke energy wil je van je muziek?',
    type: 'slider',
    dimension: 'energy',
    min: { label: '😌 Chill', emoji: '😌' },
    max: { label: '🔥 Wild', emoji: '🔥' }
  },
  {
    id: 'discovery',
    text: 'Hoe vind jij nieuwe bangers?',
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
    text: 'Welk decennium is jouw era?',
    type: 'single',
    dimension: 'era',
    options: [
      { label: '60s — 70s', emoji: '🌸', value: 0.1 },
      { label: '80s', emoji: '📼', value: 0.25 },
      { label: '90s', emoji: '💿', value: 0.4 },
      { label: '2000s', emoji: '📀', value: 0.55 },
      { label: '2010s', emoji: '📱', value: 0.7 },
      { label: 'Nu — alles van dit jaar', emoji: '⚡', value: 0.9 }
    ]
  },
  {
    id: 'time_of_day',
    text: 'Wanneer luister jij het meest?',
    type: 'single',
    dimension: 'time_of_day',
    options: [
      { label: 'Ochtend', emoji: '🌅', value: 0.15 },
      { label: 'Middag', emoji: '☀️', value: 0.3 },
      { label: 'Onderweg', emoji: '🚗', value: 0.45 },
      { label: 'Avond', emoji: '🌆', value: 0.6 },
      { label: 'Nacht', emoji: '🌙', value: 0.8 },
      { label: 'De hele dag', emoji: '🔁', value: 0.5 }
    ]
  },
  {
    id: 'depth',
    text: 'Hoe deep zit je in je fav artiesten?',
    type: 'slider',
    dimension: 'depth',
    min: { label: '😊 De hits', emoji: '😊' },
    max: { label: '🤓 Elke B-side', emoji: '🤓' }
  },
  {
    id: 'live',
    text: 'Concerten en festivals — hoe hard ga jij?',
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
    text: 'Je guilty pleasure — no judgement',
    type: 'single',
    dimension: 'guilty_pleasure',
    options: [
      { label: '90s/00s cheesy pop', emoji: '🫣', value: 0.2 },
      { label: 'K-pop', emoji: '🇰🇷', value: 0.5 },
      { label: 'Musicals', emoji: '🎭', value: 0.4 },
      { label: 'Hardstyle & hardcore', emoji: '💥', value: 0.8 },
      { label: 'Guilty-free — ik schaam me nergens voor', emoji: '😎', value: 0.6 }
    ]
  },
  {
    id: 'what_makes_good',
    text: 'Wat maakt een nummer een banger?',
    type: 'single',
    dimension: 'energy',
    options: [
      { label: 'De tekst en het verhaal', emoji: '📖', value: 0.3 },
      { label: 'De melodie', emoji: '🎶', value: 0.4 },
      { label: 'Het ritme en de beat', emoji: '🥁', value: 0.7 },
      { label: 'Het gevoel en de sfeer', emoji: '✨', value: 0.5 },
      { label: 'De drop of het climax-moment', emoji: '💥', value: 0.9 }
    ]
  },
  {
    id: 'share_music',
    text: 'Je ontdekt een absolute banger — wat nu?',
    type: 'single',
    dimension: 'discovery',
    options: [
      { label: 'Lekker voor mezelf houden', emoji: '🤫', value: 0.3 },
      { label: 'Meteen naar vrienden sturen', emoji: '📲', value: 0.6 },
      { label: 'Toevoegen aan mijn perfecte playlist', emoji: '📋', value: 0.5 },
      { label: 'Posten op socials', emoji: '📣', value: 0.8 }
    ]
  },
  {
    id: 'ideal_moment',
    text: 'Jouw perfecte music moment?',
    type: 'single',
    dimension: 'live',
    options: [
      { label: 'Alleen met koptelefoon op', emoji: '🎧', value: 0.1 },
      { label: 'Met vrienden in de auto', emoji: '🚗', value: 0.4 },
      { label: 'Intiem concert in een klein zaaltje', emoji: '🎸', value: 0.7 },
      { label: 'Vooraan bij een festival', emoji: '🎪', value: 1.0 }
    ]
  },
  {
    id: 'artist_range',
    text: 'Hoeveel artiesten heb je in je rotation?',
    type: 'single',
    dimension: 'genre_diversity',
    options: [
      { label: 'Minder dan 10 — ik weet wat ik leuk vind', emoji: '🎯', value: 0.2 },
      { label: '10–30 — een vaste selectie', emoji: '📀', value: 0.4 },
      { label: '30–100 — ik luister breed', emoji: '🌍', value: 0.7 },
      { label: '100+ — alles en iedereen', emoji: '🌈', value: 0.9 }
    ]
  },
  {
    id: 'fav_artist',
    text: 'Je nummer 1 artiest of band op dit moment?',
    type: 'text',
    scored: false,
    placeholder: 'Typ een artiest of band...'
  },
  {
    id: 'last_concert',
    text: 'Beste concert of festival ooit?',
    type: 'text',
    scored: false,
    placeholder: 'Bijv. Beyoncé in de Kuip, Lowlands...'
  }
];

export const PERSONALITY_TYPES = [
  {
    id: 'nachtuil',
    name: 'De Nachtuil',
    emoji: '🦉',
    description: 'Late night vibes zijn jouw ding. Diepe beats, chill lo-fi, en muziek die hits different om 2 uur \'s nachts. Je playlist = je dagboek.',
    traits: ['Night owl', 'Deep listener', 'Vibe curator'],
    color: '#7c4dff',
    centroid: [0.7, 0.3, 0.7, 0.6, 0.9, 0.8, 0.3, 0.6]
  },
  {
    id: 'festivalbeest',
    name: 'De Festivalbeest',
    emoji: '🎪',
    description: 'Front row energy. Jij leeft voor die drop, die bass, dat moment waarop iedereen los gaat. Festival season is jouw hele personality.',
    traits: ['Main character', 'Festival addict', 'Hype beast'],
    color: '#ff5252',
    centroid: [0.6, 0.9, 0.5, 0.7, 0.6, 0.5, 1.0, 0.7]
  },
  {
    id: 'tijdreiziger',
    name: 'De Tijdreiziger',
    emoji: '🕰️',
    description: 'Old school hits different voor jou. Van vinyl vibes tot cassette aesthetics — jij kent de classics die je ouders niet eens kennen.',
    traits: ['Retro king', 'Old soul', 'Vinyl collector'],
    color: '#ffab40',
    centroid: [0.6, 0.4, 0.6, 0.1, 0.6, 0.9, 0.4, 0.3]
  },
  {
    id: 'ontdekker',
    name: 'De Ontdekker',
    emoji: '🔮',
    description: 'Jij luistert naar artiesten before they blow up. Je vindt de underground gems en deelt ze met je inner circle. Basically een walking Spotify algorithm.',
    traits: ['Trendsetter', 'Early adopter', 'Taste maker'],
    color: '#00e5ff',
    centroid: [0.9, 0.5, 0.9, 0.8, 0.7, 0.9, 0.5, 0.6]
  },
  {
    id: 'meezinger',
    name: 'De Meezinger',
    emoji: '🎤',
    description: 'Jij kent ELKE lyric. Carpool karaoke champion, shower concert headliner. Als het catchy is, is het jouw anthem.',
    traits: ['Lyric queen', 'Karaoke GOAT', 'Slay energy'],
    color: '#ff4081',
    centroid: [0.3, 0.5, 0.3, 0.7, 0.4, 0.2, 0.3, 0.4]
  },
  {
    id: 'beatmaker',
    name: 'De Beatmaker',
    emoji: '🎹',
    description: 'Bass, beats, synths — jij hoort layers die anderen missen. Je weet exact welke BPM bij welk moment past. Producer mindset activated.',
    traits: ['Producer brain', 'Bass head', 'Beat nerd'],
    color: '#e040fb',
    centroid: [0.7, 0.8, 0.6, 0.8, 0.9, 0.7, 0.6, 0.8]
  },
  {
    id: 'rockziel',
    name: 'De Rockziel',
    emoji: '🤘',
    description: 'Gitaarriffs in je DNA, drumbeats als hartslag. Van classic rock tot metal — als het HARD gaat ben jij happy. Moshpit warrior.',
    traits: ['Headbanger', 'Guitar hero', 'Moshpit veteran'],
    color: '#ff6e40',
    centroid: [0.5, 0.8, 0.5, 0.3, 0.6, 0.7, 0.8, 0.3]
  },
  {
    id: 'dromer',
    name: 'De Dromer',
    emoji: '☁️',
    description: 'Muziek is jouw escape. Ogen dicht, koptelefoon op, wereld uit. Atmospheric vibes, dat ene nummer op repeat — jij voelt muziek op een ander level.',
    traits: ['Main character energy', 'Deep feeler', 'Introvert king'],
    color: '#82b1ff',
    centroid: [0.6, 0.2, 0.5, 0.5, 0.8, 0.6, 0.1, 0.5]
  },
  {
    id: 'groovemeester',
    name: 'De Groovemeester',
    emoji: '🕺',
    description: 'Funk, soul, R&B — als het groovy is, ben jij gone. Je danst alsof niemand kijkt (maar literally iedereen kijkt). Born to vibe.',
    traits: ['Dance machine', 'Soulful', 'Groove master'],
    color: '#ffd740',
    centroid: [0.7, 0.6, 0.4, 0.4, 0.6, 0.5, 0.5, 0.4]
  },
  {
    id: 'hiphopper',
    name: 'De Hiphopper',
    emoji: '🎙️',
    description: 'Bars, beats, culture. Jij kent de hele discografie, weet welke producer welke beat maakte, en je opinion over beefs is FACTS.',
    traits: ['Lyric nerd', 'Culture critic', 'Streetwise'],
    color: '#69f0ae',
    centroid: [0.5, 0.7, 0.5, 0.8, 0.7, 0.7, 0.4, 0.6]
  },
  {
    id: 'klassieker',
    name: 'De Klassieker',
    emoji: '🎻',
    description: 'Van Bach tot Coltrane — jij waardeert het echte vakmanschap. Terwijl anderen scrollen, zit jij met volle aandacht te luisteren. Respect.',
    traits: ['Refined taste', 'Culture lover', 'No skip policy'],
    color: '#b388ff',
    centroid: [0.8, 0.2, 0.5, 0.1, 0.2, 0.9, 0.3, 0.3]
  },
  {
    id: 'alleseter',
    name: 'De Alleseter',
    emoji: '🌈',
    description: 'Van metal tot K-pop, van musical tot hardstyle — jij luistert naar ALLES. Je playlist is een chaos en je vindt het prachtig. No genre gatekeeping.',
    traits: ['No skip squad', 'Open mind', 'Music addict'],
    color: '#64ffda',
    centroid: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]
  },
  {
    id: 'hollander',
    name: 'De Hollander',
    emoji: '🧡',
    description: 'Van Goldband tot Broederliefde, van Hazes tot Tiësto — jij bent trots op Nederlandse muziek. Of het nou Nederpop, Nederhop of hardcore is, als het uit Holland komt, staat het op repeat.',
    traits: ['Oranje bloed', 'Feestbeest', 'Dutch pride'],
    color: '#ff6d00',
    centroid: [0.4, 0.7, 0.3, 0.5, 0.6, 0.4, 0.7, 0.7]
  }
];
