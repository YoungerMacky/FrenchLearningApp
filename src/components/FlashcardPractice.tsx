import { useState } from 'react'
import type { Card } from '../data/curriculum'
import type { ReviewRating } from '../lib/srs'
import { getLesson } from '../data/curriculum'
import { SpeakerButton } from './SpeakerButton'
import './FlashcardPractice.css'

type Props = {
  cards: Card[]
  onReview: (cardId: string, rating: ReviewRating) => void
  onExit: () => void
  lessonId: string | null
}

export function FlashcardPractice({ cards, onReview, onExit, lessonId }: Props) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  if (cards.length === 0) {
    return (
      <div className="flashcard-practice empty">
        <p>No cards to review right now. Come back later or start a new lesson.</p>
        <button type="button" className="btn primary" onClick={onExit}>
          Back to lessons
        </button>
      </div>
    )
  }

  const card = cards[index]
  const lesson = lessonId ? getLesson(lessonId) : null
  const isLast = index === cards.length - 1

  const handleRate = (rating: ReviewRating) => {
    onReview(card.id, rating)
    setFlipped(false)
    if (isLast) {
      onExit()
    } else {
      setIndex((i) => i + 1)
    }
  }

  return (
    <div className="flashcard-practice">
      <div className="practice-header">
        <button type="button" className="btn ghost" onClick={onExit}>
          ← Exit
        </button>
        {lesson && <span className="practice-lesson">{lesson.title}</span>}
        <span className="practice-count">
          {index + 1} / {cards.length}
        </span>
      </div>

      <button
        type="button"
        className="flashcard"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
      >
        <div className={`flashcard-inner ${flipped ? 'flipped' : ''}`}>
          <div className="flashcard-front">
            <p className="flashcard-prompt">French</p>
            <div className="flashcard-french-row">
              <p className="flashcard-french">{card.french}</p>
              <SpeakerButton text={card.french} label="Listen to pronunciation" />
            </div>
            <p className="flashcard-tap">Tap to reveal</p>
          </div>
          <div className="flashcard-back">
            <p className="flashcard-prompt">English</p>
            <p className="flashcard-english">{card.english}</p>
            {card.hint && <p className="flashcard-hint">{card.hint}</p>}
            <div className="flashcard-speaker-row">
              <SpeakerButton text={card.french} label="Listen again" />
              <span className="flashcard-speaker-label">Listen again</span>
            </div>
          </div>
        </div>
      </button>

      {flipped && (
        <div className="rating-buttons">
          <button
            type="button"
            className="rating again"
            onClick={() => handleRate('again')}
          >
            Again
          </button>
          <button
            type="button"
            className="rating good"
            onClick={() => handleRate('good')}
          >
            Good
          </button>
          <button
            type="button"
            className="rating easy"
            onClick={() => handleRate('easy')}
          >
            Easy
          </button>
        </div>
      )}
    </div>
  )
}
