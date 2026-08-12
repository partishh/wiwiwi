/**
 * @fileoverview Daily challenge crossword generator/picker.
 * Seeds puzzle selection by UTC date.
 */

import type { CrosswordPuzzle } from './types.ts'
import { MINI_PUZZLES, EASY_PUZZLES, MEDIUM_PUZZLES } from './puzzles.ts'

/** Returns current UTC date string YYYY-MM-DD */
export function getUTCDateString(): string {
  const d = new Date()
  const year = d.getUTCFullYear()
  const month = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Simple Mulberry32 seeded PRNG */
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Convert string to 32-bit integer seed */
function hashCode(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash |= 0
  }
  return Math.abs(hash)
}

export interface DailyPuzzleResult {
  puzzle: CrosswordPuzzle
  dateStr: string
}

/** Returns the daily puzzle for today's date */
export function getDailyPuzzle(dateStr?: string): DailyPuzzleResult {
  const date = dateStr ?? getUTCDateString()
  const rng = mulberry32(hashCode(date))

  const allPuzzles = [...MINI_PUZZLES, ...EASY_PUZZLES, ...MEDIUM_PUZZLES]
  const idx = Math.floor(rng() * allPuzzles.length)
  const puzzle = allPuzzles[idx] ?? MINI_PUZZLES[0]

  return {
    puzzle,
    dateStr: date,
  }
}
