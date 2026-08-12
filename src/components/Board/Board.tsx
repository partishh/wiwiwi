import React from 'react'
import { useGameStore } from '@/store/gameStore.ts'
import { Cell } from './Cell.tsx'

export const Board: React.FC = () => {
  const { puzzle, playerBoard, selectedRow, selectedCol, direction, selectCell, incorrectCells } = useGameStore()

  if (!puzzle || playerBoard.length === 0) return null

  // Determine active clue ID to highlight cells in the current word
  let activeClueId: string | undefined
  if (selectedRow !== null && selectedCol !== null) {
    const activeCell = puzzle.grid[selectedRow]?.[selectedCol]
    if (activeCell) {
      activeClueId = direction === 'across' ? activeCell.acrossClueId : activeCell.downClueId
    }
  }

  // Calculate cell sizes based on grid dimensions
  const maxBoardWidth = Math.min(500, window.innerWidth - 48)
  const cellSize = Math.floor(maxBoardWidth / puzzle.cols)

  return (
    <div className="grid-container-wrapper">
      <div
        className="crossword-grid"
        style={{
          gridTemplateColumns: `repeat(${puzzle.cols}, ${cellSize}px)`,
          gridTemplateRows: `repeat(${puzzle.rows}, ${cellSize}px)`,
        }}
        role="grid"
      >
        {puzzle.grid.map((row, r) =>
          row.map((cell, c) => {
            const isSelected = selectedRow === r && selectedCol === c
            const cellClueId = direction === 'across' ? cell.acrossClueId : cell.downClueId
            const isInSelectedWord = !cell.isBlack && activeClueId !== undefined && cellClueId === activeClueId
            const isConflict = incorrectCells.has(`${r},${c}`)

            return (
              <Cell
                key={`${r}-${c}`}
                cell={cell}
                value={playerBoard[r]?.[c] ?? ''}
                isSelected={isSelected}
                isInSelectedWord={isInSelectedWord}
                isConflict={isConflict}
                direction={direction}
                onClick={() => selectCell(r, c)}
              />
            )
          })
        )}
      </div>
    </div>
  )
}
