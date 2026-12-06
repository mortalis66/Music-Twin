import { startQuiz, getAnswers, setOnComplete } from './quiz.js';
import { showResults, trackEvent } from './results.js';
import { initFirebase, getGlobalCount, incrementGlobalCount, isAvailable } from './firebase.js';
import { QUESTIONS, PERSONALITY_TYPES } from './data.js';

initFirebase();

const screens = document.querySelectorAll('.screen');
let challengeType = null;

export function showScreen(id) {
  screens.forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
  window.scrollTo(0, 0);
}

export function getChallengeType() {
  return challengeType;
}

function detectChallenge() {
  const hash = location.hash;
  const match = hash.match(/^#match-(.+)$/);
  if (!match) return;

  const typeId = match[1];
  const friendType = PERSONALITY_TYPES.find(t => t.id === typeId);
  if (!friendType) return;

  challengeType = friendType;

  const banner = document.getElementById('challengeBanner');
  const subtitle = document.getElementById('welcomeSubtitle');
  const btn = document.getElementById('btnStart');

  banner.innerHTML = `
    <span class="challenge__emoji">${friendType.emoji}</span>
    <span class="challenge__text">Je bent gedared door <strong style="color:${friendType.color}">${friendType.name}</strong></span>
  `;
  banner.classList.remove('hidden');
  subtitle.textContent = 'Doe de vibe check en kijk of jullie matchen!';
  btn.innerHTML = '<span>Accept the dare</span><span class="btn-arrow" aria-hidden="true">→</span>';
}

async function updateCounter() {
  const el = document.getElementById('welcomeCounter');
  if (!el) return;

  let count = null;
  if (isAvailable()) {
    count = await getGlobalCount();
  }
  if (count === null) {
    count = parseInt(localStorage.getItem('mt_count') || '0', 10);
  }

  if (count > 3) {
    el.textContent = `${count.toLocaleString('nl-NL')} people deden al de vibe check`;
    el.classList.remove('hidden');
  }
}

async function incrementCounter() {
  const local = parseInt(localStorage.getItem('mt_count') || '0', 10) + 1;
  localStorage.setItem('mt_count', String(local));

  if (isAvailable()) {
    await incrementGlobalCount();
  }
}

function handleQuizComplete() {
  const answers = getAnswers();
  const scoredCount = QUESTIONS.filter(q => q.scored !== false).length;
  const scoredAnswers = QUESTIONS.filter(q => q.scored !== false && answers[q.id] !== undefined).length;
  if (scoredAnswers < scoredCount) return;
  incrementCounter();
  showResults(answers, challengeType);
  showScreen('screen-results');
}

detectChallenge();
updateCounter();

document.getElementById('btnStart').addEventListener('click', () => {
  trackEvent('quiz_start', { has_challenge: !!challengeType });
  startQuiz();
  showScreen('screen-quiz');
});

setOnComplete(handleQuizComplete);

window.onerror = () => {};
window.onunhandledrejection = (e) => e.preventDefault();
