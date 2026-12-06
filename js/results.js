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
      ${lastConcert ? `<div class="fun-fact"><span class="fun-fact__label">Beste concert</span><span class="fun-fact__value">${escapeHtml(lastConcert)}</span></div>` : ''}
    </div>` : '';

  const compareHtml = challengeType ? buildComparison(type, challengeType) : '';

  const container = document.getElementById('resultsContainer');
  container.innerHTML = `
    <div class="results">
      <div class="result-card" style="--type-color:${type.color}">
        <div class="vinyl-spinner"></div>
        <span class="result-emoji">${type.emoji}</span>
        <p class="result-label">your music type is</p>
        <h1 class="result-type" style="color:${type.color}">${type.name}</h1>
        <p class="result-description">${type.description}</p>
        <div class="result-traits">
          ${type.traits.map(t => `<span class="result-trait">${t}</span>`).join('')}
        </div>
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
        <button class="btn-primary btn-glow" id="btnChallenge">Dare je vrienden 🔥</button>
        <button class="btn-accent" id="btnShare">Share je vibe ✨</button>
        <button class="btn-link" id="btnRetry">Opnieuw</button>
      </div>
    </div>
  `;

  if (isAvailable()) {
    setTimeout(() => searchForTwin(vector, type), 2000);
  }

  launchConfetti();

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
      <p class="compare-verdict">${same ? 'OMG jullie zijn hetzelfde type! 🎉' : `${label} — ${description}`}</p>
    </div>`;
}

function getCompatLabel(pct) {
  if (pct >= 90) return { label: 'TWINS', description: 'Jullie playlist is basically dezelfde. Slay!', emoji: '🔥' };
  if (pct >= 75) return { label: 'Perfect match', description: 'Jullie vibes zijn aligned. Iconic duo.', emoji: '✨' };
  if (pct >= 60) return { label: 'Goede match', description: 'Veel overlap maar net genoeg verschil. Interesting.', emoji: '🎶' };
  if (pct >= 45) return { label: 'Mixed vibes', description: 'Jullie brengen elk iets anders — could work tho.', emoji: '🤝' };
  return { label: 'Opposites', description: 'Jullie zijn elkaars tegenpool — maar opposites attract!', emoji: '⚡' };
}

function shareChallenge(type) {
  const baseUrl = location.href.replace(/#.*$/, '');
  const matchUrl = `${baseUrl}#match-${type.id}`;
  const text = `Ik ben ${type.emoji} ${type.name} — dare jij de vibe check? Kijk of we matchen!`;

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

function launchConfetti() {
  const colors = ['#e040fb', '#00e5ff', '#ff6090', '#69f0ae', '#ffd740', '#7c4dff', '#ff9100'];
  const container = document.getElementById('resultsContainer');
  for (let i = 0; i < 60; i++) {
    const particle = document.createElement('div');
    particle.className = 'confetti';
    const size = 4 + Math.random() * 8;
    particle.style.cssText = `
      left:${Math.random() * 100}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      animation-delay:${Math.random() * 0.6}s;
      animation-duration:${1.5 + Math.random() * 2.5}s;
      width:${size}px;
      height:${size * (0.4 + Math.random() * 0.6)}px;
      border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
    `;
    container.appendChild(particle);
    setTimeout(() => particle.remove(), 4500);
  }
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
    gridLines += `<polygon points="${pts}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>`;
  }

  let axes = '';
  let labelEls = '';
  for (let i = 0; i < n; i++) {
    const [ex, ey] = polar(i, maxR);
    axes += `<line x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>`;

    const [lx, ly] = polar(i, maxR + 18);
    labelEls += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central" fill="rgba(255,255,255,0.8)" font-size="11" font-weight="700" font-family="'Inter',system-ui">${labels[i]}</text>`;
  }

  const dataPoints = vector.map((v, i) => polar(i, Math.max(v, 0.05) * maxR).join(',')).join(' ');

  return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    ${gridLines}${axes}
    <polygon points="${dataPoints}" fill="${color}22" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>
    ${vector.map((v, i) => {
      const [dx, dy] = polar(i, Math.max(v, 0.05) * maxR);
      return `<circle cx="${dx}" cy="${dy}" r="3.5" fill="${color}"/>`;
    }).join('')}
    ${labelEls}
  </svg>`;
}
