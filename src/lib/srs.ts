export type ReviewRating = 'again' | 'good' | 'easy'

export type CardState = {
  cardId: string
  nextReviewAt: number
  intervalMinutes: number
  consecutiveCorrect: number
}

const STORAGE_KEY = 'francais-efficace-srs'

const INTERVALS: Record<ReviewRating, number> = {
  again: 1,
  good: 10,
  easy: 60,
}

export function loadCardStates(): Map<string, CardState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Map()
    const arr = JSON.parse(raw) as CardState[]
    return new Map(arr.map((s) => [s.cardId, s]))
  } catch {
    return new Map()
  }
}

function saveCardStates(states: Map<string, CardState>): void {
  const arr = Array.from(states.values())
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr))
}

export function getNextReviewCards(
  cardIds: string[],
  states: Map<string, CardState>,
  now: number = Date.now()
): string[] {
  return cardIds.filter((id) => {
    const state = states.get(id)
    if (!state) return true
    return state.nextReviewAt <= now
  })
}

export function recordReview(
  cardId: string,
  rating: ReviewRating,
  states: Map<string, CardState>
): Map<string, CardState> {
  const next = new Map(states)
  const current = next.get(cardId)
  const baseMinutes = INTERVALS[rating]
  const consecutiveCorrect = rating === 'again' ? 0 : (current?.consecutiveCorrect ?? 0) + 1
  const multiplier = rating === 'again' ? 1 : Math.min(1 + consecutiveCorrect * 0.2, 3)
  const intervalMinutes = Math.round(baseMinutes * multiplier)
  const nextReviewAt = Date.now() + intervalMinutes * 60 * 1000

  next.set(cardId, {
    cardId,
    nextReviewAt,
    intervalMinutes,
    consecutiveCorrect,
  })
  saveCardStates(next)
  return next
}

export function getProgress(states: Map<string, CardState>, _totalCards: number): {
  learned: number
  dueToday: number
  nextDueAt: number | null
} {
  const now = Date.now()
  const dayStart = new Date(now)
  dayStart.setHours(0, 0, 0, 0)
  const dayEnd = dayStart.getTime() + 24 * 60 * 60 * 1000
  let dueToday = 0
  let nextDueAt: number | null = null
  states.forEach((s) => {
    if (s.nextReviewAt >= dayStart.getTime() && s.nextReviewAt < dayEnd) dueToday++
    if (s.nextReviewAt > now && (nextDueAt === null || s.nextReviewAt < nextDueAt))
      nextDueAt = s.nextReviewAt
  })
  return {
    learned: states.size,
    dueToday,
    nextDueAt,
  }
}
