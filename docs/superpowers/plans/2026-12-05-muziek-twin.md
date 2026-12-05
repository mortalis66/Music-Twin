# MuziekTwin Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a viral music personality quiz web app that instantly reveals your musical personality type and matches you with your "twin" as the user pool grows.

**Architecture:** Single-page vanilla JS app with 4 screens (welcome → quiz → results → share). Pure functions handle scoring and matching. Firebase Firestore is progressive enhancement: the app works fully as a standalone personality quiz, Firebase adds persistent twin matching. All state lives in memory during the quiz; only the final vector + type are persisted.

**Tech Stack:** HTML5, CSS3 (custom properties, Grid, Flexbox), vanilla ES modules, HTML Canvas for share cards, Firebase Firestore client SDK (CDN).

**Spec:** `/home/user/AI-voor-zzp-ers-/docs/superpowers/specs/2026-12-05-muziek-twin-design.md`

## Global Constraints

- Vanilla JS only — no frameworks, no build tools, no npm
- Mobile-first responsive: works on all modern mobile browsers
- ES modules (`type="module"`) for code organization
- Dutch language throughout the UI
- Max 2 minutes to complete the quiz (8 questions)
- GDPR compliant: no email, no tracking, optional city/country only
- Firebase is optional — app must work fully without it

## Review Focus

1. **Incomplete quiz submission:** User refreshes or navigates away mid-quiz — the results screen must never render with missing answers. Guard `showResults()` against `getAnswers()` returning fewer than 8 entries.
2. **Canvas text clipping on small screens:** Share card renders at fixed resolution (1080px wide) — verify long type names and descriptions don't overflow the canvas bounds. Test with the longest type name ("De Groovemeester").
3. **Firebase unavailable:** If Firestore is unreachable, quota exceeded, or no config set, the app must show personality type results without errors or console noise. Test by loading with no Firebase config.
4. **Cosine similarity zero vector:** `cosineSimilarity([0,0,...],[x,x,...])` must return `0`, not `NaN`. Test explicitly.
5. **Web Share API absent:** Desktop browsers don't support file sharing — `downloadCard()` must always work as fallback. Test by calling `shareResult()` on a desktop browser.

---

### Task 1: Project Scaffold + Landing Screen

**Files:**
- Create: `index.html`
- Create: `css/style.css`
- Create: `js/app.js`

**Interfaces:**
- Produces: `showScreen(screenId: string): void` — switches visible screen by toggling `.active` class
- Produces: HTML sections with IDs `screen-welcome`, `screen-quiz`, `screen-results`, `screen-share`

- [ ] **Step 1:** Create `index.html` with 4 `<section class="screen">` elements (welcome, quiz, results, share). Welcome screen: "MuziekTwin" logo, tagline "Vind je muzikale zielsverwant", animated subtitle, start button "Start de quiz →". Include `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, `lang="nl"`, Open Graph tags (title: "MuziekTwin — Vind je muzikale zielsverwant"), inline SVG favicon (music note). Load `css/style.css` and `js/app.js` (type=module).

- [ ] **Step 2:** Create `css/style.css` with custom properties: `--bg: #0a0a0a`, `--surface: #1a1a2e`, `--primary: #e040fb` (neon purple — distinct from Spotify green), `--primary-glow: rgba(224,64,251,0.3)`, `--accent: #00e5ff`, `--text: #ffffff`, `--text-muted: #9e9e9e`. Base styles: font-family system-ui, box-sizing border-box, `.screen { display:none } .screen.active { display:flex }`, container max-width 480px centered padding 0 24px. Welcome screen: centered column layout, gradient background (radial from `--primary-glow`), logo with text-shadow glow, button with gradient and hover/active states.

- [ ] **Step 3:** Create `js/app.js` as ES module. `showScreen(id)` removes `.active` from all `.screen`, adds to `document.getElementById(id)`. Wire start button click → `showScreen('screen-quiz')`. Export `showScreen`.

- [ ] **Step 4:** Open in browser, verify: welcome screen shows centered on mobile viewport (375px), start button transitions to empty quiz section, gradient renders.

- [ ] **Step 5:** Commit: `feat: project scaffold with landing screen`

---

### Task 2: Quiz Data + Scoring Engine

**Files:**
- Create: `js/data.js`
- Create: `js/scoring.js`
- Create: `tests/scoring.test.html`

