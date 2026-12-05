import { calculateVector, determineType, cosineSimilarity } from './scoring.js';
import { DIMENSIONS, PERSONALITY_TYPES } from './data.js';
import { isAvailable, saveProfile, findTwin, getProfileCount } from './firebase.js';

let currentResult = null;

export function showResults(answers, challengeType) {
  const vector = calculateVector(answers);
  const type = determineType(vector);
  const favArtist = answers.fav_artist || '';
  const lastConcert = answers.last_concert || '';
  currentResult = { type, vector, favArtist, lastConcert };

  const funFacts = (favArtist || lastConcert) ? `
    <div class="result-fun-facts">
      ${favArtist ? `<div class="fun-fact"><span class="fun-fact__label">Favoriete artiest</span><span class="fun-fact__value">${escapeHtml(favArtist)}</span></div>` : ''}
      ${lastConcert ? `<div class="fun-fact"><span class="fun-fact__label">Laatste concert</span><span class="fun-fact__value">${escapeHtml(lastConcert)}</span></div>` : ''}
    </div>` : '';

  const compareHtml = challengeType ? buildComparison(type, challengeType) : '';

  const container = document.getElementById('resultsContainer');
  container.innerHTML = `
    <div class="results">
      <span class="result-emoji">${type.emoji}</span>
      <h2 class="result-name" style="color:${type.color}">Je bent...</h2>
      <h1 class="result-type" style="color:${type.color}">${type.name}</h1>
      <p class="result-description">${type.description}</p>
      <div class="result-traits">
        ${type.traits.map(t => `<span class="result-trait">${t}</span>`).join('')}
      </div>
      ${funFacts}
      <div class="radar-chart">${renderRadar(vector, type.color)}</div>
      ${compareHtml}
      ${isAvailable() ? `
      <div class="twin-section" id="twinSection">
        <input class="city-input" id="cityInput" placeholder="In welke stad luister jij? (optioneel)" maxlength="50">
        <div id="twinResult" class="twin-searching">Je twin zoeken...</div>
      </div>` : ''}
      <div class="results-cta">
        <button class="btn-primary" id="btnShare">Deel je resultaat →</button>
        <button class="btn-accent" id="btnChallenge">Vergelijk met een vriend 🔗</button>
        <button class="btn-link" id="btnRetry">Opnieuw proberen</button>
      </div>
    </div>
  `;

  if (isAvailable()) {
    setTimeout(() => searchForTwin(vector, type), 2000);
  }

  document.getElementById('btnShare').addEventListener('click', () => {
    import('./share.js').then(({ shareOrDownload }) => shareOrDownload());
  });

  document.getElementById('btnChallenge').addEventListener('click', () => {
    shareChallenge(type);
  });

  document.getElementById('btnRetry').addEventListener('click', () => {
    import('./quiz.js').then(({ startQuiz }) => {
      import('./app.js').then(({ showScreen }) => {
        startQuiz();
        showScreen('screen-quiz');
      });
    });
  });
}

function buildComparison(myType, friendType) {
  const compat = Math.round(cosineSimilarity(myType.centroid, friendType.centroid) * 100);
  const { label, description, emoji } = getCompatLabel(compat);
  const same = myType.id === friendType.id;

  return `
    <div class="compare-panel">
      <h3 class="compare-title">Jullie match</h3>
      <div class="compare-versus">
        <div class="compare-side">
          <span class="compare-emoji">${myType.emoji}</span>
          <span class="compare-label">Jij</span>
          <span class="compare-name" style="color:${myType.color}">${myType.name}</span>
        </div>
        <div class="compare-score">
          <span class="compare-percent" style="color:${compat >= 70 ? 'var(--success)' : compat >= 50 ? 'var(--accent)' : 'var(--primary)'}">${compat}%</span>
          <span class="compare-emoji-label">${emoji}</span>
        </div>
        <div class="compare-side">
          <span class="compare-emoji">${friendType.emoji}</span>
          <span class="compare-label">Vriend</span>
          <span class="compare-name" style="color:${friendType.color}">${friendType.name}</span>
        </div>
      </div>
      <p class="compare-verdict">${same ? 'Jullie zijn hetzelfde type! 🎉' : `${label} — ${description}`}</p>
    </div>`;
}

