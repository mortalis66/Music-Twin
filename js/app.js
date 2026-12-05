import { startQuiz, getAnswers, setOnComplete } from './quiz.js';
import { showResults } from './results.js';
import { initFirebase } from './firebase.js';

initFirebase();

const screens = document.querySelectorAll('.screen');

export function showScreen(id) {
  screens.forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
}

function handleQuizComplete() {
  const answers = getAnswers();
  if (Object.keys(answers).length < 8) return;
  showResults(answers);
  showScreen('screen-results');
}

document.getElementById('btnStart').addEventListener('click', () => {
  startQuiz();
  showScreen('screen-quiz');
});

setOnComplete(handleQuizComplete);