**Interfaces:**
- Produces: `QUESTIONS: Question[]` from `data.js` — `{id: string, text: string, type: 'grid'|'slider'|'single', options: {label: string, emoji: string, value: number}[], dimension: string}`
- Produces: `PERSONALITY_TYPES: PersonalityType[]` from `data.js` — `{id: string, name: string, emoji: string, description: string, traits: string[], color: string, centroid: number[]}`
- Produces: `DIMENSIONS: string[]` from `data.js` — `['genre_diversity','energy','discovery','era','time_of_day','depth','live','guilty_pleasure']`
- Produces: `calculateVector(answers: Record<string,any>): number[]` from `scoring.js`
- Produces: `determineType(vector: number[]): PersonalityType` from `scoring.js`
- Produces: `cosineSimilarity(a: number[], b: number[]): number` from `scoring.js`

- [ ] **Step 1:** Create `tests/scoring.test.html` — minimal HTML that imports `scoring.js` and `data.js` as modules, runs assertions, prints results. Tests:
  - `calculateVector` with all-first-option answers returns a valid 8-element array with values in [0,1]
  - `determineType` with a vector matching De Nachtuil's centroid returns De Nachtuil
  - `cosineSimilarity([1,0,0],[1,0,0])` === `1.0`
  - `cosineSimilarity([1,0,0],[0,1,0])` === `0.0`
  - `cosineSimilarity([0,0,0],[1,1,1])` === `0` (not NaN)
  - `QUESTIONS.length` === `8`
  - `PERSONALITY_TYPES.length` === `12`
  - Every type's `centroid.length` === `8`

- [ ] **Step 2:** Open test file, verify all tests fail.

- [ ] **Step 3:** Create `js/data.js` with `QUESTIONS` (8 questions per spec), `PERSONALITY_TYPES` (12 types), and `DIMENSIONS`. Questions:
  1. `genres` (grid, pick max 3): Pop, Rock, Hiphop, R&B, Electronic, Indie, Metal, Jazz, Klassiek, Latin, Reggaeton, Country, Funk/Soul, Singer-songwriter, Hardstyle
  2. `energy` (slider 0-1): Chill → Wild
  3. `discovery` (single): Playlists / Vrienden / Radio / Algoritme
  4. `era` (single): 60s-70s / 80s-90s / 2000s / 2010s / Nu
  5. `time_of_day` (single): Ochtend / Onderweg / Avond / Nacht
  6. `depth` (slider 0-1): Casual → Obsessief
  7. `live` (single): Nooit / Af en toe / Vaak / Elk weekend
  8. `guilty_pleasure` (single): Schlager / K-pop / Musical / Hardstyle / Guilty-free
  
  12 types with centroids, colors, and 3 traits each.

- [ ] **Step 4:** Create `js/scoring.js`:
  - `calculateVector(answers)`: for each dimension, maps the answer to a 0-1 value. Grid question (genres): diversity = selected.length / 3, genre mapping averages the genre-specific weights. Returns `number[8]`.
  - `determineType(vector)`: iterates `PERSONALITY_TYPES`, returns the one with highest `cosineSimilarity(vector, type.centroid)`.
  - `cosineSimilarity(a, b)`: `dot / (magA * magB)`, returns 0 if either magnitude is 0.

- [ ] **Step 5:** Open test file, verify all tests pass.

- [ ] **Step 6:** Commit: `feat: quiz data model, 12 personality types, scoring engine`

---

### Task 3: Quiz Flow UI

**Files:**
- Modify: `index.html` (quiz screen markup)
- Modify: `css/style.css` (quiz component styles)
- Create: `js/quiz.js`
- Modify: `js/app.js` (wire quiz)

**Interfaces:**
- Consumes: `QUESTIONS` from `data.js`, `showScreen` from `app.js`
- Produces: `startQuiz(): void` from `quiz.js`
- Produces: `getAnswers(): Record<string, any>` from `quiz.js`
- Produces: `onQuizComplete: (answers: Record<string,any>) => void` — callback set by app.js

- [ ] **Step 1:** Create `js/quiz.js`. Internal state: `currentIndex`, `answers`. Functions:
  - `startQuiz()`: resets state, calls `renderQuestion(0)`
  - `renderQuestion(index)`: reads `QUESTIONS[index]`, renders into `#quiz-container` based on `type`. Grid: multi-select cards (max 3) with emoji + label. Slider: styled range with labeled endpoints. Single: stacked option buttons. Shows progress bar and back button (hidden on first question).
  - `handleAnswer(questionId, value)`: stores answer. Single/slider: auto-advances after 500ms. Grid: enables "Volgende" button when 1-3 selected.
  - `getAnswers()`: returns answers object.

- [ ] **Step 2:** Add quiz CSS: `.quiz-progress` (thin bar at top, `--primary` fill, width transitions), `.quiz-grid` (3-column grid, cards with border glow on select), `.quiz-slider` (custom range with gradient track, thumb styled as circle with glow), `.quiz-options` (full-width stacked buttons, selected state with `--primary` border), `.quiz-counter` ("Vraag 3/8"), slide-in animation on question change, `.btn-back` subtle link style.

