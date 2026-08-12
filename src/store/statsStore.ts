/**
 * @fileoverview Statistics & Achievements Zustand store with IndexedDB persistence.
 */

import { create } from 'zustand'
import type { Difficulty } from '@/engine/types.ts'
import { getItem, setItem } from '@/utils/indexedDB.ts'

export interface GameRecord {
  id: string
  puzzleId: string
  difficulty: Difficulty
  elapsedSeconds: number
  moveCount: number
  hintCount: number
  completedAt: number
  isDaily: boolean
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlockedAt: number | null
}

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  { id: 'first_win', title: 'Word Explorer', description: 'Complete your first Crossword puzzle', icon: '🧩', unlockedAt: null },
  { id: 'mini_master', title: 'Mini Master', description: 'Complete a Mini 5x5 crossword puzzle', icon: '⚡', unlockedAt: null },
  { id: 'speed_demon', title: 'Speed Solver', description: 'Solve any crossword puzzle in under 3 minutes', icon: '⏱️', unlockedAt: null },
  { id: 'daily_streak_3', title: 'Dedicated Scholar', description: 'Complete 3 daily challenges in a row', icon: '🔥', unlockedAt: null },
  { id: 'no_hints', title: 'Pure Genius', description: 'Complete a puzzle without taking any hints', icon: '💡', unlockedAt: null },
  { id: 'hard_victory', title: 'Grandmaster', description: 'Conquer a Hard or Expert 11x11 crossword', icon: '👑', unlockedAt: null },
  { id: 'night_owl', title: 'Night Owl', description: 'Complete a puzzle with the Midnight theme enabled', icon: '🌙', unlockedAt: null },
  { id: 'perfectionist', title: 'Perfectionist', description: 'Complete a puzzle with zero mistakes', icon: '⭐', unlockedAt: null },
  { id: 'collector', title: 'Word Collector', description: 'Solve 10 crossword puzzles overall', icon: '📚', unlockedAt: null },
  { id: 'pioneer', title: 'Trailblazer', description: 'Play Crossword Master for the first time', icon: '🚀', unlockedAt: Date.now() },
]

interface StatsState {
  records: GameRecord[]
  achievements: Achievement[]
  dailyStreak: number
  lastDailyDate: string | null

  loadStats: () => Promise<void>
  recordWin: (record: Omit<GameRecord, 'id' | 'completedAt'>) => Promise<Achievement[]>
}

export const useStatsStore = create<StatsState>()((set, get) => ({
  records: [],
  achievements: DEFAULT_ACHIEVEMENTS,
  dailyStreak: 0,
  lastDailyDate: null,

  loadStats: async () => {
    const savedRecords = await getItem<GameRecord[]>('game_records')
    const savedAchievements = await getItem<Achievement[]>('achievements')
    const streak = await getItem<number>('daily_streak')
    const lastDaily = await getItem<string>('last_daily_date')

    set({
      records: savedRecords ?? [],
      achievements: savedAchievements ?? DEFAULT_ACHIEVEMENTS,
      dailyStreak: streak ?? 0,
      lastDailyDate: lastDaily ?? null,
    })
  },

  recordWin: async (recordData) => {
    const newRecord: GameRecord = {
      ...recordData,
      id: crypto.randomUUID(),
      completedAt: Date.now(),
    }

    const records = [...get().records, newRecord]
    let streak = get().dailyStreak

    if (newRecord.isDaily) {
      streak += 1
    }

    // Check achievements
    const newlyUnlocked: Achievement[] = []
    const updatedAchievements = get().achievements.map((ach) => {
      if (ach.unlockedAt !== null) return ach

      let unlocked = false
      if (ach.id === 'first_win') unlocked = true
      if (ach.id === 'mini_master' && newRecord.difficulty === 'mini') unlocked = true
      if (ach.id === 'speed_demon' && newRecord.elapsedSeconds < 180) unlocked = true
      if (ach.id === 'no_hints' && newRecord.hintCount === 0) unlocked = true
      if (ach.id === 'hard_victory' && (newRecord.difficulty === 'hard' || newRecord.difficulty === 'medium')) unlocked = true
      if (ach.id === 'collector' && records.length >= 10) unlocked = true
      if (ach.id === 'daily_streak_3' && streak >= 3) unlocked = true

      if (unlocked) {
        const item = { ...ach, unlockedAt: Date.now() }
        newlyUnlocked.push(item)
        return item
      }
      return ach
    })

    set({
      records,
      achievements: updatedAchievements,
      dailyStreak: streak,
    })

    await setItem('game_records', records)
    await setItem('achievements', updatedAchievements)
    await setItem('daily_streak', streak)

    return newlyUnlocked
  },
}))
