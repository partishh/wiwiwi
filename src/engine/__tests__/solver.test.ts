import { describe, it, expect } from 'vitest'
import { isPuzzleSolved, getIncorrectCells, getCellHint } from '../solver.ts'
import { MINI_PUZZLES } from '../puzzles.ts'

describe('Crossword Solver Engine', () => {
  const puzzle = MINI_PUZZLES[0]

  it('detects a completely solved board correctly', () => {
    const solvedBoard = puzzle.grid.map(row => row.map(cell => cell.solution))
    expect(isPuzzleSolved(puzzle, solvedBoard)).toBe(true)
  })

  it('detects an unsolved or incorrect board', () => {
    const emptyBoard = puzzle.grid.map(row => row.map(() => ''))
    expect(isPuzzleSolved(puzzle, emptyBoard)).toBe(false)

    const wrongBoard = puzzle.grid.map(row => row.map(cell => (cell.isBlack ? '' : 'Z')))
    expect(isPuzzleSolved(puzzle, wrongBoard)).toBe(false)
  })

  it('identifies incorrect cells', () => {
    const testBoard = puzzle.grid.map(row => row.map(cell => cell.solution))
    testBoard[0][0] = 'Z' // Incorrect letter at (0,0)

    const incorrect = getIncorrectCells(puzzle, testBoard)
    expect(incorrect.has('0,0')).toBe(true)
    expect(incorrect.size).toBe(1)
  })

  it('provides appropriate hints for cells', () => {
    const emptyBoard = puzzle.grid.map(row => row.map(() => ''))
    const hint = getCellHint(puzzle, emptyBoard, 0, 0)

    expect(hint).not.toBeNull()
    expect(hint?.row).toBe(0)
    expect(hint?.col).toBe(0)
    expect(hint?.value).toBe(puzzle.grid[0][0].solution)
  })
})