- [ ] **Step 3:** Modify `js/app.js`: import `quiz.js`, start button calls `startQuiz()`, set `onQuizComplete` callback to trigger results screen.

- [ ] **Step 4:** Open in browser at mobile viewport. Complete all 8 questions: verify grid allows max 3 selections, slider is draggable, single options auto-advance, back preserves previous answers, progress bar fills, final question triggers completion callback.

- [ ] **Step 5:** Commit: `feat: interactive quiz with grid, slider, and single-select questions`

---

### Task 4: Results Screen

**Files:**
- Create: `js/results.js`
- Modify: `css/style.css` (results styling)
- Modify: `js/app.js` (wire results)

**Interfaces:**
- Consumes: `getAnswers()` from `quiz.js`, `calculateVector()` and `determineType()` from `scoring.js`, `DIMENSIONS` from `data.js`
- Produces: `showResults(answers: Record<string,any>): void` from `results.js`
- Produces: `getCurrentResult(): {type: PersonalityType, vector: number[]}` from `results.js`

- [ ] **Step 1:** Create `js/results.js`. `showResults(answers)`:
  1. Calculates vector via `calculateVector(answers)`
  2. Determines type via `determineType(vector)`
  3. Stores as module-level `currentResult`
  4. Renders into `#screen-results`: type emoji (large), type name, description, 3 trait badges, SVG radar chart (8-axis polygon from vector values, overlaid on a regular octagon grid), "Deel je resultaat →" button, "Opnieuw" link.
  `getCurrentResult()` returns `{type, vector}`.

- [ ] **Step 2:** Add CSS: `.result-card` with glassmorphism (`backdrop-filter: blur(20px)`, semi-transparent `--surface`), `.result-emoji` large (80px) with bounce-in keyframe, `.result-name` bold 28px with type's `color`, `.result-traits` horizontal flex of pill badges, `.radar-chart` SVG centered (240×240), axis labels around polygon in `--text-muted`, fill polygon in type's color at 30% opacity with solid stroke.

- [ ] **Step 3:** Modify `js/app.js`: `onQuizComplete` calls `showResults(answers)` then `showScreen('screen-results')`. Wire "Opnieuw" button to `startQuiz()` + `showScreen('screen-quiz')`.

- [ ] **Step 4:** Complete quiz in browser, verify: type appears with animation, radar chart shows correct proportions (a slider set to max should show that axis at full extent), trait badges display, buttons work.

- [ ] **Step 5:** Commit: `feat: results screen with personality type and radar chart`

---

### Task 5: Share Card Generation

**Files:**
- Create: `js/share.js`
- Modify: `js/results.js` (wire share buttons)
- Modify: `css/style.css` (share UI)

**Interfaces:**
- Consumes: `getCurrentResult()` from `results.js`
- Produces: `generateShareCard(format: 'story'|'square'): Promise<Blob>` from `share.js`
- Produces: `shareOrDownload(): Promise<void>` from `share.js`

