/**
 * @fileoverview Shared type definitions for the Crossword engine.
 * Pure TypeScript — zero UI dependencies.
 */

export type Direction = 'across' | 'down'

export type Difficulty = 'mini' | 'easy' | 'medium' | 'hard'

export type MistakeLimit = 'infinite' | 3 | 1

export type TimerMode = 'classic' | 'zen' | 'time-attack'

export interface HouseRules {
  mistakeLimit: MistakeLimit
  timerMode: TimerMode
  hintsEnabled: boolean
  autoCheck: boolean
  skipFilled: boolean
}

export interface Clue {
  id: string
  number: number
  direction: Direction
  clue: string
  answer: string
  row: number
  col: number
  length: number
}

export interface CrosswordCell {
  row: number
  col: number
  isBlack: boolean
  solution: string // Uppercase letter or empty string if black tile
  number?: number // Number displayed in top-left if start of word
  acrossClueId?: string
  downClueId?: string
}

export interface CrosswordPuzzle {
  id: string
  title: string
  author: string
  difficulty: Difficulty
  rows: number
  cols: number
  grid: CrosswordCell[][]
  clues: {
    across: Clue[]
    down: Clue[]
  }
}

export interface HintResult {
  row: number
  col: number
  value: string
  type: 'cell' | 'word' | 'check'
}
