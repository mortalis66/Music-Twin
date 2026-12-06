import { cosineSimilarity } from './scoring.js';

let db = null;
let available = false;

export function initFirebase() {
  try {
    const config = window.FIREBASE_CONFIG;
    if (!config || !config.apiKey) return;

    if (!window.firebase || !window.firebase.firestore) return;

    window.firebase.initializeApp(config);
    db = window.firebase.firestore();
    available = true;
  } catch (e) {
    available = false;
  }
}

export function isAvailable() {
  return available;
}

export async function saveProfile(vector, typeId, city) {
  if (!available) return null;
  try {
    const doc = await db.collection('profiles').add({
      vector,
      typeId,
      city: city || '',
      createdAt: window.firebase.firestore.FieldValue.serverTimestamp()
    });
    return doc.id;
  } catch (e) {
    return null;
  }
}

export async function findTwin(vector, ownId) {
  if (!available) return null;
  try {
    const snapshot = await db.collection('profiles')
      .orderBy('createdAt', 'desc')
      .limit(500)
      .get();

    let best = null;
    let bestSim = 0.5;

    snapshot.forEach(doc => {
      if (doc.id === ownId) return;
      const data = doc.data();
      if (!data.vector || data.vector.length !== 8) return;

      const sim = cosineSimilarity(vector, data.vector);
      if (sim > bestSim) {
        bestSim = sim;
        best = {
          typeId: data.typeId,
          city: data.city || '',
          similarity: Math.round(sim * 100)
        };
      }
    });

    return best;
  } catch (e) {
    return null;
  }
}

export async function getProfileCount() {
  if (!available) return 0;
  try {
    const snapshot = await db.collection('profiles').get();
    return snapshot.size;
  } catch (e) {
    return 0;
  }
}

export async function getGlobalCount() {
  if (!available) return null;
  try {
    const doc = await db.collection('meta').doc('counter').get();
    return doc.exists ? (doc.data().count || 0) : 0;
  } catch (e) {
    return null;
  }
}

export async function incrementGlobalCount() {
  if (!available) return null;
  try {
    const ref = db.collection('meta').doc('counter');
    await ref.set(
      { count: window.firebase.firestore.FieldValue.increment(1) },
      { merge: true }
    );
    const doc = await ref.get();
    return doc.data().count || 0;
  } catch (e) {
    return null;
  }
}
