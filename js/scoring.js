import { QUESTIONS, PERSONALITY_TYPES, DIMENSIONS } from './data.js';

export function calculateVector(answers) {
  const vector = new Array(DIMENSIONS.length).fill(0);
  const counts = new Array(DIMENSIONS.length).fill(0);

  QUESTIONS.forEach(q => {
    if (q.scored === false) return;
    const answer = answers[q.id];
    if (answer === undefined || answer === null) return;

    const dimIdx = DIMENSIONS.indexOf(q.dimension);
    if (dimIdx === -1) return;

    let val = 0;
    if (q.type === 'grid') {
      const selected = Array.isArray(answer) ? answer : [answer];
      const avgValue = selected.length > 0
        ? selected.reduce((sum, idx) => sum + q.options[idx].value, 0) / selected.length
        : 0;
      const diversity = Math.min(selected.length / 3, 1);
      val = (avgValue + diversity) / 2;
    } else if (q.type === 'slider') {
      val = typeof answer === 'number' ? Math.max(0, Math.min(1, answer)) : 0;
    } else {
      const opt = q.options[answer];
      val = opt ? opt.value : 0;
    }

    vector[dimIdx] += val;
    counts[dimIdx]++;
  });

  for (let i = 0; i < vector.length; i++) {
    if (counts[i] > 0) vector[i] /= counts[i];
  }

  return vector;
}

export function determineType(vector) {
  let bestType = PERSONALITY_TYPES[0];
  let bestSim = -1;

  for (const type of PERSONALITY_TYPES) {
    const sim = cosineSimilarity(vector, type.centroid);
    if (sim > bestSim) {
      bestSim = sim;
      bestType = type;
    }
  }

  return bestType;
}

export function cosineSimilarity(a, b) {
  if (a.length !== b.length || a.length === 0) return 0;

  let dot = 0;
  let magA = 0;
  let magB = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }

  magA = Math.sqrt(magA);
  magB = Math.sqrt(magB);

  if (magA === 0 || magB === 0) return 0;

  return dot / (magA * magB);
}
