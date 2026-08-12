import { describe, it, expect } from 'vitest'
import { getDailyPuzzle } from '../daily.ts'

describe('Daily Challenge Generator', () => {
  it('returns identical daily puzzle for the same date string seed', () => {
    const daily1 = getDailyPuzzle('2026-08-12')
    const daily2 = getDailyPuzzle('2026-08-12')

    expect(daily1.puzzle.id).toBe(daily2.puzzle.id)
    expect(daily1.dateStr).toBe('2026-08-12')
  })

  it('differs or picks appropriate puzzle across different dates', () => {
    const dailyA = getDailyPuzzle('2026-01-01')
    const dailyB = getDailyPuzzle('2026-08-12')

    expect(dailyA.dateStr).toBe('2026-01-01')
    expect(dailyB.dateStr).toBe('2026-08-12')
  })
})
