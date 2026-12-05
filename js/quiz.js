let currentIndex = 0;
let answers = {};
let onCompleteCallback = null;

export function startQuiz() {
  currentIndex = 0;
  answers = {};
}

export function getAnswers() {
  return { ...answers };
}

export function setOnComplete(cb) {
  onCompleteCallback = cb;
}
