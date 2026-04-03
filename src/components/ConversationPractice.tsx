import { useState, useRef, useCallback } from 'react'
import type { ConversationPhrase } from '../data/conversationPhrases'
import { checkPronunciation, getSpeechRecognition, isSpeechRecognitionSupported } from '../lib/pronunciation'
import { SpeakerButton } from './SpeakerButton'
import './ConversationPractice.css'

type Props = {
  phrases: ConversationPhrase[]
  title?: string
  onExit: () => void
}

type Feedback =
  | { type: 'success'; score: number }
  | { type: 'retry'; heard: string; score: number }
  | { type: 'error'; message: string }
  | null

export function ConversationPractice({ phrases, title, onExit }: Props) {
  const [index, setIndex] = useState(0)
  const [listening, setListening] = useState(false)
  const [feedback, setFeedback] = useState<Feedback>(null)
  const recognitionRef = useRef<SpeechRecognition | null>(null)

  const phrase = phrases[index]
  const supported = isSpeechRecognitionSupported()
  const hasSecureContext = typeof window !== 'undefined' && (window.isSecureContext ?? (location?.protocol === 'https:' || location?.hostname === 'localhost' || location?.hostname === '127.0.0.1'))
  const hasMediaDevices = typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia

  const startListening = useCallback(async () => {
    if (!phrase || !supported) return
    const Recognition = getSpeechRecognition()
    if (!Recognition) return

    setFeedback(null)
    setListening(true)

    try {
      // Request microphone permission first (required in many browsers)
      if (!navigator.mediaDevices?.getUserMedia) {
        setListening(false)
        setFeedback({ type: 'error', message: 'Microphone API not available. Use Chrome or Edge on HTTPS or localhost.' })
        return
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.getTracks().forEach((t) => t.stop())
    } catch (err) {
      setListening(false)
      const msg = err instanceof Error ? err.message : String(err)
      if (msg.includes('Permission') || msg.includes('denied') || msg.includes('NotAllowed')) {
        setFeedback({ type: 'error', message: 'Microphone access denied. Allow the site to use your mic in browser settings.' })
      } else {
        setFeedback({ type: 'error', message: 'Could not access microphone. Use HTTPS or localhost and allow mic access.' })
      }
      return
    }

    const recognition = new Recognition()
    recognition.lang = 'fr-FR'
    recognition.continuous = false
    recognition.interimResults = true
    recognition.maxAlternatives = 3

    const handleResult = (e: Event) => {
      const results = (e as SpeechRecognitionEvent).results
      if (!results.length) return
      // Use last result (final) when available
      const last = results[results.length - 1]
      const firstAlt = last[0]
      const transcript = (firstAlt?.transcript ?? '').trim()
      if (!transcript) return
      const { match, heard, score } = checkPronunciation(phrase.french, transcript)
      setFeedback(match ? { type: 'success', score } : { type: 'retry', heard: heard || transcript, score })
      setListening(false)
    }

    const handleError = (e: Event) => {
      const err = e as SpeechRecognitionErrorEvent
      if (err.error === 'no-speech') {
        setFeedback({ type: 'error', message: 'No speech detected. Try again.' })
      } else if (err.error === 'not-allowed' || err.error === 'service-not-allowed') {
        setFeedback({ type: 'error', message: 'Microphone blocked. Allow access in your browser and try again.' })
      } else if (err.error === 'network') {
        setFeedback({ type: 'error', message: 'Speech recognition needs internet. Check your connection.' })
      } else {
        setFeedback({ type: 'error', message: `Error: ${err.error}. Try again.` })
      }
      setListening(false)
    }

    const handleEnd = () => {
      setListening(false)
      recognitionRef.current = null
    }

    recognition.addEventListener('result', handleResult)
    recognition.addEventListener('error', handleError)
    recognition.addEventListener('end', handleEnd)

    recognitionRef.current = recognition
    try {
      recognition.start()
    } catch (err) {
      setListening(false)
      recognitionRef.current = null
      setFeedback({ type: 'error', message: 'Could not start recognition. Try again or use Chrome/Edge.' })
    }
  }, [phrase, supported])

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort()
      recognitionRef.current = null
    }
    setListening(false)
  }, [])

  const nextPhrase = () => {
    setFeedback(null)
    setIndex((i) => (i + 1) % phrases.length)
  }

  const prevPhrase = () => {
    setFeedback(null)
    setIndex((i) => (i - 1 + phrases.length) % phrases.length)
  }

  if (!phrase) return null

  return (
    <div className="conversation-practice">
      <div className="conversation-header">
        <button type="button" className="btn ghost" onClick={onExit}>
          ← Exit
        </button>
        {title && <span className="conversation-title">{title}</span>}
        <span className="conversation-count">
          {index + 1} / {phrases.length}
        </span>
      </div>

      <div className="conversation-card">
        <p className="conversation-prompt">Say this in French</p>
        <p className="conversation-english">{phrase.english}</p>
        <div className="conversation-french-row">
          <p className="conversation-french">{phrase.french}</p>
          <SpeakerButton text={phrase.french} label="Listen to pronunciation" />
        </div>
      </div>

      {!hasSecureContext ? (
        <p className="conversation-unsupported">
          Microphone requires a secure connection. Open this site over <strong>HTTPS</strong> or run it at <strong>localhost</strong>.
        </p>
      ) : !supported ? (
        <p className="conversation-unsupported">
          Pronunciation check is not supported in this browser. Try Chrome or Edge on desktop.
        </p>
      ) : !hasMediaDevices ? (
        <p className="conversation-unsupported">
          Microphone API not available. Use Chrome or Edge and ensure you are on HTTPS or localhost.
        </p>
      ) : (
        <>
          <div className="conversation-mic">
            <button
              type="button"
              className={`mic-btn ${listening ? 'listening' : ''}`}
              onClick={listening ? stopListening : startListening}
              disabled={!phrase}
              title={listening ? 'Stop listening' : 'Speak and check pronunciation'}
            >
              <MicIcon listening={listening} />
              <span>{listening ? 'Listening...' : 'Speak & check'}</span>
            </button>
            <p className="mic-hint">First time? Your browser will ask for microphone access.</p>
          </div>

          {feedback && (
            <div className={`conversation-feedback ${feedback.type}`}>
              {feedback.type === 'success' && (
                <>
                  <span className="feedback-icon">✓</span>
                  <span>Great pronunciation!</span>
                  <PronunciationScore score={feedback.score} />
                </>
              )}
              {feedback.type === 'retry' && (
                <>
                  <span className="feedback-icon">↻</span>
                  <span>We heard: &ldquo;{feedback.heard}&rdquo;</span>
                  <PronunciationScore score={feedback.score} />
                  <span className="feedback-hint">Try again to improve your accent, or move to the next phrase.</span>
                </>
              )}
              {feedback.type === 'error' && (
                <>
                  <span className="feedback-icon">!</span>
                  <span>{feedback.message}</span>
                </>
              )}
            </div>
          )}
        </>
      )}

      <div className="conversation-nav">
        <button type="button" className="btn secondary" onClick={prevPhrase}>
          Previous
        </button>
        <button type="button" className="btn primary" onClick={nextPhrase}>
          Next phrase
        </button>
      </div>
    </div>
  )
}

function PronunciationScore({ score }: { score: number }) {
  const tier =
    score >= 90 ? 'excellent' : score >= 75 ? 'good' : score >= 55 ? 'ok' : 'keep-practicing'
  const labels: Record<string, string> = {
    excellent: 'Excellent accent!',
    good: 'Good — small tweaks will get you closer.',
    ok: 'Keep practicing pronunciation and rhythm.',
    'keep-practicing': 'Listen to the speaker, then try again.',
  }
  return (
    <div className="pronunciation-score">
      <div className="score-bar-wrap">
        <div className="score-bar" style={{ width: `${score}%` }} data-tier={tier} />
      </div>
      <div className="score-value">{score}% match</div>
      <p className="score-tip">{labels[tier]}</p>
    </div>
  )
}

function MicIcon({ listening }: { listening: boolean }) {
  return (
    <svg
      className="mic-icon"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="22" />
      {listening && (
        <animate
          attributeName="opacity"
          values="1;0.5;1"
          dur="1s"
          repeatCount="indefinite"
        />
      )}
    </svg>
  )
}
