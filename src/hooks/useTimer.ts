/**
 * @fileoverview Timer hook for Crossword Master.
 * Handles 1-second interval ticking when phase === 'playing'.
 */

import { useEffect } from 'react'
import { useGameStore } from '@/store/gameStore.ts'

export function useTimer() {
  const { phase, tick } = useGameStore()

  useEffect(() => {
    if (phase !== 'playing') return

    const interval = setInterval(() => {
      tick()
    }, 1000)

    return () => clearInterval(interval)
  }, [phase, tick])
}

/** Formats seconds into MM:SS or HH:MM:SS */
export function formatTime(seconds: number): string {
  const hrs = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}