- [ ] **Step 1:** Create `js/share.js`. `generateShareCard(format)`:
  1. Canvas size: story=1080×1920, square=1080×1080
  2. Draw: dark gradient background (#0a0a0a → #1a1a2e)
  3. Draw: "MuziekTwin" logo text top-center, small
  4. Draw: type emoji centered, large (200px)
  5. Draw: type name in bold white, 64px
  6. Draw: "Je bent..." subtitle above name
  7. Draw: description text wrapped, 28px, `--text-muted` color
  8. Draw: 3 trait badges as rounded rects with text
  9. Draw: "Vind jouw MuziekTwin" + site URL at bottom
  10. Return `canvas.toBlob('image/png')`

- [ ] **Step 2:** `shareOrDownload()`: try `navigator.share({files: [new File([blob], 'mijn-muziektwin.png')]})`. If unsupported or fails: create `<a download>` with blob URL, click it, revoke URL.

- [ ] **Step 3:** Add format toggle below share button: "Stories" / "Vierkant" pills, default "Stories". Add CSS for toggle and loading state on share button (spinner while canvas renders).

- [ ] **Step 4:** Wire share button in results screen to `shareOrDownload()`.

- [ ] **Step 5:** Test: on mobile viewport verify share triggers download (or native share if supported). Verify both formats produce clean images with no text clipping. Check "De Groovemeester" (longest name) fits.

- [ ] **Step 6:** Commit: `feat: shareable result cards for Stories and square format`

---

### Task 6: Firebase Twin Matching

**Files:**
- Create: `js/firebase.js`
- Create: `firestore.rules`
- Modify: `js/results.js` (twin display)
- Modify: `css/style.css` (twin card)

**Interfaces:**
- Consumes: `getCurrentResult()` from `results.js`, `cosineSimilarity()` from `scoring.js`
- Produces: `initFirebase(): void` from `firebase.js`
- Produces: `saveProfile(vector: number[], typeId: string, city?: string): Promise<string>` from `firebase.js`
- Produces: `findTwin(vector: number[], ownId: string): Promise<{typeId:string, city:string, similarity:number}|null>` from `firebase.js`
- Produces: `getProfileCount(): Promise<number>` from `firebase.js`

- [ ] **Step 1:** Create `firestore.rules`: `profiles` collection — allow `create` if request.resource.data has required fields (vector, typeId, createdAt) and vector is list of size 8. Allow `read` for matching. Deny update and delete.

- [ ] **Step 2:** Create `js/firebase.js`. Load Firebase v10 compat SDK from CDN (`firebase-app-compat.js` + `firebase-firestore-compat.js`). Module state: `db = null`, `available = false`. Config: read from `window.FIREBASE_CONFIG` or inline placeholder (makes deployment config easy).
  - `initFirebase()`: try init, set `available = true`. On any error, `available = false` silently.
  - `saveProfile(vector, typeId, city)`: if `!available` return null. Add doc to `profiles` with `{vector, typeId, city: city||'', createdAt: serverTimestamp()}`. Return doc ID.
  - `findTwin(vector, ownId)`: if `!available` return null. Query `profiles` ordered by `createdAt` desc, limit 500. Compute `cosineSimilarity` against each (skip own ID). Return best match if similarity > 0.5, else null.
  - `getProfileCount()`: if `!available` return 0. Use collection count aggregation or fallback to snapshot size.

- [ ] **Step 3:** Modify `js/results.js`: after rendering type, show twin section. Add optional city input ("In welke stad luister jij?" — small text field, placeholder "Optioneel"). On "Vind je Twin" click or auto after 2s: call `saveProfile()`, then `findTwin()`. Display states:
  - Loading: pulsing animation "Je twin zoeken..."
  - Found: twin card with match emoji, type name, city, similarity percentage
  - Not found / <100 profiles: "Je twin wordt gezocht... {count} muziekliefhebbers doen al mee. Deel dit om je twin sneller te vinden!"
  - Firebase unavailable: skip twin section entirely, show only share CTA

- [ ] **Step 4:** Add CSS: `.twin-card` with animated gradient border (conic-gradient rotating), match percentage large and bold, twin type emoji, city in `--text-muted`. `.twin-searching` with pulse animation. `.city-input` minimal styled text input.

- [ ] **Step 5:** Test without Firebase config: verify no errors, twin section hidden, app works fully. Test with config (if available): verify save and match flow.

- [ ] **Step 6:** Commit: `feat: Firebase twin matching with graceful degradation`

---

### Task 7: Polish + Performance

**Files:**
- Modify: `index.html` (meta, preconnect, noscript)
- Modify: `css/style.css` (animations, transitions, touch)
- Modify: `js/app.js` (screen transitions, error handling)

**Interfaces:**
- Consumes: all previous modules
- Produces: production-ready app

- [ ] **Step 1:** Complete `index.html` meta: og:image (placeholder URL), og:url, Twitter card meta, `<noscript>` message, `<link rel="preconnect">` for Firebase CDN. Add page title "MuziekTwin — Vind je muzikale zielsverwant".

- [ ] **Step 2:** Add screen transition animations in CSS: `.screen` gets `opacity: 0; transform: translateY(20px)` base, `.screen.active` gets `opacity: 1; transform: translateY(0)` with 300ms ease transition. Add `:active` feedback on all buttons (scale 0.96). Add focus-visible outlines for accessibility.

- [ ] **Step 3:** Add staggered reveal on results screen: emoji → name (100ms delay) → description (200ms) → traits (300ms) → radar (400ms) → CTA (500ms). Use CSS animation-delay on child elements triggered by `.screen.active`.

- [ ] **Step 4:** Add `window.onerror` and `window.onunhandledrejection` handlers in `app.js` — log to console, never show to user. Ensure Firebase failures are caught.

- [ ] **Step 5:** Full end-to-end test on mobile viewport (375×812): welcome → all 8 quiz questions → results with type + radar → share card download → verify twin section states. Check: no layout shift, all animations smooth, text readable, buttons large enough for touch (min 44px).

- [ ] **Step 6:** Commit: `feat: polish animations, meta tags, performance`
