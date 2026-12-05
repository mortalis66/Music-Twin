import { calculateVector, determineType } from './scoring.js';
import { DIMENSIONS } from './data.js';

let currentResult = null;

export function showResults(answers) {
  const vector = calculateVector(answers);
  const type = determineType(vector);
  currentResult = { type, vector };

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
      <div class="radar-chart">${renderRadar(vector, type.color)}</div>
      <div class="results-cta">
        <button class="btn-primary" id="btnShare">Deel je resultaat →</button>
        <button class="btn-link" id="btnRetry">Opnieuw proberen</button>
      </div>
    </div>
  `;

  document.getElementById('btnShare').addEventListener('click', () => {
    import('./share.js').then(({ shareOrDownload }) => shareOrDownload());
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

export function getCurrentResult() {
  return currentResult;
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
