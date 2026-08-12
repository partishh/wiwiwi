/**
 * @fileoverview Validation, hint calculation, and solving logic for Crossword Master.
 */

import type { CrosswordPuzzle, CrosswordCell, Clue, HintResult } from './types.ts'

/**
 * Checks if the player's grid matches the solution completely.
 */
export function isPuzzleSolved(puzzle: CrosswordPuzzle, playerBoard: string[][]): boolean {
  for (let r = 0; r < puzzle.rows; r++) {
    for (let c = 0; c < puzzle.cols; c++) {
      const cell = puzzle.grid[r][c]
      if (cell.isBlack) continue
      const letter = playerBoard[r][c]
      if (letter.toUpperCase() !== cell.solution.toUpperCase()) {
        return false
      }
    }
  }
  return true
}

/**
 * Returns set of cell keys `"r,c"` where player board contains incorrect letters.
 */
export function getIncorrectCells(puzzle: CrosswordPuzzle, playerBoard: string[][]): Set<string> {
  const incorrect = new Set<string>()
  for (let r = 0; r < puzzle.rows; r++) {
    for (let c = 0; c < puzzle.cols; c++) {
      const cell = puzzle.grid[r][c]
      if (cell.isBlack) continue
      const playerVal = playerBoard[r][c]
      if (playerVal !== '' && playerVal.toUpperCase() !== cell.solution.toUpperCase()) {
        incorrect.add(`${r},${c}`)
      }
    }
  }
  return incorrect
}

/**
 * Provides a hint for a specific cell, or finds the first empty/incorrect cell to reveal.
 */
export function getCellHint(
  puzzle: CrosswordPuzzle,
  playerBoard: string[][],
  selectedRow: number | null,
  selectedCol: number | null
): HintResult | null {
  // 1. Try selected cell if it's empty or wrong
  if (selectedRow !== null && selectedCol !== null) {
    const cell = puzzle.grid[selectedRow]?.[selectedCol]
    if (cell && !cell.isBlack && playerBoard[selectedRow][selectedCol] !== cell.solution) {
      return {
        row: selectedRow,
        col: selectedCol,
        value: cell.solution,
        type: 'cell',
      }
    }
  }

  // 2. Otherwise find the first empty or wrong cell
  for (let r = 0; r < puzzle.rows; r++) {
    for (let c = 0; c < puzzle.cols; c++) {
      const cell = puzzle.grid[r][c]
      if (cell.isBlack) continue
      if (playerBoard[r][c] !== cell.solution) {
        return {
          row: r,
          col: c,
          value: cell.solution,
          type: 'cell',
        }
      }
    }
  }
  return null
}

/**
 * Checks if a specific clue's answer is fully correctly filled.
 */
export function isClueCompleted(clue: Clue, playerBoard: string[][]): boolean {
  for (let i = 0; i < clue.length; i++) {
    const r = clue.direction === 'across' ? clue.row : clue.row + i
    const c = clue.direction === 'across' ? clue.col + i : clue.col
    const val = playerBoard[r]?.[c] ?? ''
    if (val.toUpperCase() !== clue.answer[i].toUpperCase()) {
      return false
    }
  }
  return true
}