function getCompatLabel(pct) {
  if (pct >= 90) return { label: 'Muzikale tweelingen', description: 'Jullie playlist is praktisch dezelfde!', emoji: '🔥' };
  if (pct >= 75) return { label: 'Super match', description: 'Jullie vullen elkaar perfect aan.', emoji: '✨' };
  if (pct >= 60) return { label: 'Goede klik', description: 'Veel overlap, maar genoeg verschil om elkaar te verrassen.', emoji: '🎶' };
  if (pct >= 45) return { label: 'Interessante mix', description: 'Jullie brengen elk iets anders — dat kan verrassend goed werken.', emoji: '🤝' };
  return { label: 'Tegengestelden', description: 'Jullie zijn elkaars muzikale tegenpool — maar dat trekt aan!', emoji: '⚡' };
}

function shareChallenge(type) {
  const baseUrl = location.href.replace(/#.*$/, '');
  const matchUrl = `${baseUrl}#match-${type.id}`;
  const text = `Ik ben ${type.emoji} ${type.name} — en jij? Doe de quiz en ontdek of we matchen!`;

  if (navigator.share) {
    navigator.share({ title: 'MuziekTwin Match', text, url: matchUrl }).catch(() => {});
  } else {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text + '\n' + matchUrl)}`;
    window.open(waUrl, '_blank');
  }
}

export function getCurrentResult() {
  return currentResult;
}

async function searchForTwin(vector, type) {
  const twinResult = document.getElementById('twinResult');
  const cityInput = document.getElementById('cityInput');
  if (!twinResult) return;

  const city = cityInput ? cityInput.value.trim() : '';
  const docId = await saveProfile(vector, type.id, city);

  if (!docId) {
    twinResult.innerHTML = '<p class="twin-searching">Even geduld...</p>';
    return;
  }

  const twin = await findTwin(vector, docId);

  if (twin) {
    const twinType = PERSONALITY_TYPES.find(t => t.id === twin.typeId);
    twinResult.innerHTML = `
      <div class="twin-card">
        <span class="twin-match">${twin.similarity}%</span>
        <p>match met een <strong>${twinType ? twinType.name : twin.typeId}</strong>
        ${twinType ? twinType.emoji : ''}</p>
        ${twin.city ? `<p style="color:var(--text-muted);font-size:14px">uit ${twin.city}</p>` : ''}
      </div>`;
  } else {
    const count = await getProfileCount();
    twinResult.innerHTML = `
      <div class="twin-card">
        <p class="twin-searching">Je twin wordt gezocht...</p>
        <p style="color:var(--text-muted);font-size:14px;margin-top:8px">
          ${count} muziekliefhebber${count !== 1 ? 's' : ''} ${count !== 1 ? 'doen' : 'doet'} al mee.<br>
          Deel dit om je twin sneller te vinden!
        </p>
      </div>`;
  }

  if (cityInput) cityInput.style.display = 'none';
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

function renderRadar(vector, color) {
  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 90;
  const labels = ['Genre', 'Energie', 'Ontdek', 'Era', 'Tijd', 'Diepte', 'Live', 'Guilty'];
  const n = vector.length;
  const angleStep = (2 * Math.PI) / n;
  const offset = -Math.PI / 2;

  function polar(i, r) {
    const angle = offset + i * angleStep;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  }

  let gridLines = '';
  for (const frac of [0.25, 0.5, 0.75, 1]) {
    const r = maxR * frac;
    const pts = Array.from({ length: n }, (_, i) => polar(i, r).join(',')).join(' ');
    gridLines += `<polygon points="${pts}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`;
  }

  let axes = '';
  let labelEls = '';
  for (let i = 0; i < n; i++) {
    const [ex, ey] = polar(i, maxR);
    axes += `<line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`;

    const [lx, ly] = polar(i, maxR + 18);
    labelEls += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" fill="rgba(255,255,255,0.4)" font-size="10" font-family="system-ui">${labels[i]}</text>`;
  }

  const dataPoints = vector.map((v, i) => polar(i, Math.max(v, 0.05) * maxR).join(',')).join(' ');

  return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    ${gridLines}${axes}
    <polygon points="${dataPoints}" fill="${color}33" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>
    ${vector.map((v, i) => {
      const [dx, dy] = polar(i, Math.max(v, 0.05) * maxR);
      return `<circle cx="${dx}" cy="${dy}" r="3" fill="${color}"/>`;
    }).join('')}
    ${labelEls}
  </svg>`;
}
