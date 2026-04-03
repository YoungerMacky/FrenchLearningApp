import { useState } from 'react'
import { speakFrench, stopSpeaking, isSpeakSupported } from '../lib/speakFrench'
import './SpeakerButton.css'

type Props = {
  text: string
  label?: string
  className?: string
}

export function SpeakerButton({ text, label = 'Listen', className = '' }: Props) {
  const [speaking, setSpeaking] = useState(false)

  if (!isSpeakSupported()) return null

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (speaking) {
      stopSpeaking()
      setSpeaking(false)
      return
    }
    setSpeaking(true)
    speakFrench(text)
    const end = () => {
      setSpeaking(false)
      window.speechSynthesis.removeEventListener('end', end)
    }
    window.speechSynthesis.addEventListener('end', end)
  }

  return (
    <button
      type="button"
      className={`speaker-btn ${speaking ? 'speaking' : ''} ${className}`}
      onClick={handleClick}
      title={speaking ? 'Stop' : `Listen: ${text}`}
      aria-label={speaking ? 'Stop playback' : label}
    >
      <SpeakerIcon speaking={speaking} />
    </button>
  )
}

function SpeakerIcon({ speaking }: { speaking: boolean }) {
  return (
    <svg
      className="speaker-icon"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      {speaking && (
        <animate
          attributeName="opacity"
          values="1;0.6;1"
          dur="0.8s"
          repeatCount="indefinite"
        />
      )}
    </svg>
  )
}
