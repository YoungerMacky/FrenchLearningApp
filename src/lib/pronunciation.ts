/**
 * Normalize French text for comparison: lowercase, trim, collapse spaces,
 * remove/ignore common punctuation, normalize apostrophes and accents
 * so we can compare user speech to expected phrase.
 */
export function normalizeForComparison(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/['’´`]/g, ' ') // treat apostrophe as space so "j'ai" and "j ai" tokenize the same
    .replace(/[«»""„]/g, '')
    .replace(/[?!.,;:–—\-]/g, '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '') // strip diacritics (é -> e) for flexible match
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Levenshtein (edit) distance between two strings.
 */
function levenshtein(a: string, b: string): number {
  const an = a.length
  const bn = b.length
  const d: number[][] = Array(an + 1)
    .fill(null)
    .map(() => Array(bn + 1).fill(0))
  for (let i = 0; i <= an; i++) d[i][0] = i
  for (let j = 0; j <= bn; j++) d[0][j] = j
  for (let i = 1; i <= an; i++) {
    for (let j = 1; j <= bn; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
    }
  }
  return d[an][bn]
}

/**
 * Character-level similarity (0–1) based on edit distance.
 */
function characterSimilarity(a: string, b: string): number {
  if (a.length === 0 && b.length === 0) return 1
  if (a.length === 0 || b.length === 0) return 0
  const dist = levenshtein(a, b)
  const maxLen = Math.max(a.length, b.length)
  return 1 - dist / maxLen
}

/**
 * Word-level similarity (0–1): fraction of expected words that appear in heard (order-insensitive).
 */
function wordSimilarity(a: string, b: string): number {
  const wordsA = a.split(' ').filter(Boolean)
  const wordsB = new Set(b.split(' ').filter(Boolean))
  if (wordsA.length === 0) return wordsB.size === 0 ? 1 : 0
  let found = 0
  for (const w of wordsA) {
    if (wordsB.has(w)) found++
  }
  return found / wordsA.length
}

/**
 * Compute pronunciation similarity score 0–100.
 * Blends character similarity (pronunciation/accuracy) with word similarity (right words).
 */
export function getPronunciationScore(expected: string, heard: string): number {
  const a = normalizeForComparison(expected)
  const b = normalizeForComparison(heard)
  if (!b) return 0
  if (a === b) return 100

  const charSim = characterSimilarity(a, b)
  const wordSim = wordSimilarity(a, b)
  // Weight: 60% character (sounds/pronunciation), 40% word (vocabulary)
  const raw = 0.6 * charSim + 0.4 * wordSim
  return Math.round(Math.min(100, Math.max(0, raw * 100)))
}

export type PronunciationResult = {
  match: boolean
  heard: string
  score: number
}

/**
 * Compare user said vs expected French.
 * Returns match, what was heard, and a 0–100 similarity score.
 */
export function checkPronunciation(expected: string, heard: string): PronunciationResult {
  const a = normalizeForComparison(expected)
  const b = normalizeForComparison(heard)
  const score = getPronunciationScore(expected, heard)
  if (!b) return { match: false, heard, score: 0 }

  // Exact match
  if (a === b) return { match: true, heard, score: 100 }

  // One contains the other (e.g. user said part of the phrase)
  if (a.includes(b) || b.includes(a)) {
    const minLen = Math.min(a.length, b.length)
    const maxLen = Math.max(a.length, b.length)
    if (minLen >= maxLen * 0.7) return { match: true, heard, score: Math.max(score, 85) }
  }

  // Word-by-word: allow small differences
  const wordsA = a.split(' ').filter(Boolean)
  const wordsB = b.split(' ').filter(Boolean)
  if (wordsA.length === 0) return { match: b.length === 0, heard, score: b.length === 0 ? 100 : 0 }

  let matches = 0
  const maxWords = Math.max(wordsA.length, wordsB.length)
  for (let i = 0; i < Math.min(wordsA.length, wordsB.length); i++) {
    if (wordsA[i] === wordsB[i]) matches++
  }
  const ratio = matches / maxWords
  if (ratio >= 0.85) return { match: true, heard, score: Math.max(score, 80) }

  return { match: false, heard, score }
}

export function isSpeechRecognitionSupported(): boolean {
  return typeof window !== 'undefined' && (
    'SpeechRecognition' in window ||
    'webkitSpeechRecognition' in window
  )
}

export function getSpeechRecognition(): (new () => SpeechRecognition) | null {
  if (typeof window === 'undefined') return null
  const Win = window as Window & { SpeechRecognition?: new () => SpeechRecognition; webkitSpeechRecognition?: new () => SpeechRecognition }
  return Win.SpeechRecognition ?? Win.webkitSpeechRecognition ?? null
}
