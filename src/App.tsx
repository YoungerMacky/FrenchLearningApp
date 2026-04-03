import { useState, useMemo } from 'react'
import { lessons, cards, getCardsForLesson, type Card } from './data/curriculum'
import {
  loadCardStates,
  recordReview,
  getNextReviewCards,
  getProgress,
  type ReviewRating,
  type CardState,
} from './lib/srs'
import { LessonList } from './components/LessonList'
import { FlashcardPractice } from './components/FlashcardPractice'
import { ConversationPractice } from './components/ConversationPractice'
import { ProgressBar } from './components/ProgressBar'
import { conversationPhrases } from './data/conversationPhrases'
import { advancedPhrases } from './data/advancedPhrases'
import './App.css'

type View = 'home' | 'practice' | 'conversation'
type ConversationSource = 'basic' | 'advanced'

export default function App() {
  const [view, setView] = useState<View>('home')
  const [practiceLessonId, setPracticeLessonId] = useState<string | null>(null)
  const [conversationSource, setConversationSource] = useState<ConversationSource>('basic')
  const [cardStates, setCardStates] = useState<Map<string, CardState>>(loadCardStates)

  const progress = useMemo(() => getProgress(cardStates, cards.length), [cardStates])

  const practiceCardIds = useMemo(() => {
    if (practiceLessonId) {
      return getCardsForLesson(practiceLessonId).map((c) => c.id)
    }
    return cards.map((c) => c.id)
  }, [practiceLessonId])

  const dueCardIds = useMemo(
    () => getNextReviewCards(practiceCardIds, cardStates),
    [practiceCardIds, cardStates]
  )

  const dueCards: Card[] = useMemo(() => {
    const set = new Set(dueCardIds)
    return cards.filter((c) => set.has(c.id))
  }, [dueCardIds])

  const handleStartPractice = (lessonId: string | null) => {
    setPracticeLessonId(lessonId)
    setView('practice')
  }

  const handleReview = (cardId: string, rating: ReviewRating) => {
    setCardStates((prev) => recordReview(cardId, rating, prev))
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">Français Efficace</h1>
        <p className="tagline">Learn French with spaced repetition</p>
        <ProgressBar
          learned={progress.learned}
          total={cards.length}
          dueToday={progress.dueToday}
        />
      </header>

      <main className="main">
        {view === 'home' && (
          <LessonList
            lessons={lessons}
            cardStates={cardStates}
            onStartPractice={handleStartPractice}
            onOpenConversation={() => {
              setConversationSource('basic')
              setView('conversation')
            }}
            onOpenAdvancedConversation={() => {
              setConversationSource('advanced')
              setView('conversation')
            }}
            dueToday={progress.dueToday}
          />
        )}

        {view === 'practice' && (
          <FlashcardPractice
            cards={dueCards.length > 0 ? dueCards : cards.filter((c) => practiceCardIds.includes(c.id))}
            onReview={handleReview}
            onExit={() => setView('home')}
            lessonId={practiceLessonId}
          />
        )}

        {view === 'conversation' && (
          <ConversationPractice
            phrases={conversationSource === 'advanced' ? advancedPhrases : conversationPhrases}
            title={conversationSource === 'advanced' ? 'Advanced 250' : undefined}
            onExit={() => setView('home')}
          />
        )}
      </main>
    </div>
  )
}
