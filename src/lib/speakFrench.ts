/**
 * Text-to-speech for French using the Web Speech API.
 * Picks a French voice when available so the phrase is spoken with a French accent.
 */
const FRENCH_LANG = 'fr-FR'

let frenchVoice: SpeechSynthesisVoice | null = null

function getVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !window.speechSynthesis) return []
  return window.speechSynthesis.getVoices()
}

function pickFrenchVoice(): SpeechSynthesisVoice | null {
  const voices = getVoices()
  const french = voices.filter((v) => v.lang === FRENCH_LANG || v.lang.startsWith('fr'))
  return french[0] ?? voices.find((v) => v.lang.startsWith('fr')) ?? null
}

export function isSpeakSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speakFrench(text: string): void {
  if (!text.trim() || !isSpeakSupported()) return

  const synth = window.speechSynthesis
  synth.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = FRENCH_LANG
  utterance.rate = 0.9
  utterance.volume = 1

  if (!frenchVoice) frenchVoice = pickFrenchVoice()
  if (frenchVoice) utterance.voice = frenchVoice

  synth.speak(utterance)
}

export function stopSpeaking(): void {
  if (isSpeakSupported()) window.speechSynthesis.cancel()
}

// Voices load asynchronously in Chrome; refresh when they become available
if (typeof window !== 'undefined') {
  window.speechSynthesis?.getVoices()
  window.speechSynthesis?.addEventListener?.('voiceschanged', () => {
    if (!frenchVoice) frenchVoice = pickFrenchVoice()
  })
}
