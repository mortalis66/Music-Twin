import { QUESTIONS } from './data.js';

let currentIndex = 0;
let answers = {};
let onCompleteCallback = null;

const container = document.getElementById('quizContainer');
const counter = document.getElementById('quizCounter');
const progressFill = document.getElementById('progressFill');
const btnBack = document.getElementById('btnBack');

export function startQuiz() {
  currentIndex = 0;
  answers = {};
  renderQuestion(0);
}

export function getAnswers() {
  return { ...answers };
}

export function setOnComplete(cb) {
  onCompleteCallback = cb;
}

function renderQuestion(index) {
  currentIndex = index;
  const q = QUESTIONS[index];

  counter.textContent = `Vraag ${index + 1} van ${QUESTIONS.length}`;
  progressFill.style.width = `${((index + 1) / QUESTIONS.length) * 100}%`;
  btnBack.style.visibility = index === 0 ? 'hidden' : 'visible';

  let html = `<div class="quiz-question"><h2 class="quiz-question__text">${q.text}</h2>`;

  if (q.type === 'grid') {
    html += renderGrid(q);
  } else if (q.type === 'slider') {
    html += renderSlider(q);
  } else if (q.type === 'text') {
    html += renderText(q);
  } else {
    html += renderSingle(q);
  }

  html += '</div>';
  container.innerHTML = html;

  if (q.type === 'grid') wireGrid(q);
  else if (q.type === 'slider') wireSlider(q);
  else if (q.type === 'text') wireText(q);
  else wireSingle(q);
}

function renderGrid(q) {
  const selected = answers[q.id] || [];
  let html = `<p class="quiz-grid__hint">Kies maximaal ${q.maxSelect}</p><div class="quiz-grid">`;
  q.options.forEach((opt, i) => {
    const isSelected = selected.includes(i);
    const isDisabled = !isSelected && selected.length >= q.maxSelect;
    html += `<button class="quiz-grid__item${isSelected ? ' selected' : ''}${isDisabled ? ' disabled' : ''}" data-index="${i}">
      <span class="quiz-grid__emoji">${opt.emoji}</span>
      <span class="quiz-grid__label">${opt.label}</span>
    </button>`;
  });
  html += '</div>';
  html += `<button class="btn-primary btn-next${selected.length > 0 ? ' visible' : ''}" id="btnGridNext">Volgende →</button>`;
  return html;
}

function wireGrid(q) {
  if (!answers[q.id]) answers[q.id] = [];
  const items = container.querySelectorAll('.quiz-grid__item');
  const btnNext = document.getElementById('btnGridNext');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.dataset.index);
      const sel = answers[q.id];
      const pos = sel.indexOf(idx);

      if (pos >= 0) {
        sel.splice(pos, 1);
      } else if (sel.length < q.maxSelect) {
        sel.push(idx);
      }

      items.forEach((it, i) => {
        it.classList.toggle('selected', sel.includes(i));
        it.classList.toggle('disabled', !sel.includes(i) && sel.length >= q.maxSelect);
      });

      btnNext.classList.toggle('visible', sel.length > 0);
    });
  });

  btnNext.addEventListener('click', () => {
    if (answers[q.id].length > 0) advance();
  });
}

function renderSlider(q) {
  const val = answers[q.id] !== undefined ? answers[q.id] : 0.5;
  const emojis = ['😌', '😊', '😄', '😆', '🤪', '🔥'];
  const emojiIdx = Math.min(Math.floor(val * emojis.length), emojis.length - 1);

  return `<div class="quiz-slider">
    <div class="quiz-slider__value" id="sliderEmoji">${emojis[emojiIdx]}</div>
    <div class="quiz-slider__track">
      <input type="range" class="quiz-slider__input" id="sliderInput" min="0" max="100" value="${Math.round(val * 100)}">
    </div>
    <div class="quiz-slider__labels">
      <span>${q.min.label}</span>
      <span>${q.max.label}</span>
    </div>
  </div>
  <button class="btn-primary btn-next visible" id="btnSliderNext">Volgende →</button>`;
}

function wireSlider(q) {
  const input = document.getElementById('sliderInput');
  const emoji = document.getElementById('sliderEmoji');
  const btnNext = document.getElementById('btnSliderNext');
  const emojis = ['😌', '😊', '😄', '😆', '🤪', '🔥'];

  answers[q.id] = input.value / 100;

  input.addEventListener('input', () => {
    const val = input.value / 100;
    answers[q.id] = val;
    const idx = Math.min(Math.floor(val * emojis.length), emojis.length - 1);
    emoji.textContent = emojis[idx];
  });

  btnNext.addEventListener('click', advance);
}

function renderSingle(q) {
  const selected = answers[q.id];
  let html = '<div class="quiz-options">';
  q.options.forEach((opt, i) => {
    html += `<button class="quiz-option${selected === i ? ' selected' : ''}" data-index="${i}">
      <span class="quiz-option__emoji">${opt.emoji}</span>
      <span class="quiz-option__label">${opt.label}</span>
    </button>`;
  });
  html += '</div>';
  return html;
}

function renderText(q) {
  const val = answers[q.id] || '';
  return `<div class="quiz-text">
    <input type="text" class="quiz-text__input" id="textInput" placeholder="${q.placeholder || ''}" value="${val}" maxlength="80" autocomplete="off">
  </div>
  <button class="btn-primary btn-next visible" id="btnTextNext">Volgende →</button>
  <button class="btn-link" id="btnTextSkip">Overslaan</button>`;
}

function wireText(q) {
  const input = document.getElementById('textInput');
  const btnNext = document.getElementById('btnTextNext');
  const btnSkip = document.getElementById('btnTextSkip');

  input.focus();

  input.addEventListener('input', () => {
    answers[q.id] = input.value.trim();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') advance();
  });

  btnNext.addEventListener('click', () => {
    answers[q.id] = input.value.trim();
    advance();
  });

  btnSkip.addEventListener('click', () => {
    answers[q.id] = '';
    advance();
  });
}

function wireSingle(q) {
  const options = container.querySelectorAll('.quiz-option');
  options.forEach(opt => {
    opt.addEventListener('click', () => {
      const idx = parseInt(opt.dataset.index);
      answers[q.id] = idx;

      options.forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');

      setTimeout(advance, 400);
    });
  });
}

function advance() {
  if (currentIndex < QUESTIONS.length - 1) {
    renderQuestion(currentIndex + 1);
  } else if (onCompleteCallback) {
    onCompleteCallback();
  }
}

btnBack.addEventListener('click', () => {
  if (currentIndex > 0) renderQuestion(currentIndex - 1);
});
