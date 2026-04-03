import { getCardsForLesson } from '../data/curriculum'
import type { CardState } from '../lib/srs'
import './LessonList.css'

type Props = {
  lessons: { id: string; title: string; description: string; order: number }[]
  cardStates: Map<string, CardState>
  onStartPractice: (lessonId: string | null) => void
  onOpenConversation: () => void
  onOpenAdvancedConversation: () => void
  dueToday: number
}

export function LessonList({ lessons: lessonList, cardStates, onStartPractice, onOpenConversation, onOpenAdvancedConversation, dueToday }: Props) {
  return (
    <div className="lesson-list">
      <button
        type="button"
        className="lesson-card conversation-cta"
        onClick={onOpenConversation}
      >
        <span className="lesson-card-title">Top 250 — Conversation & pronunciation</span>
        <span className="lesson-card-desc">Master essential phrases with microphone feedback</span>
        <span className="lesson-card-meta">250 phrases</span>
      </button>

      <button
        type="button"
        className="lesson-card conversation-cta advanced-cta"
        onClick={onOpenAdvancedConversation}
      >
        <span className="lesson-card-title">Advanced 250 — Conversation & pronunciation</span>
        <span className="lesson-card-desc">Complex grammar, idioms & formal French with same mic & speaker</span>
        <span className="lesson-card-meta">250 advanced phrases</span>
      </button>

      {dueToday > 0 && (
        <button
          type="button"
          className="lesson-card review-cta"
          onClick={() => onStartPractice(null)}
        >
          <span className="lesson-card-title">Review due</span>
          <span className="lesson-card-desc">{dueToday} cards ready for review</span>
        </button>
      )}

      <h2 className="section-title">Flashcard lessons</h2>
      {lessonList
        .slice()
        .sort((a, b) => a.order - b.order)
        .map((lesson) => {
          const lessonCards = getCardsForLesson(lesson.id)
          const learned = lessonCards.filter((c) => cardStates.has(c.id)).length
          return (
            <button
              key={lesson.id}
              type="button"
              className="lesson-card"
              onClick={() => onStartPractice(lesson.id)}
            >
              <span className="lesson-card-title">{lesson.title}</span>
              <span className="lesson-card-desc">{lesson.description}</span>
              <span className="lesson-card-meta">
                {learned} / {lessonCards.length} learned
              </span>
            </button>
          )
        })}
    </div>
  )
}
