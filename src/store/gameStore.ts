/**
 * @fileoverview Main Zustand game store for Crossword Master.
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CrosswordPuzzle, Direction, Difficulty, Clue, HouseRules, MistakeLimit, TimerMode } from '@/engine/types.ts'
import { getPuzzleByDifficulty, getDailyPuzzle, isPuzzleSolved, getIncorrectCells, getCellHint } from '@/engine/index.ts'
import { soundEngine } from '@/utils/sounds.ts'

export interface MoveRecord {
  row: number
  col: number
  prevValue: string
  nextValue: string
}

export type GamePhase = 'menu' | 'playing' | 'paused' | 'won' | 'lost'

interface GameState {
  // Current Game
  phase: GamePhase
  puzzle: CrosswordPuzzle | null
  playerBoard: string[][] // [row][col] uppercase character
  difficulty: Difficulty
  isDaily: boolean
  dailyDate: string | null

  // Selection & Navigation
  selectedRow: number | null
  selectedCol: number | null
  direction: Direction

  // Undo/Redo Linear History
  history: MoveRecord[]
  historyIndex: number

  // Game Counters
  elapsedSeconds: number
  moveCount: number
  mistakeCount: number
  hintCount: number

  // House Rules
  mistakeLimit: MistakeLimit
  timerMode: TimerMode
  hintsEnabled: boolean

  // Conflict / Highlight state
  incorrectCells: Set<string>

  // Actions
  startNewGame: (difficulty: Difficulty, rules?: HouseRules) => void
  startDailyChallenge: () => void
  selectCell: (row: number, col: number) => void
  toggleDirection: () => void
  setDirection: (direction: Direction) => void
  enterLetter: (letter: string, autoAdvance?: boolean) => void
  eraseCell: () => void
  undo: () => void
  redo: () => void
  revealCell: () => void
  revealWord: () => void
  checkGrid: () => void
  pause: () => void
  resume: () => void
  tick: () => void
  reset: () => void
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      phase: 'menu',
      puzzle: null,
      playerBoard: [],
      difficulty: 'mini',
      isDaily: false,
      dailyDate: null,
      selectedRow: null,
      selectedCol: null,
      direction: 'across',
      history: [],
      historyIndex: -1,
      elapsedSeconds: 0,
      moveCount: 0,
      mistakeCount: 0,
      hintCount: 0,
      mistakeLimit: 'infinite',
      timerMode: 'classic',
      hintsEnabled: true,
      incorrectCells: new Set<string>(),

      startNewGame: (difficulty, rules) => {
        const puzzle = getPuzzleByDifficulty(difficulty)
        const playerBoard: string[][] = Array.from({ length: puzzle.rows }, () =>
          Array.from({ length: puzzle.cols }, () => '')
        )

        // Find first non-black cell
        let firstR = 0, firstC = 0
        outer: for (let r = 0; r < puzzle.rows; r++) {
          for (let c = 0; c < puzzle.cols; c++) {
            if (!puzzle.grid[r][c].isBlack) {
              firstR = r
              firstC = c
              break outer
            }
          }
        }

        set({
          phase: 'playing',
          puzzle,
          playerBoard,
          difficulty,
          isDaily: false,
          dailyDate: null,
          selectedRow: firstR,
          selectedCol: firstC,
          direction: 'across',
          history: [],
          historyIndex: -1,
          elapsedSeconds: 0,
          moveCount: 0,
          mistakeCount: 0,
          hintCount: 0,
          mistakeLimit: rules?.mistakeLimit ?? 'infinite',
          timerMode: rules?.timerMode ?? 'classic',
          hintsEnabled: rules?.hintsEnabled ?? true,
          incorrectCells: new Set<string>(),
        })
      },

      startDailyChallenge: () => {
        const daily = getDailyPuzzle()
        const puzzle = daily.puzzle
        const playerBoard: string[][] = Array.from({ length: puzzle.rows }, () =>
          Array.from({ length: puzzle.cols }, () => '')
        )

        set({
          phase: 'playing',
          puzzle,
          playerBoard,
          difficulty: puzzle.difficulty,
          isDaily: true,
          dailyDate: daily.dateStr,
          selectedRow: 0,
          selectedCol: 0,
          direction: 'across',
          history: [],
          historyIndex: -1,
          elapsedSeconds: 0,
          moveCount: 0,
          mistakeCount: 0,
          hintCount: 0,
          mistakeLimit: 'infinite',
          timerMode: 'classic',
          hintsEnabled: true,
          incorrectCells: new Set<string>(),
        })
      },

      selectCell: (r, c) => {
        const { puzzle, selectedRow, selectedCol, direction } = get()
        if (!puzzle || puzzle.grid[r]?.[c]?.isBlack) return

        // If clicking same cell, toggle direction
        if (selectedRow === r && selectedCol === c) {
          const nextDir = direction === 'across' ? 'down' : 'across'
          soundEngine.playToggleDirection()
          set({ direction: nextDir })
        } else {
          set({ selectedRow: r, selectedCol: c })
        }
      },

      toggleDirection: () => {
        soundEngine.playToggleDirection()
        set((state) => ({ direction: state.direction === 'across' ? 'down' : 'across' }))
      },

      setDirection: (direction) => {
        set({ direction })
      },

      enterLetter: (letter, autoAdvance = true) => {
        const { selectedRow, selectedCol, puzzle, playerBoard, direction, history, historyIndex, mistakeCount } = get()
        if (selectedRow === null || selectedCol === null || !puzzle) return
        const char = letter.toUpperCase()

        const prevValue = playerBoard[selectedRow][selectedCol]
        if (prevValue === char) return

        const newBoard = playerBoard.map((row) => [...row])
        newBoard[selectedRow][selectedCol] = char

        soundEngine.playType()

        // Push move to history
        const truncatedHistory = history.slice(0, historyIndex + 1)
        const move: MoveRecord = {
          row: selectedRow,
          col: selectedCol,
          prevValue,
          nextValue: char,
        }

        // Check if solved
        let newPhase = get().phase
        if (isPuzzleSolved(puzzle, newBoard)) {
          newPhase = 'won'
          soundEngine.playWin()
        }

        // Auto Advance cursor along current direction
        let nextR = selectedRow
        let nextC = selectedCol

        if (autoAdvance) {
          if (direction === 'across') {
            let c = selectedCol + 1
            while (c < puzzle.cols && puzzle.grid[selectedRow][c].isBlack) c++
            if (c < puzzle.cols) nextC = c
          } else {
            let r = selectedRow + 1
            while (r < puzzle.rows && puzzle.grid[r][selectedCol].isBlack) r++
            if (r < puzzle.rows) nextR = r
          }
        }

        set({
          playerBoard: newBoard,
          history: [...truncatedHistory, move],
          historyIndex: historyIndex + 1,
          selectedRow: nextR,
          selectedCol: nextC,
          moveCount: get().moveCount + 1,
          phase: newPhase,
        })
      },

      eraseCell: () => {
        const { selectedRow, selectedCol, puzzle, playerBoard, direction, history, historyIndex } = get()
        if (selectedRow === null || selectedCol === null || !puzzle) return

        const prevValue = playerBoard[selectedRow][selectedCol]

        soundEngine.playErase()

        const newBoard = playerBoard.map((row) => [...row])
        newBoard[selectedRow][selectedCol] = ''

        const move: MoveRecord = {
          row: selectedRow,
          col: selectedCol,
          prevValue,
          nextValue: '',
        }
        const truncatedHistory = history.slice(0, historyIndex + 1)

        // Move cursor backwards if cell was already empty
        let nextR = selectedRow
        let nextC = selectedCol
        if (prevValue === '') {
          if (direction === 'across') {
            let c = selectedCol - 1
            while (c >= 0 && puzzle.grid[selectedRow][c].isBlack) c--
            if (c >= 0) nextC = c
          } else {
            let r = selectedRow - 1
            while (r >= 0 && puzzle.grid[r][selectedCol].isBlack) r--
            if (r >= 0) nextR = r
          }
        }

        set({
          playerBoard: newBoard,
          history: [...truncatedHistory, move],
          historyIndex: historyIndex + 1,
          selectedRow: nextR,
          selectedCol: nextC,
        })
      },

      undo: () => {
        const { history, historyIndex, playerBoard } = get()
        if (historyIndex < 0 || playerBoard.length === 0) return

        const move = history[historyIndex]
        const newBoard = playerBoard.map((row) => [...row])
        newBoard[move.row][move.col] = move.prevValue

        soundEngine.playErase()

        set({
          playerBoard: newBoard,
          historyIndex: historyIndex - 1,
          selectedRow: move.row,
          selectedCol: move.col,
        })
      },

      redo: () => {
        const { history, historyIndex, playerBoard } = get()
        if (historyIndex >= history.length - 1 || playerBoard.length === 0) return

        const move = history[historyIndex + 1]
        const newBoard = playerBoard.map((row) => [...row])
        newBoard[move.row][move.col] = move.nextValue

        soundEngine.playType()

        set({
          playerBoard: newBoard,
          historyIndex: historyIndex + 1,
          selectedRow: move.row,
          selectedCol: move.col,
        })
      },

      revealCell: () => {
        const { puzzle, playerBoard, selectedRow, selectedCol } = get()
        if (!puzzle) return

        const hint = getCellHint(puzzle, playerBoard, selectedRow, selectedCol)
        if (hint) {
          soundEngine.playHint()
          const newBoard = playerBoard.map((row) => [...row])
          newBoard[hint.row][hint.col] = hint.value

          let newPhase = get().phase
          if (isPuzzleSolved(puzzle, newBoard)) {
            newPhase = 'won'
            soundEngine.playWin()
          }

          set((state) => ({
            playerBoard: newBoard,
            hintCount: state.hintCount + 1,
            phase: newPhase,
          }))
        }
      },

      revealWord: () => {
        const { puzzle, playerBoard, selectedRow, selectedCol, direction } = get()
        if (!puzzle || selectedRow === null || selectedCol === null) return

        const cell = puzzle.grid[selectedRow][selectedCol]
        const clueId = direction === 'across' ? cell.acrossClueId : cell.downClueId
        if (!clueId) return

        const clueList = direction === 'across' ? puzzle.clues.across : puzzle.clues.down
        const clue = clueList.find((c) => c.id === clueId)
        if (!clue) return

        soundEngine.playHint()
        const newBoard = playerBoard.map((row) => [...row])

        for (let i = 0; i < clue.length; i++) {
          const r = clue.direction === 'across' ? clue.row : clue.row + i
          const c = clue.direction === 'across' ? clue.col + i : clue.col
          newBoard[r][c] = clue.answer[i]
        }

        let newPhase = get().phase
        if (isPuzzleSolved(puzzle, newBoard)) {
          newPhase = 'won'
          soundEngine.playWin()
        }

        set((state) => ({
          playerBoard: newBoard,
          hintCount: state.hintCount + 1,
          phase: newPhase,
        }))
      },

      checkGrid: () => {
        const { puzzle, playerBoard } = get()
        if (!puzzle) return

        const incorrect = getIncorrectCells(puzzle, playerBoard)
        if (incorrect.size > 0) {
          soundEngine.playError()
        } else {
          soundEngine.playHint()
        }

        set({ incorrectCells: incorrect })
      },

      pause: () => set({ phase: 'paused' }),
      resume: () => set({ phase: 'playing' }),

      tick: () => {
        set((state) => {
          if (state.phase !== 'playing') return state
          return { elapsedSeconds: state.elapsedSeconds + 1 }
        })
      },

      reset: () =>
        set({
          phase: 'menu',
          puzzle: null,
          playerBoard: [],
          selectedRow: null,
          selectedCol: null,
        }),
    }),
    {
      name: 'crossword-game',
      partialize: (state) => ({
        phase: state.phase === 'won' ? 'menu' : state.phase,
        puzzle: state.puzzle,
        playerBoard: state.playerBoard,
        difficulty: state.difficulty,
        isDaily: state.isDaily,
        dailyDate: state.dailyDate,
        historyIndex: state.historyIndex,
        history: state.history,
        elapsedSeconds: state.elapsedSeconds,
        moveCount: state.moveCount,
        mistakeCount: state.mistakeCount,
        hintCount: state.hintCount,
      }),
    }
  )
)
