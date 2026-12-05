import { startQuiz, getAnswers, setOnComplete } from './quiz.js';
import { showResults } from './results.js';
import { initFirebase } from './firebase.js';
import { QUESTIONS } from './data.js';

initFirebase();

const screens = document.querySelectorAll('.screen');

export function showScreen(id) {
  screens.forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
  window.scrollTo(0, 0);
}

function handleQuizComplete() {
  const answers = getAnswers();
  const scoredCount = QUESTIONS.filter(q => q.scored !== false).length;
  const scoredAnswers = QUESTIONS.filter(q => q.scored !== false && answers[q.id] !== undefined).length;
  if (scoredAnswers < scoredCount) return;
  showResults(answers);
  showScreen('screen-results');
}

document.getElementById('btnStart').addEventListener('click', () => {
  startQuiz();
  showScreen('screen-quiz');
});

setOnComplete(handleQuizComplete);

window.onerror = () => {};
window.onunhandledrejection = (e) => e.preventDefault();
